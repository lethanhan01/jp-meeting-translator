(function(){"use strict";const W=/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3400-\u4DBF]/;function B(e){return W.test(e)}const K=3,R=["you","captions","microphone","camera","participants","chat","meeting details","turn on captions","turn off captions","more options","present now","leave call"];function v(e){const t=e.trim();if(t.length<K)return!1;const o=t.toLowerCase();return R.some(n=>o===n)?!1:B(t)}const H=[".ygIcle",'[jsname="dsyhDe"]',".nMcdL",".iOzk7",'[role="region"][aria-label]','[aria-live="polite"]','[aria-live="assertive"]','[role="log"]',"[data-message-text]",".a4cQT",".CNusmb",".TBMuR",".bh44r",".Mz6pEf",".zTETae"],F=5e3;function G(){for(const e of H)try{const t=[];if(document.querySelectorAll(e).forEach(o=>{const n=V(o);v(n)&&t.push(n)}),t.length>0)return console.debug("[JP-Translator] caption via selector:",e),t}catch{}return[]}function j(e){var a;const t=[],o=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n=o.nextNode(),r=0;for(;n&&r<F;){r++;const s=((a=n.textContent)==null?void 0:a.trim())??"";v(s)&&t.push(s),n=o.nextNode()}return t.length>0&&console.debug("[JP-Translator] caption via text-walk, nodes scanned:",r),t}function X(){var o;const e=[],t=document.querySelectorAll("*");for(let n=0;n<t.length;n++){const r=t[n];if(r.children.length>20)continue;const a=((o=r.textContent)==null?void 0:o.trim())??"";a.length>500||v(a)&&e.push(a)}return e.length>0&&console.debug("[JP-Translator] caption via full-scan"),e}function V(e){const t=[];return e.childNodes.forEach(o=>{var n;if(o.nodeType===Node.TEXT_NODE){const r=((n=o.textContent)==null?void 0:n.trim())??"";r.length>0&&t.push(r)}}),t.length>0?t[t.length-1]:""}function U(){let e;return e=G(),e.length===0&&(e=j(document.body)),e.length===0&&(e=X()),e.length===0?(console.debug("[JP-Translator] no Japanese caption found in DOM"),[]):[...new Set(e)]}const O="jp-caption-translator-overlay";let i=null;function q(){var h;(h=document.getElementById(O))==null||h.remove();const e=document.createElement("div");e.id=O,e.style.cssText=`
    position: fixed;
    bottom: 90px;
    right: 20px;
    z-index: 2147483647;
    width: 420px;
    max-width: calc(100vw - 40px);
    background: rgba(15, 15, 20, 0.93);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.7);
    font-family: 'Segoe UI', 'Noto Sans JP', 'Hiragino Sans', sans-serif;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    opacity: 0;
    transition: opacity 0.2s ease;
    user-select: none;
  `;const t=document.createElement("div");t.style.cssText=`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: rgba(255,255,255,0.07);
    cursor: grab;
    flex-shrink: 0;
  `;const o=document.createElement("span");o.textContent="🇯🇵 JP Translator",o.style.cssText="font-size: 12px; color: rgba(255,255,255,0.6); font-weight: 600; letter-spacing: 0.5px;";const n=document.createElement("button");n.textContent="🗑",n.title="Clear history",n.style.cssText=`
    background: none; border: none; color: rgba(255,255,255,0.4);
    cursor: pointer; font-size: 13px; padding: 2px 6px; border-radius: 4px;
    transition: color 0.15s;
  `,n.onmouseenter=()=>{n.style.color="#fff"},n.onmouseleave=()=>{n.style.color="rgba(255,255,255,0.4)"},n.onclick=()=>{i&&(i.body.innerHTML="",i.lastOriginal="",i.lastTranslationEl=null)},t.appendChild(o),t.appendChild(n);const r=document.createElement("div");r.style.cssText=`
    flex: 1;
    overflow-y: auto;
    max-height: 320px;
    min-height: 80px;
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,0.2) transparent;
  `;const a=document.createElement("div");a.style.cssText=`
    padding: 5px 14px 7px;
    font-size: 11px;
    color: rgba(255,255,255,0.45);
    border-top: 1px solid rgba(255,255,255,0.07);
    min-height: 22px;
    flex-shrink: 0;
  `,e.appendChild(t),e.appendChild(r),e.appendChild(a),document.body.appendChild(e);let s=0,u=0,l=!1;return t.addEventListener("mousedown",c=>{l=!0,t.style.cursor="grabbing";const f=e.getBoundingClientRect();s=c.clientX-f.left,u=c.clientY-f.top,c.preventDefault()}),document.addEventListener("mousemove",c=>{if(!l)return;const f=Math.max(0,Math.min(c.clientX-s,window.innerWidth-e.offsetWidth)),x=Math.max(0,Math.min(c.clientY-u,window.innerHeight-e.offsetHeight));e.style.left=`${f}px`,e.style.top=`${x}px`,e.style.right="auto",e.style.bottom="auto"}),document.addEventListener("mouseup",()=>{l=!1,t.style.cursor="grab"}),i={container:e,body:r,statusBar:a,lastOriginal:"",lastTranslationEl:null},i}function b(){return i&&document.body.contains(i.container)?i:q()}function C(){const e=b();e.container.style.display="flex",requestAnimationFrame(()=>{e.container.style.opacity="1"})}function w(e,t){const o=b();if(C(),e===o.lastOriginal&&o.lastTranslationEl)o.lastTranslationEl.textContent=t;else{const n=document.createElement("div");n.style.cssText=`
      border-left: 2px solid rgba(255,255,255,0.15);
      padding-left: 10px;
    `;const r=document.createElement("div");r.textContent=e,r.style.cssText="font-size: 12px; color: rgba(255,255,255,0.5); margin-bottom: 3px; word-break: break-word;";const a=document.createElement("div");a.textContent=t,a.style.cssText="font-size: 16px; color: #ffffff; font-weight: 600; line-height: 1.5; word-break: break-word;",n.appendChild(r),n.appendChild(a),o.body.appendChild(n),o.lastOriginal=e,o.lastTranslationEl=a,o.body.scrollTop=o.body.scrollHeight}o.statusBar.textContent=""}function Y(e){const t=b();C(),t.statusBar.textContent=`⚠️ ${e}`,t.statusBar.style.color="#fca5a5"}function E(e){const t=b();C(),t.statusBar.textContent=e,t.statusBar.style.color="rgba(255,255,255,0.45)"}function Q(){i&&(i.container.style.opacity="0",setTimeout(()=>{i&&(i.container.style.display="none")},200))}const Z="https://api.openai.com/v1/chat/completions",ee="https://translate.googleapis.com/translate_a/single",k={Japanese:"ja",Vietnamese:"vi",English:"en",Chinese:"zh-CN","Chinese (Simplified)":"zh-CN",Korean:"ko"};async function te(e,t,o,n){const r=k[t]??"ja",a=k[o]??"vi",s=`${ee}?client=gtx&sl=${r}&tl=${a}&dt=t&q=${encodeURIComponent(e)}`,u=await fetch(s,{signal:n});if(!u.ok)throw new Error(`Google Translate error: HTTP ${u.status}`);return(await u.json())[0].map(c=>c[0]).join("").trim()}function ne(e,t){return`Translate the following ${e} meeting caption into natural ${t}. Keep the meaning concise and clear. Do not add explanations. Return only the ${t} translation.`}function oe(e,t){throw e===429?new Error("Rate limit exceeded. Please wait and try again."):e===401?new Error("Invalid API key. Please check your Settings."):new Error(`OpenAI API error: ${t||`HTTP ${e}`}`)}async function ae(e,t,o){var I,_,J;const{text:n,apiKey:r,model:a,sourceLanguage:s,targetLanguage:u}=e;if(!r)throw new Error("API key is missing. Please configure it in Settings.");const l=await fetch(Z,{method:"POST",signal:o,headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({model:a,stream:!0,messages:[{role:"system",content:ne(s,u)},{role:"user",content:n}],max_tokens:256,temperature:.3})});if(!l.ok){const T=await l.json().catch(()=>({}));oe(l.status,((I=T==null?void 0:T.error)==null?void 0:I.message)??"")}if(!l.body)throw new Error("No response body from OpenAI.");const h=l.body.getReader(),c=new TextDecoder;let f="",x="";try{for(;;){const{done:T,value:de}=await h.read();if(T)break;x+=c.decode(de,{stream:!0});const D=x.split(`
`);x=D.pop()??"";for(const M of D){if(!M.startsWith("data: "))continue;const $=M.slice(6).trim();if($!=="[DONE]")try{const z=((J=(_=JSON.parse($).choices[0])==null?void 0:_.delta)==null?void 0:J.content)??"";z&&(f+=z,t(f))}catch{}}}}finally{h.releaseLock()}return f.trim()}const re=1500,se=200,p=new Map,g=new Set;let m=null,y="",d=null;function A(e,t){if(p.size>=se){const o=p.keys().next().value;o!==void 0&&p.delete(o)}p.set(e,t)}function ie(){p.clear(),g.clear(),y=""}function S(e){m===null&&(y="",m=setInterval(()=>{L(e)},re),L(e))}function P(){d&&(d.abort(),d=null),m!==null&&(clearInterval(m),m=null),y="",g.clear()}async function L(e){const t=U();if(t.length===0){console.debug("[JP-Translator] no caption detected");return}for(const a of t)if(!g.has(a)){const s=p.get(a);s!==void 0&&(g.add(a),w(a,s))}const o=t.filter(a=>!p.has(a)&&a!==y);if(o.length===0)return;const n=o[0];console.debug("[JP-Translator] translating:",n),y=n,d&&d.abort(),d=new AbortController;const{signal:r}=d;E("⏳ Translating…");try{let a;e.provider==="google"?(a=await te(n,e.sourceLanguage,e.targetLanguage,r),a&&(A(n,a),g.add(n),w(n,a))):(a=await ae({text:n,apiKey:e.apiKey,model:e.model,sourceLanguage:e.sourceLanguage,targetLanguage:e.targetLanguage},s=>w(n,s),r),a&&(A(n,a),g.add(n),w(n,a)))}catch(a){if(a instanceof Error&&a.name==="AbortError")return;const s=a instanceof Error?a.message:"Translation error. Please check API key/settings.";console.error("[JP-Translator] translation error:",s),Y(s)}finally{d=null}}const le={apiKey:"",model:"gpt-4o-mini",sourceLanguage:"Japanese",targetLanguage:"Vietnamese",isEnabled:!1,provider:"google"};async function N(){return new Promise(e=>{chrome.storage.local.get(le,t=>{e(t)})})}chrome.runtime.onMessage.addListener((e,t,o)=>(ce(e).then(o).catch(()=>o({ok:!1})),!0));async function ce(e){switch(e.type){case"START_TRANSLATION":{const t=await N();return t.provider!=="google"&&!t.apiKey?(E("⚠️ No API key. Please configure in Settings."),{ok:!1}):(E("🔄 Waiting for Japanese captions…"),S(t),{ok:!0})}case"STOP_TRANSLATION":return P(),Q(),{ok:!0};case"SETTINGS_UPDATED":{const t=await N();return P(),ie(),t.isEnabled&&(t.provider==="google"||!!t.apiKey)&&S(t),{ok:!0}}case"GET_STATUS":return{ok:!0};default:return{ok:!1}}}N().then(e=>{e.isEnabled&&(e.provider==="google"||!!e.apiKey)&&(E("🔄 Waiting for Japanese captions…"),S(e))})})();
