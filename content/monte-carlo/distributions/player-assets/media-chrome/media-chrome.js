/**
 * Bundled by jsDelivr using Rollup v4.62.2 and esbuild v0.28.1.
 * Original file: /npm/media-chrome@4.19.5/dist/index.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
const h={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},L={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},Fa={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HAS_SEEKED:"mediaHasSeeked",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},Tr=Object.entries(Fa),n=Tr.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{}),Mo={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},Ke=Tr.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{...Mo}),Lo=Object.entries(Ke).reduce((t,[e,i])=>{const a=n[e];return a&&(t[i]=a),t},{userinactivechange:"userinactive"}),Ir=Object.entries(n).reduce((t,[e,i])=>{const a=Ke[e];return a&&(t[i]=a),t},{userinactive:"userinactivechange"}),re={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},Ge={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"},wo={HAVE_NOTHING:0,HAVE_METADATA:1,HAVE_CURRENT_DATA:2,HAVE_FUTURE_DATA:3,HAVE_ENOUGH_DATA:4},mi={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},X={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},ne={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"},Ro={HIGH:"high",MEDIUM:"medium",LOW:"low",OFF:"off"},Sr={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};var Do=Object.freeze({__proto__:null,AttributeToStateChangeEventMap:Ir,AvailabilityStates:X,MediaStateChangeEvents:Ke,MediaStateReceiverAttributes:L,MediaUIAttributes:n,MediaUIEvents:h,MediaUIProps:Fa,PointerTypes:mi,ReadyStates:wo,StateChangeEventToAttributeMap:Lo,StreamTypes:ne,TextTrackKinds:re,TextTrackModes:Ge,VolumeLevels:Ro,WebkitPresentationModes:Sr});function Co(t){return t?.map(Oo).join(" ")}function Oo(t){if(t){const{id:e,width:i,height:a}=t;return[e,i,a].filter(s=>s!=null).join(":")}}function Po(t){return t?.map(Uo).join(" ")}function Uo(t){if(t){const{id:e,kind:i,language:a,label:s}=t;return[e,i,a,s].filter(r=>r!=null).join(":")}}function Ba(t){return typeof t=="number"&&!Number.isNaN(t)&&Number.isFinite(t)}const yr=t=>new Promise(e=>setTimeout(e,t)),xo={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function Wa(t){return String(t).replace(/[&<>"']/g,e=>xo[e])}const $o={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."};var kr;const Ut={en:$o};let nt=((kr=globalThis.navigator)==null?void 0:kr.language)||"en";const No=t=>{nt=t},Ho=t=>{var e,i,a;const[s]=nt.split("-");return((e=Ut[nt])==null?void 0:e[t])||((i=Ut[s])==null?void 0:i[t])||((a=Ut.en)==null?void 0:a[t])||t},Fo=()=>{const[t]=nt.split("-");return Ut[nt]?nt:Ut[t]?t:"en"},p=(t,e={})=>Ho(t).replace(/\{(\w+)\}/g,(i,a)=>a in e?String(e[a]):`{${a}}`),Mr=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],Lr=(t,e)=>{const i=p(t===1?Mr[e].singular:Mr[e].plural);return`${t} ${i}`},ot=t=>{if(!Ba(t))return"";const e=Math.abs(t),i=e!==t,r=[Math.floor(e/3600),Math.floor(e/60%60),Math.floor(e%60)].map((o,d)=>o&&Lr(o,d)).filter(o=>o).join(", ")||Lr(0,2);return i?p("{time} remaining",{time:r}):r};function Me(t,e){let i=!1;t<0&&(i=!0,t=0-t),t=t<0?0:t;let a=Math.floor(t%60),s=Math.floor(t/60%60),r=Math.floor(t/3600);const o=Math.floor(e/60%60),d=Math.floor(e/3600);return(isNaN(t)||t===1/0)&&(r=s=a="0"),r=r>0||d>0?r+":":"",s=((r||o>=10)&&s<10?"0"+s:s)+":",a=a<10?"0"+a:a,(i?"-":"")+r+s+a}const wr=Object.freeze({length:0,start(t){const e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(t){const e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});function Bo(t=wr){return Array.from(t).map((e,i)=>[Number(t.start(i).toFixed(3)),Number(t.end(i).toFixed(3))].join(":")).join(" ")}var Wo=Object.freeze({__proto__:null,emptyTimeRanges:wr,formatAsTimePhrase:ot,formatTime:Me,serializeTimeRanges:Bo});class Rr{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}}class Dr extends Rr{}class Cr extends Dr{constructor(){super(...arguments),this.role=null}}class Vo{observe(){}unobserve(){}disconnect(){}}const Or={createElement:function(){return new xt.HTMLElement},createElementNS:function(){return new xt.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(t){return!1}},xt={ResizeObserver:Vo,document:Or,Node:Dr,Element:Cr,HTMLElement:class extends Cr{constructor(){super(...arguments),this.innerHTML=""}get content(){return new xt.DocumentFragment}},DocumentFragment:class extends Rr{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(t){return null},setItem(t,e){},removeItem(t){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(t){return{matches:!1,media:t}},DOMParser:class{parseFromString(e,i){return{body:{textContent:e}}}}},Pr="global"in globalThis&&globalThis?.global===globalThis||typeof window>"u"||typeof window.customElements>"u",Ur=Object.keys(xt).every(t=>t in globalThis),l=Pr&&!Ur?xt:globalThis,z=Pr&&!Ur?Or:globalThis.document,xr=new WeakMap,Va=t=>{let e=xr.get(t);return e||xr.set(t,e=new Set),e},$r=new l.ResizeObserver(t=>{for(const e of t)for(const i of Va(e.target))i(e)});function Nr(t,e){Va(t).add(e),$r.observe(t)}function Hr(t,e){const i=Va(t);i.delete(e),i.size||$r.unobserve(t)}function oe(t){const e={};for(const i of t)e[i.name]=i.value;return e}function Ko(t){var e;return(e=Go(t))!=null?e:$t(t,"media-controller")}function Go(t){var e;const{MEDIA_CONTROLLER:i}=L,a=t.getAttribute(i);if(a)return(e=Yo(t))==null?void 0:e.getElementById(a)}const Fr=(t,e,i=".value")=>{const a=t.querySelector(i);a&&(a.textContent=e)},qo=(t,e)=>{const i=`slot[name="${e}"]`,a=t.shadowRoot.querySelector(i);return a?a.children:[]},Br=(t,e)=>qo(t,e)[0],lt=(t,e)=>!t||!e?!1:t?.contains(e)?!0:lt(t,e.getRootNode().host),$t=(t,e)=>{if(!t)return null;const i=t.closest(e);return i||$t(t.getRootNode().host,e)};function Wr(t=document){var e;const i=t?.activeElement;return i?(e=Wr(i.shadowRoot))!=null?e:i:null}function Yo(t){var e;const i=(e=t?.getRootNode)==null?void 0:e.call(t);return i instanceof ShadowRoot||i instanceof Document?i:null}function Vr(t,{depth:e=3,checkOpacity:i=!0,checkVisibilityCSS:a=!0}={}){if(t.checkVisibility)return t.checkVisibility({checkOpacity:i,checkVisibilityCSS:a});let s=t;for(;s&&e>0;){const r=getComputedStyle(s);if(i&&r.opacity==="0"||a&&r.visibility==="hidden"||r.display==="none")return!1;s=s.parentElement,e--}return!0}function Qo(t,e,i,a){const s=a.x-i.x,r=a.y-i.y,o=s*s+r*r;if(o===0)return 0;const d=((t-i.x)*s+(e-i.y)*r)/o;return Math.max(0,Math.min(1,d))}function H(t,e){const i=zo(t,a=>a===e);return i||Kr(t,e)}function zo(t,e){var i,a;let s;for(s of(i=t.querySelectorAll("style:not([media])"))!=null?i:[]){let r;try{r=(a=s.sheet)==null?void 0:a.cssRules}catch{continue}for(const o of r??[])if(e(o.selectorText))return o}}function Kr(t,e){var i,a;const s=(i=t.querySelectorAll("style:not([media])"))!=null?i:[],r=s?.[s.length-1];if(!r?.sheet)return console.warn("Media Chrome: No style sheet found on style tag of",t),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};const o=r?.sheet.insertRule(`${e}{}`,r.sheet.cssRules.length);return(a=r.sheet.cssRules)==null?void 0:a[o]}function P(t,e,i=Number.NaN){const a=t.getAttribute(e);return a!=null?+a:i}function W(t,e,i){const a=+i;if(i==null||Number.isNaN(a)){t.hasAttribute(e)&&t.removeAttribute(e);return}P(t,e,void 0)!==a&&t.setAttribute(e,`${a}`)}function y(t,e){return t.hasAttribute(e)}function k(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}y(t,e)!=i&&t.toggleAttribute(e,i)}function U(t,e,i=null){var a;return(a=t.getAttribute(e))!=null?a:i}function C(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}const a=`${i}`;U(t,e,void 0)!==a&&t.setAttribute(e,a)}var Gr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},le=(t,e,i)=>(Gr(t,e,"read from private field"),i?i.call(t):e.get(t)),Zo=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},pi=(t,e,i,a)=>(Gr(t,e,"write to private field"),e.set(t,i),i),q;function Xo(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}class Ei extends l.HTMLElement{constructor(){if(super(),Zo(this,q,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,n.MEDIA_PAUSED]}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===L.MEDIA_CONTROLLER&&(i&&((r=(s=le(this,q))==null?void 0:s.unassociateElement)==null||r.call(s,this),pi(this,q,null)),a&&this.isConnected&&(pi(this,q,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=le(this,q))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),pi(this,q,Jo(this)),this.getAttribute(L.MEDIA_CONTROLLER)&&((i=(e=le(this,q))==null?void 0:e.associateElement)==null||i.call(e,this)),le(this,q)&&(le(this,q).addEventListener("pointerdown",this),le(this,q).addEventListener("click",this),le(this,q).hasAttribute("tabindex")||(le(this,q).tabIndex=0))}disconnectedCallback(){var e,i,a,s;this.getAttribute(L.MEDIA_CONTROLLER)&&((i=(e=le(this,q))==null?void 0:e.unassociateElement)==null||i.call(e,this)),(a=le(this,q))==null||a.removeEventListener("pointerdown",this),(s=le(this,q))==null||s.removeEventListener("click",this),pi(this,q,null)}handleEvent(e){var i;const a=(i=e.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(a?.localName)){if(e.type==="pointerdown")this._pointerType=e.pointerType;else if(e.type==="click"){const{clientX:r,clientY:o}=e,{left:d,top:c,width:A,height:I}=this.getBoundingClientRect(),b=r-d,_=o-c;if(b<0||_<0||b>A||_>I||A===0&&I===0)return;const m=this._pointerType||"mouse";if(this._pointerType=void 0,m===mi.TOUCH){this.handleTap(e);return}else if(m===mi.MOUSE||m===mi.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return y(this,n.MEDIA_PAUSED)}set mediaPaused(e){k(this,n.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){const i=this.mediaPaused?h.MEDIA_PLAY_REQUEST:h.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(i,{composed:!0,bubbles:!0}))}}q=new WeakMap,Ei.shadowRootOptions={mode:"open"},Ei.getTemplateHTML=Xo;function Jo(t){var e;const i=t.getAttribute(L.MEDIA_CONTROLLER);return i?(e=t.getRootNode())==null?void 0:e.getElementById(i):$t(t,"media-controller")}l.customElements.get("media-gesture-receiver")||l.customElements.define("media-gesture-receiver",Ei);var Ka=Ei,Ga=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},x=(t,e,i)=>(Ga(t,e,"read from private field"),i?i.call(t):e.get(t)),Z=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},de=(t,e,i,a)=>(Ga(t,e,"write to private field"),e.set(t,i),i),ce=(t,e,i)=>(Ga(t,e,"access private method"),i),Nt,vi,dt,ct,ut,qa,ht,_i,Ya,qr,Qa,Yr,Ht,fi,gi,za,mt,Ft,Ce,bi;const f={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};function jo(t){return`
    <style>
      
      :host([${n.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${f.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${f.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${f.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${f.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${f.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${f.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${f.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${f.USER_INACTIVE}]:not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_AIRPLAYING}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${f.USER_INACTIVE}]:not([${f.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${f.USER_INACTIVE}][${f.AUTOHIDE_OVER_CONTROLS}]:not([${f.NO_AUTOHIDE}]):not([${n.MEDIA_PAUSED}]):not([${n.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${f.AUDIO}])[${n.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${f.AUDIO}])[${n.MEDIA_STREAM_TYPE}="${ne.ON_DEMAND}"][${n.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Ka.shadowRootOptions.mode}">
          ${Ka.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}const el=Object.values(n),tl="sm:384 md:576 lg:768 xl:960";function il(t){Qr(t.target,t.contentRect.width)}function Qr(t,e){var i;if(!t.isConnected)return;const a=(i=t.getAttribute(f.BREAKPOINTS))!=null?i:tl,s=al(a),r=sl(s,e);let o=!1;if(Object.keys(s).forEach(d=>{if(r.includes(d)){t.hasAttribute(`breakpoint${d}`)||(t.setAttribute(`breakpoint${d}`,""),o=!0);return}t.hasAttribute(`breakpoint${d}`)&&(t.removeAttribute(`breakpoint${d}`),o=!0)}),o){const d=new CustomEvent(Ke.BREAKPOINTS_CHANGE,{detail:r});t.dispatchEvent(d)}t.breakpointsComputed||(t.breakpointsComputed=!0,t.dispatchEvent(new CustomEvent(Ke.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function al(t){const e=t.split(/\s+/);return Object.fromEntries(e.map(i=>i.split(":")))}function sl(t,e){return Object.keys(t).filter(i=>e>=parseInt(t[i]))}class Bt extends l.HTMLElement{constructor(){if(super(),Z(this,Ya),Z(this,Qa),Z(this,Ht),Z(this,gi),Z(this,mt),Z(this,Nt,void 0),Z(this,vi,0),Z(this,dt,null),Z(this,ct,null),Z(this,ut,void 0),this.breakpointsComputed=!1,Z(this,qa,e=>{const i=this.media;for(const a of e){if(a.type!=="childList")continue;const s=a.removedNodes;for(const r of s){if(r.slot!="media"||a.target!=this)continue;let o=a.previousSibling&&a.previousSibling.previousElementSibling;if(!o||!i)this.mediaUnsetCallback(r);else{let d=o.slot!=="media";for(;(o=o.previousSibling)!==null;)o.slot=="media"&&(d=!1);d&&this.mediaUnsetCallback(r)}}if(i)for(const r of a.addedNodes)r===i&&this.handleMediaUpdated(i)}}),Z(this,ht,!1),Z(this,_i,e=>{x(this,ht)||(setTimeout(()=>{il(e),de(this,ht,!1)},0),de(this,ht,!0))}),Z(this,Ce,void 0),Z(this,bi,()=>{if(!x(this,Ce).assignedElements({flatten:!0}).length){x(this,dt)&&this.mediaUnsetCallback(x(this,dt));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}de(this,Nt,new MutationObserver(x(this,qa)))}static get observedAttributes(){return[f.AUTOHIDE,f.GESTURES_DISABLED].concat(el).filter(e=>![n.MEDIA_RENDITION_LIST,n.MEDIA_AUDIO_TRACK_LIST,n.MEDIA_CHAPTERS_CUES,n.MEDIA_WIDTH,n.MEDIA_HEIGHT,n.MEDIA_ERROR,n.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,i,a){e.toLowerCase()==f.AUTOHIDE&&(this.autohide=a)}get media(){let e=this.querySelector(":scope > [slot=media]");return e?.nodeName=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(de(this,dt,e),e.localName.includes("-")&&await l.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;x(this,Nt).observe(this,{childList:!0,subtree:!0}),Nr(this,x(this,_i));const i=this.getAttribute(f.AUDIO)!=null,a=p(i?"audio player":"video player");this.setAttribute("role","region"),this.setAttribute("aria-label",a),this.handleMediaUpdated(this.media),this.setAttribute(f.USER_INACTIVE,""),Qr(this,this.getBoundingClientRect().width);const s=this.querySelector(":scope > slot[slot=media]");s&&(de(this,Ce,s),x(this,Ce).addEventListener("slotchange",x(this,bi))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(e=l.window)==null||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;Hr(this,x(this,_i)),clearTimeout(x(this,ct)),x(this,Nt).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=l.window)==null||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),x(this,Ce)&&(x(this,Ce).removeEventListener("slotchange",x(this,bi)),de(this,Ce,null)),de(this,ht,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){de(this,dt,null)}handleEvent(e){switch(e.type){case"pointerdown":de(this,vi,e.timeStamp);break;case"pointermove":ce(this,Ya,qr).call(this,e);break;case"pointerup":ce(this,Qa,Yr).call(this,e);break;case"mouseleave":ce(this,Ht,fi).call(this);break;case"mouseup":this.removeAttribute(f.KEYBOARD_CONTROL);break;case"keyup":ce(this,mt,Ft).call(this),this.setAttribute(f.KEYBOARD_CONTROL,"");break}}set autohide(e){const i=Number(e);de(this,ut,isNaN(i)?0:i)}get autohide(){return(x(this,ut)===void 0?2:x(this,ut)).toString()}get breakpoints(){return U(this,f.BREAKPOINTS)}set breakpoints(e){C(this,f.BREAKPOINTS,e)}get audio(){return y(this,f.AUDIO)}set audio(e){k(this,f.AUDIO,e)}get gesturesDisabled(){return y(this,f.GESTURES_DISABLED)}set gesturesDisabled(e){k(this,f.GESTURES_DISABLED,e)}get keyboardControl(){return y(this,f.KEYBOARD_CONTROL)}set keyboardControl(e){k(this,f.KEYBOARD_CONTROL,e)}get noAutohide(){return y(this,f.NO_AUTOHIDE)}set noAutohide(e){k(this,f.NO_AUTOHIDE,e)}get autohideOverControls(){return y(this,f.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){k(this,f.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return y(this,f.USER_INACTIVE)}set userInteractive(e){k(this,f.USER_INACTIVE,e)}}Nt=new WeakMap,vi=new WeakMap,dt=new WeakMap,ct=new WeakMap,ut=new WeakMap,qa=new WeakMap,ht=new WeakMap,_i=new WeakMap,Ya=new WeakSet,qr=function(t){if(t.pointerType!=="mouse"&&t.timeStamp-x(this,vi)<250)return;ce(this,gi,za).call(this),clearTimeout(x(this,ct));const e=this.hasAttribute(f.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(t.target)||e)&&ce(this,mt,Ft).call(this)},Qa=new WeakSet,Yr=function(t){if(t.pointerType==="touch"){const e=!this.hasAttribute(f.USER_INACTIVE);[this,this.media].includes(t.target)&&e?ce(this,Ht,fi).call(this):ce(this,mt,Ft).call(this)}else t.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(e?.localName))&&ce(this,mt,Ft).call(this)},Ht=new WeakSet,fi=function(){if(x(this,ut)<0||this.hasAttribute(f.USER_INACTIVE))return;this.setAttribute(f.USER_INACTIVE,"");const t=new l.CustomEvent(Ke.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(t)},gi=new WeakSet,za=function(){if(!this.hasAttribute(f.USER_INACTIVE))return;this.removeAttribute(f.USER_INACTIVE);const t=new l.CustomEvent(Ke.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(t)},mt=new WeakSet,Ft=function(){ce(this,gi,za).call(this),clearTimeout(x(this,ct));const t=parseInt(this.autohide);t<0||de(this,ct,setTimeout(()=>{ce(this,Ht,fi).call(this)},t*1e3))},Ce=new WeakMap,bi=new WeakMap,Bt.shadowRootOptions={mode:"open"},Bt.getTemplateHTML=jo,l.customElements.get("media-container")||l.customElements.define("media-container",Bt);var rl=Bt,Za=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},qe=(t,e,i)=>(Za(t,e,"read from private field"),e.get(t)),Le=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Xa=(t,e,i,a)=>(Za(t,e,"write to private field"),e.set(t,i),i),Ye=(t,e,i)=>(Za(t,e,"access private method"),i),Ai,Wt,Qe,Ti,Ja,ja,zr,es,Zr,ts,Xr,is,Jr,as,jr;function nl(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(t)}
  `}function ol(t){return`
    <slot id="content"></slot>
  `}const Vt={OPEN:"open",ANCHOR:"anchor"};class ze extends l.HTMLElement{constructor(){super(),Le(this,Ti),Le(this,ja),Le(this,es),Le(this,ts),Le(this,is),Le(this,as),Le(this,Ai,!1),Le(this,Wt,null),Le(this,Qe,null)}static get observedAttributes(){return[Vt.OPEN,Vt.ANCHOR]}get open(){return y(this,Vt.OPEN)}set open(e){k(this,Vt.OPEN,e)}handleEvent(e){switch(e.type){case"invoke":Ye(this,ts,Xr).call(this,e);break;case"focusout":Ye(this,is,Jr).call(this,e);break;case"keydown":Ye(this,as,jr).call(this,e);break}}connectedCallback(){Ye(this,Ti,Ja).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,i,a){Ye(this,Ti,Ja).call(this),e===Vt.OPEN&&a!==i&&(this.open?Ye(this,ja,zr).call(this):Ye(this,es,Zr).call(this))}focus(){Xa(this,Wt,Wr());const e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||i)return;const a=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');a?.focus()}get keysUsed(){return["Escape","Tab"]}}Ai=new WeakMap,Wt=new WeakMap,Qe=new WeakMap,Ti=new WeakSet,Ja=function(){if(!qe(this,Ai)&&(Xa(this,Ai,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);const t=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(t),queueMicrotask(()=>{const{style:e}=H(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}},ja=new WeakSet,zr=function(){var t;(t=qe(this,Qe))==null||t.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})},es=new WeakSet,Zr=function(){var t;(t=qe(this,Qe))==null||t.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))},ts=new WeakSet,Xr=function(t){Xa(this,Qe,t.relatedTarget),lt(this,t.relatedTarget)||(this.open=!this.open)},is=new WeakSet,Jr=function(t){var e;lt(this,t.relatedTarget)||((e=qe(this,Wt))==null||e.focus(),qe(this,Qe)&&qe(this,Qe)!==t.relatedTarget&&this.open&&(this.open=!1))},as=new WeakSet,jr=function(t){var e,i,a,s,r;const{key:o,ctrlKey:d,altKey:c,metaKey:A}=t;d||c||A||this.keysUsed.includes(o)&&(t.preventDefault(),t.stopPropagation(),o==="Tab"?(t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(s=(a=this.nextElementSibling)==null?void 0:a.focus)==null||s.call(a),this.blur()):o==="Escape"&&((r=qe(this,Wt))==null||r.focus(),this.open=!1))},ze.shadowRootOptions={mode:"open"},ze.getTemplateHTML=nl,ze.getSlotTemplateHTML=ol,l.customElements.get("media-chrome-dialog")||l.customElements.define("media-chrome-dialog",ze);var ll=ze,dl=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Oe=(t,e,i)=>(dl(t,e,"read from private field"),i?i.call(t):e.get(t)),en=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},pt,Et;const Kt={HOTKEYS:"hotkeys"},cl=[{keys:[{key:" ",label:"Space"},{key:"k"}],description:"Toggle Playback"},{keys:[{key:"m"}],description:"Toggle mute"},{keys:[{key:"f"}],description:"Toggle fullscreen"},{keys:[{key:"c"}],description:"Toggle captions or subtitles, if available"},{keys:[{key:"p"}],description:"Toggle Picture in Picture"},{keys:[{key:"ArrowLeft",label:"\u2190"},{key:"j"}],description:"Seek back 10s"},{keys:[{key:"ArrowRight",label:"\u2192"},{key:"l"}],description:"Seek forward 10s"},{keys:[{key:"ArrowUp",label:"\u2191"}],description:"Turn volume up"},{keys:[{key:"ArrowDown",label:"\u2193"}],description:"Turn volume down"},{keys:[{key:"<",label:"< (SHIFT+,)"}],description:"Decrease playback rate"},{keys:[{key:">",label:"> (SHIFT+.)"}],description:"Increase playback rate"},{keys:[{key:"shift+/",label:"SHIFT+/"}],description:"Show keyboard shortcuts"}];function ss(t){return t===" "?"nospace":`no${t.toLowerCase()}`}function ul(t){const e=new Set(t?.split(/\s+/));return cl.map(({keys:i,description:a})=>({keys:i.filter(({key:s})=>!e.has(ss(s))),description:a})).filter(({keys:i})=>i.length)}function hl(t){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${tn(t[Kt.HOTKEYS])}
    </slot>
  `}function tn(t){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${ul(t).map(({keys:i,description:a})=>`
        <tr>
          <td>
            <div class="key-combo">${i.map(({key:r,label:o=r},d)=>d>0?`<span class="key-separator">or</span><span class="key">${o}</span>`:`<span class="key">${o}</span>`).join("")}</div>
          </td>
          <td class="description">${a}</td>
        </tr>
      `).join("")}</table>
  `}class rs extends ze{constructor(){super(...arguments),en(this,pt,e=>{var i;if(!this.open)return;const a=(i=this.shadowRoot)==null?void 0:i.querySelector("#content");if(!a)return;const s=e.composedPath(),r=s[0]===this||s.includes(this),o=s.includes(a);r&&!o&&(this.open=!1)}),en(this,Et,e=>{if(!this.open)return;const i=e.shiftKey&&(e.key==="/"||e.key==="?");(e.key==="Escape"||i)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,Kt.HOTKEYS]}get hotkeys(){var e;return(e=U(this,Kt.HOTKEYS))!=null?e:void 0}set hotkeys(e){C(this,Kt.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",Oe(this,pt)),document.addEventListener("keydown",Oe(this,Et)))}disconnectedCallback(){this.removeEventListener("click",Oe(this,pt)),document.removeEventListener("keydown",Oe(this,Et))}attributeChangedCallback(e,i,a){var s;if(super.attributeChangedCallback(e,i,a),e==="open")this.open?(this.addEventListener("click",Oe(this,pt)),document.addEventListener("keydown",Oe(this,Et))):(this.removeEventListener("click",Oe(this,pt)),document.removeEventListener("keydown",Oe(this,Et)));else if(e===Kt.HOTKEYS&&a!==i){const r=(s=this.shadowRoot)==null?void 0:s.querySelector("#content");r&&(r.innerHTML=tn(a))}}}pt=new WeakMap,Et=new WeakMap,rs.getSlotTemplateHTML=hl,l.customElements.get("media-keyboard-shortcuts-dialog")||l.customElements.define("media-keyboard-shortcuts-dialog",rs);var ml=rs,an=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},V=(t,e,i)=>(an(t,e,"read from private field"),i?i.call(t):e.get(t)),Gt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ii=(t,e,i,a)=>(an(t,e,"write to private field"),e.set(t,i),i),vt,_t,Si,Ze,we,Pe;class sn{constructor(e,i,{defaultValue:a}={defaultValue:void 0}){Gt(this,we),Gt(this,vt,void 0),Gt(this,_t,void 0),Gt(this,Si,void 0),Gt(this,Ze,new Set),Ii(this,vt,e),Ii(this,_t,i),Ii(this,Si,new Set(a))}[Symbol.iterator](){return V(this,we,Pe).values()}get length(){return V(this,we,Pe).size}get value(){var e;return(e=[...V(this,we,Pe)].join(" "))!=null?e:""}set value(e){var i;e!==this.value&&(Ii(this,Ze,new Set),this.add(...(i=e?.split(" "))!=null?i:[]))}toString(){return this.value}item(e){return[...V(this,we,Pe)][e]}values(){return V(this,we,Pe).values()}forEach(e,i){V(this,we,Pe).forEach(e,i)}add(...e){var i,a;e.forEach(s=>V(this,Ze).add(s)),!(this.value===""&&!((i=V(this,vt))!=null&&i.hasAttribute(`${V(this,_t)}`)))&&((a=V(this,vt))==null||a.setAttribute(`${V(this,_t)}`,`${this.value}`))}remove(...e){var i;e.forEach(a=>V(this,Ze).delete(a)),(i=V(this,vt))==null||i.setAttribute(`${V(this,_t)}`,`${this.value}`)}contains(e){return V(this,we,Pe).has(e)}toggle(e,i){return typeof i<"u"?i?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,i){return this.remove(e),this.add(i),e===i}}vt=new WeakMap,_t=new WeakMap,Si=new WeakMap,Ze=new WeakMap,we=new WeakSet,Pe=function(){return V(this,Ze).size?V(this,Ze):V(this,Si)};const pl=(t="")=>t.split(/\s+/),rn=(t="")=>{const[e,i,a]=t.split(":"),s=a!==void 0?decodeURIComponent(a):void 0;return{kind:e==="cc"?re.CAPTIONS:re.SUBTITLES,language:i,label:s}},nn=(t="",e={})=>pl(t).map(i=>{const a=rn(i);return{...e,...a}}),on=t=>t?Array.isArray(t)?t.map(e=>typeof e=="string"?rn(e):e):typeof t=="string"?nn(t):[t]:[],El=({kind:t,label:e,language:i}={kind:"subtitles"})=>`${t==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(e??"")}`,ns=(t=[])=>Array.prototype.map.call(t,El).join(" "),vl=(t,e)=>i=>i[t]===e,ln=t=>{const e=Object.entries(t).map(([i,a])=>vl(i,a));return i=>e.every(a=>a(i))},qt=(t,e=[],i=[])=>{const a=on(i).map(ln),s=r=>a.some(o=>o(r));Array.from(e).filter(s).forEach(r=>{r.mode=t})},yi=(t,e=()=>!0)=>{if(!t?.textTracks)return[];const i=typeof e=="function"?e:ln(e);return Array.from(t.textTracks).filter(i)},_l=t=>{var e;return!!((e=t.mediaSubtitlesShowing)!=null&&e.length)||t.hasAttribute(n.MEDIA_SUBTITLES_SHOWING)},fl=t=>{var e;const{media:i,fullscreenElement:a}=t;try{const s=a&&"requestFullscreen"in a?"requestFullscreen":a&&"webkitRequestFullScreen"in a?"webkitRequestFullScreen":void 0;if(s){const r=(e=a[s])==null?void 0:e.call(a);if(r instanceof Promise)return r.catch(()=>{})}else i?.webkitEnterFullscreen?i.webkitEnterFullscreen():i?.requestFullscreen&&i.requestFullscreen()}catch(s){console.error(s)}},dn="exitFullscreen"in z?"exitFullscreen":"webkitExitFullscreen"in z?"webkitExitFullscreen":"webkitCancelFullScreen"in z?"webkitCancelFullScreen":void 0,gl=t=>{var e;const{documentElement:i}=t;if(dn){const a=(e=i?.[dn])==null?void 0:e.call(i);if(a instanceof Promise)return a.catch(()=>{})}},Yt="fullscreenElement"in z?"fullscreenElement":"webkitFullscreenElement"in z?"webkitFullscreenElement":void 0,bl=t=>{const{documentElement:e,media:i}=t,a=e?.[Yt];return!a&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===Sr.FULLSCREEN?i:a},Al=t=>{var e;const{media:i,documentElement:a,fullscreenElement:s=i}=t;if(!i||!a)return!1;const r=bl(t);if(!r)return!1;if(r===s||r===i)return!0;if(r.localName.includes("-")){let o=r.shadowRoot;if(!(Yt in o))return lt(r,s);for(;o?.[Yt];){if(o[Yt]===s)return!0;o=(e=o[Yt])==null?void 0:e.shadowRoot}}return!1},Tl="fullscreenEnabled"in z?"fullscreenEnabled":"webkitFullscreenEnabled"in z?"webkitFullscreenEnabled":void 0,Il=t=>{const{documentElement:e,media:i}=t;return!!e?.[Tl]||i&&"webkitSupportsFullscreen"in i};let ki;const os=()=>{var t,e;return ki||(ki=(e=(t=z)==null?void 0:t.createElement)==null?void 0:e.call(t,"video"),ki)},Sl=async(t=os())=>{if(!t)return!1;const e=t.volume;t.volume=e/2+.1;const i=new AbortController,a=await Promise.race([yl(t,i.signal),kl(t,e)]);return i.abort(),a},yl=(t,e)=>new Promise(i=>{t.addEventListener("volumechange",()=>i(!0),{signal:e})}),kl=async(t,e)=>{for(let i=0;i<10;i++){if(t.volume===e)return!1;await yr(10)}return t.volume!==e},Ml=/.*Version\/.*Safari\/.*/.test(l.navigator.userAgent),cn=(t=os())=>l.matchMedia("(display-mode: standalone)").matches&&Ml?!1:typeof t?.requestPictureInPicture=="function",un=(t=os())=>Il({documentElement:z,media:t}),Ll=un(),wl=cn(),Rl=!!l.WebKitPlaybackTargetAvailabilityEvent,Dl=!!l.chrome,Mi=t=>yi(t.media,e=>[re.SUBTITLES,re.CAPTIONS].includes(e.kind)).sort((e,i)=>e.kind>=i.kind?1:-1),hn=t=>yi(t.media,e=>e.mode===Ge.SHOWING&&[re.SUBTITLES,re.CAPTIONS].includes(e.kind)),mn=(t,e)=>{const i=Mi(t),a=hn(t),s=!!a.length;if(i.length){if(e===!1||s&&e!==!0)qt(Ge.DISABLED,i,a);else if(e===!0||!s&&e!==!1){let r=i[0];const{options:o}=t;if(!o?.noSubtitlesLangPref){const I=l.localStorage.getItem("media-chrome-pref-subtitles-lang"),b=I?[I,...l.navigator.languages]:l.navigator.languages,_=i.filter(m=>b.some(g=>m.language.toLowerCase().startsWith(g.split("-")[0]))).sort((m,g)=>{const v=b.findIndex(T=>m.language.toLowerCase().startsWith(T.split("-")[0])),S=b.findIndex(T=>g.language.toLowerCase().startsWith(T.split("-")[0]));return v-S});_[0]&&(r=_[0])}const{language:d,label:c,kind:A}=r;qt(Ge.DISABLED,i,a),qt(Ge.SHOWING,i,[{language:d,label:c,kind:A}])}}},ls=(t,e)=>t===e?!0:t==null||e==null||typeof t!=typeof e?!1:typeof t=="number"&&Number.isNaN(t)&&Number.isNaN(e)?!0:typeof t!="object"?!1:Array.isArray(t)?Cl(t,e):Object.entries(t).every(([i,a])=>i in e&&ls(a,e[i])),Cl=(t,e)=>{const i=Array.isArray(t),a=Array.isArray(e);return i!==a?!1:i||a?t.length!==e.length?!1:t.every((s,r)=>ls(s,e[r])):!0},Ol=Object.values(ne);let Li;const Pl=Sl().then(t=>(Li=t,Li)),Ul=async(...t)=>{await Promise.all(t.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof l.HTMLElement))return;const i=e.localName;if(!i.includes("-"))return;const a=l.customElements.get(i);a&&e instanceof a||(await l.customElements.whenDefined(i),l.customElements.upgrade(e))}))},xl=new l.DOMParser,$l=t=>t&&(xl.parseFromString(t,"text/html").body.textContent||t),Qt={mediaError:{get(t,e){const{media:i}=t;if(e?.type!=="playing")return i?.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(t,e){var i;const{media:a}=t;if(e?.type!=="playing")return(i=a?.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(t,e){var i,a;const{media:s}=t;if(e?.type!=="playing")return(a=(i=s?.error)==null?void 0:i.message)!=null?a:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(t){var e;const{media:i}=t;return(e=i?.videoWidth)!=null?e:0},mediaEvents:["resize"]},mediaHeight:{get(t){var e;const{media:i}=t;return(e=i?.videoHeight)!=null?e:0},mediaEvents:["resize"]},mediaPaused:{get(t){var e;const{media:i}=t;return(e=i?.paused)!=null?e:!0},set(t,e){var i;const{media:a}=e;a&&(t?a.pause():(i=a.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(t,e){const{media:i}=t;return i?e?e.type==="playing":!i.paused:!1},mediaEvents:["playing","emptied"]},mediaHasSeeked:{get(t,e){const{media:i}=t;return i?e?e.type==="seeking":!!i.seeking:!1},mediaEvents:["seeking","emptied"]},mediaEnded:{get(t){var e;const{media:i}=t;return(e=i?.ended)!=null?e:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(t){var e;const{media:i}=t;return(e=i?.playbackRate)!=null?e:1},set(t,e){const{media:i}=e;i&&Number.isFinite(+t)&&(i.playbackRate=+t)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(t){var e;const{media:i}=t;return(e=i?.muted)!=null?e:!1},set(t,e){const{media:i,options:{noMutedPref:a}={}}=e;if(i){i.muted=t;try{const s=l.localStorage.getItem("media-chrome-pref-muted")!==null,r=i.hasAttribute("muted");if(a){s&&l.localStorage.removeItem("media-chrome-pref-muted");return}if(r&&!s)return;l.localStorage.setItem("media-chrome-pref-muted",t?"true":"false")}catch(s){console.debug("Error setting muted pref",s)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{const{options:{noMutedPref:i}}=e,{media:a}=e;if(!(!a||a.muted||i))try{const s=l.localStorage.getItem("media-chrome-pref-muted")==="true";Qt.mediaMuted.set(s,e),t(s)}catch(s){console.debug("Error getting muted pref",s)}}]},mediaLoop:{get(t){const{media:e}=t;return e?.loop},set(t,e){const{media:i}=e;i&&(i.loop=t)},mediaEvents:["medialooprequest"]},mediaVolume:{get(t){var e;const{media:i}=t;return(e=i?.volume)!=null?e:1},set(t,e){const{media:i,options:{noVolumePref:a}={}}=e;if(i){try{t==null?l.localStorage.removeItem("media-chrome-pref-volume"):!i.hasAttribute("muted")&&!a&&l.localStorage.setItem("media-chrome-pref-volume",t.toString())}catch(s){console.debug("Error setting volume pref",s)}Number.isFinite(+t)&&(i.volume=+t)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{const{options:{noVolumePref:i}}=e;if(!i)try{const{media:a}=e;if(!a)return;const s=l.localStorage.getItem("media-chrome-pref-volume");if(s==null)return;Qt.mediaVolume.set(+s,e),t(+s)}catch(a){console.debug("Error getting volume pref",a)}}]},mediaVolumeLevel:{get(t){const{media:e}=t;return typeof e?.volume>"u"?"high":e.muted||e.volume===0?"off":e.volume<.5?"low":e.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(t){var e;const{media:i}=t;return(e=i?.currentTime)!=null?e:0},set(t,e){const{media:i}=e;!i||!Ba(t)||(i.currentTime=t)},mediaEvents:["timeupdate","loadedmetadata","seeking"]},mediaDuration:{get(t){const{media:e,options:{defaultDuration:i}={}}=t;return i&&(!e||!e.duration||Number.isNaN(e.duration)||!Number.isFinite(e.duration))?i:Number.isFinite(e?.duration)?e.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(t){const{media:e}=t;return e?.readyState<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(t){var e;const{media:i}=t;if(!((e=i?.seekable)!=null&&e.length))return;const a=i.seekable.start(0),s=i.seekable.end(i.seekable.length-1);if(!(!a&&!s))return[Number(a.toFixed(3)),Number(s.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(t){var e;const{media:i}=t,a=(e=i?.buffered)!=null?e:[];return Array.from(a).map((s,r)=>[Number(a.start(r).toFixed(3)),Number(a.end(r).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(t){const{media:e,options:{defaultStreamType:i}={}}=t,a=[ne.LIVE,ne.ON_DEMAND].includes(i)?i:void 0;if(!e)return a;const{streamType:s}=e;if(Ol.includes(s))return s===ne.UNKNOWN?a:s;const r=e.duration;return r===1/0?ne.LIVE:Number.isFinite(r)?ne.ON_DEMAND:a},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(t){const{media:e}=t;if(!e)return Number.NaN;const{targetLiveWindow:i}=e,a=Qt.mediaStreamType.get(t);return(i==null||Number.isNaN(i))&&a===ne.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(t){const{media:e,options:{liveEdgeOffset:i=10}={}}=t;if(!e)return!1;if(typeof e.liveEdgeStart=="number")return Number.isNaN(e.liveEdgeStart)?!1:e.currentTime>=e.liveEdgeStart;if(!(Qt.mediaStreamType.get(t)===ne.LIVE))return!1;const s=e.seekable;if(!s)return!0;if(!s.length)return!1;const r=s.end(s.length-1)-i;return e.currentTime>=r},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(t){return Mi(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(t){return hn(t).map(({kind:e,label:i,language:a})=>({kind:e,label:i,language:a}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i,a;const{media:s,options:r}=e;if(!s)return;const o=d=>{var c;!r.defaultSubtitles||d&&![re.CAPTIONS,re.SUBTITLES].includes((c=d?.track)==null?void 0:c.kind)||mn(e,!0)};return s.addEventListener("loadstart",o),(i=s.textTracks)==null||i.addEventListener("addtrack",o),(a=s.textTracks)==null||a.addEventListener("removetrack",o),()=>{var d,c;s.removeEventListener("loadstart",o),(d=s.textTracks)==null||d.removeEventListener("addtrack",o),(c=s.textTracks)==null||c.removeEventListener("removetrack",o)}}]},mediaChaptersCues:{get(t){var e;const{media:i}=t;if(!i)return[];const[a]=yi(i,{kind:re.CHAPTERS});return Array.from((e=a?.cues)!=null?e:[]).map(({text:s,startTime:r,endTime:o})=>({text:$l(s),startTime:r,endTime:o}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;if(!a)return;const s=a.querySelector('track[kind="chapters"][default][src]'),r=(i=a.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return s?.addEventListener("load",t),r?.addEventListener("load",t),()=>{s?.removeEventListener("load",t),r?.removeEventListener("load",t)}}]},mediaIsPip:{get(t){var e,i;const{media:a,documentElement:s}=t;if(!a||!s||!s.pictureInPictureElement)return!1;if(s.pictureInPictureElement===a)return!0;if(s.pictureInPictureElement instanceof HTMLMediaElement)return(e=a.localName)!=null&&e.includes("-")?lt(a,s.pictureInPictureElement):!1;if(s.pictureInPictureElement.localName.includes("-")){let r=s.pictureInPictureElement.shadowRoot;for(;r?.pictureInPictureElement;){if(r.pictureInPictureElement===a)return!0;r=(i=r.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(t,e){const{media:i}=e;if(i)if(t){if(!z.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}const a=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(s=>{if(s.code===11){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(i.readyState===0&&i.preload==="none"){const r=()=>{i.removeEventListener("loadedmetadata",o),i.preload="none"},o=()=>{i.requestPictureInPicture().catch(a),r()};i.addEventListener("loadedmetadata",o),i.preload="metadata",setTimeout(()=>{i.readyState===0&&a(),r()},1e3)}else throw s}else throw s})}else z.pictureInPictureElement&&z.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(t){var e;const{media:i}=t;return[...(e=i?.videoRenditions)!=null?e:[]].map(a=>({...a}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(t){var e,i,a;const{media:s}=t;return(a=(i=s?.videoRenditions)==null?void 0:i[(e=s.videoRenditions)==null?void 0:e.selectedIndex])==null?void 0:a.id},set(t,e){const{media:i}=e;if(!i?.videoRenditions){console.warn("MediaController: Rendition selection not supported by this media.");return}const a=t,s=Array.prototype.findIndex.call(i.videoRenditions,r=>r.id==a);i.videoRenditions.selectedIndex!=s&&(i.videoRenditions.selectedIndex=s)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(t){var e;const{media:i}=t;return[...(e=i?.audioTracks)!=null?e:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(t){var e,i;const{media:a}=t;return(i=[...(e=a?.audioTracks)!=null?e:[]].find(s=>s.enabled))==null?void 0:i.id},set(t,e){const{media:i}=e;if(!i?.audioTracks){console.warn("MediaChrome: Audio track selection not supported by this media.");return}const a=t;for(const s of i.audioTracks)s.enabled=a==s.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(t){return Al(t)},set(t,e,i){var a,s;t?(fl(e),i.detail&&!((a=e.media)!=null&&a.inert)&&((s=e.media)==null||s.focus())):gl(e)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(t){var e;const{media:i}=t;return!i?.remote||((e=i.remote)==null?void 0:e.state)==="disconnected"?!1:i.remote.state==="connected"},set(t,e){var i,a;const{media:s}=e;if(s&&!(t&&((i=s.remote)==null?void 0:i.state)!=="disconnected")&&!(!t&&((a=s.remote)==null?void 0:a.state)!=="connected")){if(typeof s.remote.prompt!="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}s.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(t,e){const{media:i}=e;if(i){if(!(i.webkitShowPlaybackTargetPicker&&l.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(t){const{media:e}=t;if(!Ll||!un(e))return X.UNSUPPORTED}},mediaPipUnavailable:{get(t){const{media:e}=t;if(!wl||!cn(e))return X.UNSUPPORTED;if(e?.disablePictureInPicture)return X.UNAVAILABLE}},mediaVolumeUnavailable:{get(t){const{media:e}=t;if(Li===!1||e?.volume==null)return X.UNSUPPORTED},stateOwnersUpdateHandlers:[t=>{Li==null&&Pl.then(e=>t(e?void 0:X.UNSUPPORTED))}]},mediaCastUnavailable:{get(t,{availability:e="not-available"}={}){var i;const{media:a}=t;if(!Dl||!((i=a?.remote)!=null&&i.state))return X.UNSUPPORTED;if(!(e==null||e==="available"))return X.UNAVAILABLE},stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(r=>{t({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var r;(r=a?.remote)==null||r.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaAirplayUnavailable:{get(t,e){if(!Rl)return X.UNSUPPORTED;if(e?.availability==="not-available")return X.UNAVAILABLE},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(t,e)=>{var i;const{media:a}=e;return a?(a.disableRemotePlayback||a.hasAttribute("disableremoteplayback")||(i=a?.remote)==null||i.watchAvailability(r=>{t({availability:r?"available":"not-available"})}).catch(r=>{r.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var r;(r=a?.remote)==null||r.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaRenditionUnavailable:{get(t){var e;const{media:i}=t;if(!i?.videoRenditions)return X.UNSUPPORTED;if(!((e=i.videoRenditions)!=null&&e.length))return X.UNAVAILABLE},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(t){var e,i;const{media:a}=t;if(!a?.audioTracks)return X.UNSUPPORTED;if(((i=(e=a.audioTracks)==null?void 0:e.length)!=null?i:0)<=1)return X.UNAVAILABLE},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(t){const{options:{mediaLang:e}={}}=t;return e??"en"}}},Nl={[h.MEDIA_PREVIEW_REQUEST](t,e,{detail:i}){var a,s,r;const{media:o}=e,d=i??void 0;let c,A;if(o&&d!=null){const[m]=yi(o,{kind:re.METADATA,label:"thumbnails"}),g=Array.prototype.find.call((a=m?.cues)!=null?a:[],(v,S,T)=>S===0?v.endTime>d:S===T.length-1?v.startTime<=d:v.startTime<=d&&v.endTime>d);if(g){const v=/'^(?:[a-z]+:)?\/\//i.test(g.text)||(s=o?.querySelector('track[label="thumbnails"]'))==null?void 0:s.src,S=new URL(g.text,v);A=new URLSearchParams(S.hash).get("#xywh").split(",").map(Q=>+Q),c=S.href}}const I=t.mediaDuration.get(e);let _=(r=t.mediaChaptersCues.get(e).find((m,g,v)=>g===v.length-1&&I===m.endTime?m.startTime<=d&&m.endTime>=d:m.startTime<=d&&m.endTime>d))==null?void 0:r.text;return i!=null&&_==null&&(_=""),{mediaPreviewTime:d,mediaPreviewImage:c,mediaPreviewCoords:A,mediaPreviewChapter:_}},[h.MEDIA_PAUSE_REQUEST](t,e){t["mediaPaused"].set(!0,e)},[h.MEDIA_PLAY_REQUEST](t,e){var i,a,s,r;const o="mediaPaused",c=t.mediaStreamType.get(e)===ne.LIVE,A=!((i=e.options)!=null&&i.noAutoSeekToLive),I=t.mediaTargetLiveWindow.get(e)>0;if(c&&A&&!I){const b=(a=t.mediaSeekable.get(e))==null?void 0:a[1];if(b){const _=(r=(s=e.options)==null?void 0:s.seekToLiveOffset)!=null?r:0,m=b-_;t.mediaCurrentTime.set(m,e)}}t[o].set(!1,e)},[h.MEDIA_PLAYBACK_RATE_REQUEST](t,e,{detail:i}){const a="mediaPlaybackRate",s=i;t[a].set(s,e)},[h.MEDIA_MUTE_REQUEST](t,e){t["mediaMuted"].set(!0,e)},[h.MEDIA_UNMUTE_REQUEST](t,e){const i="mediaMuted";t.mediaVolume.get(e)||t.mediaVolume.set(.25,e),t[i].set(!1,e)},[h.MEDIA_LOOP_REQUEST](t,e,{detail:i}){const a="mediaLoop",s=!!i;return t[a].set(s,e),{mediaLoop:s}},[h.MEDIA_VOLUME_REQUEST](t,e,{detail:i}){const a="mediaVolume",s=i;s&&t.mediaMuted.get(e)&&t.mediaMuted.set(!1,e),t[a].set(s,e)},[h.MEDIA_SEEK_REQUEST](t,e,{detail:i}){const a="mediaCurrentTime",s=i;t[a].set(s,e)},[h.MEDIA_SEEK_TO_LIVE_REQUEST](t,e){var i,a,s;const r="mediaCurrentTime",o=(i=t.mediaSeekable.get(e))==null?void 0:i[1];if(Number.isNaN(Number(o)))return;const d=(s=(a=e.options)==null?void 0:a.seekToLiveOffset)!=null?s:0,c=o-d;t[r].set(c,e)},[h.MEDIA_SHOW_SUBTITLES_REQUEST](t,e,{detail:i}){var a;const{options:s}=e,r=Mi(e),o=on(i),d=(a=o[0])==null?void 0:a.language;d&&!s.noSubtitlesLangPref&&l.localStorage.setItem("media-chrome-pref-subtitles-lang",d),qt(Ge.SHOWING,r,o)},[h.MEDIA_DISABLE_SUBTITLES_REQUEST](t,e,{detail:i}){const a=Mi(e),s=i??[];qt(Ge.DISABLED,a,s)},[h.MEDIA_TOGGLE_SUBTITLES_REQUEST](t,e,{detail:i}){mn(e,i)},[h.MEDIA_RENDITION_REQUEST](t,e,{detail:i}){const a="mediaRenditionSelected",s=i;t[a].set(s,e)},[h.MEDIA_AUDIO_TRACK_REQUEST](t,e,{detail:i}){const a="mediaAudioTrackEnabled",s=i;t[a].set(s,e)},[h.MEDIA_ENTER_PIP_REQUEST](t,e){const i="mediaIsPip";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[h.MEDIA_EXIT_PIP_REQUEST](t,e){t["mediaIsPip"].set(!1,e)},[h.MEDIA_ENTER_FULLSCREEN_REQUEST](t,e,i){const a="mediaIsFullscreen";t.mediaIsPip.get(e)&&t.mediaIsPip.set(!1,e),t[a].set(!0,e,i)},[h.MEDIA_EXIT_FULLSCREEN_REQUEST](t,e){t["mediaIsFullscreen"].set(!1,e)},[h.MEDIA_ENTER_CAST_REQUEST](t,e){const i="mediaIsCasting";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[h.MEDIA_EXIT_CAST_REQUEST](t,e){t["mediaIsCasting"].set(!1,e)},[h.MEDIA_AIRPLAY_REQUEST](t,e){t["mediaIsAirplaying"].set(!0,e)}},Hl=({media:t,fullscreenElement:e,documentElement:i,stateMediator:a=Qt,requestMap:s=Nl,options:r={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{const d=[],c={options:{...r}};let A=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0});const I=v=>{v!=null&&(ls(v,A)||(A=Object.freeze({...A,...v}),d.forEach(S=>S(A))))},b=()=>{const v=Object.entries(a).reduce((S,[T,{get:Q}])=>(S[T]=Q(c),S),{});I(v)},_={};let m;const g=async(v,S)=>{var T,Q,Dt,Ct,at,ye,ke,Ot,Ve,Zs,Xs,Js,js,er,tr,ir;const go=!!m;if(m={...c,...m??{},...v},go)return;await Ul(...Object.values(v));const st=d.length>0&&S===0&&o,ar=c.media!==m.media,sr=((T=c.media)==null?void 0:T.textTracks)!==((Q=m.media)==null?void 0:Q.textTracks),rr=((Dt=c.media)==null?void 0:Dt.videoRenditions)!==((Ct=m.media)==null?void 0:Ct.videoRenditions),nr=((at=c.media)==null?void 0:at.audioTracks)!==((ye=m.media)==null?void 0:ye.audioTracks),or=((ke=c.media)==null?void 0:ke.remote)!==((Ot=m.media)==null?void 0:Ot.remote),lr=c.documentElement!==m.documentElement,dr=!!c.media&&(ar||st),cr=!!((Ve=c.media)!=null&&Ve.textTracks)&&(sr||st),ur=!!((Zs=c.media)!=null&&Zs.videoRenditions)&&(rr||st),hr=!!((Xs=c.media)!=null&&Xs.audioTracks)&&(nr||st),mr=!!((Js=c.media)!=null&&Js.remote)&&(or||st),pr=!!c.documentElement&&(lr||st),Ha=dr||cr||ur||hr||mr||pr,rt=d.length===0&&S===1&&o,Er=!!m.media&&(ar||rt),vr=!!((js=m.media)!=null&&js.textTracks)&&(sr||rt),_r=!!((er=m.media)!=null&&er.videoRenditions)&&(rr||rt),fr=!!((tr=m.media)!=null&&tr.audioTracks)&&(nr||rt),gr=!!((ir=m.media)!=null&&ir.remote)&&(or||rt),br=!!m.documentElement&&(lr||rt),Ar=Er||vr||_r||fr||gr||br;if(!(Ha||Ar)){Object.entries(m).forEach(([w,Pt])=>{c[w]=Pt}),b(),m=void 0;return}Object.entries(a).forEach(([w,{get:Pt,mediaEvents:bo=[],textTracksEvents:Ao=[],videoRenditionsEvents:To=[],audioTracksEvents:Io=[],remoteEvents:So=[],rootEvents:yo=[],stateOwnersUpdateHandlers:ko=[]}])=>{_[w]||(_[w]={});const J=D=>{const $=Pt(c,D);I({[w]:$})};let B;B=_[w].mediaEvents,bo.forEach(D=>{B&&dr&&(c.media.removeEventListener(D,B),_[w].mediaEvents=void 0),Er&&(m.media.addEventListener(D,J),_[w].mediaEvents=J)}),B=_[w].textTracksEvents,Ao.forEach(D=>{var $,se;B&&cr&&(($=c.media.textTracks)==null||$.removeEventListener(D,B),_[w].textTracksEvents=void 0),vr&&((se=m.media.textTracks)==null||se.addEventListener(D,J),_[w].textTracksEvents=J)}),B=_[w].videoRenditionsEvents,To.forEach(D=>{var $,se;B&&ur&&(($=c.media.videoRenditions)==null||$.removeEventListener(D,B),_[w].videoRenditionsEvents=void 0),_r&&((se=m.media.videoRenditions)==null||se.addEventListener(D,J),_[w].videoRenditionsEvents=J)}),B=_[w].audioTracksEvents,Io.forEach(D=>{var $,se;B&&hr&&(($=c.media.audioTracks)==null||$.removeEventListener(D,B),_[w].audioTracksEvents=void 0),fr&&((se=m.media.audioTracks)==null||se.addEventListener(D,J),_[w].audioTracksEvents=J)}),B=_[w].remoteEvents,So.forEach(D=>{var $,se;B&&mr&&(($=c.media.remote)==null||$.removeEventListener(D,B),_[w].remoteEvents=void 0),gr&&((se=m.media.remote)==null||se.addEventListener(D,J),_[w].remoteEvents=J)}),B=_[w].rootEvents,yo.forEach(D=>{B&&pr&&(c.documentElement.removeEventListener(D,B),_[w].rootEvents=void 0),br&&(m.documentElement.addEventListener(D,J),_[w].rootEvents=J)});const hi=_[w].stateOwnersUpdateHandlers;if(hi&&Ha&&(Array.isArray(hi)?hi:[hi]).forEach($=>{typeof $=="function"&&$()}),Ar){const D=ko.map($=>$(J,m)).filter($=>typeof $=="function");_[w].stateOwnersUpdateHandlers=D.length===1?D[0]:D}else Ha&&(_[w].stateOwnersUpdateHandlers=void 0)}),Object.entries(m).forEach(([w,Pt])=>{c[w]=Pt}),b(),m=void 0};return g({media:t,fullscreenElement:e,documentElement:i,options:r}),{dispatch(v){const{type:S,detail:T}=v;if(s[S]&&A.mediaErrorCode==null){I(s[S](a,c,v));return}S==="mediaelementchangerequest"?g({media:T}):S==="fullscreenelementchangerequest"?g({fullscreenElement:T}):S==="documentelementchangerequest"?g({documentElement:T}):S==="optionschangerequest"&&(Object.entries(T??{}).forEach(([Q,Dt])=>{c.options[Q]=Dt}),b())},getState(){return A},subscribe(v){return g({},d.length+1),d.push(v),v(A),()=>{const S=d.indexOf(v);S>=0&&(g({},d.length-1),d.splice(S,1))}}}};var ds=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},E=(t,e,i)=>(ds(t,e,"read from private field"),i?i.call(t):e.get(t)),j=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ue=(t,e,i,a)=>(ds(t,e,"write to private field"),e.set(t,i),i),Ue=(t,e,i)=>(ds(t,e,"access private method"),i),Re,zt,M,ee,Zt,Ee,wi,Xt,Ri,cs,Xe,Di,us,Jt,Ci,hs,pn;const En=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],vn=10,_n=.025,fn=.25,Fl=.25,Bl=2,u={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"};class gn extends Bt{constructor(){super(),j(this,Ri),j(this,Di),j(this,Jt),j(this,hs),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,j(this,Re,new sn(this,u.HOTKEYS)),j(this,zt,void 0),j(this,M,void 0),j(this,ee,null),j(this,Zt,void 0),j(this,Ee,void 0),j(this,wi,i=>{var a;(a=E(this,M))==null||a.dispatch(i)}),j(this,Xt,void 0),j(this,Xe,i=>{const{key:a,shiftKey:s}=i;if(!(s&&(a==="/"||a==="?")||En.includes(a))){this.removeEventListener("keyup",E(this,Xe));return}this.keyboardShortcutHandler(i)}),this.associateElement(this);let e={};ue(this,Zt,i=>{Object.entries(i).forEach(([a,s])=>{if(a in e&&e[a]===s)return;this.propagateMediaState(a,s);const r=a.toLowerCase(),o=new l.CustomEvent(Ir[r],{composed:!0,detail:s});this.dispatchEvent(o)}),e=i})}static get observedAttributes(){return super.observedAttributes.concat(u.NO_HOTKEYS,u.HOTKEYS,u.DEFAULT_STREAM_TYPE,u.DEFAULT_SUBTITLES,u.DEFAULT_DURATION,u.NO_MUTED_PREF,u.NO_VOLUME_PREF,u.LANG,u.LOOP,u.LIVE_EDGE_OFFSET,u.SEEK_TO_LIVE_OFFSET,u.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return E(this,M)}set mediaStore(e){var i,a;if(E(this,M)&&((i=E(this,Ee))==null||i.call(this),ue(this,Ee,void 0)),ue(this,M,e),!E(this,M)&&!this.hasAttribute(u.NO_DEFAULT_STORE)){Ue(this,Ri,cs).call(this);return}ue(this,Ee,(a=E(this,M))==null?void 0:a.subscribe(E(this,Zt)))}get fullscreenElement(){var e;return(e=E(this,zt))!=null?e:this}set fullscreenElement(e){var i;this.hasAttribute(u.FULLSCREEN_ELEMENT)&&this.removeAttribute(u.FULLSCREEN_ELEMENT),ue(this,zt,e),(i=E(this,M))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return y(this,u.DEFAULT_SUBTITLES)}set defaultSubtitles(e){k(this,u.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return U(this,u.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){C(this,u.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return P(this,u.DEFAULT_DURATION)}set defaultDuration(e){W(this,u.DEFAULT_DURATION,e)}get noHotkeys(){return y(this,u.NO_HOTKEYS)}set noHotkeys(e){k(this,u.NO_HOTKEYS,e)}get keysUsed(){return U(this,u.KEYS_USED)}set keysUsed(e){C(this,u.KEYS_USED,e)}get liveEdgeOffset(){return P(this,u.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){W(this,u.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return y(this,u.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){k(this,u.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return y(this,u.NO_VOLUME_PREF)}set noVolumePref(e){k(this,u.NO_VOLUME_PREF,e)}get noMutedPref(){return y(this,u.NO_MUTED_PREF)}set noMutedPref(e){k(this,u.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return y(this,u.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){k(this,u.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return y(this,u.NO_DEFAULT_STORE)}set noDefaultStore(e){k(this,u.NO_DEFAULT_STORE,e)}get resolvedLang(){return Fo()}attributeChangedCallback(e,i,a){var s,r,o,d,c,A,I,b,_,m,g,v;if(super.attributeChangedCallback(e,i,a),e===u.NO_HOTKEYS)a!==i&&a===""?(this.hasAttribute(u.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):a!==i&&a===null&&this.enableHotkeys(),Ue(this,Jt,Ci).call(this);else if(e===u.HOTKEYS)E(this,Re).value=a,Ue(this,Jt,Ci).call(this);else if(e===u.DEFAULT_SUBTITLES&&a!==i)(s=E(this,M))==null||s.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES)}});else if(e===u.DEFAULT_STREAM_TYPE)(o=E(this,M))==null||o.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(r=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?r:void 0}});else if(e===u.LIVE_EDGE_OFFSET&&a!==i)(d=E(this,M))==null||d.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.SEEK_TO_LIVE_OFFSET&&a!==i)(c=E(this,M))==null||c.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.NO_AUTO_SEEK_TO_LIVE)(A=E(this,M))==null||A.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE)}});else if(e===u.FULLSCREEN_ELEMENT){const S=a?(I=this.getRootNode())==null?void 0:I.getElementById(a):void 0;ue(this,zt,S),(b=E(this,M))==null||b.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===u.LANG&&a!==i?(No(a),(_=E(this,M))==null||_.dispatch({type:"optionschangerequest",detail:{mediaLang:a}})):e===u.LOOP&&a!==i?(m=E(this,M))==null||m.dispatch({type:h.MEDIA_LOOP_REQUEST,detail:a!=null}):e===u.NO_VOLUME_PREF&&a!==i?(g=E(this,M))==null||g.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF)}}):e===u.NO_MUTED_PREF&&a!==i&&((v=E(this,M))==null||v.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(u.NO_MUTED_PREF)}}))}connectedCallback(){var e,i,a;this.associateElement(this),!E(this,M)&&!this.hasAttribute(u.NO_DEFAULT_STORE)&&Ue(this,Ri,cs).call(this),(e=E(this,M))==null||e.dispatch({type:"documentelementchangerequest",detail:z}),(i=E(this,M))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),E(this,M)&&!E(this,Ee)&&ue(this,Ee,(a=E(this,M))==null?void 0:a.subscribe(E(this,Zt))),E(this,Xt)!==void 0&&E(this,M)&&this.media&&setTimeout(()=>{var s,r,o;(r=(s=this.media)==null?void 0:s.textTracks)!=null&&r.length&&((o=E(this,M))==null||o.dispatch({type:h.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:E(this,Xt)}))},0),this.hasAttribute(u.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,i,a,s,r,o;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),E(this,M)){const d=E(this,M).getState();ue(this,Xt,!!((i=d.mediaSubtitlesShowing)!=null&&i.length)),(a=E(this,M))==null||a.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),(s=E(this,M))==null||s.dispatch({type:"documentelementchangerequest",detail:void 0}),(r=E(this,M))==null||r.dispatch({type:h.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}E(this,Ee)&&((o=E(this,Ee))==null||o.call(this),ue(this,Ee,void 0)),this.unassociateElement(this),E(this,ee)&&(E(this,ee).remove(),ue(this,ee,null))}mediaSetCallback(e){var i;super.mediaSetCallback(e),(i=E(this,M))==null||i.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var i;super.mediaUnsetCallback(e),(i=E(this,M))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,i){In(this.mediaStateReceivers,e,i)}associateElement(e){if(!e)return;const{associatedElementSubscriptions:i}=this;if(i.has(e))return;const a=this.registerMediaStateReceiver.bind(this),s=this.unregisterMediaStateReceiver.bind(this),r=Yl(e,a,s);Object.values(h).forEach(o=>{e.addEventListener(o,E(this,wi))}),i.set(e,r)}unassociateElement(e){if(!e)return;const{associatedElementSubscriptions:i}=this;if(!i.has(e))return;i.get(e)(),i.delete(e),Object.values(h).forEach(s=>{e.removeEventListener(s,E(this,wi))})}registerMediaStateReceiver(e){if(!e)return;const i=this.mediaStateReceivers;i.indexOf(e)>-1||(i.push(e),E(this,M)&&Object.entries(E(this,M).getState()).forEach(([s,r])=>{In([e],s,r)}))}unregisterMediaStateReceiver(e){const i=this.mediaStateReceivers,a=i.indexOf(e);a<0||i.splice(a,1)}enableHotkeys(){this.addEventListener("keydown",Ue(this,Di,us))}disableHotkeys(){this.removeEventListener("keydown",Ue(this,Di,us)),this.removeEventListener("keyup",E(this,Xe))}get hotkeys(){return E(this,Re)}set hotkeys(e){C(this,u.HOTKEYS,e)}keyboardShortcutHandler(e){var i,a,s,r,o,d,c,A,I;const b=e.target;if(((s=(a=(i=b.getAttribute(u.KEYS_USED))==null?void 0:i.split(" "))!=null?a:b?.keysUsed)!=null?s:[]).map(T=>T==="Space"?" ":T).filter(Boolean).includes(e.key))return;let m,g,v;if(!(E(this,Re).contains(ss(e.key))||e.shiftKey&&(e.key==="/"||e.key==="?")&&E(this,Re).contains("noshift+/")))switch(e.key){case" ":case"k":m=E(this,M).getState().mediaPaused?h.MEDIA_PLAY_REQUEST:h.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new l.CustomEvent(m,{composed:!0,bubbles:!0}));break;case"m":m=this.mediaStore.getState().mediaVolumeLevel==="off"?h.MEDIA_UNMUTE_REQUEST:h.MEDIA_MUTE_REQUEST,this.dispatchEvent(new l.CustomEvent(m,{composed:!0,bubbles:!0}));break;case"f":m=this.mediaStore.getState().mediaIsFullscreen?h.MEDIA_EXIT_FULLSCREEN_REQUEST:h.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new l.CustomEvent(m,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new l.CustomEvent(h.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{const T=this.hasAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET):vn;g=Math.max(((r=this.mediaStore.getState().mediaCurrentTime)!=null?r:0)-T,0),v=new l.CustomEvent(h.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowRight":case"l":{const T=this.hasAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET):vn;g=Math.max(((o=this.mediaStore.getState().mediaCurrentTime)!=null?o:0)+T,0),v=new l.CustomEvent(h.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowUp":{const T=this.hasAttribute(u.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_UP_VOLUME_STEP):_n;g=Math.min(((d=this.mediaStore.getState().mediaVolume)!=null?d:1)+T,1),v=new l.CustomEvent(h.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"ArrowDown":{const T=this.hasAttribute(u.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_DOWN_VOLUME_STEP):_n;g=Math.max(((c=this.mediaStore.getState().mediaVolume)!=null?c:1)-T,0),v=new l.CustomEvent(h.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"<":{const T=(A=this.mediaStore.getState().mediaPlaybackRate)!=null?A:1;g=Math.max(T-fn,Fl).toFixed(2),v=new l.CustomEvent(h.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case">":{const T=(I=this.mediaStore.getState().mediaPlaybackRate)!=null?I:1;g=Math.min(T+fn,Bl).toFixed(2),v=new l.CustomEvent(h.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:g}),this.dispatchEvent(v);break}case"/":case"?":{e.shiftKey&&Ue(this,hs,pn).call(this);break}case"p":{m=this.mediaStore.getState().mediaIsPip?h.MEDIA_EXIT_PIP_REQUEST:h.MEDIA_ENTER_PIP_REQUEST,v=new l.CustomEvent(m,{composed:!0,bubbles:!0}),this.dispatchEvent(v);break}}}}Re=new WeakMap,zt=new WeakMap,M=new WeakMap,ee=new WeakMap,Zt=new WeakMap,Ee=new WeakMap,wi=new WeakMap,Xt=new WeakMap,Ri=new WeakSet,cs=function(){var t;this.mediaStore=Hl({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(u.DEFAULT_DURATION)?+this.getAttribute(u.DEFAULT_DURATION):void 0,defaultStreamType:(t=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?t:void 0,liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(u.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(u.NO_SUBTITLES_LANG_PREF)}})},Xe=new WeakMap,Di=new WeakSet,us=function(t){var e;const{metaKey:i,altKey:a,ctrlKey:s,key:r,shiftKey:o}=t,d=o&&(r==="/"||r==="?");if(d&&((e=E(this,ee))!=null&&e.open)){this.removeEventListener("keyup",E(this,Xe));return}if(i||a||s||!d&&!En.includes(r)){this.removeEventListener("keyup",E(this,Xe));return}const c=t.target,A=c instanceof HTMLElement&&(c.tagName.toLowerCase()==="media-volume-range"||c.tagName.toLowerCase()==="media-time-range");[" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(r)&&!E(this,Re).contains(ss(r))&&!A&&t.preventDefault(),this.addEventListener("keyup",E(this,Xe),{once:!0})},Jt=new WeakSet,Ci=function(){E(this,ee)&&(E(this,ee).hotkeys=E(this,Re).value||void 0,(this.noHotkeys||E(this,Re).contains("noshift+/"))&&(E(this,ee).open=!1))},hs=new WeakSet,pn=function(){E(this,ee)||(ue(this,ee,z.createElement("media-keyboard-shortcuts-dialog")),Ue(this,Jt,Ci).call(this),this.appendChild(E(this,ee))),E(this,ee).open=!0};const Wl=Object.values(n),Vl=Object.values(Fa),bn=t=>{var e,i,a,s;let{observedAttributes:r}=t.constructor;!r&&((e=t.nodeName)!=null&&e.includes("-"))&&(l.customElements.upgrade(t),{observedAttributes:r}=t.constructor);const o=(s=(a=(i=t?.getAttribute)==null?void 0:i.call(t,L.MEDIA_CHROME_ATTRIBUTES))==null?void 0:a.split)==null?void 0:s.call(a,/\s+/);return Array.isArray(r||o)?(r||o).filter(d=>Wl.includes(d)):[]},Kl=t=>{var e,i;return(e=t.nodeName)!=null&&e.includes("-")&&l.customElements.get((i=t.nodeName)==null?void 0:i.toLowerCase())&&!(t instanceof l.customElements.get(t.nodeName.toLowerCase()))&&l.customElements.upgrade(t),Vl.some(a=>a in t)},ms=t=>Kl(t)||!!bn(t).length,An=t=>{var e;return(e=t?.join)==null?void 0:e.call(t,":")},Tn={[n.MEDIA_SUBTITLES_LIST]:ns,[n.MEDIA_SUBTITLES_SHOWING]:ns,[n.MEDIA_SEEKABLE]:An,[n.MEDIA_BUFFERED]:t=>t?.map(An).join(" "),[n.MEDIA_PREVIEW_COORDS]:t=>t?.join(" "),[n.MEDIA_RENDITION_LIST]:Co,[n.MEDIA_AUDIO_TRACK_LIST]:Po},Gl=async(t,e,i)=>{var a,s;if(t.isConnected||await yr(0),typeof i=="boolean"||i==null)return k(t,e,i);if(typeof i=="number")return W(t,e,i);if(typeof i=="string")return C(t,e,i);if(Array.isArray(i)&&!i.length)return t.removeAttribute(e);const r=(s=(a=Tn[e])==null?void 0:a.call(Tn,i))!=null?s:i;return t.setAttribute(e,r)},ql=t=>{var e;return!!((e=t.closest)!=null&&e.call(t,'*[slot="media"]'))},Je=(t,e)=>{if(ql(t))return;const i=(s,r)=>{var o,d;ms(s)&&r(s);const{children:c=[]}=s??{},A=(d=(o=s?.shadowRoot)==null?void 0:o.children)!=null?d:[];[...c,...A].forEach(b=>Je(b,r))},a=t?.nodeName.toLowerCase();if(a.includes("-")&&!ms(t)){l.customElements.whenDefined(a).then(()=>{i(t,e)});return}i(t,e)},In=(t,e,i)=>{t.forEach(a=>{if(e in a){a[e]=i;return}const s=bn(a),r=e.toLowerCase();s.includes(r)&&Gl(a,r,i)})},Yl=(t,e,i)=>{Je(t,e);const a=I=>{var b;const _=(b=I?.composedPath()[0])!=null?b:I.target;e(_)},s=I=>{var b;const _=(b=I?.composedPath()[0])!=null?b:I.target;i(_)};t.addEventListener(h.REGISTER_MEDIA_STATE_RECEIVER,a),t.addEventListener(h.UNREGISTER_MEDIA_STATE_RECEIVER,s);const r=I=>{I.forEach(b=>{const{addedNodes:_=[],removedNodes:m=[],type:g,target:v,attributeName:S}=b;g==="childList"?(Array.prototype.forEach.call(_,T=>Je(T,e)),Array.prototype.forEach.call(m,T=>Je(T,i))):g==="attributes"&&S===L.MEDIA_CHROME_ATTRIBUTES&&(ms(v)?e(v):i(v))})};let o=[];const d=I=>{const b=I.target;b.name!=="media"&&(o.forEach(_=>Je(_,i)),o=[...b.assignedElements({flatten:!0})],o.forEach(_=>Je(_,e)))};t.addEventListener("slotchange",d);const c=new MutationObserver(r);return c.observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{Je(t,i),t.removeEventListener("slotchange",d),c.disconnect(),t.removeEventListener(h.REGISTER_MEDIA_STATE_RECEIVER,a),t.removeEventListener(h.UNREGISTER_MEDIA_STATE_RECEIVER,s)}};l.customElements.get("media-controller")||l.customElements.define("media-controller",gn);var Ql=gn;const ft={PLACEMENT:"placement",BOUNDS:"bounds"};function zl(t){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}class Oi extends l.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!Vr(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;const i=this.placement;if(i==="left"||i==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}const a=getComputedStyle(this),s=(e=$t(this,"#"+this.bounds))!=null?e:Ko(this);if(!s)return;const{x:r,width:o}=s.getBoundingClientRect(),{x:d,width:c}=this.getBoundingClientRect(),A=d+c,I=r+o,b=a.getPropertyValue("--media-tooltip-offset-x"),_=b?parseFloat(b.replace("px","")):0,m=a.getPropertyValue("--media-tooltip-container-margin"),g=m?parseFloat(m.replace("px","")):0,v=d-r+_-g,S=A-I+_+g;if(v<0){this.style.setProperty("--media-tooltip-offset-x",`${v}px`);return}if(S>0){this.style.setProperty("--media-tooltip-offset-x",`${S}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){const e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[ft.PLACEMENT,ft.BOUNDS]}get placement(){return U(this,ft.PLACEMENT)}set placement(e){C(this,ft.PLACEMENT,e)}get bounds(){return U(this,ft.BOUNDS)}set bounds(e){C(this,ft.BOUNDS,e)}}Oi.shadowRootOptions={mode:"open"},Oi.getTemplateHTML=zl,l.customElements.get("media-tooltip")||l.customElements.define("media-tooltip",Oi);var ps=Oi,Es=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},N=(t,e,i)=>(Es(t,e,"read from private field"),i?i.call(t):e.get(t)),je=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Pi=(t,e,i,a)=>(Es(t,e,"write to private field"),e.set(t,i),i),Sn=(t,e,i)=>(Es(t,e,"access private method"),i),ve,gt,vs,yn,xe,bt,Ui,_s,kn;const $e={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};function Zl(t,e={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${ps.shadowRootOptions.mode}">
          ${ps.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(t)}
        </slot>
      </media-tooltip>
    </slot>
  `}function Xl(t,e){return`
    <slot></slot>
  `}function Jl(){return""}class K extends l.HTMLElement{constructor(){if(super(),je(this,vs),je(this,_s),je(this,ve,void 0),this.preventClick=!1,this.tooltipEl=null,je(this,gt,e=>{this.preventClick||this.handleClick(e),setTimeout(N(this,xe),0)}),je(this,xe,()=>{var e,i;(i=(e=this.tooltipEl)==null?void 0:e.updateXOffset)==null||i.call(e)}),je(this,bt,e=>{const{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",N(this,bt));return}this.preventClick||this.handleClick(e)}),je(this,Ui,e=>{const{metaKey:i,altKey:a,key:s}=e;if(i||a||!this.keysUsed.includes(s)){this.removeEventListener("keyup",N(this,bt));return}this.addEventListener("keyup",N(this,bt),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",$e.TOOLTIP_PLACEMENT,L.MEDIA_CONTROLLER,n.MEDIA_LANG]}enable(){this.addEventListener("click",N(this,gt)),this.addEventListener("keydown",N(this,Ui)),this.tabIndex=0}disable(){this.removeEventListener("click",N(this,gt)),this.removeEventListener("keydown",N(this,Ui)),this.removeEventListener("keyup",N(this,bt)),this.tabIndex=-1}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===L.MEDIA_CONTROLLER?(i&&((r=(s=N(this,ve))==null?void 0:s.unassociateElement)==null||r.call(s,this),Pi(this,ve,null)),a&&this.isConnected&&(Pi(this,ve,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=N(this,ve))==null?void 0:d.associateElement)==null||c.call(d,this))):e==="disabled"&&a!==i?a==null?this.enable():this.disable():e===$e.TOOLTIP_PLACEMENT&&this.tooltipEl&&a!==i?this.tooltipEl.placement=a:e===n.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),Sn(this,vs,yn).call(this)&&N(this,xe).call(this)}connectedCallback(){var e,i,a;const{style:s}=H(this.shadowRoot,":host");s.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");const r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(Pi(this,ve,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=N(this,ve))==null?void 0:i.associateElement)==null||a.call(i,this)),l.customElements.whenDefined("media-tooltip").then(()=>Sn(this,_s,kn).call(this))}disconnectedCallback(){var e,i;this.disable(),(i=(e=N(this,ve))==null?void 0:e.unassociateElement)==null||i.call(e,this),Pi(this,ve,null),this.removeEventListener("mouseenter",N(this,xe)),this.removeEventListener("focus",N(this,xe)),this.removeEventListener("click",N(this,gt))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return U(this,$e.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){C(this,$e.TOOLTIP_PLACEMENT,e)}get mediaController(){return U(this,L.MEDIA_CONTROLLER)}set mediaController(e){C(this,L.MEDIA_CONTROLLER,e)}get disabled(){return y(this,$e.DISABLED)}set disabled(e){k(this,$e.DISABLED,e)}get noTooltip(){return y(this,$e.NO_TOOLTIP)}set noTooltip(e){k(this,$e.NO_TOOLTIP,e)}handleClick(e){}}ve=new WeakMap,gt=new WeakMap,vs=new WeakSet,yn=function(){try{return this.matches(":hover, :focus-visible")}catch{return this.matches(":hover, :focus")}},xe=new WeakMap,bt=new WeakMap,Ui=new WeakMap,_s=new WeakSet,kn=function(){this.addEventListener("mouseenter",N(this,xe)),this.addEventListener("focus",N(this,xe)),this.addEventListener("click",N(this,gt));const t=this.tooltipPlacement;t&&this.tooltipEl&&(this.tooltipEl.placement=t)},K.shadowRootOptions={mode:"open"},K.getTemplateHTML=Zl,K.getSlotTemplateHTML=Xl,K.getTooltipContentHTML=Jl,l.customElements.get("media-chrome-button")||l.customElements.define("media-chrome-button",K);var jl=K;const Mn=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.13 3H3.87a.87.87 0 0 0-.87.87v13.26a.87.87 0 0 0 .87.87h3.4L9 16H5V5h16v11h-4l1.72 2h3.4a.87.87 0 0 0 .87-.87V3.87a.87.87 0 0 0-.86-.87Zm-8.75 11.44a.5.5 0 0 0-.76 0l-4.91 5.73a.5.5 0 0 0 .38.83h9.82a.501.501 0 0 0 .38-.83l-4.91-5.73Z"/>
</svg>
`;function ed(t){return`
    <style>
      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_AIRPLAYING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_AIRPLAYING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Mn}</slot>
      <slot name="exit">${Mn}</slot>
    </slot>
  `}function td(){return`
    <slot name="tooltip-enter">${p("start airplay")}</slot>
    <slot name="tooltip-exit">${p("stop airplay")}</slot>
  `}const Ln=t=>{const e=t.mediaIsAirplaying?p("stop airplay"):p("start airplay");t.setAttribute("aria-label",e)};class xi extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_AIRPLAYING,n.MEDIA_AIRPLAY_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Ln(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_AIRPLAYING&&Ln(this)}get mediaIsAirplaying(){return y(this,n.MEDIA_IS_AIRPLAYING)}set mediaIsAirplaying(e){k(this,n.MEDIA_IS_AIRPLAYING,e)}get mediaAirplayUnavailable(){return U(this,n.MEDIA_AIRPLAY_UNAVAILABLE)}set mediaAirplayUnavailable(e){C(this,n.MEDIA_AIRPLAY_UNAVAILABLE,e)}handleClick(){const e=new l.CustomEvent(h.MEDIA_AIRPLAY_REQUEST,{composed:!0,bubbles:!0});this.dispatchEvent(e)}}xi.getSlotTemplateHTML=ed,xi.getTooltipContentHTML=td,l.customElements.get("media-airplay-button")||l.customElements.define("media-airplay-button",xi);var id=xi;const ad=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,sd=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`;function rd(t){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${ad}</slot>
      <slot name="off">${sd}</slot>
    </slot>
  `}function nd(){return`
    <slot name="tooltip-enable">${p("Enable captions")}</slot>
    <slot name="tooltip-disable">${p("Disable captions")}</slot>
  `}const wn=t=>{t.setAttribute("aria-checked",_l(t).toString())};class $i extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_SUBTITLES_LIST,n.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute("role","switch"),this.setAttribute("aria-label",p("closed captions")),wn(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_SUBTITLES_SHOWING&&wn(this)}get mediaSubtitlesList(){return Rn(this,n.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){Dn(this,n.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Rn(this,n.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){Dn(this,n.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new l.CustomEvent(h.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}}$i.getSlotTemplateHTML=rd,$i.getTooltipContentHTML=nd;const Rn=(t,e)=>{const i=t.getAttribute(e);return i?nn(i):[]},Dn=(t,e,i)=>{if(!i?.length){t.removeAttribute(e);return}const a=ns(i);t.getAttribute(e)!==a&&t.setAttribute(e,a)};l.customElements.get("media-captions-button")||l.customElements.define("media-captions-button",$i);var od=$i;const ld='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/></g></svg>',dd='<svg aria-hidden="true" viewBox="0 0 24 24"><g><path class="cast_caf_icon_arch0" d="M1,18 L1,21 L4,21 C4,19.3 2.66,18 1,18 L1,18 Z"/><path class="cast_caf_icon_arch1" d="M1,14 L1,16 C3.76,16 6,18.2 6,21 L8,21 C8,17.13 4.87,14 1,14 L1,14 Z"/><path class="cast_caf_icon_arch2" d="M1,10 L1,12 C5.97,12 10,16.0 10,21 L12,21 C12,14.92 7.07,10 1,10 L1,10 Z"/><path class="cast_caf_icon_box" d="M21,3 L3,3 C1.9,3 1,3.9 1,5 L1,8 L3,8 L3,5 L21,5 L21,19 L14,19 L14,21 L21,21 C22.1,21 23,20.1 23,19 L23,5 C23,3.9 22.1,3 21,3 L21,3 Z"/><path class="cast_caf_icon_boxfill" d="M5,7 L5,8.63 C8,8.6 13.37,14 13.37,17 L19,17 L19,7 Z"/></g></svg>';function cd(t){return`
    <style>
      :host([${n.MEDIA_IS_CASTING}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_CASTING}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_CASTING}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${ld}</slot>
      <slot name="exit">${dd}</slot>
    </slot>
  `}function ud(){return`
    <slot name="tooltip-enter">${p("Start casting")}</slot>
    <slot name="tooltip-exit">${p("Stop casting")}</slot>
  `}const Cn=t=>{const e=t.mediaIsCasting?p("stop casting"):p("start casting");t.setAttribute("aria-label",e)};class Ni extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_CASTING,n.MEDIA_CAST_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Cn(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_CASTING&&Cn(this)}get mediaIsCasting(){return y(this,n.MEDIA_IS_CASTING)}set mediaIsCasting(e){k(this,n.MEDIA_IS_CASTING,e)}get mediaCastUnavailable(){return U(this,n.MEDIA_CAST_UNAVAILABLE)}set mediaCastUnavailable(e){C(this,n.MEDIA_CAST_UNAVAILABLE,e)}handleClick(){const e=this.mediaIsCasting?h.MEDIA_EXIT_CAST_REQUEST:h.MEDIA_ENTER_CAST_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}Ni.getSlotTemplateHTML=cd,Ni.getTooltipContentHTML=ud,l.customElements.get("media-cast-button")||l.customElements.define("media-cast-button",Ni);var hd=Ni,fs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},O=(t,e,i)=>(fs(t,e,"read from private field"),i?i.call(t):e.get(t)),Y=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ne=(t,e,i,a)=>(fs(t,e,"write to private field"),e.set(t,i),i),he=(t,e,i)=>(fs(t,e,"access private method"),i),_e,Hi,Fi,Bi,me,Wi,Vi,Ki,Gi,gs,On,qi,bs,Yi,As,Qi,Ts,Is,Pn,Ss,Un,ys,xn,ks,$n;function md(t){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(t)}
    </div>
    <div id="rightgap"></div>
  `}function pd(t){return""}class et extends l.HTMLElement{constructor(){if(super(),Y(this,gs),Y(this,qi),Y(this,Yi),Y(this,Qi),Y(this,Is),Y(this,Ss),Y(this,ys),Y(this,ks),Y(this,_e,void 0),Y(this,Hi,void 0),Y(this,Fi,void 0),Y(this,Bi,void 0),Y(this,me,{}),Y(this,Wi,[]),Y(this,Vi,()=>{if(this.range.matches(":focus-visible")){const{style:e}=H(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),Y(this,Ki,()=>{const{style:e}=H(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),Y(this,Gi,()=>{const e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.container=this.shadowRoot.querySelector("#container"),Ne(this,Fi,this.shadowRoot.querySelector("#startpoint")),Ne(this,Bi,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===L.MEDIA_CONTROLLER?(i&&((r=(s=O(this,_e))==null?void 0:s.unassociateElement)==null||r.call(s,this),Ne(this,_e,null)),a&&this.isConnected&&(Ne(this,_e,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=O(this,_e))==null?void 0:d.associateElement)==null||c.call(d,this))):(e==="disabled"||e==="aria-disabled"&&i!==a)&&(a==null?(this.range.removeAttribute(e),he(this,qi,bs).call(this)):(this.range.setAttribute(e,a),he(this,Yi,As).call(this)))}connectedCallback(){var e,i,a;const{style:s}=H(this.shadowRoot,":host");s.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),O(this,me).pointer=H(this.shadowRoot,"#pointer"),O(this,me).progress=H(this.shadowRoot,"#progress"),O(this,me).thumb=H(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),O(this,me).activeSegment=H(this.shadowRoot,"#segments-clipping rect:nth-child(0)");const r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(Ne(this,_e,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=O(this,_e))==null?void 0:i.associateElement)==null||a.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",O(this,Vi)),this.shadowRoot.addEventListener("focusout",O(this,Ki)),he(this,qi,bs).call(this),Nr(this.container,O(this,Gi))}disconnectedCallback(){var e,i;he(this,Yi,As).call(this),(i=(e=O(this,_e))==null?void 0:e.unassociateElement)==null||i.call(e,this),Ne(this,_e,null),this.shadowRoot.removeEventListener("focusin",O(this,Vi)),this.shadowRoot.removeEventListener("focusout",O(this,Ki)),Hr(this.container,O(this,Gi))}updatePointerBar(e){var i;(i=O(this,me).pointer)==null||i.style.setProperty("width",`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,i;const a=this.range.valueAsNumber*100;(e=O(this,me).progress)==null||e.style.setProperty("width",`${a}%`),(i=O(this,me).thumb)==null||i.style.setProperty("left",`${a}%`)}updateSegments(e){const i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!e?.length),!e?.length)return;const a=[...new Set([+this.range.min,...e.flatMap(r=>[r.start,r.end]),+this.range.max])];Ne(this,Wi,[...a]);const s=a.pop();for(const[r,o]of a.entries()){const[d,c]=[r===0,r===a.length-1],A=d?"calc(var(--segments-gap) / -1)":`${o*100}%`,b=`calc(${((c?s:a[r+1])-o)*100}%${d||c?"":" - var(--segments-gap)"})`,_=z.createElementNS("http://www.w3.org/2000/svg","rect"),m=Kr(this.shadowRoot,`#segments-clipping rect:nth-child(${r+1})`);m.style.setProperty("x",A),m.style.setProperty("width",b),i.append(_)}}getPointerRatio(e){return Qo(e.clientX,e.clientY,O(this,Fi).getBoundingClientRect(),O(this,Bi).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":he(this,ks,$n).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":he(this,Is,Pn).call(this,e);break;case"pointerdown":he(this,Qi,Ts).call(this,e);break;case"pointerup":he(this,Ss,Un).call(this);break;case"pointerleave":he(this,ys,xn).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}}_e=new WeakMap,Hi=new WeakMap,Fi=new WeakMap,Bi=new WeakMap,me=new WeakMap,Wi=new WeakMap,Vi=new WeakMap,Ki=new WeakMap,Gi=new WeakMap,gs=new WeakSet,On=function(t){const e=O(this,me).activeSegment;if(!e)return;const i=this.getPointerRatio(t),s=`#segments-clipping rect:nth-child(${O(this,Wi).findIndex((r,o,d)=>{const c=d[o+1];return c!=null&&i>=r&&i<=c})+1})`;(e.selectorText!=s||!e.style.transform)&&(e.selectorText=s,e.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))},qi=new WeakSet,bs=function(){this.hasAttribute("disabled")||!this.isConnected||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))},Yi=new WeakSet,As=function(){var t,e;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointerup",this),(e=l.window)==null||e.removeEventListener("pointermove",this)},Qi=new WeakSet,Ts=function(t){var e;Ne(this,Hi,t.composedPath().includes(this.range)),(e=l.window)==null||e.addEventListener("pointerup",this,{once:!0})},Is=new WeakSet,Pn=function(t){var e;t.pointerType!=="mouse"&&he(this,Qi,Ts).call(this,t),this.addEventListener("pointerleave",this,{once:!0}),(e=l.window)==null||e.addEventListener("pointermove",this)},Ss=new WeakSet,Un=function(){var t;(t=l.window)==null||t.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")},ys=new WeakSet,xn=function(){var t,e;this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(e=O(this,me).activeSegment)==null||e.style.removeProperty("transform")},ks=new WeakSet,$n=function(t){t.pointerType==="pen"&&t.buttons===0||(this.toggleAttribute("dragging",t.buttons===1||t.pointerType!=="mouse"),this.updatePointerBar(t),he(this,gs,On).call(this,t),this.dragging&&(t.pointerType!=="mouse"||!O(this,Hi))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(t),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))},et.shadowRootOptions={mode:"open"},et.getTemplateHTML=md,et.getContainerTemplateHTML=pd,l.customElements.get("media-chrome-range")||l.customElements.define("media-chrome-range",et);var Ed=et,Nn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},zi=(t,e,i)=>(Nn(t,e,"read from private field"),i?i.call(t):e.get(t)),vd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Zi=(t,e,i,a)=>(Nn(t,e,"write to private field"),e.set(t,i),i),fe;function _d(t){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}class Xi extends l.HTMLElement{constructor(){if(super(),vd(this,fe,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===L.MEDIA_CONTROLLER&&(i&&((r=(s=zi(this,fe))==null?void 0:s.unassociateElement)==null||r.call(s,this),Zi(this,fe,null)),a&&this.isConnected&&(Zi(this,fe,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=zi(this,fe))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;const s=this.getAttribute(L.MEDIA_CONTROLLER);s&&(Zi(this,fe,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=zi(this,fe))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=zi(this,fe))==null?void 0:e.unassociateElement)==null||i.call(e,this),Zi(this,fe,null)}}fe=new WeakMap,Xi.shadowRootOptions={mode:"open"},Xi.getTemplateHTML=_d,l.customElements.get("media-control-bar")||l.customElements.define("media-control-bar",Xi);var fd=Xi,Hn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ji=(t,e,i)=>(Hn(t,e,"read from private field"),i?i.call(t):e.get(t)),gd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ji=(t,e,i,a)=>(Hn(t,e,"write to private field"),e.set(t,i),i),ge;function bd(t,e={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}
  `}function Ad(t,e){return`
    <slot></slot>
  `}class De extends l.HTMLElement{constructor(){if(super(),gd(this,ge,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===L.MEDIA_CONTROLLER&&(i&&((r=(s=Ji(this,ge))==null?void 0:s.unassociateElement)==null||r.call(s,this),ji(this,ge,null)),a&&this.isConnected&&(ji(this,ge,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=Ji(this,ge))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;const{style:s}=H(this.shadowRoot,":host");s.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);const r=this.getAttribute(L.MEDIA_CONTROLLER);r&&(ji(this,ge,(e=this.getRootNode())==null?void 0:e.getElementById(r)),(a=(i=Ji(this,ge))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Ji(this,ge))==null?void 0:e.unassociateElement)==null||i.call(e,this),ji(this,ge,null)}}ge=new WeakMap,De.shadowRootOptions={mode:"open"},De.getTemplateHTML=bd,De.getSlotTemplateHTML=Ad,l.customElements.get("media-text-display")||l.customElements.define("media-text-display",De);var Td=De,Fn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Bn=(t,e,i)=>(Fn(t,e,"read from private field"),i?i.call(t):e.get(t)),Id=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Sd=(t,e,i,a)=>(Fn(t,e,"write to private field"),e.set(t,i),i),jt;function yd(t,e){return`
    <slot>${Me(e.mediaDuration)}</slot>
  `}class Ms extends De{constructor(){var e;super(),Id(this,jt,void 0),Sd(this,jt,this.shadowRoot.querySelector("slot")),Bn(this,jt).textContent=Me((e=this.mediaDuration)!=null?e:0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_DURATION]}attributeChangedCallback(e,i,a){e===n.MEDIA_DURATION&&(Bn(this,jt).textContent=Me(+a)),super.attributeChangedCallback(e,i,a)}get mediaDuration(){return P(this,n.MEDIA_DURATION)}set mediaDuration(e){W(this,n.MEDIA_DURATION,e)}}jt=new WeakMap,Ms.getSlotTemplateHTML=yd,l.customElements.get("media-duration-display")||l.customElements.define("media-duration-display",Ms);var kd=Ms;const Md={2:p("Network Error"),3:p("Decode Error"),4:p("Source Not Supported"),5:p("Encryption Error")},Ld={2:p("A network error caused the media download to fail."),3:p("A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format."),4:p("An unsupported error occurred. The server or network failed, or your browser does not support this format."),5:p("The media is encrypted and there are no keys to decrypt it.")},Ls=t=>{var e,i;return t.code===1?null:{title:(e=Md[t.code])!=null?e:`Error ${t.code}`,message:(i=Ld[t.code])!=null?i:t.message}};var Wn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},wd=(t,e,i)=>(Wn(t,e,"read from private field"),i?i.call(t):e.get(t)),Rd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Dd=(t,e,i,a)=>(Wn(t,e,"write to private field"),e.set(t,i),i),ea;function Cd(t){const e=+t.mediaerrorcode;return`
    <style>
      :host {
        background: rgb(20 20 30 / .8);
      }

      #content {
        display: block;
        padding: 1.2em 1.5em;
      }

      h3,
      p {
        margin-block: 0 .3em;
      }
    </style>
    <slot name="error-${e}" id="content">
      ${Vn({code:e,message:t.mediaerrormessage})}
    </slot>
  `}function Od(t){return t.code&&Ls(t)!==null}function Vn(t){var e;const{title:i,message:a}=(e=Ls(t))!=null?e:{},s=Wa(t.code);let r="";return i&&(r+=`<slot name="error-${s}-title"><h3>${Wa(i)}</h3></slot>`),a&&(r+=`<slot name="error-${s}-message"><p>${Wa(a)}</p></slot>`),r}const Kn=[n.MEDIA_ERROR_CODE,n.MEDIA_ERROR_MESSAGE];class ta extends ze{constructor(){super(...arguments),Rd(this,ea,null)}static get observedAttributes(){return[...super.observedAttributes,...Kn]}formatErrorMessage(e){return this.constructor.formatErrorMessage(e)}attributeChangedCallback(e,i,a){var s;if(super.attributeChangedCallback(e,i,a),!Kn.includes(e))return;const r=(s=this.mediaError)!=null?s:{code:this.mediaErrorCode,message:this.mediaErrorMessage};if(this.open=Od(r),this.open&&(this.shadowRoot.querySelector("slot").name=`error-${this.mediaErrorCode}`,this.shadowRoot.querySelector("#content").innerHTML=this.formatErrorMessage(r),!this.hasAttribute("aria-label"))){const{title:o}=Ls(r);o&&this.setAttribute("aria-label",o)}}get mediaError(){return wd(this,ea)}set mediaError(e){Dd(this,ea,e)}get mediaErrorCode(){return P(this,"mediaerrorcode")}set mediaErrorCode(e){W(this,"mediaerrorcode",e)}get mediaErrorMessage(){return U(this,"mediaerrormessage")}set mediaErrorMessage(e){C(this,"mediaerrormessage",e)}}ea=new WeakMap,ta.getSlotTemplateHTML=Cd,ta.formatErrorMessage=Vn,l.customElements.get("media-error-dialog")||l.customElements.define("media-error-dialog",ta);var Pd=ta,Gn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ud=(t,e,i)=>(Gn(t,e,"read from private field"),e.get(t)),xd=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},$d=(t,e,i,a)=>(Gn(t,e,"write to private field"),e.set(t,i),i),ia;const Nd=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,Hd=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;function Fd(t){return`
    <style>
      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Nd}</slot>
      <slot name="exit">${Hd}</slot>
    </slot>
  `}function Bd(){return`
    <slot name="tooltip-enter">${p("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${p("Exit fullscreen mode")}</slot>
  `}const qn=t=>{const e=t.mediaIsFullscreen?p("exit fullscreen mode"):p("enter fullscreen mode");t.setAttribute("aria-label",e)};class aa extends K{constructor(){super(...arguments),xd(this,ia,null)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_FULLSCREEN,n.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),qn(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_FULLSCREEN&&qn(this)}get mediaFullscreenUnavailable(){return U(this,n.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){C(this,n.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return y(this,n.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){k(this,n.MEDIA_IS_FULLSCREEN,e)}handleClick(e){$d(this,ia,e);const i=Ud(this,ia)instanceof PointerEvent,a=this.mediaIsFullscreen?new l.CustomEvent(h.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new l.CustomEvent(h.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(a)}}ia=new WeakMap,aa.getSlotTemplateHTML=Fd,aa.getTooltipContentHTML=Bd,l.customElements.get("media-fullscreen-button")||l.customElements.define("media-fullscreen-button",aa);var Wd=aa;const{MEDIA_TIME_IS_LIVE:sa,MEDIA_PAUSED:ei}=n,{MEDIA_SEEK_TO_LIVE_REQUEST:Vd,MEDIA_PLAY_REQUEST:Kd}=h,Gd='<svg viewBox="0 0 6 12" aria-hidden="true"><circle cx="3" cy="6" r="2"></circle></svg>';function qd(t){return`
    <style>
      :host { --media-tooltip-display: none; }
      
      slot[name=indicator] > *,
      :host ::slotted([slot=indicator]) {
        
        min-width: auto;
        fill: var(--media-live-button-icon-color, rgb(140, 140, 140));
        color: var(--media-live-button-icon-color, rgb(140, 140, 140));
      }

      :host([${sa}]:not([${ei}])) slot[name=indicator] > *,
      :host([${sa}]:not([${ei}])) ::slotted([slot=indicator]) {
        fill: var(--media-live-button-indicator-color, rgb(255, 0, 0));
        color: var(--media-live-button-indicator-color, rgb(255, 0, 0));
      }

      :host([${sa}]:not([${ei}])) {
        cursor: var(--media-cursor, not-allowed);
      }

      slot[name=text]{
        text-transform: uppercase;
      }

    </style>

    <slot name="indicator">${Gd}</slot>
    
    <slot name="spacer">&nbsp;</slot><slot name="text">${p("live")}</slot>
  `}const Yn=t=>{var e;const i=t.mediaPaused||!t.mediaTimeIsLive,a=p(i?"seek to live":"playing live");t.setAttribute("aria-label",a);const s=(e=t.shadowRoot)==null?void 0:e.querySelector('slot[name="text"]');s&&(s.textContent=p("live")),i?t.removeAttribute("aria-disabled"):t.setAttribute("aria-disabled","true")};class ws extends K{static get observedAttributes(){return[...super.observedAttributes,sa,ei]}connectedCallback(){super.connectedCallback(),Yn(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Yn(this)}get mediaPaused(){return y(this,n.MEDIA_PAUSED)}set mediaPaused(e){k(this,n.MEDIA_PAUSED,e)}get mediaTimeIsLive(){return y(this,n.MEDIA_TIME_IS_LIVE)}set mediaTimeIsLive(e){k(this,n.MEDIA_TIME_IS_LIVE,e)}handleClick(){!this.mediaPaused&&this.mediaTimeIsLive||(this.dispatchEvent(new l.CustomEvent(Vd,{composed:!0,bubbles:!0})),this.hasAttribute(ei)&&this.dispatchEvent(new l.CustomEvent(Kd,{composed:!0,bubbles:!0})))}}ws.getSlotTemplateHTML=qd,l.customElements.get("media-live-button")||l.customElements.define("media-live-button",ws);var Yd=ws,Qn=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ti=(t,e,i)=>(Qn(t,e,"read from private field"),i?i.call(t):e.get(t)),zn=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ii=(t,e,i,a)=>(Qn(t,e,"write to private field"),e.set(t,i),i),be,ra;const na={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},Zn=500,Qd=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;function zd(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${Zn}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${n.MEDIA_LOADING}]:not([${n.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${Qd}</slot>
    <div id="status" role="status" aria-live="polite">${p("media loading")}</div>
  `}class oa extends l.HTMLElement{constructor(){if(super(),zn(this,be,void 0),zn(this,ra,Zn),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,n.MEDIA_PAUSED,n.MEDIA_LOADING,na.LOADING_DELAY]}attributeChangedCallback(e,i,a){var s,r,o,d,c;e===na.LOADING_DELAY&&i!==a?this.loadingDelay=Number(a):e===L.MEDIA_CONTROLLER&&(i&&((r=(s=ti(this,be))==null?void 0:s.unassociateElement)==null||r.call(s,this),ii(this,be,null)),a&&this.isConnected&&(ii(this,be,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=ti(this,be))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,a;const s=this.getAttribute(L.MEDIA_CONTROLLER);s&&(ii(this,be,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=ti(this,be))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=ti(this,be))==null?void 0:e.unassociateElement)==null||i.call(e,this),ii(this,be,null)}get loadingDelay(){return ti(this,ra)}set loadingDelay(e){ii(this,ra,e);const{style:i}=H(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return y(this,n.MEDIA_PAUSED)}set mediaPaused(e){k(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return y(this,n.MEDIA_LOADING)}set mediaLoading(e){k(this,n.MEDIA_LOADING,e)}get mediaController(){return U(this,L.MEDIA_CONTROLLER)}set mediaController(e){C(this,L.MEDIA_CONTROLLER,e)}get noAutohide(){return y(this,na.NO_AUTOHIDE)}set noAutohide(e){k(this,na.NO_AUTOHIDE,e)}}be=new WeakMap,ra=new WeakMap,oa.shadowRootOptions={mode:"open"},oa.getTemplateHTML=zd,l.customElements.get("media-loading-indicator")||l.customElements.define("media-loading-indicator",oa);var Zd=oa;const Xd=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,Xn=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,Jd=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;function jd(t){return`
    <style>
      :host(:not([${n.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${n.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${n.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${n.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${Xd}</slot>
      <slot name="low">${Xn}</slot>
      <slot name="medium">${Xn}</slot>
      <slot name="high">${Jd}</slot>
    </slot>
  `}function ec(){return`
    <slot name="tooltip-mute">${p("Mute")}</slot>
    <slot name="tooltip-unmute">${p("Unmute")}</slot>
  `}const Jn=t=>{const e=t.mediaVolumeLevel==="off",i=p(e?"unmute":"mute");t.setAttribute("aria-label",i)};class la extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),Jn(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_VOLUME_LEVEL&&Jn(this)}get mediaVolumeLevel(){return U(this,n.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){C(this,n.MEDIA_VOLUME_LEVEL,e)}handleClick(){const e=this.mediaVolumeLevel==="off"?h.MEDIA_UNMUTE_REQUEST:h.MEDIA_MUTE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}la.getSlotTemplateHTML=jd,la.getTooltipContentHTML=ec,l.customElements.get("media-mute-button")||l.customElements.define("media-mute-button",la);var tc=la;const jn=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;function ic(t){return`
    <style>
      :host([${n.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${n.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${n.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${jn}</slot>
      <slot name="exit">${jn}</slot>
    </slot>
  `}function ac(){return`
    <slot name="tooltip-enter">${p("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${p("Exit picture in picture mode")}</slot>
  `}const eo=t=>{const e=t.mediaIsPip?p("exit picture in picture mode"):p("enter picture in picture mode");t.setAttribute("aria-label",e)};class da extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_IS_PIP,n.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),eo(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_IS_PIP&&eo(this)}get mediaPipUnavailable(){return U(this,n.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){C(this,n.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return y(this,n.MEDIA_IS_PIP)}set mediaIsPip(e){k(this,n.MEDIA_IS_PIP,e)}handleClick(){const e=this.mediaIsPip?h.MEDIA_EXIT_PIP_REQUEST:h.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}da.getSlotTemplateHTML=ic,da.getTooltipContentHTML=ac,l.customElements.get("media-pip-button")||l.customElements.define("media-pip-button",da);var sc=da,rc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},At=(t,e,i)=>(rc(t,e,"read from private field"),i?i.call(t):e.get(t)),nc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},He;const Rs={RATES:"rates"},oc=[1,1.2,1.5,1.7,2],ai=1;function Ds(t){return Math.round(t*100)/100}function lc(t){return`
    <style>
      :host {
        min-width: 5ch;
        padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
      }
    </style>
    <slot name="icon">${t.mediaplaybackrate?Ds(+t.mediaplaybackrate):ai}x</slot>
  `}function dc(){return p("Playback rate")}class ca extends K{constructor(){var e;super(),nc(this,He,new sn(this,Rs.RATES,{defaultValue:oc})),this.container=this.shadowRoot.querySelector('slot[name="icon"]'),this.container.innerHTML=`${Ds((e=this.mediaPlaybackRate)!=null?e:ai)}x`}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PLAYBACK_RATE,Rs.RATES]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),e===Rs.RATES&&(At(this,He).value=a),e===n.MEDIA_PLAYBACK_RATE){const s=a?+a:Number.NaN,r=Ds(Number.isNaN(s)?ai:s);this.container.innerHTML=`${r}x`,this.setAttribute("aria-label",p("Playback rate {playbackRate}",{playbackRate:r}))}}get rates(){return At(this,He)}set rates(e){e?Array.isArray(e)?At(this,He).value=e.join(" "):typeof e=="string"&&(At(this,He).value=e):At(this,He).value=""}get mediaPlaybackRate(){return P(this,n.MEDIA_PLAYBACK_RATE,ai)}set mediaPlaybackRate(e){W(this,n.MEDIA_PLAYBACK_RATE,e)}handleClick(){var e,i;const a=Array.from(At(this,He).values(),o=>+o).sort((o,d)=>o-d),s=(i=(e=a.find(o=>o>this.mediaPlaybackRate))!=null?e:a[0])!=null?i:ai,r=new l.CustomEvent(h.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:s});this.dispatchEvent(r)}}He=new WeakMap,ca.getSlotTemplateHTML=lc,ca.getTooltipContentHTML=dc,l.customElements.get("media-playback-rate-button")||l.customElements.define("media-playback-rate-button",ca);var cc=ca;const uc=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,hc=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;function mc(t){return`
    <style>
      :host([${n.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${n.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${n.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${uc}</slot>
      <slot name="pause">${hc}</slot>
    </slot>
  `}function pc(){return`
    <slot name="tooltip-play">${p("Play")}</slot>
    <slot name="tooltip-pause">${p("Pause")}</slot>
  `}const to=t=>{const e=t.mediaPaused?p("play"):p("pause");t.setAttribute("aria-label",e)};class ua extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),to(this)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PAUSED||e===n.MEDIA_LANG)&&to(this)}get mediaPaused(){return y(this,n.MEDIA_PAUSED)}set mediaPaused(e){k(this,n.MEDIA_PAUSED,e)}handleClick(){const e=this.mediaPaused?h.MEDIA_PLAY_REQUEST:h.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}}ua.getSlotTemplateHTML=mc,ua.getTooltipContentHTML=pc,l.customElements.get("media-play-button")||l.customElements.define("media-play-button",ua);var Ec=ua;const Ae={PLACEHOLDER_SRC:"placeholdersrc",SRC:"src"};function vc(t){return`
    <style>
      :host {
        pointer-events: none;
        display: var(--media-poster-image-display, inline-block);
        box-sizing: border-box;
      }

      img {
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
        min-height: 100%;
        background-repeat: no-repeat;
        background-position: var(--media-poster-image-background-position, var(--media-object-position, center));
        background-size: var(--media-poster-image-background-size, var(--media-object-fit, contain));
        object-fit: var(--media-object-fit, contain);
        object-position: var(--media-object-position, center);
      }
    </style>

    <img part="poster img" aria-hidden="true" id="image"/>
  `}const _c=t=>{t.style.removeProperty("background-image")},fc=(t,e)=>{t.style["background-image"]=`url('${e}')`};class ha extends l.HTMLElement{static get observedAttributes(){return[Ae.PLACEHOLDER_SRC,Ae.SRC]}constructor(){if(super(),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}this.image=this.shadowRoot.querySelector("#image")}attributeChangedCallback(e,i,a){e===Ae.SRC&&(a==null?this.image.removeAttribute(Ae.SRC):this.image.setAttribute(Ae.SRC,a)),e===Ae.PLACEHOLDER_SRC&&(a==null?_c(this.image):fc(this.image,a))}get placeholderSrc(){return U(this,Ae.PLACEHOLDER_SRC)}set placeholderSrc(e){C(this,Ae.SRC,e)}get src(){return U(this,Ae.SRC)}set src(e){C(this,Ae.SRC,e)}}ha.shadowRootOptions={mode:"open"},ha.getTemplateHTML=vc,l.customElements.get("media-poster-image")||l.customElements.define("media-poster-image",ha);var gc=ha,io=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},bc=(t,e,i)=>(io(t,e,"read from private field"),i?i.call(t):e.get(t)),Ac=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Tc=(t,e,i,a)=>(io(t,e,"write to private field"),e.set(t,i),i),ma;class ao extends De{constructor(){super(),Ac(this,ma,void 0),Tc(this,ma,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_LANG]}attributeChangedCallback(e,i,a){if(super.attributeChangedCallback(e,i,a),(e===n.MEDIA_PREVIEW_CHAPTER||e===n.MEDIA_LANG)&&a!==i&&a!=null)if(bc(this,ma).textContent=a,a!==""){const s=p("chapter: {chapterName}",{chapterName:a});this.setAttribute("aria-valuetext",s)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return U(this,n.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){C(this,n.MEDIA_PREVIEW_CHAPTER,e)}}ma=new WeakMap,l.customElements.get("media-preview-chapter-display")||l.customElements.define("media-preview-chapter-display",ao);var Ic=ao,so=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},pa=(t,e,i)=>(so(t,e,"read from private field"),i?i.call(t):e.get(t)),Sc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ea=(t,e,i,a)=>(so(t,e,"write to private field"),e.set(t,i),i),Te;function yc(t){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}class va extends l.HTMLElement{constructor(){if(super(),Sc(this,Te,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);const e=oe(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[L.MEDIA_CONTROLLER,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,i,a;const s=this.getAttribute(L.MEDIA_CONTROLLER);s&&(Ea(this,Te,(e=this.getRootNode())==null?void 0:e.getElementById(s)),(a=(i=pa(this,Te))==null?void 0:i.associateElement)==null||a.call(i,this))}disconnectedCallback(){var e,i;(i=(e=pa(this,Te))==null?void 0:e.unassociateElement)==null||i.call(e,this),Ea(this,Te,null)}attributeChangedCallback(e,i,a){var s,r,o,d,c;[n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===L.MEDIA_CONTROLLER&&(i&&((r=(s=pa(this,Te))==null?void 0:s.unassociateElement)==null||r.call(s,this),Ea(this,Te,null)),a&&this.isConnected&&(Ea(this,Te,(o=this.getRootNode())==null?void 0:o.getElementById(a)),(c=(d=pa(this,Te))==null?void 0:d.associateElement)==null||c.call(d,this)))}get mediaPreviewImage(){return U(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){C(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){const e=this.getAttribute(n.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(n.MEDIA_PREVIEW_COORDS);return}this.setAttribute(n.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){const e=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(e&&i))return;const[a,s,r,o]=e,d=i.split("#")[0],c=getComputedStyle(this),{maxWidth:A,maxHeight:I,minWidth:b,minHeight:_}=c,m=c.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain";let g,v;if(m==="fill"){const ye=parseInt(A)/r,ke=parseInt(I)/o,Ot=parseInt(b)/r,Ve=parseInt(_)/o;g=ye<1?ye:Math.max(ye,Ot),v=ke<1?ke:Math.max(ke,Ve)}else{const ye=Math.min(parseInt(A)/r,parseInt(I)/o),ke=Math.max(parseInt(b)/r,parseInt(_)/o),Ve=ye<1?ye:ke>1?ke:1;g=Ve,v=Ve}const{style:S}=H(this.shadowRoot,":host"),T=H(this.shadowRoot,"img").style,Q=this.shadowRoot.querySelector("img"),Ct=Math.min(g,v)<1?"min":"max";S.setProperty(`${Ct}-width`,"initial","important"),S.setProperty(`${Ct}-height`,"initial","important"),S.width=`${r*g}px`,S.height=`${o*v}px`;const at=()=>{T.width=`${this.imgWidth*g}px`,T.height=`${this.imgHeight*v}px`,T.display="block"};Q.src!==d&&(Q.onload=()=>{this.imgWidth=Q.naturalWidth,this.imgHeight=Q.naturalHeight,at(),Q.onload=null},Q.src=d,at()),at(),T.transform=`translate(-${a*g}px, -${s*v}px)`}}Te=new WeakMap,va.shadowRootOptions={mode:"open"},va.getTemplateHTML=yc,l.customElements.get("media-preview-thumbnail")||l.customElements.define("media-preview-thumbnail",va);var Cs=va,ro=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},no=(t,e,i)=>(ro(t,e,"read from private field"),i?i.call(t):e.get(t)),kc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Mc=(t,e,i,a)=>(ro(t,e,"write to private field"),e.set(t,i),i),si;class oo extends De{constructor(){super(),kc(this,si,void 0),Mc(this,si,this.shadowRoot.querySelector("slot")),no(this,si).textContent=Me(0)}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_PREVIEW_TIME&&a!=null&&(no(this,si).textContent=Me(parseFloat(a)))}get mediaPreviewTime(){return P(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){W(this,n.MEDIA_PREVIEW_TIME,e)}}si=new WeakMap,l.customElements.get("media-preview-time-display")||l.customElements.define("media-preview-time-display",oo);var Lc=oo;const Tt={SEEK_OFFSET:"seekoffset"},Os=30,wc=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(2.18 19.87)">${t}</text>
    <path d="M10 6V3L4.37 7 10 10.94V8a5.54 5.54 0 0 1 1.9 10.48v2.12A7.5 7.5 0 0 0 10 6Z"/>
  </svg>`;function Rc(t,e){return`
    <slot name="icon">${wc(e.seekOffset)}</slot>
  `}const Dc=(t,e)=>{t.setAttribute("aria-label",p("seek back {seekOffset} seconds",{seekOffset:e}))};function Cc(){return p("Seek backward")}const Oc=0;class _a extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,Tt.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=P(this,Tt.SEEK_OFFSET,Os)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),Dc(this,this.seekOffset),e===Tt.SEEK_OFFSET&&(this.seekOffset=P(this,Tt.SEEK_OFFSET,Os))}get seekOffset(){return P(this,Tt.SEEK_OFFSET,Os)}set seekOffset(e){W(this,Tt.SEEK_OFFSET,e),this.setAttribute("aria-label",p("seek back {seekOffset} seconds",{seekOffset:this.seekOffset})),Fr(Br(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return P(this,n.MEDIA_CURRENT_TIME,Oc)}set mediaCurrentTime(e){W(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){const e=Math.max(this.mediaCurrentTime-this.seekOffset,0),i=new l.CustomEvent(h.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}_a.getSlotTemplateHTML=Rc,_a.getTooltipContentHTML=Cc,l.customElements.get("media-seek-backward-button")||l.customElements.define("media-seek-backward-button",_a);var Pc=_a;const It={SEEK_OFFSET:"seekoffset"},Ps=30,Uc=t=>`
  <svg aria-hidden="true" viewBox="0 0 20 24">
    <defs>
      <style>.text{font-size:8px;font-family:Arial-BoldMT, Arial;font-weight:700;}</style>
    </defs>
    <text class="text value" transform="translate(8.9 19.87)">${t}</text>
    <path d="M10 6V3l5.61 4L10 10.94V8a5.54 5.54 0 0 0-1.9 10.48v2.12A7.5 7.5 0 0 1 10 6Z"/>
  </svg>`;function xc(t,e){return`
    <slot name="icon">${Uc(e.seekOffset)}</slot>
  `}const $c=(t,e)=>{t.setAttribute("aria-label",p("seek forward {seekOffset} seconds",{seekOffset:e}))};function Nc(){return p("Seek forward")}const Hc=0;class fa extends K{static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_CURRENT_TIME,It.SEEK_OFFSET]}connectedCallback(){super.connectedCallback(),this.seekOffset=P(this,It.SEEK_OFFSET,Ps)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),$c(this,this.seekOffset),e===It.SEEK_OFFSET&&(this.seekOffset=P(this,It.SEEK_OFFSET,Ps))}get seekOffset(){return P(this,It.SEEK_OFFSET,Ps)}set seekOffset(e){W(this,It.SEEK_OFFSET,e),this.setAttribute("aria-label",p("seek forward {seekOffset} seconds",{seekOffset:this.seekOffset})),Fr(Br(this,"icon"),this.seekOffset)}get mediaCurrentTime(){return P(this,n.MEDIA_CURRENT_TIME,Hc)}set mediaCurrentTime(e){W(this,n.MEDIA_CURRENT_TIME,e)}handleClick(){const e=this.mediaCurrentTime+this.seekOffset,i=new l.CustomEvent(h.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}fa.getSlotTemplateHTML=xc,fa.getTooltipContentHTML=Nc,l.customElements.get("media-seek-forward-button")||l.customElements.define("media-seek-forward-button",fa);var Fc=fa,Us=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},pe=(t,e,i)=>(Us(t,e,"read from private field"),i?i.call(t):e.get(t)),tt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},xs=(t,e,i,a)=>(Us(t,e,"write to private field"),e.set(t,i),i),Fe=(t,e,i)=>(Us(t,e,"access private method"),i),St,Ie,ga,$s,lo,ba,Ns,ri,Aa,Ta,Hs;const Be={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},co=[...Object.values(Be),n.MEDIA_CURRENT_TIME,n.MEDIA_DURATION,n.MEDIA_SEEKABLE],uo=["Enter"," "],Bc="&nbsp;/&nbsp;",Fs=(t,{timesSep:e=Bc}={})=>{var i,a;const s=(i=t.mediaCurrentTime)!=null?i:0,[,r]=(a=t.mediaSeekable)!=null?a:[];let o=0;Number.isFinite(t.mediaDuration)?o=t.mediaDuration:Number.isFinite(r)&&(o=r);const d=t.remaining?Me(0-(o-s)):Me(s);return t.showDuration?`${d}${e}${Me(o)}`:d},Wc=t=>{var e;const i=t.mediaCurrentTime,[,a]=(e=t.mediaSeekable)!=null?e:[];let s=null;if(Number.isFinite(t.mediaDuration)?s=t.mediaDuration:Number.isFinite(a)&&(s=a),i==null||s===null){t.setAttribute("aria-description",p("video not loaded, unknown time."));return}const r=t.remaining?ot(0-(s-i)):ot(i);if(!t.showDuration){t.setAttribute("aria-description",r);return}const o=ot(s),d=p("{currentTime} of {totalTime}",{currentTime:r,totalTime:o});t.setAttribute("aria-description",d)};function Vc(t,e){return`
    <slot>${Fs(e)}</slot>
  `}const Kc=t=>{t.setAttribute("aria-label",p("playback time"))};class Bs extends De{constructor(){super(),tt(this,$s),tt(this,ba),tt(this,ri),tt(this,Ta),tt(this,St,void 0),tt(this,Ie,null),tt(this,ga,e=>{const{metaKey:i,altKey:a,key:s}=e;if(i||a||!uo.includes(s)){this.removeEventListener("keyup",pe(this,Ie));return}this.addEventListener("keyup",pe(this,Ie))}),xs(this,St,this.shadowRoot.querySelector("slot")),pe(this,St).innerHTML=`${Fs(this)}`}static get observedAttributes(){return[...super.observedAttributes,...co,"disabled"]}connectedCallback(){const{style:e}=H(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",p("playback time")),Fe(this,ri,Aa).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),Fe(this,ba,Ns).call(this),super.disconnectedCallback()}attributeChangedCallback(e,i,a){Kc(this),co.includes(e)?this.update():e==="disabled"&&a!==i?a==null?Fe(this,ri,Aa).call(this):Fe(this,Ta,Hs).call(this):e===Be.NO_TOGGLE&&a!==i&&(this.noToggle?Fe(this,Ta,Hs).call(this):Fe(this,ri,Aa).call(this)),super.attributeChangedCallback(e,i,a)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return y(this,Be.REMAINING)}set remaining(e){k(this,Be.REMAINING,e)}get showDuration(){return y(this,Be.SHOW_DURATION)}set showDuration(e){k(this,Be.SHOW_DURATION,e)}get noToggle(){return y(this,Be.NO_TOGGLE)}set noToggle(e){k(this,Be.NO_TOGGLE,e)}get mediaDuration(){return P(this,n.MEDIA_DURATION)}set mediaDuration(e){W(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return P(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){W(this,n.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){const e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}update(){const e=Fs(this);Wc(this),e!==pe(this,St).innerHTML&&(pe(this,St).innerHTML=e)}}St=new WeakMap,Ie=new WeakMap,ga=new WeakMap,$s=new WeakSet,lo=function(){pe(this,Ie)||(xs(this,Ie,t=>{const{key:e}=t;if(!uo.includes(e)){this.removeEventListener("keyup",pe(this,Ie));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",pe(this,ga)),this.addEventListener("click",this.toggleTimeDisplay))},ba=new WeakSet,Ns=function(){pe(this,Ie)&&(this.removeEventListener("keyup",pe(this,Ie)),this.removeEventListener("keydown",pe(this,ga)),this.removeEventListener("click",this.toggleTimeDisplay),xs(this,Ie,null))},ri=new WeakSet,Aa=function(){!this.noToggle&&!this.hasAttribute("disabled")&&(this.setAttribute("role","button"),this.enable(),Fe(this,$s,lo).call(this))},Ta=new WeakSet,Hs=function(){this.removeAttribute("role"),this.disable(),Fe(this,ba,Ns).call(this)},Bs.getSlotTemplateHTML=Vc,l.customElements.get("media-time-display")||l.customElements.define("media-time-display",Bs);var Gc=Bs,ho=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},G=(t,e,i)=>(ho(t,e,"read from private field"),e.get(t)),Se=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},te=(t,e,i,a)=>(ho(t,e,"write to private field"),e.set(t,i),i),qc=(t,e,i,a)=>({set _(s){te(t,e,s)},get _(){return G(t,e)}}),yt,Ia,kt,ni,Sa,ya,ka,Mt,it,Ma;class Yc{constructor(e,i,a){Se(this,yt,void 0),Se(this,Ia,void 0),Se(this,kt,void 0),Se(this,ni,void 0),Se(this,Sa,void 0),Se(this,ya,void 0),Se(this,ka,void 0),Se(this,Mt,void 0),Se(this,it,0),Se(this,Ma,(s=performance.now())=>{te(this,it,requestAnimationFrame(G(this,Ma))),te(this,ni,performance.now()-G(this,kt));const r=1e3/this.fps;if(G(this,ni)>r){te(this,kt,s-G(this,ni)%r);const o=1e3/((s-G(this,Ia))/++qc(this,Sa)._),d=(s-G(this,ya))/1e3/this.duration;let c=G(this,ka)+d*this.playbackRate;c-G(this,yt).valueAsNumber>0?te(this,Mt,this.playbackRate/this.duration/o):(te(this,Mt,.995*G(this,Mt)),c=G(this,yt).valueAsNumber+G(this,Mt)),this.callback(c)}}),te(this,yt,e),this.callback=i,this.fps=a}start(){G(this,it)===0&&(te(this,kt,performance.now()),te(this,Ia,G(this,kt)),te(this,Sa,0),G(this,Ma).call(this))}stop(){G(this,it)!==0&&(cancelAnimationFrame(G(this,it)),te(this,it,0))}update({start:e,duration:i,playbackRate:a}){const s=e-G(this,yt).valueAsNumber,r=Math.abs(i-this.duration);(s>0||s<-.5/i||r>=.5)&&this.callback(e),te(this,ka,e),te(this,ya,performance.now()),this.duration=i,this.playbackRate=a}}yt=new WeakMap,Ia=new WeakMap,kt=new WeakMap,ni=new WeakMap,Sa=new WeakMap,ya=new WeakMap,ka=new WeakMap,Mt=new WeakMap,it=new WeakMap,Ma=new WeakMap;var Ws=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},R=(t,e,i)=>(Ws(t,e,"read from private field"),i?i.call(t):e.get(t)),F=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ie=(t,e,i,a)=>(Ws(t,e,"write to private field"),e.set(t,i),i),ae=(t,e,i)=>(Ws(t,e,"access private method"),i),Lt,We,La,oi,wa,Ra,li,di,wt,Rt,ci,Vs,mo,Ks,Da,Gs,Ca,qs,Oa,Ys,Qs,po,ui,Pa,zs,Eo;const Qc=t=>{const e=t.range,i=ot(+vo(t)),a=ot(+t.mediaSeekableEnd),s=i&&a?p("{currentTime} of {totalTime}",{currentTime:i,totalTime:a}):p("video not loaded, unknown time.");e.setAttribute("aria-valuetext",s)};function zc(t){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${n.MEDIA_PREVIEW_IMAGE}], [${n.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${n.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${n.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${n.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${n.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${n.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${n.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${Cs.shadowRootOptions.mode}">
            ${Cs.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}const Ua=(t,e=t.mediaCurrentTime)=>{const i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;if(Number.isNaN(a))return 0;const s=(e-i)/(a-i);return Math.max(0,Math.min(s,1))},vo=(t,e=t.range.valueAsNumber)=>{const i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,a=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;return Number.isNaN(a)?0:e*(a-i)+i};class xa extends et{constructor(){super(),F(this,Vs),F(this,Da),F(this,Ca),F(this,Oa),F(this,Qs),F(this,ui),F(this,zs),F(this,Lt,null),F(this,We,void 0),F(this,La,void 0),F(this,oi,void 0),F(this,wa,void 0),F(this,Ra,void 0),F(this,li,void 0),F(this,di,void 0),F(this,wt,void 0),F(this,Rt,void 0),F(this,ci,()=>{ae(this,Vs,mo).call(this)?R(this,We).start():R(this,We).stop()}),F(this,Ks,a=>{this.dragging||(Ba(a)&&(this.range.valueAsNumber=a),R(this,Rt)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),ie(this,La,this.shadowRoot.querySelectorAll('[part~="box"]')),ie(this,wa,this.shadowRoot.querySelector('[part~="preview-box"]')),ie(this,Ra,this.shadowRoot.querySelector('[part~="current-box"]'));const i=getComputedStyle(this);ie(this,li,parseInt(i.getPropertyValue("--media-box-padding-left"))),ie(this,di,parseInt(i.getPropertyValue("--media-box-padding-right"))),ie(this,We,new Yc(this.range,R(this,Ks),60))}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_PAUSED,n.MEDIA_DURATION,n.MEDIA_SEEKABLE,n.MEDIA_CURRENT_TIME,n.MEDIA_PREVIEW_IMAGE,n.MEDIA_PREVIEW_TIME,n.MEDIA_PREVIEW_CHAPTER,n.MEDIA_BUFFERED,n.MEDIA_PLAYBACK_RATE,n.MEDIA_LOADING,n.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",p("seek")),R(this,ci).call(this),ie(this,Lt,this.getRootNode()),(e=R(this,Lt))==null||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),R(this,We).stop(),(e=R(this,Lt))==null||e.removeEventListener("transitionstart",this),ie(this,Lt,null)}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),i!=a&&(e===n.MEDIA_CURRENT_TIME||e===n.MEDIA_PAUSED||e===n.MEDIA_ENDED||e===n.MEDIA_LOADING||e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE?(R(this,We).update({start:Ua(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),R(this,ci).call(this),Qc(this)):e===n.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===n.MEDIA_DURATION||e===n.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=R(this,wt),this.updateBar()))}get mediaChaptersCues(){return R(this,wt)}set mediaChaptersCues(e){var i;ie(this,wt,e),this.updateSegments((i=R(this,wt))==null?void 0:i.map(a=>({start:Ua(this,a.startTime),end:Ua(this,a.endTime)})))}get mediaPaused(){return y(this,n.MEDIA_PAUSED)}set mediaPaused(e){k(this,n.MEDIA_PAUSED,e)}get mediaLoading(){return y(this,n.MEDIA_LOADING)}set mediaLoading(e){k(this,n.MEDIA_LOADING,e)}get mediaDuration(){return P(this,n.MEDIA_DURATION)}set mediaDuration(e){W(this,n.MEDIA_DURATION,e)}get mediaCurrentTime(){return P(this,n.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){W(this,n.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return P(this,n.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){W(this,n.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){const e=this.getAttribute(n.MEDIA_BUFFERED);return e?e.split(" ").map(i=>i.split(":").map(a=>+a)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(n.MEDIA_BUFFERED);return}const i=e.map(a=>a.join(":")).join(" ");this.setAttribute(n.MEDIA_BUFFERED,i)}get mediaSeekable(){const e=this.getAttribute(n.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(n.MEDIA_SEEKABLE);return}this.setAttribute(n.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;const[,i=this.mediaDuration]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaSeekableStart(){var e;const[i=0]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaPreviewImage(){return U(this,n.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){C(this,n.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return P(this,n.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){W(this,n.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return y(this,n.MEDIA_ENDED)}set mediaEnded(e){k(this,n.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;const i=this.mediaBuffered;if(!i.length)return;let a;if(this.mediaEnded)a=1;else{const r=this.mediaCurrentTime,[,o=this.mediaSeekableStart]=(e=i.find(([d,c])=>d<=r&&r<=c))!=null?e:[];a=Ua(this,o)}const{style:s}=H(this.shadowRoot,"#buffered");s.setProperty("width",`${a*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;const i=H(this.shadowRoot,"#current-rail"),a=H(this.shadowRoot,'[part~="current-box"]'),s=ae(this,Da,Gs).call(this,R(this,Ra)),r=ae(this,Ca,qs).call(this,s,this.range.valueAsNumber),o=ae(this,Oa,Ys).call(this,s,this.range.valueAsNumber);i.style.transform=`translateX(${r})`,i.style.setProperty("--_range-width",`${s.range.width}`),a.style.setProperty("--_box-shift",`${o}`),a.style.setProperty("--_box-width",`${s.box.width}px`),a.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":ae(this,zs,Eo).call(this);break;case"pointermove":ae(this,Qs,po).call(this,e);break;case"pointerup":R(this,Rt)&&ie(this,Rt,!1);break;case"pointerdown":ie(this,Rt,!0);break;case"pointerleave":ae(this,ui,Pa).call(this,null);break;case"transitionstart":lt(e.target,this)&&setTimeout(()=>R(this,ci).call(this),0);break}}}Lt=new WeakMap,We=new WeakMap,La=new WeakMap,oi=new WeakMap,wa=new WeakMap,Ra=new WeakMap,li=new WeakMap,di=new WeakMap,wt=new WeakMap,Rt=new WeakMap,ci=new WeakMap,Vs=new WeakSet,mo=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Vr(this)},Ks=new WeakMap,Da=new WeakSet,Gs=function(t){var e;const a=((e=this.getAttribute("bounds")?$t(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?e:this).getBoundingClientRect(),s=this.range.getBoundingClientRect(),r=t.offsetWidth,o=-(s.left-a.left-r/2),d=a.right-s.left-r/2;return{box:{width:r,min:o,max:d},bounds:a,range:s}},Ca=new WeakSet,qs=function(t,e){let i=`${e*100}%`;const{width:a,min:s,max:r}=t.box;if(!a)return i;if(Number.isNaN(s)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${s}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(r)){const d=`calc(1 / var(--_range-width) * 100 * ${r}% - var(--media-box-padding-right))`;i=`min(${i}, ${d})`}return i},Oa=new WeakSet,Ys=function(t,e){const{width:i,min:a,max:s}=t.box,r=e*t.range.width;if(r<a+R(this,li)){const o=t.range.left-t.bounds.left-R(this,li);return`${r-i/2+o}px`}if(r>s-R(this,di)){const o=t.bounds.right-t.range.right-R(this,di);return`${r+i/2-o-t.range.width}px`}return 0},Qs=new WeakSet,po=function(t){const e=[...R(this,La)].some(I=>t.composedPath().includes(I));if(!this.dragging&&(e||!t.composedPath().includes(this))){ae(this,ui,Pa).call(this,null);return}const i=this.mediaSeekableEnd;if(!i)return;const a=H(this.shadowRoot,"#preview-rail"),s=H(this.shadowRoot,'[part~="preview-box"]'),r=ae(this,Da,Gs).call(this,R(this,wa));let o=(t.clientX-r.range.left)/r.range.width;o=Math.max(0,Math.min(1,o));const d=ae(this,Ca,qs).call(this,r,o),c=ae(this,Oa,Ys).call(this,r,o);a.style.transform=`translateX(${d})`,a.style.setProperty("--_range-width",`${r.range.width}`),s.style.setProperty("--_box-shift",`${c}`),s.style.setProperty("--_box-width",`${r.box.width}px`);const A=Math.round(R(this,oi))-Math.round(o*i);Math.abs(A)<1&&o>.01&&o<.99||(ie(this,oi,o*i),ae(this,ui,Pa).call(this,R(this,oi)))},ui=new WeakSet,Pa=function(t){this.dispatchEvent(new l.CustomEvent(h.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))},zs=new WeakSet,Eo=function(){R(this,We).stop();const t=vo(this);this.dispatchEvent(new l.CustomEvent(h.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))},xa.shadowRootOptions={mode:"open"},xa.getContainerTemplateHTML=zc,l.customElements.get("media-time-range")||l.customElements.define("media-time-range",xa);var Zc=xa,Xc=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},_o=(t,e,i)=>(Xc(t,e,"read from private field"),i?i.call(t):e.get(t)),Jc=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},$a;const jc=1,eu=t=>t.mediaMuted?0:t.mediaVolume,tu=t=>`${Math.round(t*100)}%`;class fo extends et{constructor(){super(...arguments),Jc(this,$a,()=>{const e=this.range.value,i=new l.CustomEvent(h.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)})}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_VOLUME,n.MEDIA_MUTED,n.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute("aria-label",p("volume")),this.range.addEventListener("input",_o(this,$a))}disconnectedCallback(){this.range.removeEventListener("input",_o(this,$a)),super.disconnectedCallback()}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),(e===n.MEDIA_VOLUME||e===n.MEDIA_MUTED)&&(this.range.valueAsNumber=eu(this),this.range.setAttribute("aria-valuetext",tu(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return P(this,n.MEDIA_VOLUME,jc)}set mediaVolume(e){W(this,n.MEDIA_VOLUME,e)}get mediaMuted(){return y(this,n.MEDIA_MUTED)}set mediaMuted(e){k(this,n.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return U(this,n.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){C(this,n.MEDIA_VOLUME_UNAVAILABLE,e)}}$a=new WeakMap,l.customElements.get("media-volume-range")||l.customElements.define("media-volume-range",fo);var iu=fo;function au(t){return`
      <style>
        :host {
          min-width: 4ch;
          padding: var(--media-button-padding, var(--media-control-padding, 10px 5px));
          width: 100%;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 1rem;
          font-weight: var(--media-button-font-weight, normal);
        }

        #checked-indicator {
          display: none;
        }

        :host([${n.MEDIA_LOOP}]) #checked-indicator {
          display: block;
        }
      </style>
      
      <span id="icon">
     </span>

      <div id="checked-indicator">
        <svg aria-hidden="true" viewBox="0 1 24 24" part="checked-indicator indicator">
          <path d="m10 15.17 9.193-9.191 1.414 1.414-10.606 10.606-6.364-6.364 1.414-1.414 4.95 4.95Z"/>
        </svg>
      </div>
    `}function su(){return p("Loop")}class Na extends K{constructor(){super(...arguments),this.container=null}static get observedAttributes(){return[...super.observedAttributes,n.MEDIA_LOOP]}connectedCallback(){var e;super.connectedCallback(),this.setAttribute("role","switch"),this.container=((e=this.shadowRoot)==null?void 0:e.querySelector("#icon"))||null,this.container&&(this.container.textContent=p("Loop"))}attributeChangedCallback(e,i,a){super.attributeChangedCallback(e,i,a),e===n.MEDIA_LOOP&&this.container&&this.setAttribute("aria-checked",this.mediaLoop?"true":"false")}get mediaLoop(){return y(this,n.MEDIA_LOOP)}set mediaLoop(e){k(this,n.MEDIA_LOOP,e)}handleClick(){const e=!this.mediaLoop,i=new l.CustomEvent(h.MEDIA_LOOP_REQUEST,{composed:!0,bubbles:!0,detail:e});this.dispatchEvent(i)}}Na.getSlotTemplateHTML=au,Na.getTooltipContentHTML=su,l.customElements.get("media-loop-button")||l.customElements.define("media-loop-button",Na);var ru=Na;export{id as MediaAirplayButton,od as MediaCaptionsButton,hd as MediaCastButton,jl as MediaChromeButton,ll as MediaChromeDialog,Ed as MediaChromeRange,rl as MediaContainer,fd as MediaControlBar,Ql as MediaController,kd as MediaDurationDisplay,Pd as MediaErrorDialog,Wd as MediaFullscreenButton,Ka as MediaGestureReceiver,ml as MediaKeyboardShortcutsDialog,Yd as MediaLiveButton,Zd as MediaLoadingIndicator,ru as MediaLoopButton,tc as MediaMuteButton,sc as MediaPipButton,Ec as MediaPlayButton,cc as MediaPlaybackRateButton,gc as MediaPosterImage,Ic as MediaPreviewChapterDisplay,Cs as MediaPreviewThumbnail,Lc as MediaPreviewTimeDisplay,Pc as MediaSeekBackwardButton,Fc as MediaSeekForwardButton,Td as MediaTextDisplay,Gc as MediaTimeDisplay,Zc as MediaTimeRange,ps as MediaTooltip,iu as MediaVolumeRange,Do as constants,p as t,Wo as timeUtils};
//# sourceMappingURL=/sm/573d0f1dbb12f03e7aa7e441a114d8cdbbff27c02346c52f86c5091bfd80c8aa.map