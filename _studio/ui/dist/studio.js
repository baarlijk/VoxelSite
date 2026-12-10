(()=>{var yd=e=>{throw TypeError(e)};var wr=(e,t,s)=>t.has(e)||yd("Cannot "+s);var Pe=(e,t,s)=>(wr(e,t,"read from private field"),s?s.call(e):t.get(e)),Rt=(e,t,s)=>t.has(e)?yd("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),ns=(e,t,s,n)=>(wr(e,t,"write to private field"),n?n.call(e,s):t.set(e,s),s),_s=(e,t,s)=>(wr(e,t,"access private method"),s);var Ls,Ts,En,Is,To,$r,kr=class{constructor(t={}){Rt(this,To);Rt(this,Ls,new Map);Rt(this,Ts,new Map);Rt(this,En,!1);Rt(this,Is,new Map);for(let[s,n]of Object.entries(t))Pe(this,Ls).set(s,n)}get(t,s=void 0){return Pe(this,Ls).has(t)?Pe(this,Ls).get(t):s}set(t,s){let n=Pe(this,Ls).get(t);n!==s&&(Pe(this,Ls).set(t,s),Pe(this,En)?Pe(this,Is).has(t)?Pe(this,Is).get(t).newValue=s:Pe(this,Is).set(t,{newValue:s,oldValue:n}):_s(this,To,$r).call(this,t,s,n))}update(t){this.batch(()=>{for(let[s,n]of Object.entries(t))this.set(s,n)})}on(t,s){return Pe(this,Ts).has(t)||Pe(this,Ts).set(t,new Set),Pe(this,Ts).get(t).add(s),()=>{var n;(n=Pe(this,Ts).get(t))==null||n.delete(s)}}batch(t){if(Pe(this,En)){t();return}ns(this,En,!0),Pe(this,Is).clear();try{t()}finally{ns(this,En,!1);for(let[s,{newValue:n,oldValue:o}]of Pe(this,Is))_s(this,To,$r).call(this,s,n,o);Pe(this,Is).clear()}}toJSON(){return Object.fromEntries(Pe(this,Ls))}};Ls=new WeakMap,Ts=new WeakMap,En=new WeakMap,Is=new WeakMap,To=new WeakSet,$r=function(t,s,n){let o=Pe(this,Ts).get(t);if(o)for(let i of o)try{i(s,n)}catch(r){console.error(`[state] Error in "${t}" listener:`,r)}let a=Pe(this,Ts).get("*");if(a)for(let i of a)try{i(t,s,n)}catch(r){console.error("[state] Error in wildcard listener:",r)}};var B=new kr({user:null,sessionToken:null,siteName:"",route:"chat",routeParams:{},theme:localStorage.getItem("vs-theme")||"forge",sidebarWidth:parseInt(localStorage.getItem("vs-sidebar-width")||"440",10),mobileView:"chat",activeConversationId:null,activePageScope:null,messages:[],conversations:[],aiStreaming:!1,aiStreamContent:"",pages:[],currentPage:null,previewUrl:null,previewDirty:!1,loading:!1,error:null,toast:null});B.on("theme",e=>{localStorage.setItem("vs-theme",e),document.documentElement.setAttribute("data-theme",e)});B.on("sidebarWidth",e=>{localStorage.setItem("vs-sidebar-width",String(e))});var Io,Kn,Yn,Jn,Xn,Zn,Ms,Ya,Sr,Er=class{constructor(){Rt(this,Ms);Rt(this,Io,[]);Rt(this,Kn,null);Rt(this,Yn,!1);Rt(this,Jn,null);Rt(this,Xn,null);Rt(this,Zn,!1)}on(t,s){let n=[],o=t.replace(/:([a-zA-Z_]+)/g,(a,i)=>(n.push(i),"([^/]+)"));return Pe(this,Io).push({pattern:t,regex:new RegExp(`^${o}$`),paramNames:n,handler:s}),this}onNotFound(t){return ns(this,Kn,t),this}beforeEach(t){return ns(this,Jn,t),this}start(){Pe(this,Yn)||(ns(this,Yn,!0),window.addEventListener("hashchange",()=>_s(this,Ms,Ya).call(this)),_s(this,Ms,Ya).call(this))}navigate(t){window.location.hash=`/${t}`}refresh(){ns(this,Xn,null),_s(this,Ms,Ya).call(this)}get current(){return _s(this,Ms,Sr).call(this)}};Io=new WeakMap,Kn=new WeakMap,Yn=new WeakMap,Jn=new WeakMap,Xn=new WeakMap,Zn=new WeakMap,Ms=new WeakSet,Ya=async function(){if(Pe(this,Zn))return;let t=_s(this,Ms,Sr).call(this),s=Pe(this,Xn);if(!(t===s&&Pe(this,Yn))){if(Pe(this,Jn)&&s!==null){ns(this,Zn,!0);try{if(await Pe(this,Jn).call(this,t,s)===!1){window.history.replaceState(null,"",`#/${s}`);return}}finally{ns(this,Zn,!1)}}ns(this,Xn,t);for(let n of Pe(this,Io)){let o=t.match(n.regex);if(o){let a={};n.paramNames.forEach((i,r)=>{a[i]=decodeURIComponent(o[r+1])}),B.batch(()=>{B.set("route",n.pattern),B.set("routeParams",a)}),n.handler(a);return}}Pe(this,Kn)?(B.set("route","404"),Pe(this,Kn).call(this,t)):this.navigate("chat")}},Sr=function(){return(window.location.hash||"#/chat").replace(/^#\/?/,"")};var Pt=new Er;var Cr=(()=>{var s,n,o;let t=(((s=globalThis.location)==null?void 0:s.pathname)??((o=(n=globalThis.window)==null?void 0:n.location)==null?void 0:o.pathname)??"/_studio/").match(/^(\/(?:[a-zA-Z0-9._~!$&()+,;=@-]|%[a-fA-F0-9]{2}|\/)*)_studio(?:\/|$)/);if(!t)return"/_studio";try{if(decodeURIComponent(t[1]).split("/").some(a=>a==="."||a===".."||/[\\\x00-\x20\x7f]/.test(a)))return"/_studio"}catch{return"/_studio"}return`${t[1].replaceAll("&","%26")}_studio`})();function Ce(e=""){return`${Cr}/${e.replace(/^\/+/,"")}`}function Wt(e){return Cr==="/_studio"?e:`${Cr}:${e}`}var wd=Ce("api/router.php"),Zs=0;function Kv(e,t){var s;t||["POST","PUT","DELETE"].includes(e)&&(Zs++,Zs===1&&((s=window.__vsSetGlobalStatus)==null||s.call(window,"saving")))}function Mo(e,t,s){var n,o;s||["POST","PUT","DELETE"].includes(e)&&(Zs=Math.max(0,Zs-1),Zs===0&&(t?(n=window.__vsSetGlobalStatus)==null||n.call(window,"saved"):(o=window.__vsSetGlobalStatus)==null||o.call(window,"error")))}async function Ja(e,t,s=null,n={}){var l,c;let{silent:o=!1,...a}=n,i={Accept:"application/json"};if(["POST","PUT","DELETE"].includes(e)){let d=$d();d&&(i["X-VS-Token"]=d)}s!==null&&(i["Content-Type"]="application/json");let r={method:e,headers:i,credentials:"same-origin",...a};s!==null&&(r.body=JSON.stringify(s)),Kv(e,o);try{let[d,u]=t.split("?"),p=`${wd}?_path=${encodeURIComponent(d)}${u?"&"+u:""}`,m=await fetch(p,r),f=await m.json().catch(()=>null);if(m.status===401)return B.get("user")&&B.set("user",null),Mo(e,!1,o),f!=null&&f.error?{ok:!1,error:f.error}:{ok:!1,error:{code:"unauthorized",message:"Session expired. Please sign in again."}};if(f&&!f.ok&&f.error)return f.error.code==="demo_mode"?(window.showToast&&window.showToast(f.error.message||"Demo mode \u2014 this action is disabled.","warning"),!o&&["POST","PUT","DELETE"].includes(e)&&(Zs=Math.max(0,Zs-1),Zs===0&&((l=window.__vsSetGlobalStatus)==null||l.call(window,"idle")))):Mo(e,!1,o),{ok:!1,error:f.error,...(c=f.data)!=null&&c.operation?{data:f.data}:{}};let y=m.ok===!1||m.status>=400;return y||!f||typeof f!="object"||Array.isArray(f)||f.ok===!1?(Mo(e,!1,o),{ok:!1,error:{code:y?"server_error":"invalid_response",message:y?`The server could not complete the request (${m.status}). Try again.`:"The server returned an unexpected response. Refresh and try again."}}):(Mo(e,!0,o),{ok:!0,data:f.data||f})}catch{return Mo(e,!1,o),{ok:!1,error:{code:"network_error",message:"Cannot reach the server. Check your connection."}}}}var W={get:(e,t)=>Ja("GET",e,null,t),post:(e,t,s)=>Ja("POST",e,t,s),put:(e,t,s)=>Ja("PUT",e,t,s),delete:(e,t,s)=>Ja("DELETE",e,t,s)},_r=new Map,Ao=new Map,Xa=()=>{var e;return((e=B.get("user"))==null?void 0:e.id)??"anonymous"},Lr=(e,t)=>Wt(`vs_pending_website:${Xa()}:${t}:${e}`);function Ze(e,t="post"){let s=Lr(e,t),n=Ao.get(s);if(!n)try{n=JSON.parse(sessionStorage.getItem(s)||"null")}catch{}return n!=null&&n.body?{...n.body}:null}function kd(e,t="post"){let s=Lr(e,t),n=new Set(Ao.keys());try{for(let a=0;a<sessionStorage.length;a++)n.add(sessionStorage.key(a))}catch{}let o=[];for(let a of n){if(typeof a!="string"||!a.startsWith(s))continue;let i=e+a.slice(s.length),r=Ze(i,t);r&&o.push({endpoint:i,body:r})}return o}function we(e,t={},s="post",n={}){let o=Lr(e,s),a=JSON.stringify(Object.fromEntries(Object.entries(t).sort(([l],[c])=>l.localeCompare(c)))),i=_r.get(o);if(i)return i.fingerprint===a?i.promise:Promise.resolve({ok:!1,error:{code:"operation_pending",message:"This action is still running. Wait for its result before changing the request."}});let r=Yv(o,e,t,a,s,n).finally(()=>_r.delete(o));return _r.set(o,{fingerprint:a,promise:r}),r}async function Yv(e,t,s,n,o,a){var m,f,y,g,b;let i=Xa();if(!["post","put","delete"].includes(o))throw new Error("Unsupported website mutation method.");let r=Ao.get(e);if(!r)try{r=JSON.parse(sessionStorage.getItem(e)||"null")}catch{}if(r!=null&&r.fingerprint&&r.fingerprint!==n)return{ok:!1,error:{code:"operation_pending",message:"An earlier request for this action still needs attention. Retry that request before starting another."}};if(!r){let v=crypto.getRandomValues(new Uint8Array(16));r={id:`website_${Array.from(v,w=>w.toString(16).padStart(2,"0")).join("")}`,fingerprint:n,body:s}}r={...r,fingerprint:n,body:s},Ao.set(e,r);let l=a.retainInput===!1?{id:r.id,body:a.publicInput||{},sensitive:!0}:r;try{sessionStorage.setItem(e,JSON.stringify(l))}catch{}let c={...s,operation_id:r.id},d=await W[o](t,c),u=0;for(;d.ok&&((f=(m=d.data)==null?void 0:m.operation)==null?void 0:f.status)==="applying"&&u++<100;){if(Xa()!==i)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Reopen this view before continuing."}};d=await W[o](t,{...c,checkpoint:d.data.operation.checkpoint})}if(Xa()!==i)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Reopen this view to inspect the result."}};let p=(y=d.data)==null?void 0:y.operation;if(["succeeded","failed_restored","expired","cancelled"].includes(p==null?void 0:p.status)||!p&&["invalid_schema","content_conflict","review_expired"].includes((g=d.error)==null?void 0:g.code)){Ao.delete(e);try{sessionStorage.removeItem(e)}catch{}}return(p==null?void 0:p.status)==="succeeded"?d:p?{...d,ok:!1,error:((b=p.result)==null?void 0:b.error)||{code:p.status,message:p.status==="recovery_required"?"This change needs recovery. Its operation and backup are retained; do not start another website change.":"This change is still pending. Retry the same action to continue its retained operation."}}:d}async function ms(e,t,s={}){var k,$;let{onToken:n=()=>{},onStatus:o=()=>{},onConversation:a=()=>{},onPromptId:i=()=>{},onFile:r=()=>{},onDone:l=()=>{},onEvaluation:c=()=>{},onWarning:d=()=>{},onError:u=()=>{},signal:p=null,requireTerminal:m=!1}=s,f=$d(),y={"Content-Type":"application/json",Accept:"text/event-stream"};f&&(y["X-VS-Token"]=f);let g=!1,b=0,v=0,w=t.conversation_id||null;try{let K=function(J){if(!J.trim())return;let I="";for(let R of J.split(`
`))R.startsWith(":")||R.startsWith("data: ")&&(I+=R.slice(6));if(!I)return;let C;try{C=JSON.parse(I)}catch{return}switch(C.type||"message"){case"token":v++,n(C.content||"");break;case"status":o(C);break;case"conversation":w=C.conversation_id||w,a(C.conversation_id||"");break;case"prompt_id":i(C.prompt_id||0);break;case"file_complete":b++,r(C);break;case"done":g=!0,l(C);break;case"evaluation":c(C);break;case"warning":d(C.message||"");break;case"error":g=!0,u(C);break}},x={method:"POST",headers:y,credentials:"same-origin",body:JSON.stringify(t)};p&&(x.signal=p);let[E,S]=e.split("?"),_=`${wd}?_path=${encodeURIComponent(E)}${S?"&"+S:""}`,q=await fetch(_,x);if(!q.ok){let J=await q.json().catch(()=>null);u({code:((k=J==null?void 0:J.error)==null?void 0:k.code)||"http_error",message:(($=J==null?void 0:J.error)==null?void 0:$.message)||`Server error (${q.status})`});return}let G=q.body.getReader(),H=new TextDecoder,Y="";for(;;){let{done:J,value:I}=await G.read();if(J)break;Y+=H.decode(I,{stream:!0});let C=Y.split(`

`);Y=C.pop();for(let j of C)K(j)}if(Y.trim()&&K(Y),!g){if(m){u({code:"stream_interrupted",message:"The connection closed before the server confirmed the result.",outcome_unknown:!0});return}let J=w;J?(o("Waiting for server to finish..."),await xd(J,{onDone:l,onError:u,onFile:r,onStatus:o})):(b>0||v>0)&&l({files_modified:[],message:"",soft_close:!0})}}catch(x){if(g)return;if(m&&!g){u({code:"stream_interrupted",message:"The connection closed before the server confirmed the result.",outcome_unknown:!0});return}if(x.name==="AbortError"){l({cancelled:!0,message:"Generation stopped."});return}if(g)return;if(b>0||v>0){let E=w;E?(o("Server is still generating \u2014 waiting for completion..."),await xd(E,{onDone:l,onError:u,onFile:r,onStatus:o})):l({files_modified:[],message:"",soft_close:!0})}else u({code:"stream_error",message:"Could not reach the Studio server. Check your connection, then try again."})}}async function xd(e,{onDone:t,onError:s,onFile:n,onStatus:o}){var r;let i=0;for(let l=0;l<120;l++){await new Promise(c=>setTimeout(c,3e3));try{let{ok:c,data:d}=await W.get(`/ai/conversations/${e}`);if(!c||!((r=d==null?void 0:d.conversation)!=null&&r.prompts))continue;let u=d.conversation.prompts,p=u[u.length-1];if(!p)continue;let m=p.files_modified?JSON.parse(p.files_modified):[];if(m.length>i){for(let f=i;f<m.length;f++)n({path:m[f],action:"write"});i=m.length}if(p.status==="streaming"){let f=Math.round((Date.now()-new Date(p.created_at).getTime())/1e3);o(`Server is still generating... (${f}s)`);continue}p.status==="success"?t({message:p.ai_message||"",files_modified:m,revision_id:p.revision_id||null,polled:!0}):p.status==="partial"?t({message:p.ai_message||"",files_modified:m,partial:!0,polled:!0}):s({code:"generation_failed",message:p.error_message||"Generation failed on the server."});return}catch{}}t({files_modified:[],message:"",partial:!0,soft_close:!0})}function $d(){return B.get("sessionToken")}var Jv="data-theme",Tr="dark";function Ed(){let e=B.get("theme")||localStorage.getItem("vs-theme")||Tr;return Sd(e),e}function Sd(e){let t=e||Tr;return document.documentElement.setAttribute(Jv,t),localStorage.setItem("vs-theme",t),B.set("theme",t),t}function Za(){let e=B.get("theme")||Tr;return Sd(e==="dark"?"light":"dark")}var Qa=new Map,Cd=new Map;async function ot(e){var s,n;let t=await W.get(`/files/content?path=${encodeURIComponent(e)}`);if(t.ok&&((s=t.data)!=null&&s.content_sha256)&&((n=t.data)!=null&&n.draft_version)){let o=t.data;Qa.set(`${e}:${o.content_sha256}`,{hash:o.content_sha256,version:o.draft_version,content:o.content})}return t}function _d(e){if(e!=null&&e.draft_version)for(let t of e.files||[])Cd.set(t.path,{hash:t.content_sha256,version:e.draft_version})}var ei=()=>({ok:!1,error:{code:"content_conflict",message:"Read and review this source before changing it."}});async function ct(e,t=null){var a;let s;if(t!=null&&t.draft_version)s={hash:t.content_sha256,version:t.draft_version};else if(typeof t=="string"){let i=new TextEncoder().encode(t),r=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",i)),l=>l.toString(16).padStart(2,"0")).join("");s=Qa.get(`${e.path}:${r}`)}else s=Qa.get(`${e.path}:${e.expected_content_sha256}`);if(!(s!=null&&s.hash)||!(s!=null&&s.version))return ei();let n={path:e.path,content:e.content,expected_content_sha256:s.hash,base_draft_version:e.base_draft_version||s.version},o=await we("/files/content",n,"put",{retainInput:!1,publicInput:{path:n.path,expected_content_sha256:n.expected_content_sha256,base_draft_version:n.base_draft_version}});return o.ok&&((a=o.data)!=null&&a.content_sha256)&&Qa.set(`${e.path}:${o.data.content_sha256}`,{hash:o.data.content_sha256,version:o.data.draft_version,content:e.content}),o}function Ld(e,t){return t?we("/files/create",{path:e,base_draft_version:t,expected_content_sha256:null}):Promise.resolve(ei())}function Td(e){let t=Cd.get(e);return t!=null&&t.hash?we(`/files?path=${encodeURIComponent(e)}`,{base_draft_version:t.version,expected_content_sha256:t.hash},"delete"):Promise.resolve(ei())}function Id(e){return e?we("/files/compile-tailwind",{base_draft_version:e}):Promise.resolve(ei())}var Md=typeof document<"u"?document.createElement("span"):null;function h(e){return e?(Md.textContent=e,Md.innerHTML):""}function X(e){return e?String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;"):""}var Xv={".php":"php",".css":"css",".json":"json",".js":"javascript",".html":"html",".htm":"html",".md":"markdown",".xml":"xml",".svg":"xml",".txt":"plaintext"};function Bo(e=""){let t=String(e||"").toLowerCase();for(let[s,n]of Object.entries(Xv))if(t.endsWith(s))return n;return"plaintext"}function Ir(e){if(e===0)return"0 B";let t=1024,s=["B","KB","MB","GB"],n=Math.floor(Math.log(e)/Math.log(t));return parseFloat((e/Math.pow(t,n)).toFixed(1))+" "+s[n]}function Ro(e){let t=new Date(e),n=new Date-t,o=Math.floor(n/1e3),a=Math.floor(o/60),i=Math.floor(a/60),r=Math.floor(i/24);return o<60?"Just now":a<60?`${a} min${a!==1?"s":""} ago`:i<24?`${i} hour${i!==1?"s":""} ago`:r===1?"Yesterday":r<30?`${r} days ago`:t.toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"})}function As(e){if(!e)return"";let t=Date.now(),s=new Date(e).getTime(),n=t-s,o=Math.floor(n/6e4),a=Math.floor(n/36e5),i=Math.floor(n/864e5);return o<1?"Just now":o<60?`${o} min ago`:a<24?`${a} hr ago`:i<7?`${i} day${i>1?"s":""} ago`:new Date(e).toLocaleDateString()}function Po(e=16){let t="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%",s=new Uint8Array(e);return crypto.getRandomValues(s),Array.from(s,n=>t[n%t.length]).join("")}function Do(e,t=40){if(!e)return"";let s=e.replace(/^https?:\/\//,"").replace(/^www\./,"").replace(/\/+$/,"");return s.length>t&&(s=s.substring(0,t-1)+"\u2026"),s}function Be(e){e.classList.remove("is-visible"),setTimeout(()=>e.remove(),350)}function Re(e,t){let s=null;e.addEventListener("mousedown",n=>{s=n.target}),e.addEventListener("click",n=>{n.target===e&&s===e&&t(n)})}function Ie({title:e="Confirm Action",description:t="Are you sure?",confirmLabel:s="Confirm",cancelLabel:n="Cancel",danger:o=!1}){return new Promise(a=>{var d,u;let i=document.getElementById("vs-confirm-overlay");i&&i.remove();let r=document.createElement("div");r.id="vs-confirm-overlay",r.className="vs-modal-overlay",r.innerHTML=`
      <div class="vs-modal" style="max-width: 520px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">${h(e)}</h2>
          <p class="vs-modal-desc">${h(t)}</p>
        </div>
        <div class="vs-modal-footer">
          <button id="vs-confirm-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">${h(n)}</button>
          <button id="vs-confirm-ok" class="vs-btn ${o?"vs-btn-danger":"vs-btn-primary"} vs-btn-sm" type="button">${h(s)}</button>
        </div>
      </div>
    `;let l=p=>{p.key==="Escape"&&(p.preventDefault(),c(!1))},c=p=>{document.removeEventListener("keydown",l),Be(r),a(p)};document.body.appendChild(r),requestAnimationFrame(()=>r.classList.add("is-visible")),Re(r,()=>c(!1)),(d=document.getElementById("vs-confirm-cancel"))==null||d.addEventListener("click",()=>c(!1)),(u=document.getElementById("vs-confirm-ok"))==null||u.addEventListener("click",()=>c(!0)),document.addEventListener("keydown",l),setTimeout(()=>{var p;return(p=document.getElementById("vs-confirm-ok"))==null?void 0:p.focus()},220)})}function Ad({title:e="Enter Value",description:t="",label:s="Value",placeholder:n="",initialValue:o="",confirmLabel:a="Continue",inputType:i="text",helpText:r="",inputPattern:l=""}){return new Promise(c=>{var g,b;let d=document.getElementById("vs-prompt-overlay");d&&d.remove();let u=document.createElement("div");u.id="vs-prompt-overlay",u.className="vs-modal-overlay";let p=l?` pattern="${h(l)}"`:"",m=i==="textarea"?`<textarea id="vs-prompt-input" class="vs-input w-full" rows="4" placeholder="${h(n)}" style="resize: vertical;">${h(o)}</textarea>`:`<input id="vs-prompt-input" type="text" class="vs-input w-full" placeholder="${h(n)}" value="${h(o)}"${p}>`;u.innerHTML=`
      <div class="vs-modal" style="max-width: 560px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">${h(e)}</h2>
          ${t?`<p class="vs-modal-desc">${h(t)}</p>`:""}
        </div>
        <div class="vs-modal-body">
          ${s?`<label class="block text-sm text-vs-text-secondary mb-1">${h(s)}</label>`:""}
          ${m}
          ${r?`<p class="text-xs text-vs-text-ghost" style="margin-top: 6px;">${h(r)}</p>`:""}
        </div>
        <div class="vs-modal-footer">
          <button id="vs-prompt-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
          <button id="vs-prompt-ok" class="vs-btn vs-btn-primary vs-btn-sm" type="button">${h(a)}</button>
        </div>
      </div>
    `;let f=v=>{Be(u),c(v)};document.body.appendChild(u),requestAnimationFrame(()=>u.classList.add("is-visible"));let y=u.querySelector("#vs-prompt-input");setTimeout(()=>y==null?void 0:y.focus(),220),Re(u,()=>f(null)),(g=u.querySelector("#vs-prompt-cancel"))==null||g.addEventListener("click",()=>f(null)),(b=u.querySelector("#vs-prompt-ok"))==null||b.addEventListener("click",()=>{f(((y==null?void 0:y.value)||"").trim())}),y==null||y.addEventListener("keydown",v=>{i==="textarea"?v.key==="Enter"&&(v.metaKey||v.ctrlKey)&&(v.preventDefault(),f(((y==null?void 0:y.value)||"").trim())):v.key==="Enter"&&(v.preventDefault(),f(((y==null?void 0:y.value)||"").trim())),v.key==="Escape"&&(v.preventDefault(),f(null))})})}var Zv=new Set(["page","partial","component"]),Qv=new Set(["partial","component"]),Mr={unsafe:"Contains dynamic PHP. Use the Code Editor for full control."};function Sn(e){if(!e||typeof e!="object")return{sourceFile:"",sourceKind:"unsafe",nodeKey:"",includeChain:[],instanceKey:"",editable:!1};let t=typeof e.sourceFile=="string"?e.sourceFile:"",s=typeof e.sourceKind=="string"?e.sourceKind:"unsafe",n=typeof e.nodeKey=="string"?e.nodeKey:"",o=e.editable===!0||e.editable==="true",a=[];Array.isArray(e.includeChain)?a=e.includeChain:typeof e.includeChain=="string"&&e.includeChain&&(a=e.includeChain.split(",").map(r=>r.trim()).filter(Boolean));let i=[t,s,n].filter(Boolean).join("::");return{sourceFile:t,sourceKind:s,nodeKey:n,includeChain:a,instanceKey:i,editable:o}}function ti(e){return e?Zv.has(e.sourceKind)&&e.editable:!1}function Bd(e){return e?ti(e)?null:e.sourceKind==="unsafe"&&!e.sourceFile?"Could not determine the source file. Changes cannot be saved safely.":Mr[e.sourceKind]||Mr.unsafe:Mr.unsafe}function Rd(e){return e?Qv.has(e.sourceKind):!1}var L={archive:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',database:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>',box:'<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',sun:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',moon:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',send:'<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',monitor:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',tabletSmartphone:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>',smartphone:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12" y2="18"/></svg>',fileText:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',undo:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',redo:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>',publish:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/><polyline points="16 16 12 12 8 16"/></svg>',externalLink:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',camera:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',logOut:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',newChat:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',history:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',chevronDown:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',messageCircle:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',home:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',pencil:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>',trash2:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>',arrowUpRight:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',gripVertical:'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',users:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',mail:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',briefcase:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',layoutGrid:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',redirects:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>',seo:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',languages:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',globe:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',shoppingBag:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',book:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',folder:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>',folderOpen:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2"/></svg>',fileCode:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>',fileJson:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"/><path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>',type:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M17 3v18"/><path d="M3 7h4"/><path d="M3 11h4"/><path d="M3 15h4"/><path d="M17 7h4"/><path d="M17 11h4"/><path d="M17 15h4"/></svg>',music:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',filePdf:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',x:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',eyeOff:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>',alignLeft:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="17" x2="3" y1="10" y2="10"/><line x1="21" x2="3" y1="6" y2="6"/><line x1="21" x2="3" y1="14" y2="14"/><line x1="17" x2="3" y1="18" y2="18"/></svg>',hash:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>',toggleLeft:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="6" ry="6"/><circle cx="8" cy="12" r="2"/></svg>',calendar:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',list:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',rotateCcw:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',chevronRight:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',info:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',filePlus:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/></svg>',download:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',alertTriangle:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',loader:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',cloudOff:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 3 16.5h2.5"/><path d="M21.02 16.65A5 5 0 0 0 18 7h-1.26A8 8 0 0 0 9.4 3.7"/></svg>',chevronUp:'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',userPlus:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>',lock:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',shield:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',zap:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',copy2:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',inbox:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',panelLeft:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',settings:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',save:'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="0.5" fill="currentColor"/><circle cx="17.5" cy="10.5" r="0.5" fill="currentColor"/><circle cx="8.5" cy="7.5" r="0.5" fill="currentColor"/><circle cx="6.5" cy="12.5" r="0.5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',mic:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/></svg>',micOff:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19v3"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M16.95 16.95A7 7 0 0 1 5 12v-2"/><path d="M18.89 13.23A7 7 0 0 0 19 12v-2"/><path d="m2 2 20 20"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/></svg>',puzzle:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/></svg>',paintbrush:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/></svg>',penTool:'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/></svg>'};var Pd={success:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',error:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',warning:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',info:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>'},Dd='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',qd=["success","error","warning","info"];function Nd(){let e=document.getElementById("vs-toast-container");return e||(e=document.createElement("div"),e.id="vs-toast-container",e.className="vs-toast-container",document.body.appendChild(e),e)}function qo(e){e._dismissed||(e._dismissed=!0,e._autoTimer&&(clearTimeout(e._autoTimer),e._autoTimer=null),e.classList.add("vs-toast-exit"),e.addEventListener("animationend",()=>e.remove(),{once:!0}),setTimeout(()=>{e.parentNode&&e.remove()},250))}function T(e,t="success",s=3200){var i;if(!e)return;let n=Nd(),o=qd.includes(t)?t:"success",a=document.createElement("div");a.className=`vs-toast vs-toast-${o}`,a.innerHTML=`
    <span class="vs-toast-icon">${Pd[o]}</span>
    <span class="vs-toast-message">${h(String(e))}</span>
    <button type="button" class="vs-toast-dismiss" aria-label="Dismiss">${Dd}</button>
    <div class="vs-toast-progress" style="animation-duration: ${s}ms;"></div>
  `,(i=a.querySelector(".vs-toast-dismiss"))==null||i.addEventListener("click",r=>{r.stopPropagation(),qo(a)}),n.appendChild(a),a._autoTimer=setTimeout(()=>qo(a),s)}window.showToast=T;function fs(e,t,s,n="success"){var l,c;if(!e)return;let o=Nd(),a=qd.includes(n)?n:"success",i=8e3,r=document.createElement("div");r.className=`vs-toast vs-toast-${a}`,r.style.cursor="default",r.innerHTML=`
    <span class="vs-toast-icon">${Pd[a]}</span>
    <span class="vs-toast-message">${h(String(e))}</span>
    <button type="button" class="vs-toast-action">${h(t)}</button>
    <button type="button" class="vs-toast-dismiss" aria-label="Dismiss">${Dd}</button>
    <div class="vs-toast-progress" style="animation-duration: ${i}ms;"></div>
  `,(l=r.querySelector(".vs-toast-action"))==null||l.addEventListener("click",d=>{d.stopPropagation(),s(),qo(r)}),(c=r.querySelector(".vs-toast-dismiss"))==null||c.addEventListener("click",d=>{d.stopPropagation(),qo(r)}),o.appendChild(r),r._autoTimer=setTimeout(()=>qo(r),i)}function No(e){return e.get("aiConfigured")===!0}function Od({read:e,visible:t,busy:s,initial:n,changed:o}){let a=null,i=!1;return{async refresh(){if(i||!t()||s())return!1;i=!0;try{let r=await e(),l=r!=null&&r.ok?r.data:null;return!l||!/^draft:\d+$/.test(l.draft_version)?!1:(a===null?await n(l):a!==l.draft_version&&await o(l),a=l.draft_version,!0)}catch{return!1}finally{i=!1}}}}async function Ar({tabs:e,read:t,buffer:s,apply:n,alive:o=()=>!0,version:a}){var l,c,d,u,p,m,f,y,g,b;let i=[],r=[];for(let v of[...e]){if(!o())break;let w=v.baseline,k=v.path,$=await t(k);if(!o()||!e.includes(v)||v.path!==k||v.baseline!==w)continue;let x=!($!=null&&$.ok)&&["not_found","file_not_found"].includes((l=$==null?void 0:$.error)==null?void 0:l.code);if(!($!=null&&$.ok)&&!x){r.push(v.path);continue}let E=x?null:(c=$.data)==null?void 0:c.content;if(E!==null&&typeof E!="string"){r.push(v.path);continue}if(E===w){v.contentHash=((d=$.data)==null?void 0:d.content_sha256)||null,v.draftVersion=((u=$.data)==null?void 0:u.draft_version)||a,v.externalConflict=null;continue}let S=s(v);if(x||v.dirty||S!==w){let _=((p=$.data)==null?void 0:p.content_sha256)||null;(((m=v.externalConflict)==null?void 0:m.content)!==E||((f=v.externalConflict)==null?void 0:f.contentHash)!==_||((y=v.externalConflict)==null?void 0:y.missing)!==x)&&(v.externalConflict={content:E,contentHash:_,version:a,missing:x}),i.push(v.path)}else v.baseline=E,v.contentHash=((g=$.data)==null?void 0:g.content_sha256)||null,v.draftVersion=((b=$.data)==null?void 0:b.draft_version)||a,v._buffer=E,v.dirty=!1,v.externalConflict=null,n(v,E)}return{conflicts:i,failed:r}}function Br(e,t,s){let n=e.externalConflict;return!n||n.missing||!n.contentHash?!1:(e.baseline=n.content,e.contentHash=n.contentHash,e.draftVersion=n.version,e._buffer=t==="saved"?n.content:s,e.dirty=e._buffer!==e.baseline,e.externalConflict=null,!0)}function Rr(e,t,s,n){e.baseline=t,e.contentHash=s||null,e._buffer=n,e.dirty=n!==t}var Pr=null,Oo=null,Ho=new Map;async function gs(e){if(!e.startsWith("_prompts/"))return ot(e);let t=await W.get(`/settings/prompts/content?path=${encodeURIComponent(e.slice(9))}`);return t.ok&&Ho.set(e,{version:t.data.prompt_version,hash:t.data.content_sha256}),t}async function Dr(e){if(!e.path.startsWith("_prompts/"))return ct(e);let t=Ho.get(e.path),s=t==null?void 0:t.version;if(!s||e.expected_content_sha256&&e.expected_content_sha256!==t.hash)return{ok:!1,error:{code:"content_conflict",message:"Reload this prompt before saving its override."}};let n=await we("/settings/prompts/content",{path:e.path.slice(9),version:s,content:e.content},"put");return n.ok?gs(e.path):n}async function em(e){if(!Ho.has(e)){let s=await gs(e);if(!s.ok)return s}let t=await we("/settings/prompts/content",{path:e.slice(9),version:Ho.get(e).version},"delete");return t.ok&&Ho.delete(e),t}function Hd(){return`
    <div class="vs-editor-layout">
      <!-- File Tree Sidebar -->
      <div id="editor-sidebar" class="vs-editor-sidebar" style="position: relative; display: flex; flex-direction: column;${(()=>{try{let e=JSON.parse(sessionStorage.getItem("vs-editor-state"));return e!=null&&e.sidebarWidth?` width: ${e.sidebarWidth}px;`:""}catch{return""}})()}">
        <div class="vs-editor-sidebar-header">
          <span class="vs-editor-sidebar-title">Explorer</span>
          <div style="display:flex;gap:2px;">
            <button id="editor-new-file" class="vs-btn vs-btn-ghost vs-btn-icon" title="New file" style="width:28px;height:28px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M9 15h6"/><path d="M12 18v-6"/></svg>
            </button>
            <button id="editor-refresh-tree" class="vs-btn vs-btn-ghost vs-btn-icon" title="Refresh file list" style="width:28px;height:28px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          </div>
        </div>
        <div style="flex: 1; overflow-y: auto;">
          <!-- SITE FILES -->
          <div class="vs-explorer-section">
            <div class="vs-explorer-section-header" data-section="site">
              <svg class="vs-explorer-caret" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              <span>SITE FILES</span>
            </div>
            <div id="editor-tree" class="vs-editor-tree" style="padding-bottom: 8px;">
              <div class="text-xs text-vs-text-ghost py-4 text-center">Loading files\u2026</div>
            </div>
          </div>
          <!-- SEO & AI -->
          <div class="vs-explorer-section">
            <div class="vs-explorer-section-header" data-section="config">
              <svg class="vs-explorer-caret" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              <span>SEO & AI</span>
            </div>
            <div id="editor-tree-config" class="vs-editor-tree" style="padding-bottom: 8px;">
            </div>
          </div>
          <!-- SYSTEM PROMPTS -->
          <div class="vs-explorer-section">
            <div class="vs-explorer-section-header" data-section="prompts">
              <svg class="vs-explorer-caret" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              <span>SYSTEM PROMPTS</span>
            </div>
            <div id="editor-tree-prompts" class="vs-editor-tree" style="padding-bottom: 8px;">
            </div>
          </div>
        </div>
        <div id="editor-sidebar-resize" class="vs-editor-resize"></div>
      </div>

      <!-- Main Editor Area -->
      <div class="vs-editor-main">
        <!-- Editor Topbar -->
        <div class="vs-editor-topbar" style="display: flex; align-items: stretch; justify-content: space-between; border-bottom: 1px solid var(--vs-border-subtle); background: var(--vs-bg-surface); height: 44px;">
          <!-- Tab Bar Wrapper -->
          <div style="flex: 1; display: flex; align-items: stretch; min-width: 0; position: relative;">
            <!-- Scroll Left Button -->
            <button id="editor-tab-scroll-left" class="vs-tab-scroll-btn" style="display: none; position: absolute; left: 0; top: 0; bottom: 0; width: 24px; background: linear-gradient(to right, var(--vs-bg-surface) 60%, transparent); border: none; align-items: center; justify-content: flex-start; padding-left: 4px; z-index: 10; cursor: pointer; color: var(--vs-text-secondary);">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <!-- Tab Bar -->
            <div id="editor-tab-bar" class="vs-editor-tabs" style="flex: 1; min-width: 0; scroll-behavior: auto;">
              <div class="vs-editor-tab-empty"></div>
            </div>
            <!-- Scroll Right Button -->
            <button id="editor-tab-scroll-right" class="vs-tab-scroll-btn" style="display: none; position: absolute; right: 0; top: 0; bottom: 0; width: 24px; background: linear-gradient(to left, var(--vs-bg-surface) 60%, transparent); border: none; align-items: center; justify-content: flex-end; padding-right: 4px; z-index: 10; cursor: pointer; color: var(--vs-text-secondary);">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
          <!-- Editor Controls -->
          <div class="vs-editor-controls" style="display: flex; align-items: center; gap: 6px; padding: 0 12px; flex-shrink: 0;">
            <button id="editor-word-wrap-btn" class="vs-btn vs-btn-ghost vs-btn-icon" title="Toggle Word Wrap" style="width: 28px; height: 28px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16-3 3 3 3"/><path d="M3 12h14.5a1 1 0 0 1 0 7H13"/><path d="M3 19h6"/><path d="M3 5h18"/></svg>
            </button>
            <select id="editor-font-size-select" class="vs-input" title="Editor Text Size" style="height: 28px; font-size: 11px; padding: 0 24px 0 8px; width: auto; min-width: 60px; background-size: 12px; background-position: right 6px center;">
              <option value="11">11px</option>
              <option value="12">12px</option>
              <option value="13">13px</option>
              <option value="14">14px</option>
              <option value="15">15px</option>
              <option value="16">16px</option>
              <option value="18">18px</option>
            </select>
          </div>
        </div>

        <div id="editor-external-conflict" hidden></div>

        <!-- Editor Host -->
        <div id="editor-host" class="vs-editor-host" style="position: relative;">
          <div id="editor-empty-state" class="vs-editor-empty">
            <div class="vs-empty-state-inner">
              <div class="vs-empty-state-icon">${L.fileCode}</div>
              <p class="vs-empty-state-title">No file open</p>
              <p class="vs-empty-state-desc">Select a file from the explorer to start editing,<br>or create a new file.</p>
            </div>
          </div>
          <div id="editor-monaco-container" style="width:100%;height:100%;display:none;"></div>
        </div>

        <!-- Editor Footer -->
        <div class="vs-editor-footer">
          <div id="editor-file-info" class="vs-code-meta">No file open</div>
          <div class="vs-editor-footer-actions">
            <span id="editor-status" class="vs-code-status" data-state="muted">Ready</span>
            <button id="editor-save-btn" class="vs-btn vs-btn-ghost vs-btn-xs" disabled>Saved</button>
          </div>
        </div>
      </div>
    </div>
  `}async function jd(){var Q;let e=(()=>{try{return JSON.parse(sessionStorage.getItem("vs-editor-state")||"null")}catch{return null}})(),t={files:[],treeData:{site:[],config:[],prompts:[]},openTabs:[],activeTab:null,monacoInstance:null,monaco:null,disposed:!1,fontSize:(e==null?void 0:e.fontSize)||13,wordWrap:(e==null?void 0:e.wordWrap)||!1,sidebarWidth:(e==null?void 0:e.sidebarWidth)||null,expandedFolders:new Set((e==null?void 0:e.expandedFolders)||["_partials","assets","assets/css","assets/js","assets/data","assets/forms","_prompts/actions"]),expandedSections:new Set((e==null?void 0:e.expandedSections)||["site","config","prompts"]),_pendingRestore:e?{tabs:e.openTabs||[],active:e.activeTab}:null};window.__hasUnsavedEditorChanges=()=>!t||!t.openTabs?!1:t.openTabs.some(M=>M.dirty);let s=()=>{try{sessionStorage.setItem("vs-editor-state",JSON.stringify({openTabs:t.openTabs.map(M=>M.path),activeTab:t.activeTab,fontSize:t.fontSize,wordWrap:t.wordWrap,sidebarWidth:t.sidebarWidth,expandedFolders:[...t.expandedFolders],expandedSections:[...t.expandedSections]}))}catch{}};window.__vsEditorPage={reconcileExternalDraft:M=>st(M),dispose:()=>{s(),t.disposed=!0,t.monacoInstance&&(t.monacoInstance.dispose(),t.monacoInstance=null)},reconcileMove:async(M,A)=>{if(t.disposed)return;let F=t.openTabs.find(oe=>oe.path===M);if(!F)return;F.path=A,t.activeTab===M&&(t.activeTab=A);let{ok:V,data:z}=await gs(A);V&&typeof(z==null?void 0:z.content)=="string"&&(F.baseline=z.content,F.contentHash=z.content_sha256||null,F.draftVersion=z.draft_version||null,F._buffer=z.content,F.dirty=!1,t.activeTab===A&&t.monacoInstance&&U(z.content,A)),await ne(),_(),S(),pe(),Ge(),s()},reconcileDelete:async M=>{if(t.disposed)return;let A=t.openTabs.findIndex(F=>F.path===M);if(A!==-1){if(t.openTabs.splice(A,1),t.activeTab===M){let F=t.openTabs[Math.min(A,t.openTabs.length-1)];F?await j(F.path):(t.activeTab=null,ee(),pe(),Ge())}await ne(),_(),S(),s()}}};let n=document.getElementById("editor-tree"),o=document.getElementById("editor-tree-config"),a=document.getElementById("editor-tree-prompts"),i=document.getElementById("editor-tab-bar"),r=document.getElementById("editor-host"),l=document.getElementById("editor-empty-state"),c=document.getElementById("editor-monaco-container"),d=document.getElementById("editor-file-info"),u=document.getElementById("editor-status"),p=document.getElementById("editor-save-btn"),m=document.getElementById("editor-refresh-tree"),f=document.getElementById("editor-new-file"),y=document.getElementById("editor-sidebar"),g=document.getElementById("editor-sidebar-resize"),b=document.getElementById("editor-font-size-select"),v=document.getElementById("editor-word-wrap-btn");b&&(b.value=t.fontSize);let w=()=>{v&&(t.wordWrap?(v.style.color="var(--vs-accent)",v.style.backgroundColor="var(--vs-accent-dim)"):(v.style.color="var(--vs-text-ghost)",v.style.backgroundColor="transparent"))};w();let k=(M,A="muted")=>{u&&(u.textContent=M,u.dataset.state=A)},$=M=>{let A=t.files.find(F=>F.path===M);return(A==null?void 0:A.readonly)===!0},x=M=>{let A=M.toLowerCase();return A.endsWith(".php")?'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>':A.endsWith(".css")?'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 12h4"/><path d="M10 16h4"/><path d="M12 12v4"/></svg>':A.endsWith(".js")||A.endsWith(".json")?'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1"/><path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/></svg>':'<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>'},E=(M,A="")=>{let F=[],V={},z=Z=>{if(V[Z])return V[Z];let ae=Z.split("/"),le=ae[ae.length-1],ce=ae.slice(0,-1).join("/"),$e=A?A+Z:Z,he={name:le,path:$e,type:"folder",children:[]};return V[Z]=he,ce?z(ce).children.push(he):F.push(he),he};for(let Z of M){let le=(A&&Z.path.startsWith(A)?Z.path.substring(A.length):Z.path).split("/");if(le.length===1)F.push({name:le[0],path:Z.path,type:"file",meta:Z});else{let ce=le.slice(0,-1).join("/");z(ce).children.push({name:le[le.length-1],path:Z.path,type:"file",meta:Z})}}let oe=Z=>{Z.sort((ae,le)=>ae.type!==le.type?ae.type==="folder"?-1:1:ae.name.localeCompare(le.name));for(let ae of Z)ae.type==="folder"&&oe(ae.children)};return oe(F),F},S=()=>{if(!n)return;let M=(oe,Z=0)=>oe.map(ae=>{var Lt,de;if(ae.type==="folder"){let Ae=t.expandedFolders.has(ae.path);return`
            <div class="vs-tree-item" data-folder="${h(ae.path)}" style="--tree-indent: ${Z};">
              <span class="vs-tree-folder-toggle" data-expanded="${Ae}">${L.chevronRight}</span>
              <span class="vs-tree-item-icon">${Ae?L.folderOpen||L.folder:L.folder}</span>
              <span class="vs-tree-item-name">${h(ae.name)}</span>
            </div>
            <div class="vs-tree-folder-children" data-folder-children="${h(ae.path)}" data-collapsed="${!Ae}">
              ${M(ae.children,Z+1)}
            </div>
          `}let le=t.activeTab===ae.path,ce=t.openTabs.find(Ae=>Ae.path===ae.path),$e=ce!=null&&ce.dirty?" \u2022":"",He=$(ae.path)?' <span style="opacity: 0.5; font-size: 0.9em; margin-left: 4px;">(read-only)</span>':"",ke=((Lt=ae.meta)==null?void 0:Lt.custom)===!0,xe=((de=ae.meta)==null?void 0:de.protected)===!0,Me="";return ae.path==="assets/css/tailwind.css"?Me=`
            <button class="vs-tree-item-restore" data-compile-tailwind="true" title="Recompile Tailwind CSS">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>`:xe?ke&&(Me=`
            <button class="vs-tree-item-restore" data-restore-file="${h(ae.path)}" title="Reset to default system prompt">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            </button>`):Me=`
            <button class="vs-tree-item-delete" data-delete-file="${h(ae.path)}" title="Delete file">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>`,`
          <div class="vs-tree-item" data-file="${h(ae.path)}" data-active="${le}" style="--tree-indent: ${Z};">
            <span style="width: 14px; flex-shrink: 0;"></span><!-- toggle spacer for perfect vertical alignment -->
            <span class="vs-tree-item-icon">${x(ae.path)}</span>
            <span class="vs-tree-item-name">${h(ae.name)}${He}${$e}</span>
            ${Me}
          </div>
        `}).join(""),A=(oe,Z,ae)=>{let le=ae.querySelector(".vs-explorer-caret");t.expandedSections.has(oe)?(Z.style.display="block",ae.classList.add("is-expanded")):(Z.style.display="none",ae.classList.remove("is-expanded"))},F=document.querySelector('[data-section="site"]'),V=document.querySelector('[data-section="config"]'),z=document.querySelector('[data-section="prompts"]');F&&A("site",n,F),V&&o&&A("config",o,V),z&&a&&A("prompts",a,z),n.innerHTML=M(t.treeData.site),o&&(o.innerHTML=M(t.treeData.config)),a&&(a.innerHTML=M(t.treeData.prompts)),D()},_=()=>{if(i){if(t.openTabs.length===0){i.innerHTML='<div class="vs-editor-tab-empty"></div>';return}i.innerHTML=t.openTabs.map(M=>{let A=M.path===t.activeTab,F=M.path.split("/").pop(),z=$(M.path)?' <span style="opacity:0.5; font-size:0.9em; margin-left:4px;">(read-only)</span>':"";return`
        <div class="vs-editor-tab" data-tab="${h(M.path)}" data-active="${A}" data-dirty="${M.dirty}">
          <span class="vs-editor-tab-dot"></span>
          <span class="vs-editor-tab-label">${h(F)}${z}</span>
          <button class="vs-editor-tab-close" data-close-tab="${h(M.path)}" title="Close">${L.x}</button>
        </div>
      `}).join("")+'<div class="vs-editor-tab-empty"></div>',N(),Y()}},q=null,G=M=>{if(!i)return;let A=8,F=()=>{i.scrollLeft+=M==="left"?-A:A,Y()};F(),q=setInterval(F,16)},H=()=>{q&&(clearInterval(q),q=null)},Y=()=>{let M=document.getElementById("editor-tab-scroll-left"),A=document.getElementById("editor-tab-scroll-right");if(!i||!M||!A)return;let F=i.scrollLeft>0,V=i.scrollLeft<i.scrollWidth-i.clientWidth-1;M.style.display=F?"flex":"none",A.style.display=V?"flex":"none"};i&&(i.addEventListener("scroll",Y,{passive:!0}),window.addEventListener("resize",Y,{passive:!0}));let K=document.getElementById("editor-tab-scroll-left"),J=document.getElementById("editor-tab-scroll-right");K&&(K.addEventListener("mousedown",()=>G("left")),K.addEventListener("mouseup",H),K.addEventListener("mouseleave",H)),J&&(J.addEventListener("mousedown",()=>G("right")),J.addEventListener("mouseup",H),J.addEventListener("mouseleave",H));let I=()=>{l&&(l.style.display="none"),c&&(c.style.display=""),t.monacoInstance&&t.monacoInstance.layout()},C=async M=>{if(t.disposed)return;let A=t.openTabs.find(Z=>Z.path===M);if(A){await j(M);return}k("Loading\u2026");let{ok:F,data:V,error:z}=await gs(M);if(!F){T((z==null?void 0:z.message)||"Could not load file.","error"),k("Load failed","error");return}let oe=typeof(V==null?void 0:V.content)=="string"?V.content:"";A={path:M,baseline:oe,contentHash:V.content_sha256||null,draftVersion:V.draft_version||null,dirty:!1},t.openTabs.push(A),I(),await j(M),U(oe,M),k("Ready"),s()},j=async M=>{if(t.disposed)return;let A=t.openTabs.find(V=>V.path===t.activeTab);A&&t.monacoInstance&&(A._buffer=t.monacoInstance.getValue()),t.activeTab=M;let F=t.openTabs.find(V=>V.path===M);if(F&&t.monacoInstance){let V=F._buffer!==void 0?F._buffer:F.baseline;U(V,M)}pe(),Ge(),_(),setTimeout(()=>{if(i){let V=i.querySelector('.vs-editor-tab[data-active="true"]');if(V){let z=V.getBoundingClientRect(),oe=i.getBoundingClientRect();z.left<oe.left?i.scrollBy({left:z.left-oe.left,behavior:"smooth"}):z.right>oe.right&&i.scrollBy({left:z.right-oe.right,behavior:"smooth"})}}},10),S(),s()},R=async M=>{let A=t.openTabs.find(V=>V.path===M);if(A!=null&&A.dirty&&!await Ie({title:"Discard unsaved changes?",description:`"${M}" has unsaved edits.`,confirmLabel:"Discard",cancelLabel:"Cancel",danger:!0}))return;let F=t.openTabs.findIndex(V=>V.path===M);if(F!==-1){if(t.openTabs.splice(F,1),t.activeTab===M){let V=t.openTabs[Math.min(F,t.openTabs.length-1)];V?await j(V.path):(t.activeTab=null,ee(),pe(),Ge())}_(),S(),s()}},P=async M=>{var Z,ae;if((Z=window.demoGuard)!=null&&Z.call(window)||(ae=window.viewerGuard)!=null&&ae.call(window))return;let A=M.split("/").pop();if(!await Ie({title:"Delete file?",description:`Are you sure you want to permanently delete "${A}"? This cannot be undone.`,confirmLabel:"Delete",cancelLabel:"Cancel",danger:!0}))return;k("Deleting\u2026");let{ok:V,error:z}=await Td(M);if(!V){T((z==null?void 0:z.message)||"Could not delete file.","error"),k("Delete failed","error");return}let oe=t.openTabs.findIndex(le=>le.path===M);if(oe!==-1){if(t.openTabs.splice(oe,1),t.activeTab===M){let le=t.openTabs[Math.min(oe,t.openTabs.length-1)];le?await j(le.path):(t.activeTab=null,ee(),pe(),Ge())}_()}await ne(),s(),T(`Deleted ${A}`,"success"),k("Ready")},O=async M=>{var Z,ae;if((Z=window.demoGuard)!=null&&Z.call(window)||(ae=window.viewerGuard)!=null&&ae.call(window))return;let A=M.split("/").pop();if(!await Ie({title:"Reset system prompt?",description:`Are you sure you want to reset "${A}" to its original state? All your customizations will be lost.`,confirmLabel:"Reset to default",cancelLabel:"Cancel",danger:!0}))return;k("Resetting\u2026");let{ok:V,error:z}=await em(M);if(!V){T((z==null?void 0:z.message)||"Could not reset file.","error"),k("Reset failed","error");return}let oe=t.openTabs.findIndex(le=>le.path===M);if(oe!==-1){let{ok:le,data:ce}=await gs(M);if(le&&typeof(ce==null?void 0:ce.content)=="string"){let $e=t.openTabs[oe];$e.baseline=ce.content,$e.contentHash=ce.content_sha256||null,$e.draftVersion=ce.draft_version||null,$e.dirty=!1,$e._buffer=ce.content,t.activeTab===M&&U(ce.content,M)}}Ge(),await ne(),s(),T(`Reset ${A} to default`,"success"),k("Ready")},U=(M,A)=>{var V;if(!t.monacoInstance||!t.monaco)return;let F=t.monacoInstance.getModel();F&&(t.monacoInstance.setValue(M),t.monaco.editor.setModelLanguage(F,Bo(A)),t.monacoInstance.updateOptions({readOnly:window.IS_DEMO||!((V=window.canWrite)!=null&&V.call(window))||$(A)}))},ee=()=>{l&&(l.style.display=""),c&&(c.style.display="none")},pe=()=>{if(!d)return;if(!t.activeTab){d.textContent="No file open";return}let M=t.openTabs.find(z=>z.path===t.activeTab),A=t.files.find(z=>z.path===t.activeTab),F=A!=null&&A.size?`${(Number(A.size)/1024).toFixed(1)} KB`:"",V=Bo(t.activeTab).toUpperCase();d.textContent=[t.activeTab,V,F].filter(Boolean).join(" \u2022 ")};function be(M){return t.activeTab===M.path&&t.monacoInstance?t.monacoInstance.getValue():M._buffer??M.baseline}function Fe(){var V;let M=document.getElementById("editor-external-conflict");if(!M)return;let A=t.openTabs.find(z=>z.path===t.activeTab);if(M.hidden=!(A!=null&&A.externalConflict),!(A!=null&&A.externalConflict)){M.innerHTML="",M._conflict=null;return}if(M._conflict===A.externalConflict&&M.dataset.path===A.path)return;let F=(V=M.querySelector("details"))==null?void 0:V.open;M._conflict=A.externalConflict,M.dataset.path=A.path,M.innerHTML=Fd(A.externalConflict,A.path),F&&M.querySelector("details")&&(M.querySelector("details").open=!0),M.querySelectorAll("[data-external-choice]").forEach(z=>z.addEventListener("click",async()=>{var le;let oe=z.dataset.externalChoice,Z=A.externalConflict,ae=A.path;if(!(oe==="saved"&&A.dirty&&!await Ie({title:"Replace your unsaved edits?",description:"The saved version will replace this editor buffer.",confirmLabel:"Use saved version",cancelLabel:"Keep editing",danger:!0}))){if(t.disposed||!t.openTabs.includes(A)||A.path!==ae||A.externalConflict!==Z){T("The saved version changed again. Review it before choosing.","info");return}Br(A,oe,be(A))&&(t.activeTab===A.path&&U(A._buffer,A.path),Ge(),_(),S(),k(A.dirty?"Your edits are preserved. Save when ready.":"Saved version loaded",A.dirty?"warning":"muted"),(le=t.monacoInstance)==null||le.focus())}}))}async function st(M){let A=await Ar({tabs:t.openTabs,read:F=>gs(F),buffer:be,alive:()=>!t.disposed,version:M.draft_version,apply:(F,V)=>{t.activeTab===F.path&&U(V,F.path)}});return t.disposed||(await ne(),_(),pe(),Ge(),A.conflicts.length&&k("Draft changed. Your unsaved edits are preserved.","warning")),A}let Ge=()=>{var F;if(Fe(),!p)return;let M=t.openTabs.find(V=>V.path===t.activeTab);if(t.activeTab?$(t.activeTab)||!((F=window.canWrite)!=null&&F.call(window)):!1){p.disabled=!0,p.textContent="Read-Only",p.classList.remove("vs-btn-primary"),p.classList.add("vs-btn-ghost");return}if(M!=null&&M.externalConflict){p.disabled=!1,p.textContent="Review changes";return}if(!M||!M.dirty){p.disabled=!0,p.textContent="Saved",p.classList.remove("vs-btn-primary"),p.classList.add("vs-btn-ghost");return}p.disabled=!1,p.textContent="Save",p.classList.remove("vs-btn-ghost"),p.classList.add("vs-btn-primary")},kt=()=>{let M=t.openTabs.find(V=>V.path===t.activeTab);if(!M||!t.monacoInstance)return;let A=t.monacoInstance.getValue(),F=M.dirty;M.dirty=A!==M.baseline,F!==M.dirty&&(Ge(),_(),M.dirty?k("Unsaved changes","warning"):k("Ready"))},qt=async()=>{var Z,ae,le,ce,$e,he,He;if((Z=window.demoGuard)!=null&&Z.call(window)||(ae=window.viewerGuard)!=null&&ae.call(window))return;let M=t.openTabs.find(ke=>ke.path===t.activeTab);if(!M||!t.monacoInstance)return;if(M.externalConflict){(ce=(le=document.getElementById("editor-external-conflict"))==null?void 0:le.querySelector("summary"))==null||ce.focus();return}if(!M.dirty)return;if(!M.contentHash){T("Reload this file before saving so Studio can check for newer changes.","warning");return}let A=t.monacoInstance.getValue();p.disabled=!0,p.textContent="Saving\u2026",k("Saving\u2026");let{ok:F,data:V,error:z}=await Dr({path:M.path,content:A,expected_content_sha256:M.contentHash,base_draft_version:M.draftVersion});if(!F){(z==null?void 0:z.code)==="content_conflict"&&await st({draft_version:null}),p.disabled=!1,p.textContent="Save",T((z==null?void 0:z.message)||"Could not save file.","error"),k(M.externalConflict?"Draft changed. Your edits are preserved.":"Save failed","error"),Ge();return}Rr(M,A,V==null?void 0:V.content_sha256,be(M)),M.draftVersion=(V==null?void 0:V.draft_version)||null,Ge(),_(),S(),k(`${M.path}`,"muted"),M.path.toLowerCase().endsWith(".css")?($e=window.sendPreviewMessage)==null||$e.call(window,"voxelsite:reload-css"):(he=window.sendPreviewMessage)==null||he.call(window,"voxelsite:reload"),setTimeout(()=>{var ke;return(ke=window.refreshPreview)==null?void 0:ke.call(window)},400),(He=window.refreshPublishState)==null||He.call(window,{silent:!0});let oe=t.openTabs.find(ke=>ke.path==="assets/css/tailwind.css");oe&&M.path!=="assets/css/tailwind.css"&&ot("assets/css/tailwind.css").then(({ok:ke,data:xe})=>{ke&&typeof(xe==null?void 0:xe.content)=="string"&&(oe.baseline=xe.content,oe._buffer=xe.content,t.activeTab==="assets/css/tailwind.css"&&t.monacoInstance&&t.monacoInstance.setValue(xe.content))})},D=()=>{let M=A=>{A&&(A.querySelectorAll("[data-file]").forEach(F=>{F.addEventListener("click",V=>{V.target.closest("[data-delete-file]")||C(F.dataset.file)})}),A.querySelectorAll("[data-delete-file]").forEach(F=>{F.addEventListener("click",V=>{V.stopPropagation(),P(F.dataset.deleteFile)})}),A.querySelectorAll("[data-restore-file]").forEach(F=>{F.addEventListener("click",V=>{V.stopPropagation(),O(F.dataset.restoreFile)})}),A.querySelectorAll("[data-compile-tailwind]").forEach(F=>{F.addEventListener("click",async V=>{var $e,he;if(V.stopPropagation(),($e=window.demoGuard)!=null&&$e.call(window)||(he=window.viewerGuard)!=null&&he.call(window))return;F.style.opacity="0.4",F.style.pointerEvents="none",k("Compiling Tailwind\u2026");let z=await Id(Pr),{ok:oe,data:Z,error:ae}=z.ok?await ot("assets/css/tailwind.css"):z;if(oe&&await ne(),F.style.opacity="",F.style.pointerEvents="",!oe){T((ae==null?void 0:ae.message)||"Tailwind compilation failed.","error"),k("Compile failed","error");return}let le="assets/css/tailwind.css",ce=t.openTabs.find(He=>He.path===le);ce&&(ce.baseline=Z.content,ce.contentHash=Z.content_sha256||null,ce.draftVersion=Z.draft_version||null,ce.dirty=!1,t.activeTab===le&&t.monacoInstance&&t.monacoInstance.setValue(Z.content)),T("Tailwind CSS is up to date.","success"),k("Compiled")})}),A.querySelectorAll(".vs-tree-folder-toggle, .vs-tree-item[data-folder]").forEach(F=>{F.addEventListener("click",V=>{V.stopPropagation();let z=F.closest(".vs-tree-item"),oe=z.dataset.folder;if(!oe)return;let Z=t.expandedFolders.has(oe);Z?t.expandedFolders.delete(oe):t.expandedFolders.add(oe);let ae=!Z,le=z.querySelector(".vs-tree-folder-toggle");le&&le.setAttribute("data-expanded",String(ae));let ce=z.nextElementSibling;ce&&ce.classList.contains("vs-tree-folder-children")&&(ce.setAttribute("data-collapsed",String(!ae)),ce.style.display=ae?"":"none");let $e=z.querySelector(".vs-tree-item-icon");$e&&($e.innerHTML=ae?L.folderOpen||L.folder:L.folder),s()})}))};M(n),M(o),M(a),document.querySelectorAll(".vs-explorer-section-header").forEach(A=>{A.dataset.bound||(A.dataset.bound="true",A.addEventListener("click",()=>{let F=A.dataset.section,V=A.closest(".vs-explorer-section"),z=V==null?void 0:V.querySelector(".vs-editor-tree");!V||!z||(t.expandedSections.has(F)?(t.expandedSections.delete(F),A.classList.remove("is-expanded"),z.style.display="none"):(t.expandedSections.add(F),A.classList.add("is-expanded"),z.style.display="block"),s())}))})},N=()=>{i&&(i.querySelectorAll("[data-tab]").forEach(M=>{M.addEventListener("click",A=>{A.target.closest("[data-close-tab]")||j(M.dataset.tab)})}),i.querySelectorAll("[data-close-tab]").forEach(M=>{M.addEventListener("click",A=>{A.stopPropagation(),R(M.dataset.closeTab)})}))};if(g&&y){let M=!1;g.addEventListener("mousedown",A=>{A.preventDefault(),M=!0,g.classList.add("is-dragging");let F=z=>{if(!M)return;let oe=Math.min(400,Math.max(200,z.clientX));y.style.width=oe+"px"},V=()=>{M=!1,g.classList.remove("is-dragging"),document.removeEventListener("mousemove",F),document.removeEventListener("mouseup",V),t.sidebarWidth=y.offsetWidth,s()};document.addEventListener("mousemove",F),document.addEventListener("mouseup",V)})}p==null||p.addEventListener("click",qt),b==null||b.addEventListener("change",M=>{let A=parseInt(M.target.value,10);t.fontSize=A,t.monacoInstance&&t.monacoInstance.updateOptions({fontSize:A}),s()}),v==null||v.addEventListener("click",()=>{t.wordWrap=!t.wordWrap,w(),t.monacoInstance&&t.monacoInstance.updateOptions({wordWrap:t.wordWrap?"on":"off"}),s()}),m==null||m.addEventListener("click",()=>ne()),f==null||f.addEventListener("click",async()=>{var Z,ae,le;if((Z=window.demoGuard)!=null&&Z.call(window)||(ae=window.viewerGuard)!=null&&ae.call(window))return;let M=await Ad({title:"Create New File",description:"Enter a filename (e.g. contact.php, assets/css/custom.css, assets/js/utils.js).",placeholder:"filename.php",confirmLabel:"Create"});if(!M||!M.trim())return;let A=M.trim(),F=(le=A.split(".").pop())==null?void 0:le.toLowerCase(),V=["php","css","js","json"];if(!F||!V.includes(F)){T(`Only ${V.join(", ")} files can be created.`,"warning");return}k("Creating\u2026");let{ok:z,error:oe}=await Ld(A,Pr);if(!z){T((oe==null?void 0:oe.message)||"Could not create file.","error"),k("Create failed","error");return}await ne(),await C(A),T(`Created ${A}`,"success")});let te=M=>{if(t.disposed){document.removeEventListener("keydown",te);return}(M.metaKey||M.ctrlKey)&&M.key==="s"&&(M.preventDefault(),qt())};document.addEventListener("keydown",te);let ne=async()=>{var V;let{ok:M,data:A,error:F}=await W.get("/files");if(!M||!((V=A==null?void 0:A.files)!=null&&V.length)){n&&(n.innerHTML='<div class="text-xs text-vs-text-ghost py-8 text-center">No files found. Generate a site first.</div>'),a&&(a.innerHTML="");return}Pr=A.draft_version,_d(A),t.files=A.files,t.treeData={site:E(A.files.filter(z=>!z.path.startsWith("_prompts/")&&!z.path.startsWith("_root/"))),config:E(A.files.filter(z=>z.path.startsWith("_root/")),"_root/"),prompts:E(A.files.filter(z=>z.path.startsWith("_prompts/")),"_prompts/")},S()},_e=async()=>{if(!c)return;let M;try{M=await si()}catch{T("Monaco editor is not available.","warning");return}t.monaco=M;let A=Cn();M.editor.setTheme(A);let F=M.editor.create(c,{value:"",language:"php",theme:A,automaticLayout:!0,minimap:{enabled:!0,maxColumn:80},fontSize:t.fontSize,lineHeight:21,tabSize:2,insertSpaces:!0,wordWrap:t.wordWrap?"on":"off",scrollBeyondLastLine:!1,fontFamily:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',renderLineHighlight:"line",bracketPairColorization:{enabled:!0},smoothScrolling:!0,cursorBlinking:"smooth",cursorSmoothCaretAnimation:"on",padding:{top:8}});t.monacoInstance=F,F.onDidChangeModelContent(()=>kt()),F.addCommand(M.KeyMod.CtrlCmd|M.KeyCode.KeyK,async()=>{var dt,Lt;if((dt=window.builtInAiGuard)!=null&&dt.call(window))return;if(t.monacoInstance.getOption(M.editor.EditorOption.readOnly)){T("Cannot use inline AI on a read-only file.","warning");return}let z=t.activeTab;if(!z)return;let oe=t.monacoInstance.getModel(),Z=t.monacoInstance.getSelection(),ae=oe.getValueInRange(Z);if(!ae||ae.trim()===""){let de=t.monacoInstance.getPosition(),Ae=oe.getLineContent(de.lineNumber);if(Ae.trim()===""){T("Highlight a block of code to edit.","warning");return}ae=Ae,t.monacoInstance.setSelection(new M.Range(de.lineNumber,1,de.lineNumber,oe.getLineMaxColumn(de.lineNumber)))}let le=await V(z);if(!le)return;let ce=t.monacoInstance.getValue();t.monacoInstance.updateOptions({readOnly:!0});let $e=new AbortController,he=0,He=Date.now(),ke=document.createElement("div");ke.className="vs-inline-ai-overlay",ke.innerHTML=`
        <div class="vs-inline-ai-card">
          <div class="vs-inline-ai-spinner"></div>
          <div class="vs-inline-ai-status">
            <span class="vs-inline-ai-timer" id="ai-gen-timer">0s</span>
            <span class="vs-inline-ai-dot">\xB7</span>
            <span class="vs-inline-ai-step" id="ai-gen-step">Reading your site\u2026</span>
            <span class="vs-inline-ai-dot" id="ai-gen-token-dot" style="display:none;">\xB7</span>
            <span class="vs-inline-ai-tokens" id="ai-gen-tokens"></span>
          </div>
          <button class="vs-inline-ai-stop" id="ai-gen-stop">Stop</button>
        </div>
      `,document.body.appendChild(ke),requestAnimationFrame(()=>ke.classList.add("is-visible"));let xe=ke.querySelector("#ai-gen-timer"),Me=setInterval(()=>{let de=Math.floor((Date.now()-He)/1e3);xe&&(xe.textContent=`${de}s`)},1e3);(Lt=ke.querySelector("#ai-gen-stop"))==null||Lt.addEventListener("click",()=>{$e.abort()}),k("AI is editing...","muted");try{await ms("/ai/prompt",{user_prompt:le,action_type:"inline_edit",action_data:{path:z,selection:ae}},{signal:$e.signal,onStatus:de=>{let Ae=ke.querySelector("#ai-gen-step"),ss=typeof de=="string"?de:de.message||"Generating\u2026";Ae&&(Ae.textContent=ss)},onToken:()=>{he++;let de=ke.querySelector("#ai-gen-tokens"),Ae=ke.querySelector("#ai-gen-token-dot");de&&(de.textContent=`${he} tokens`),Ae&&(Ae.style.display="")},onFile:()=>{let de=ke.querySelector("#ai-gen-step");de&&(de.textContent="Applying changes\u2026")},onError:de=>{T(de.message||"Generation failed","error")},onDone:async de=>{var ss;if(de.cancelled){T("Generation cancelled","info");return}if((ss=de.files_modified)==null?void 0:ss.some(Nt=>(typeof Nt=="string"?Nt:(Nt==null?void 0:Nt.path)||"").replace(/^\//,"")===z.replace(/^\//,""))){let{ok:Nt,data:rt}=await gs(z);if(Nt&&(rt!=null&&rt.content)){let Oe=rt.content;await Dr({path:z,content:ce}),t.monacoInstance.getModel().setValue(Oe);let ze=t.openTabs.find(nt=>nt.path===z);ze&&(ze._buffer=Oe,ze.baseline=ce),kt(),T("Review changes and save.","success")}}else de.partial||T("Complete (No changes made to this file)","info")}})}finally{clearInterval(Me),t.monacoInstance.updateOptions({readOnly:!1}),ke.classList.remove("is-visible"),setTimeout(()=>ke.remove(),300),k("Ready","muted")}});function V(z){return new Promise(oe=>{var xe;let Z=document.getElementById("vs-inline-ai-prompt-overlay");Z&&Z.remove();let ae=z.split("/").pop(),le=document.createElement("div");le.id="vs-inline-ai-prompt-overlay",le.className="vs-modal-overlay",le.innerHTML=`
          <div class="vs-inline-ai-prompt">
            <div class="vs-inline-ai-prompt-header">
              <svg class="vs-inline-ai-prompt-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span class="vs-inline-ai-prompt-title">Edit with AI</span>
              <span class="vs-inline-ai-prompt-subtitle" title="${z}">${ae}</span>
            </div>
            <div class="vs-inline-ai-prompt-body">
              <div class="vs-inline-ai-input-wrap">
                <textarea id="vs-inline-ai-input" class="vs-inline-ai-prompt-input" rows="1" placeholder="Describe your changes\u2026" spellcheck="false"></textarea>
                <button id="vs-inline-ai-go" class="vs-inline-ai-send" type="button" title="Generate (\u2318\u21B5)">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                </button>
              </div>
              <div class="vs-inline-ai-prompt-footer">
                <span class="vs-inline-ai-prompt-hint"><kbd>\u2318</kbd><kbd>\u21B5</kbd> to generate \xB7 <kbd>Esc</kbd> to cancel</span>
              </div>
            </div>
          </div>
        `;let ce=Me=>{document.removeEventListener("keydown",$e),Be(le),oe(Me)},$e=Me=>{Me.key==="Escape"&&(Me.preventDefault(),ce(null))};document.body.appendChild(le),requestAnimationFrame(()=>le.classList.add("is-visible"));let he=le.querySelector("#vs-inline-ai-input"),He=()=>{he.style.height="auto",he.style.height=Math.min(he.scrollHeight,160)+"px"};he.addEventListener("input",He),setTimeout(()=>he==null?void 0:he.focus(),200);let ke=null;le.addEventListener("mousedown",Me=>{ke=Me.target}),le.addEventListener("click",Me=>{Me.target===le&&ke===le&&ce(null)}),(xe=le.querySelector("#vs-inline-ai-go"))==null||xe.addEventListener("click",()=>{let Me=((he==null?void 0:he.value)||"").trim();Me&&ce(Me)}),he==null||he.addEventListener("keydown",Me=>{if(Me.key==="Enter"&&(Me.metaKey||Me.ctrlKey)){Me.preventDefault();let dt=((he==null?void 0:he.value)||"").trim();dt&&ce(dt)}}),document.addEventListener("keydown",$e)})}};if(await Promise.all([ne(),_e()]),t._pendingRestore&&t._pendingRestore.tabs.length>0){let{tabs:M,active:A}=t._pendingRestore;t._pendingRestore=null;for(let F of M){if(!t.files.some(oe=>oe.path===F))continue;let{ok:V,data:z}=await gs(F);V&&typeof(z==null?void 0:z.content)=="string"&&t.openTabs.push({path:F,baseline:z.content,contentHash:z.content_sha256||null,draftVersion:z.draft_version||null,dirty:!1})}if(t.openTabs.length>0){let F=A&&t.openTabs.find(V=>V.path===A)?A:t.openTabs[0].path;I(),await j(F),U(((Q=t.openTabs.find(V=>V.path===F))==null?void 0:Q.baseline)||"",F),k("Ready")}}if(window.__vsEditorPendingFile){let M=window.__vsEditorPendingFile;window.__vsEditorPendingFile=null,t.files.some(A=>A.path===M)&&await C(M)}window.__vsEditorPage&&(window.__vsEditorPage.openFile=C)}function Fd(e,t){return`<div class="px-4 py-3 border-b border-vs-border-subtle bg-vs-bg-surface text-xs text-vs-text-secondary" role="status">
    <p>${e.missing?"This file was removed from the saved draft.":"This file changed in the saved draft."} Your editor buffer is preserved.</p>
    ${e.missing?'<p class="mt-2">Copy any work you want to keep before closing this file.</p>':`<details class="mt-2">
      <summary class="cursor-pointer">Review saved version of ${h(t)}</summary>
      <textarea readonly aria-label="Latest saved version" class="vs-input mt-2 w-full" rows="8" spellcheck="false">${h(e.content)}</textarea>
      <div class="flex flex-wrap gap-2 mt-2">
        <button type="button" data-external-choice="saved" class="vs-btn vs-btn-secondary vs-btn-xs">Use saved version</button>
        <button type="button" data-external-choice="local" class="vs-btn vs-btn-secondary vs-btn-xs">Keep my edits</button>
      </div><p class="mt-2 text-vs-text-tertiary">Keeping your edits does not save them. Review and save when ready.</p>
    </details>`}
  </div>`}function Cn(){return document.documentElement.getAttribute("data-theme")==="light"?"vs":"vs-dark"}async function si(){var e;return(e=window.monaco)!=null&&e.editor?window.monaco:Oo||(Oo=new Promise((t,s)=>{let n=()=>{if(!window.require){s(new Error("Monaco loader is unavailable."));return}window.MonacoEnvironment={getWorkerUrl:function(i,r){return`data:text/javascript;charset=utf-8,${encodeURIComponent(`
            self.MonacoEnvironment = {
              baseUrl: '${window.location.origin}${Ce("ui/lib/monaco/")}'
            };
            importScripts('${window.location.origin}${Ce("ui/lib/monaco/")}vs/base/worker/workerMain.js');
          `)}`}},window.require.config({paths:{vs:Ce("ui/lib/monaco/vs")}}),window.require(["vs/editor/editor.main"],()=>{t(window.monaco)},()=>{s(new Error("Could not load Monaco editor modules."))})},o=document.getElementById("vs-monaco-loader-script");if(o){window.require?n():(o.addEventListener("load",n,{once:!0}),o.addEventListener("error",()=>s(new Error("Could not load Monaco loader.")),{once:!0}));return}let a=document.createElement("script");a.id="vs-monaco-loader-script",a.src=Ce("ui/lib/monaco/vs/loader.js"),a.async=!0,a.onload=n,a.onerror=()=>s(new Error("Could not load Monaco loader.")),document.head.appendChild(a)}).catch(t=>{throw Oo=null,t}),Oo)}async function _n(e=""){var H,Y,K,J,I;let t=document.getElementById("vs-code-editor-overlay");t&&t.remove();let s=document.createElement("div");s.id="vs-code-editor-overlay",s.className="vs-modal-overlay",s.innerHTML=`
    <div class="vs-modal vs-code-modal" id="vs-code-modal">
      <div class="vs-code-modal-toolbar">
        <h2 class="vs-code-modal-title">Code Editor</h2>
        <div class="vs-code-select-wrap">
          <select id="vs-code-file-select" class="vs-input"></select>
        </div>
        <div class="vs-code-toolbar-actions">
          <button id="vs-code-reload-btn" type="button" class="vs-btn vs-btn-ghost vs-btn-sm">Reload</button>
          <button id="vs-code-save-btn" type="button" class="vs-btn vs-btn-primary vs-btn-sm" disabled>Save</button>
          <button id="vs-code-close-btn" type="button" class="vs-btn vs-btn-secondary vs-btn-sm">Close</button>
        </div>
      </div>
      <div id="vs-code-external-conflict" hidden></div>
      <div class="vs-code-editor-shell">
        <div id="vs-code-editor-host" class="vs-code-editor-host">
          <div class="text-sm text-vs-text-ghost py-12 text-center">Loading editor\u2026</div>
        </div>
      </div>
      <div class="vs-code-modal-footer">
        <div id="vs-code-meta" class="vs-code-meta">Loading files\u2026</div>
        <div id="vs-code-status" class="vs-code-status">Initializing\u2026</div>
      </div>
    </div>
  `,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-visible"));let n=s.querySelector("#vs-code-file-select"),o=s.querySelector("#vs-code-save-btn"),a=s.querySelector("#vs-code-reload-btn"),i=s.querySelector("#vs-code-close-btn"),r=s.querySelector("#vs-code-meta"),l=s.querySelector("#vs-code-status"),c=s.querySelector("#vs-code-editor-host"),d={files:[],path:"",baseline:"",contentHash:null,externalConflict:null,editor:null,editorCleanup:null,closed:!1},u=(C,j="muted")=>{l&&(l.textContent=C,l.dataset.state=j)},p=()=>d.files.find(C=>C.path===d.path)||null,m=()=>!!d.editor&&d.editor.getValue()!==d.baseline,f=()=>{if(!r)return;let C=p();if(!C){r.textContent="No file selected";return}let j=C.size?`${(Number(C.size)/1024).toFixed(1)} KB`:"0 KB",R=C.modified?new Date(C.modified).toLocaleString():"Unknown date";r.textContent=`${C.path} \u2022 ${j} \u2022 ${R}`},y=window.IS_DEMO||!((H=window.canWrite)!=null&&H.call(window)),g=()=>{if(y)return!0;let C=p();return(C==null?void 0:C.readonly)===!0},b=()=>{if(S(),!o)return;if(g()){o.disabled=!0,o.textContent="Read Only",u("Read-only mode","muted");return}if(d.externalConflict){o.disabled=!1,o.textContent="Review changes";return}let j=m();o.disabled=!j,o.textContent=j?"Save Changes":"Saved",j?u("Unsaved changes","warning"):d.path&&u(d.path||"Ready","muted")},v=async()=>{var C,j;d.closed||m()&&!await Ie({title:"Discard unsaved changes?",description:"You have unsaved edits in the code editor.",confirmLabel:"Discard Changes",cancelLabel:"Keep Editing",danger:!0})||(d.closed=!0,((C=window.__vsCodeEditorModal)==null?void 0:C.state)===d&&(window.__vsCodeEditorModal=null),(j=d.editorCleanup)!=null&&j.dispose&&(d.editorCleanup.dispose(),d.editorCleanup=null),d.editor&&(d.editor.dispose(),d.editor=null),Be(s))},w=(C,j=null,R=null,P=null)=>{if(!d.editor)return;d.editor.setValue(C),d.baseline=C,d.contentHash=R,d.draftVersion=P,d.externalConflict=null;let O=(j==null?void 0:j.language)||Bo(d.path);d.editor.setLanguage&&d.editor.setLanguage(O),d.editor.setReadOnly&&d.editor.setReadOnly(g()),f(),b()},k=async(C,{silent:j=!1}={})=>{if(!C||!d.editor)return!1;d.path=C,j||u("Loading file\u2026");let{ok:R,data:P,error:O}=await gs(C);if(!R)return T((O==null?void 0:O.message)||"Could not load file.","error"),u("Load failed","error"),!1;let U=typeof(P==null?void 0:P.content)=="string"?P.content:"";return w(U,(P==null?void 0:P.file)||p(),(P==null?void 0:P.content_sha256)||null,(P==null?void 0:P.draft_version)||null),!0},$=async()=>m()?await Ie({title:"Discard unsaved changes?",description:"Switching files will lose your unsaved edits.",confirmLabel:"Discard Changes",cancelLabel:"Keep Editing",danger:!0}):!0,x=async C=>{if(!C||C===d.path)return;if(!await $()){n&&(n.value=d.path);return}await k(C)},E=async()=>{var U,ee,pe,be;if(!d.editor||!d.path||!o)return;if(d.externalConflict){(U=s.querySelector("#vs-code-external-conflict summary"))==null||U.focus();return}if(!d.contentHash){T("Reload this file before saving so Studio can check for newer changes.","warning");return}let C=d.path,j=d.editor.getValue();if(j===d.baseline){b();return}o.disabled=!0,o.textContent="Saving\u2026",u("Saving\u2026");let{ok:R,data:P,error:O}=await Dr({path:d.path,content:j,expected_content_sha256:d.contentHash,base_draft_version:d.draftVersion});if(!(d.closed||d.path!==C)){if(!R){(O==null?void 0:O.code)==="content_conflict"&&await _({draft_version:null}),o.disabled=!1,o.textContent="Save Changes",T((O==null?void 0:O.message)||"Could not save file.","error"),b(),u(d.externalConflict?"Draft changed. Your edits are preserved.":"Save failed","error");return}Rr(d,j,P==null?void 0:P.content_sha256,d.editor.getValue()),d.draftVersion=(P==null?void 0:P.draft_version)||null,b(),u(d.path||"Ready","muted"),d.path.toLowerCase().endsWith(".css")?(ee=window.sendPreviewMessage)==null||ee.call(window,"voxelsite:reload-css"):(pe=window.sendPreviewMessage)==null||pe.call(window,"voxelsite:reload"),setTimeout(()=>{var Fe;return(Fe=window.refreshPreview)==null?void 0:Fe.call(window)},400),(be=window.refreshPublishState)==null||be.call(window,{silent:!0})}};function S(){var R;let C=s.querySelector("#vs-code-external-conflict");if(!C)return;if(C.hidden=!d.externalConflict,!d.externalConflict){C.innerHTML="",C._conflict=null;return}if(C._conflict===d.externalConflict&&C.dataset.path===d.path)return;let j=(R=C.querySelector("details"))==null?void 0:R.open;C._conflict=d.externalConflict,C.dataset.path=d.path,C.innerHTML=Fd(d.externalConflict,d.path),j&&C.querySelector("details")&&(C.querySelector("details").open=!0),C.querySelectorAll("[data-external-choice]").forEach(P=>P.addEventListener("click",async()=>{var ee,pe;let O=P.dataset.externalChoice,U=d.externalConflict;if(!(O==="saved"&&m()&&!await Ie({title:"Replace your unsaved edits?",description:"The saved version will replace this editor buffer.",confirmLabel:"Use saved version",cancelLabel:"Keep editing",danger:!0}))){if(d.closed||d.externalConflict!==U){T("The saved version changed again. Review it before choosing.","info");return}Br(d,O,d.editor.getValue())&&(d.editor.setValue(d._buffer),b(),(pe=(ee=d.editor).focus)==null||pe.call(ee))}}))}async function _(C){if(d.closed||!d.editor||!d.path)return;d.dirty=m();let j=await Ar({tabs:[d],read:R=>gs(R),buffer:()=>d.editor.getValue(),alive:()=>!d.closed,version:C.draft_version,apply:(R,P)=>d.editor.setValue(P)});return d.closed||b(),j}window.__vsCodeEditorModal={state:d,reconcileExternalDraft:_,hasUnsavedChanges:m};let q=C=>{C.key==="Escape"&&(C.preventDefault(),v())};i==null||i.addEventListener("click",()=>v()),a==null||a.addEventListener("click",async()=>{!d.path||!await $()||await k(d.path)}),o==null||o.addEventListener("click",()=>E()),n==null||n.addEventListener("change",C=>{x(C.target.value)}),s.addEventListener("click",C=>{C.target===s&&v()}),document.addEventListener("keydown",q);let G=()=>document.removeEventListener("keydown",q);s.addEventListener("transitionend",()=>{document.body.contains(s)||G()});try{let C=await W.get("/files");if(!C.ok||!((K=(Y=C.data)==null?void 0:Y.files)!=null&&K.length)){let O=((J=C.error)==null?void 0:J.message)||"No editable files found.";T(O,"error"),v();return}let j=C.data.files;d.files=j,n&&(n.innerHTML=j.map(O=>{let U=O.group?`${String(O.group).toUpperCase()} \xB7 `:"";return`<option value="${h(O.path)}">${h(U+O.path)}</option>`}).join(""));let R=((I=j.find(O=>O.path===e))==null?void 0:I.path)||j[0].path;d.path=R,n&&(n.value=R),c.innerHTML="";let P=null;try{P=await si()}catch{T("Monaco is not available yet. Using fallback editor.","warning"),u("Fallback editor active","warning")}if(P!=null&&P.editor){let O=Cn();P.editor.setTheme(O);let U=P.editor.create(c,{value:"",language:Bo(R),theme:O,automaticLayout:!0,minimap:{enabled:!1},fontSize:13,lineHeight:21,tabSize:2,insertSpaces:!0,scrollBeyondLastLine:!1,wordWrap:"on",readOnly:g(),fontFamily:'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'});d.editor={getValue:()=>U.getValue(),setValue:ee=>U.setValue(ee),setLanguage:ee=>{let pe=U.getModel();pe&&P.editor.setModelLanguage(pe,ee)},setReadOnly:ee=>U.updateOptions({readOnly:ee}),dispose:()=>U.dispose()},d.editorCleanup=U.onDidChangeModelContent(()=>{b()})}else{c.innerHTML=`<textarea id="vs-code-editor-fallback" class="vs-textarea vs-code-fallback-input" spellcheck="false"${g()?" readonly":""}></textarea>`;let O=c.querySelector("#vs-code-editor-fallback"),U=()=>b();O==null||O.addEventListener("input",U),d.editor={getValue:()=>(O==null?void 0:O.value)||"",setValue:ee=>{O&&(O.value=ee)},setLanguage:()=>{},setReadOnly:ee=>{O&&(O.readOnly=ee)},dispose:()=>{O==null||O.removeEventListener("input",U)}}}await k(R,{silent:!0}),u("Ready")}catch(C){T((C==null?void 0:C.message)||"Could not initialize code editor.","error"),v()}finally{let C=new MutationObserver(()=>{document.body.contains(s)||(G(),C.disconnect())});C.observe(document.body,{childList:!0,subtree:!0})}}var ge=Object.freeze({SET_TEXT:"set_text",SET_ATTRIBUTE:"set_attribute",ADD_CLASS_TOKEN:"add_class_token",REMOVE_CLASS_TOKEN:"remove_class_token",SET_CLASS_LIST:"set_class_list",MOVE_BEFORE:"move_before",MOVE_AFTER:"move_after",INSERT_NODE:"insert_node",DELETE_NODE:"delete_node",REPLACE_HTML:"replace_html",FALLBACK:"fallback"}),zd=0;function Ot(){zd++;let e=Math.random().toString(36).substring(2,6);return`op_${Date.now()}_${zd}_${e}`}function Nr(e,t,s,n){return{id:Ot(),type:ge.SET_TEXT,address:e,payload:{oldText:t,newText:s},filePath:n||(e==null?void 0:e.sourceFile)||"",timestamp:Date.now()}}function jo(e,t,s,n,o){return{id:Ot(),type:ge.SET_ATTRIBUTE,address:e,payload:{attrName:t,oldValue:s,newValue:n},filePath:o||(e==null?void 0:e.sourceFile)||"",timestamp:Date.now()}}function Vd(e,t,s,n,o,a){return{id:Ot(),type:ge.SET_CLASS_LIST,address:e,payload:{oldClassStr:t,newClassStr:s,additions:n,removals:o},filePath:a||(e==null?void 0:e.sourceFile)||"",timestamp:Date.now()}}function Wd(e,t,s,n,o){return{id:Ot(),type:ge.DELETE_NODE,address:e,payload:{outerHTML:t,parentAddress:n||null,siblingIndex:typeof o=="number"?o:-1},filePath:s||(e==null?void 0:e.sourceFile)||"",timestamp:Date.now()}}function Gd(e,t,s,n){return{id:Ot(),type:ge.REPLACE_HTML,address:e,payload:{oldHTML:t,newHTML:s},filePath:n||(e==null?void 0:e.sourceFile)||"",timestamp:Date.now()}}function Kd(e){if(!e||!e.type)return null;switch(e.type){case ge.SET_TEXT:return{...e,id:Ot(),payload:{oldText:e.payload.newText,newText:e.payload.oldText}};case ge.SET_ATTRIBUTE:return{...e,id:Ot(),payload:{attrName:e.payload.attrName,oldValue:e.payload.newValue,newValue:e.payload.oldValue}};case ge.ADD_CLASS_TOKEN:return{...e,id:Ot(),type:ge.REMOVE_CLASS_TOKEN};case ge.REMOVE_CLASS_TOKEN:return{...e,id:Ot(),type:ge.ADD_CLASS_TOKEN};case ge.SET_CLASS_LIST:return{...e,id:Ot(),payload:{oldClassStr:e.payload.newClassStr,newClassStr:e.payload.oldClassStr,additions:e.payload.removals,removals:e.payload.additions}};case ge.DELETE_NODE:return{...e,id:Ot(),type:ge.INSERT_NODE,payload:{html:e.payload.outerHTML,parentAddress:e.payload.parentAddress||null,siblingIndex:e.payload.siblingIndex??-1}};case ge.REPLACE_HTML:return{...e,id:Ot(),payload:{oldHTML:e.payload.newHTML,newHTML:e.payload.oldHTML}};case ge.MOVE_BEFORE:case ge.MOVE_AFTER:return{...e,id:Ot(),payload:{fromIndex:e.payload.toIndex,toIndex:e.payload.fromIndex}};case ge.FALLBACK:return null;default:return null}}function Or(e){var t,s,n,o,a,i,r,l,c,d,u,p,m;if(!e)return{valid:!1,reason:"Operation is null"};if(!e.type)return{valid:!1,reason:"Missing operation type"};if(!e.id)return{valid:!1,reason:"Missing operation ID"};if(e.type===ge.FALLBACK)return{valid:!0};if(!e.address)return{valid:!1,reason:"Missing source address"};switch(e.type){case ge.SET_TEXT:if(typeof((t=e.payload)==null?void 0:t.newText)!="string")return{valid:!1,reason:"SET_TEXT requires payload.newText"};break;case ge.SET_ATTRIBUTE:if(!((s=e.payload)!=null&&s.attrName))return{valid:!1,reason:"SET_ATTRIBUTE requires payload.attrName"};break;case ge.ADD_CLASS_TOKEN:case ge.REMOVE_CLASS_TOKEN:if(!((n=e.payload)!=null&&n.token))return{valid:!1,reason:`${e.type} requires payload.token`};break;case ge.SET_CLASS_LIST:if(!Array.isArray((o=e.payload)==null?void 0:o.additions)||!Array.isArray((a=e.payload)==null?void 0:a.removals))return{valid:!1,reason:"SET_CLASS_LIST requires payload.additions and payload.removals arrays"};break;case ge.DELETE_NODE:if(!((i=e.payload)!=null&&i.outerHTML))return{valid:!1,reason:"DELETE_NODE requires payload.outerHTML"};break;case ge.INSERT_NODE:if(!((r=e.payload)!=null&&r.html))return{valid:!1,reason:"INSERT_NODE requires payload.html"};if(typeof((l=e.payload)==null?void 0:l.siblingIndex)!="number"||e.payload.siblingIndex<0)return{valid:!1,reason:"INSERT_NODE requires payload.siblingIndex (>= 0) for deterministic reinsertion"};if(!((c=e.payload)!=null&&c.parentAddress))return{valid:!1,reason:"INSERT_NODE requires payload.parentAddress for reinsertion target"};break;case ge.REPLACE_HTML:if(!((d=e.payload)!=null&&d.oldHTML)||!((u=e.payload)!=null&&u.newHTML))return{valid:!1,reason:"REPLACE_HTML requires payload.oldHTML and payload.newHTML"};break;case ge.MOVE_BEFORE:case ge.MOVE_AFTER:if(typeof((p=e.payload)==null?void 0:p.fromIndex)!="number")return{valid:!1,reason:`${e.type} requires payload.fromIndex`};if(typeof((m=e.payload)==null?void 0:m.toIndex)!="number")return{valid:!1,reason:`${e.type} requires payload.toIndex`};break}return{valid:!0}}function Hr(e){return{[ge.SET_TEXT]:"Text edit",[ge.SET_ATTRIBUTE]:"Attribute change",[ge.ADD_CLASS_TOKEN]:"Add class",[ge.REMOVE_CLASS_TOKEN]:"Remove class",[ge.SET_CLASS_LIST]:"Style change",[ge.MOVE_BEFORE]:"Move element",[ge.MOVE_AFTER]:"Move element",[ge.INSERT_NODE]:"Insert element",[ge.DELETE_NODE]:"Delete element",[ge.REPLACE_HTML]:"Source edit",[ge.FALLBACK]:"Legacy edit"}[e]||e}var Yd=new Set(["html","head","body","script","style","link","meta","noscript","br","hr","wbr","col","colgroup","iframe","template","svg","path","circle","line","polyline","rect","ellipse","polygon","g","defs","use","symbol","clippath","mask"]),Jd=new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]);function Fo(e,t){let s=t,n=!1,o=!1;for(;s<e.length;){let a=e[s];if(a==='"'&&!o)n=!n;else if(a==="'"&&!n)o=!o;else if(a===">"&&!n&&!o)return e.substring(t,s+1);if(s++,s-t>2e3)return null}return null}function Xd(e,t,s){let n=Fo(e,t);if(!n)return null;if(Jd.has(s)||n.trimEnd().endsWith("/>"))return{element:n,startIndex:t,endIndex:t+n.length};let o=t+n.length,a=new RegExp(`<${s}[\\s>]`,"gi"),i=new RegExp(`</${s}\\s*>`,"gi"),r=1,l=o,c=Math.min(e.length,t+5e4);for(;l<c&&r>0;){a.lastIndex=l,i.lastIndex=l;let d=a.exec(e),u=i.exec(e);if(!u)return null;let p=d?d.index:1/0,m=u.index;p<m&&p<c?(r++,l=p+d[0].length):(r--,l=m+u[0].length)}return r!==0?null:{element:e.substring(t,l),startIndex:t,endIndex:l}}function zo(e,t){if(!t)return null;let s=t.lastIndexOf(":");if(s===-1)return null;let n=parseInt(t.substring(s+1),10);if(isNaN(n)||n<0)return null;let o=/<([a-z][a-z0-9]*)[\s>]/gi,a,i=0;for(;(a=o.exec(e))!==null;){let r=a[1].toLowerCase();if(!(Yd.has(r)||e.substring(a.index,a.index+500).includes("data-vx-source"))){if(i===n){let c=Xd(e,a.index,r);return c?{...c,tag:r}:null}i++}}return null}function qr(e,t,s,n){if(n==null){let i=new RegExp(`\\s+${t}=["'][^"']*["']`,"i");return i.test(e)?e.replace(i,""):null}let o=new RegExp(`(${t}=["'])([^"']*)(["'])`,"i");return e.match(o)?e.replace(o,`$1${n}$3`):s==null?e.replace(/>$/,` ${t}="${n}">`):null}function oi(e,t){if(!e||!e.type)return{content:t,applied:!1,reason:"null or untyped operation"};let s=Or(e);if(!s.valid)return{content:t,applied:!1,reason:`validation failed: ${s.reason}`};if(e.type===ge.FALLBACK)return{content:t,applied:!1,reason:"fallback ops are not persistable via applyOp"};switch(e.type){case ge.SET_TEXT:return tm(e,t);case ge.SET_ATTRIBUTE:return sm(e,t);case ge.SET_CLASS_LIST:return nm(e,t);case ge.REPLACE_HTML:return om(e,t);case ge.DELETE_NODE:return am(e,t);case ge.INSERT_NODE:return im(e,t);default:return{content:t,applied:!1,reason:`unsupported op type: ${e.type}`}}}function tm(e,t){var a;let{oldText:s,newText:n}=e.payload,o=(a=e.address)==null?void 0:a.nodeKey;if(o){let i=zo(t,o);if(i){let r=Fo(t,i.startIndex);if(r&&!Jd.has(i.tag)){let l=i.element.lastIndexOf("</");if(l>r.length){let c=i.element.substring(r.length,l);if(!(s&&ni(c)!==ni(s))){let d=i.element.substring(l),u=r+n+d;return{content:t.substring(0,i.startIndex)+u+t.substring(i.endIndex),applied:!0,strategy:"nodeKey"}}}}}}if(s){let i=t.split(s).length-1;return i===0?{content:t,applied:!1,reason:"oldText not found in source"}:i>1?{content:t,applied:!1,reason:"ambiguous: oldText appears multiple times"}:{content:t.replace(s,n),applied:!0,strategy:"contentMatch"}}return{content:t,applied:!1,reason:"no targeting data (no nodeKey, no oldText)"}}function sm(e,t){var i;let{attrName:s,oldValue:n,newValue:o}=e.payload,a=(i=e.address)==null?void 0:i.nodeKey;if(a){let r=zo(t,a);if(r){let l=Fo(t,r.startIndex);if(l)if(n!=null){let c=l.includes(`${s}="${n}"`),d=l.includes(`${s}='${n}'`);if(!(!c&&!d)){let u=qr(l,s,n,o);if(u!==null)return{content:t.substring(0,r.startIndex)+u+t.substring(r.startIndex+l.length),applied:!0,strategy:"nodeKey"}}}else{let c=qr(l,s,n,o);if(c!==null)return{content:t.substring(0,r.startIndex)+c+t.substring(r.startIndex+l.length),applied:!0,strategy:"nodeKey"}}}}if(n!=null){let r=`${s}="${n}"`,l=t.split(r).length-1;if(l===0){let c=`${s}='${n}'`,d=t.split(c).length-1;return d===0?{content:t,applied:!1,reason:`attribute ${s}="${n}" not found`}:d>1?{content:t,applied:!1,reason:`ambiguous: ${s}='${n}' appears multiple times`}:o===null?{content:t.replace(new RegExp(`\\s*${s}='${Ud(n)}'`),""),applied:!0,strategy:"contentMatch"}:{content:t.replace(c,`${s}='${o}'`),applied:!0,strategy:"contentMatch"}}return l>1?{content:t,applied:!1,reason:`ambiguous: ${s}="${n}" appears multiple times`}:o===null?{content:t.replace(new RegExp(`\\s*${s}="${Ud(n)}"`),""),applied:!0,strategy:"contentMatch"}:{content:t.replace(r,`${s}="${o}"`),applied:!0,strategy:"contentMatch"}}return{content:t,applied:!1,reason:"no targeting data for set_attribute"}}function nm(e,t){var a;let{oldClassStr:s,newClassStr:n}=e.payload,o=(a=e.address)==null?void 0:a.nodeKey;if(o){let i=zo(t,o);if(i){let r=Fo(t,i.startIndex);if(r&&!(s&&!r.includes(`class="${s}"`)&&!r.includes(`class='${s}'`))){let l=qr(r,"class",s,n);if(l!==null)return{content:t.substring(0,i.startIndex)+l+t.substring(i.startIndex+r.length),applied:!0,strategy:"nodeKey"}}}}if(s){let i=`class="${s}"`,r=t.split(i).length-1;return r===0?{content:t,applied:!1,reason:`class="${s}" not found in source`}:r>1?{content:t,applied:!1,reason:`ambiguous: class="${s}" appears multiple times`}:{content:t.replace(i,`class="${n}"`),applied:!0,strategy:"contentMatch"}}return{content:t,applied:!1,reason:"no targeting data for set_class_list"}}function om(e,t){let{oldHTML:s,newHTML:n}=e.payload,o=t.split(s).length-1;return o===0?{content:t,applied:!1,reason:"oldHTML not found in source"}:o>1?{content:t,applied:!1,reason:"ambiguous: oldHTML appears multiple times"}:{content:t.replace(s,n),applied:!0,strategy:"contentMatch"}}function am(e,t){var o;let{outerHTML:s}=e.payload,n=(o=e.address)==null?void 0:o.nodeKey;if(n){let a=zo(t,n);if(a&&!(s&&ni(a.element)!==ni(s)))return{content:t.substring(0,a.startIndex)+t.substring(a.endIndex),applied:!0,strategy:"nodeKey"}}if(s){let a=t.split(s).length-1;return a===0?{content:t,applied:!1,reason:"element outerHTML not found in source"}:a>1?{content:t,applied:!1,reason:"ambiguous: element outerHTML appears multiple times"}:{content:t.replace(s,""),applied:!0,strategy:"contentMatch"}}return{content:t,applied:!1,reason:"no targeting data for delete_node"}}function im(e,t){let{html:s,parentAddress:n,siblingIndex:o}=e.payload;if(!(n!=null&&n.nodeKey))return{content:t,applied:!1,reason:"insert_node requires parentAddress.nodeKey"};let a=zo(t,n.nodeKey);if(!a)return{content:t,applied:!1,reason:"parent element not found by nodeKey"};let i=Fo(t,a.startIndex);if(!i)return{content:t,applied:!1,reason:"cannot parse parent opening tag"};let r=a.startIndex+i.length,l=a.element.lastIndexOf("</");if(l<=i.length)return{content:t,applied:!1,reason:"cannot determine parent inner content"};let c=a.element.substring(i.length,l),d=a.startIndex+i.length,u=/<([a-z][a-z0-9]*)[\s>]/gi,p,m=0,f=0;for(;(p=u.exec(c))!==null;){let b=p[1].toLowerCase();if(Yd.has(b))continue;if(m===o){f=p.index;break}let v=Xd(c,p.index,b);v&&(u.lastIndex=v.endIndex),m++}m<o&&(f=c.length);let y=d+f;return{content:t.substring(0,y)+s+t.substring(y),applied:!0,strategy:"nodeKey"}}function Ud(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function ni(e){return(e||"").replace(/\s+/g," ").trim()}var Zd=50,Ht=[],Bs=[],rm=new Set;function Uo(e,t){if(!e)return!1;let s=Kd(e);if(!s)return console.warn("[VX History] Op is not invertible \u2014 skipping history entry:",e.type,e.id),!1;let n=Or(s);return n.valid?(Ht.push({forwardOp:e,inverseOp:s,timestamp:Date.now(),filePath:t||e.filePath||""}),Ht.length>Zd&&(Ht=Ht.slice(Ht.length-Zd)),Bs=[],ai(),!0):(console.warn("[VX History] Inverse op failed validation \u2014 skipping:",n.reason),!1)}function Qd(){return Ht.length===0?null:Ht[Ht.length-1]}function ec(){if(Ht.length===0)return null;let e=Ht.pop();return Bs.push(e),ai(),e}function tc(){return Bs.length===0?null:Bs[Bs.length-1]}function sc(){if(Bs.length===0)return null;let e=Bs.pop();return Ht.push(e),ai(),e}function jr(e){let t=Ht.length>0||Bs.length>0;Ht=[],Bs=[],t&&console.info("[VX History] Cleared:",e),ai()}function ai(){for(let e of rm)try{e()}catch(t){console.error("[VX History] Listener error:",t)}}var $t=!1,mt=null,Et=null,Ln=[],ii=!1,Fr=[],lm=200,nc=!1,to=0,Qe={sizes:["xs","sm","base","lg","xl","2xl","3xl","4xl","5xl","6xl","7xl","8xl","9xl"],weights:["thin","extralight","light","normal","medium","semibold","bold","extrabold","black"],aligns:["left","center","right","justify"],trackings:["tighter","tight","normal","wide","wider","widest"],leadings:["none","tight","snug","normal","relaxed","loose","3","4","5","6","7","8","9","10"],transforms:["normal-case","uppercase","lowercase","capitalize"],decorations:["no-underline","underline","line-through"],positions:["static","relative","absolute","fixed","sticky"],flexDirs:["flex-row","flex-col","flex-row-reverse","flex-col-reverse"],justifies:["justify-start","justify-center","justify-end","justify-between","justify-around","justify-evenly"],aligns_items:["items-start","items-center","items-end","items-stretch","items-baseline"],gaps:["0","1","2","3","4","5","6","8","10","12","16","20","24","32"],gridCols:["1","2","3","4","5","6","8","10","12"],gridRows:["1","2","3","4","5","6"],coordinates:["auto","0","0.5","1","2","4","6","8","10","12","16","20","24","32","40","48","64"],spacings:["0","0.5","1","1.5","2","2.5","3","3.5","4","5","6","7","8","9","10","11","12","14","16","20","24","28","32","36","40","44","48","52","56","60","64","72","80","96"],compactSpacings:["0","0.5","1","2","3","4","5","6","8","10","12","16","20","24","32","40","48","64"],radii:["none","sm","","md","lg","xl","2xl","3xl","full"],shadows:["none","sm","","md","lg","xl","2xl","inner"],borderWidths:["0","","2","4","8"],borderStyles:["solid","dashed","dotted","double","none"],colors:[{name:"slate",shades:{50:"#f8fafc",100:"#f1f5f9",200:"#e2e8f0",300:"#cbd5e1",400:"#94a3b8",500:"#64748b",600:"#475569",700:"#334155",800:"#1e293b",900:"#0f172a",950:"#020617"}},{name:"gray",shades:{50:"#f9fafb",100:"#f3f4f6",200:"#e5e7eb",300:"#d1d5db",400:"#9ca3af",500:"#6b7280",600:"#4b5563",700:"#374151",800:"#1f2937",900:"#111827",950:"#030712"}},{name:"red",shades:{50:"#fef2f2",100:"#fee2e2",200:"#fecaca",300:"#fca5a5",400:"#f87171",500:"#ef4444",600:"#dc2626",700:"#b91c1c",800:"#991b1b",900:"#7f1d1d",950:"#450a0a"}},{name:"orange",shades:{50:"#fff7ed",100:"#ffedd5",200:"#fed7aa",300:"#fdba74",400:"#fb923c",500:"#f97316",600:"#ea580c",700:"#c2410c",800:"#9a3412",900:"#7c2d12",950:"#431407"}},{name:"amber",shades:{50:"#fffbeb",100:"#fef3c7",200:"#fde68a",300:"#fcd34d",400:"#fbbf24",500:"#f59e0b",600:"#d97706",700:"#b45309",800:"#92400e",900:"#78350f",950:"#451a03"}},{name:"yellow",shades:{50:"#fefce8",100:"#fef9c3",200:"#fef08a",300:"#fde047",400:"#facc15",500:"#eab308",600:"#ca8a04",700:"#a16207",800:"#854d0e",900:"#713f12",950:"#422006"}},{name:"green",shades:{50:"#f0fdf4",100:"#dcfce7",200:"#bbf7d0",300:"#86efac",400:"#4ade80",500:"#22c55e",600:"#16a34a",700:"#15803d",800:"#166534",900:"#14532d",950:"#052e16"}},{name:"emerald",shades:{50:"#ecfdf5",100:"#d1fae5",200:"#a7f3d0",300:"#6ee7b7",400:"#34d399",500:"#10b981",600:"#059669",700:"#047857",800:"#065f46",900:"#064e3b",950:"#022c22"}},{name:"teal",shades:{50:"#f0fdfa",100:"#ccfbf1",200:"#99f6e4",300:"#5eead4",400:"#2dd4bf",500:"#14b8a6",600:"#0d9488",700:"#0f766e",800:"#115e59",900:"#134e4a",950:"#042f2e"}},{name:"cyan",shades:{50:"#ecfeff",100:"#cffafe",200:"#a5f3fc",300:"#67e8f9",400:"#22d3ee",500:"#06b6d4",600:"#0891b2",700:"#0e7490",800:"#155e75",900:"#164e63",950:"#083344"}},{name:"sky",shades:{50:"#f0f9ff",100:"#e0f2fe",200:"#bae6fd",300:"#7dd3fc",400:"#38bdf8",500:"#0ea5e9",600:"#0284c7",700:"#0369a1",800:"#075985",900:"#0c4a6e",950:"#082f49"}},{name:"blue",shades:{50:"#eff6ff",100:"#dbeafe",200:"#bfdbfe",300:"#93c5fd",400:"#60a5fa",500:"#3b82f6",600:"#2563eb",700:"#1d4ed8",800:"#1e40af",900:"#1e3a8a",950:"#172554"}},{name:"indigo",shades:{50:"#eef2ff",100:"#e0e7ff",200:"#c7d2fe",300:"#a5b4fc",400:"#818cf8",500:"#6366f1",600:"#4f46e5",700:"#4338ca",800:"#3730a3",900:"#312e81",950:"#1e1b4b"}},{name:"violet",shades:{50:"#f5f3ff",100:"#ede9fe",200:"#ddd6fe",300:"#c4b5fd",400:"#a78bfa",500:"#8b5cf6",600:"#7c3aed",700:"#6d28d9",800:"#5b21b6",900:"#4c1d95",950:"#2e1065"}},{name:"purple",shades:{50:"#faf5ff",100:"#f3e8ff",200:"#e9d5ff",300:"#d8b4fe",400:"#c084fc",500:"#a855f7",600:"#9333ea",700:"#7e22ce",800:"#6b21a8",900:"#581c87",950:"#3b0764"}},{name:"pink",shades:{50:"#fdf2f8",100:"#fce7f3",200:"#fbcfe8",300:"#f9a8d4",400:"#f472b6",500:"#ec4899",600:"#db2777",700:"#be185d",800:"#9d174d",900:"#831843",950:"#500724"}},{name:"rose",shades:{50:"#fff1f2",100:"#ffe4e6",200:"#fecdd3",300:"#fda4af",400:"#fb7185",500:"#f43f5e",600:"#e11d48",700:"#be123c",800:"#9f1239",900:"#881337",950:"#4c0519"}}],specialColors:[{name:"white",hex:"#ffffff"},{name:"black",hex:"#000000"},{name:"transparent",hex:"transparent"}]};function Jr(){$t=!$t,_c(),Ee({type:"vx-editor:toggle",active:$t}),$t||(Tt(),ui(),jt(),os(),mt=null,Ns=!1)}function Wo(){return $t}function pc(){return $t&&mt!==null}function di(){return!!document.getElementById("vx-style-panel")||!!document.getElementById("vx-ai-panel")}function ut(){let e=!!document.getElementById("vx-style-panel")||!!document.getElementById("vx-ai-panel")||!!document.querySelector(".vx-modal-overlay")||!!document.querySelector(".vx-source-editor")||Ns;Ee({type:"vx-editor:set-panel-lock",locked:e})}function Xr(){jt(),os()}function ci(){return ft?(ft.abort(),ft=null,tn(),Gt&&(W.post("/ai/cancel-generation",{prompt_id:Gt}).catch(()=>{}),Gt=null),!0):!1}var ri=null;function vc(e){var o;tn();let t=document.createElement("div");t.className="vs-inline-ai-overlay",t.id="vx-ai-gen-overlay",t.innerHTML=`
    <div class="vs-inline-ai-card">
      <div class="vs-inline-ai-spinner"></div>
      <div class="vs-inline-ai-status">
        <span class="vs-inline-ai-timer" id="vx-ai-gen-timer">0s</span>
        <span class="vs-inline-ai-dot">\xB7</span>
        <span class="vs-inline-ai-step" id="vx-ai-gen-step">${e||"Reading your site\u2026"}</span>
        <span class="vs-inline-ai-dot" id="vx-ai-gen-token-dot" style="display:none;">\xB7</span>
        <span class="vs-inline-ai-tokens" id="vx-ai-gen-tokens"></span>
      </div>
      <button class="vs-inline-ai-stop" id="vx-ai-gen-stop">Stop</button>
    </div>
  `,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-visible"));let s=Date.now(),n=t.querySelector("#vx-ai-gen-timer");ri=setInterval(()=>{let a=Math.floor((Date.now()-s)/1e3);n&&(n.textContent=a<60?`${a}s`:`${Math.floor(a/60)}m ${a%60}s`)},1e3),(o=t.querySelector("#vx-ai-gen-stop"))==null||o.addEventListener("click",()=>{ci()}),Ee({type:"vx-editor:show-ai-overlay"})}function eo(e,t){let s=document.getElementById("vx-ai-gen-step");if(s&&e&&(s.textContent=e),t!==void 0&&t>0){let n=document.getElementById("vx-ai-gen-token-dot"),o=document.getElementById("vx-ai-gen-tokens");n&&(n.style.display=""),o&&(o.textContent=`${t.toLocaleString()} tokens`)}}function tn(){ri&&(clearInterval(ri),ri=null);let e=document.getElementById("vx-ai-gen-overlay");e&&(e.classList.remove("is-visible"),setTimeout(()=>e.remove(),250)),Ee({type:"vx-editor:hide-ai-overlay"})}function oo(){$t&&($t=!1,_c(),Ee({type:"vx-editor:toggle",active:!1}),Tt(),ui(),jt(),os(),mt=null,Ns=!1)}function Go(){Tt(),ui(),jt(),os(),mt=null,Et=null,Ns=!1,Ee({type:"vx-editor:deselect-from-parent"})}function mc(){if(nc)return;nc=!0,window.addEventListener("message",dm),document.addEventListener("keydown",t=>{if($t&&(t.metaKey||t.ctrlKey)&&t.key==="e"){let s=document.activeElement;if(s){let o=s.tagName;if(o==="INPUT"||o==="TEXTAREA"||o==="SELECT"||o==="BUTTON"||s.isContentEditable||s.closest(".vs-modal, .vs-code-editor"))return}let n=Et;n&&!ti(n)&&n.sourceFile&&(t.preventDefault(),_n(n.sourceFile),Tt())}}),document.addEventListener("keydown",t=>{if(!$t||!(t.metaKey||t.ctrlKey)||t.key!=="z")return;let s=document.activeElement;if(s){let n=s.tagName;if(n==="INPUT"||n==="TEXTAREA"||n==="SELECT"||s.isContentEditable||s.closest(".vs-modal, .vs-code-editor, .monaco-editor"))return}t.preventDefault(),t.shiftKey?of():nf()});let e=document.getElementById("preview-iframe");e&&e.addEventListener("load",()=>{Ns&&fc(),to>0?to--:jr("preview iframe reloaded"),$t&&setTimeout(()=>Ee({type:"vx-editor:toggle",active:!0}),200)})}function dm(e){if(!(!e.data||typeof e.data!="object")&&!(!e.data.type||!e.data.type.startsWith("vx-editor:"))&&e.origin===window.location.origin)switch(e.data.type){case"vx-editor:select":mt=e.data,Et=Sn(e.data.sourceAddress),jt(),os(),xc(e.data);break;case"vx-editor:text-changed":li(e.data),e.data.changeKind||(clearTimeout(li._timer),(async()=>{for(;ii;)await new Promise(t=>setTimeout(t,50));await Promise.all([no(),new Promise(t=>setTimeout(t,400))]),Ee({type:"vx-editor:text-save-complete"})})());break;case"vx-editor:source-edit-changed":Cc(e.data);break;case"vx-editor:element-deleted":Kr(e.data);break;case"vx-editor:deselect":Tt(),ui(),jt(),os(),mt=null,Et=null;break;case"vx-editor:save-request":no();break;case"vx-editor:editing-started":cm(e.data);break;case"vx-editor:editing-ended":fc();break;case"vx-editor:selection-state":um(e.data);break;case"vx-editor:element-rect":pm(e.data);break;case"vx-editor:richtext-link-request":yc();break;case"vx-editor:add-section-request":zm(e.data);break;case"vx-editor:section-moved":Qm(e.data);break;case"vx-editor:bridge-ready":to>0?to--:jr("bridge re-initialized"),$t&&Ee({type:"vx-editor:toggle",active:!0});break;case"vx-editor:source-edit-ready":ym(e.data);break;case"vx-editor:escape-pressed":if(ci())break;if(di()){Xr();break}oo();break}}var Ns=!1,Zr=!1,en=null,so={},Qs=null,Qn=[],Vr=null;function cm(e){Ns=!0,Zr=!!e.hasPhp,en=e.rect||null,so={},Vr=e.tagName||"P",Tt(),vm(),ut()}function fc(){Ns=!1,Zr=!1,en=null,so={},bc(),ut()}function um(e){if(Ns){if(e.elementRect&&(en=e.elementRect,gc()),!e.hasSelection){so={},Qs=null,Qn=[],oc();return}so=e.formatting||{},Vr=e.blockTag||Vr,Qs=e.link||null,Qn=e.linkClasses||[],oc()}}function pm(e){Ns&&e.rect&&(en=e.rect,gc())}function gc(){let e=document.getElementById("vx-richtext-toolbar");e&&hc(e)}function vm(){let e=document.getElementById("vx-richtext-toolbar");e||(e=document.createElement("div"),e.id="vx-richtext-toolbar",e.className="vx-richtext-toolbar",e.addEventListener("mousedown",t=>t.preventDefault()),document.body.appendChild(e)),hc(e),mm(e),e.classList.add("vx-rt-visible")}function hc(e){if(!en)return;let t=document.getElementById("preview-iframe");if(!t)return;let s=t.getBoundingClientRect(),n=s.left+en.left,o=s.top+en.top,a=en.width;e.style.left=`${n+a/2}px`,e.style.top=`${o-6}px`}function mm(e){var a;let t=so,s=Zr;e.innerHTML=`<div class="vx-rt-actions">
    ${s?`<span class="vx-rt-php-hint" title="This element contains PHP code. Use the Code Editor for full control.">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      PHP detected
    </span>`:`
    <button class="vx-rt-btn${t.bold?" vx-rt-active":""}" data-cmd="bold" title="Bold (\u2318B)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>
    </button>
    <button class="vx-rt-btn${t.italic?" vx-rt-active":""}" data-cmd="italic" title="Italic (\u2318I)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>
    </button>
    <div class="vx-rt-divider"></div>
    <button class="vx-rt-btn" data-cmd="insertLink" title="Link (\u2318K)">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
    </button>
    `}
    <div class="vx-rt-divider"></div>
    <button class="vx-rt-btn vx-rt-btn-cancel" data-action="cancel" title="Cancel (Esc)">
      Cancel <kbd>Esc</kbd>
    </button>
    <button class="vx-rt-btn vx-rt-btn-save" data-action="save" title="Apply (\u2318\u21B5)">
      Apply <kbd>${(a=navigator.platform)!=null&&a.includes("Mac")?"\u2318\u21B5":"Ctrl+\u21B5"}</kbd>
    </button>
  </div>`,e.querySelectorAll("[data-cmd]").forEach(i=>{i.addEventListener("click",r=>{r.stopPropagation();let l=i.dataset.cmd;if(l==="insertLink"){yc();return}Ee({type:"vx-editor:richtext-command",command:l})})});let n=e.querySelector('[data-action="cancel"]'),o=e.querySelector('[data-action="save"]');n&&n.addEventListener("click",i=>{i.stopPropagation(),Ee({type:"vx-editor:cancel-edit"})}),o&&o.addEventListener("click",i=>{i.stopPropagation(),Ee({type:"vx-editor:save-edit"})})}function oc(){let e=document.getElementById("vx-richtext-toolbar");if(!e)return;let t=so,s={bold:t.bold,italic:t.italic};e.querySelectorAll("[data-cmd]").forEach(n=>{let o=n.dataset.cmd;o in s&&n.classList.toggle("vx-rt-active",!!s[o])})}function bc(){let e=document.getElementById("vx-richtext-toolbar");e&&e.classList.remove("vx-rt-visible")}function ui(){bc()}function yc(){let e=Qs?Qs.href:"",t=Qs?Qs.target:"",s=Qs&&Qs.className||"",n=Qn.length>0||!!s,o=`<option value=""${s?"":" selected"}>No class</option>`;if(Qn.length>0){let u=Qn.includes(s);o+=Qn.map(p=>`<option value="${Kt(p)}"${s===p?" selected":""}>${gt(p)}</option>`).join(""),s&&!u&&(o+=`<option value="${Kt(s)}" selected>${gt(s)}</option>`)}else s&&(o+=`<option value="${Kt(s)}" selected>${gt(s)}</option>`);let a=document.createElement("div");a.className="vx-modal-overlay",a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.innerHTML=`
    <div class="vx-modal vx-modal-sm">
      <div class="vx-modal-header"><span>${e?"Edit":"Insert"} Link</span>
        <button class="vx-modal-close" data-close>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button></div>
      <div class="vx-modal-body">
        <div class="vx-form-group"><label class="vx-form-label">URL</label>
          <input type="url" id="vx-link-url" class="vx-form-input" value="${Kt(e)}" placeholder="https://" autocomplete="off" spellcheck="false">
        </div>
        ${n?`<div class="vx-form-group"><label class="vx-form-label">Link Style</label>
          <select class="vx-form-input" id="vx-link-class">${o}</select>
        </div>`:""}
        <div class="vx-form-group" style="margin-bottom:0;">
          <label class="vs-checkbox-label" style="display: flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; position: relative;">
            <input type="checkbox" id="vx-link-blank" class="vs-checkbox" ${t==="_blank"?"checked":""}>
            <span class="vs-checkbox-box"></span>
            <span style="font: 400 13px/1.4 var(--font-sans); color: var(--vs-text-primary);">Open in new window</span>
          </label>
        </div>
      </div>
      <div class="vx-modal-footer">
        ${e?'<button class="vx-btn-danger" data-remove style="margin-right: auto;">Remove</button>':""}
        <button class="vx-btn-secondary" data-close>Cancel</button>
        <button class="vx-btn-primary" data-confirm>Apply</button>
      </div>
    </div>
  `,document.body.appendChild(a),a.offsetHeight,a.classList.add("vx-modal-visible"),ut(),Sc(a);let i=a.querySelector("#vx-link-url");setTimeout(()=>{i.focus(),i.select()},50);let r=()=>{a.classList.remove("vx-modal-visible"),a.__vxDestroyDrag&&a.__vxDestroyDrag(),setTimeout(()=>{a.remove(),ut()},200)};a.addEventListener("click",u=>{u.target===a&&r()}),a.querySelectorAll("[data-close]").forEach(u=>u.addEventListener("click",r));let l=a.querySelector("[data-remove]");l&&l.addEventListener("click",()=>{Ee({type:"vx-editor:richtext-command",command:"removeLink"}),r()});let c=a.querySelector("[data-confirm]"),d=()=>{let u=i.value.trim();if(u){let p=a.querySelector("#vx-link-blank").checked,m=a.querySelector("#vx-link-class"),f=m?m.value:"";Ee({type:"vx-editor:richtext-command",command:"insertLink",value:{url:u,targetBlank:p,linkClass:f}})}else Ee({type:"vx-editor:richtext-command",command:"removeLink"});r()};c.addEventListener("click",d),i.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),d()),u.key==="Escape"&&(u.preventDefault(),r())})}function xc(e){var w,k;let t=document.getElementById("vx-context-toolbar");t||(t=document.createElement("div"),t.id="vx-context-toolbar",t.className="vx-context-toolbar",document.body.appendChild(t));let{tagName:s,rect:n,hasText:o,canInlineEdit:a,hasImage:i}=e,r=document.getElementById("preview-iframe");if(!r)return;let l=r.getBoundingClientRect(),c=l.left+n.left+n.width/2,d=l.top+n.top-8,u=l.top+n.top+n.height+8;t.style.left=`${c}px`,d<120?(t.style.top=`${u}px`,t.classList.add("vx-tb-below")):(t.style.top=`${d}px`,t.classList.remove("vx-tb-below")),t.style.transform="";let m=Et,f=ti(m),y=Rd(m),g=Bd(m);if(!f){let $=(m==null?void 0:m.sourceFile)||"",x=$.length>0,E=(m==null?void 0:m.sourceKind)==="loop"?"Loop":"Dynamic PHP",_=((w=navigator.platform)==null?void 0:w.includes("Mac"))?"\u2318E":"Ctrl+E",q=x?`<span class="vx-tb-readonly-sep"></span><span class="vx-tb-readonly-file">${gt($)}</span>`:"",G=x?`<div class="vx-tb-readonly-actions">
          <button class="vx-tb-btn-primary" data-action="open-code-editor" data-file="${gt($)}" title="Open in Code Editor (${_})">
            Open in Code Editor
            <kbd>${_}</kbd>
          </button>
        </div>`:"";t.innerHTML=`
      <div class="vx-tb-readonly">
        <div class="vx-tb-readonly-header">
          <svg class="vx-tb-readonly-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span class="vx-tb-readonly-kind">${gt(E)}</span>
          ${q}
        </div>
        <p class="vx-tb-readonly-msg">${gt(g)}</p>
        ${G}
      </div>`,t.classList.add("vx-tb-visible"),x&&((k=t.querySelector('[data-action="open-code-editor"]'))==null||k.addEventListener("click",H=>{H.stopPropagation();let Y=H.currentTarget.dataset.file;_n(Y),Tt()}));return}let b="";y&&(m!=null&&m.sourceFile)&&(b+=`<div class="vx-tb-global-cue" title="Changes affect all pages that include this file">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
      <span>Global \u2014 ${gt(m.sourceFile)}</span>
    </div>`),a&&s!=="IMG"&&(b+=`<button class="vx-tb-btn" data-action="edit-text" title="Edit text">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1"/><path d="M7 22h1a4 4 0 0 0 4-4V6a4 4 0 0 0-4-4H7"/><line x1="12" y1="2" x2="12" y2="22"/></svg>
      <span>Edit</span></button>`),i&&(b+=`<button class="vx-tb-btn" data-action="swap-image" title="Change image">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
      <span>Image</span></button>`),b+=`<button class="vx-tb-btn" data-action="edit-style" title="Edit styles">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/></svg>
    <span>Style</span></button>`,s==="A"&&(b+=`<button class="vx-tb-btn" data-action="edit-link" title="Edit link">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
      <span>Link</span></button>`),m!=null&&m.sourceFile&&(b+=`<button class="vx-tb-btn" data-action="open-source" title="Edit source code" data-file="${gt(m.sourceFile)}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
      <span>Source</span></button>`),b+=`<div class="vx-tb-divider"></div>
    <button class="vx-tb-btn vx-tb-btn-danger" data-action="delete" title="Delete element">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg></button>`,b+=`<div class="vx-tb-divider"></div>
    <button class="vx-tb-btn vx-tb-btn-ai" data-action="ask-ai" title="Edit with AI">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      <span>AI</span></button>`;let v=pi(s,e.classList);t.innerHTML=`<div class="vx-tb-label">${v}</div><div class="vx-tb-actions">${b}</div>`,t.classList.add("vx-tb-visible"),t.querySelectorAll("[data-action]").forEach($=>{$.addEventListener("click",x=>{x.stopPropagation(),fm($.dataset.action,e)})})}function Tt(){let e=document.getElementById("vx-context-toolbar");e&&(e.classList.remove("vx-tb-visible"),e.classList.remove("vx-tb-below"))}function pi(e,t){return{H1:"Heading 1",H2:"Heading 2",H3:"Heading 3",H4:"Heading 4",H5:"Heading 5",H6:"Heading 6",P:"Text",SPAN:"Text",A:"Link",IMG:"Image",VIDEO:"Video",BUTTON:"Button",INPUT:"Input",UL:"List",OL:"Numbered List",LI:"List Item",NAV:"Navigation",HEADER:"Header",FOOTER:"Footer",SECTION:"Section",DIV:"Block",MAIN:"Main",ARTICLE:"Article",ASIDE:"Sidebar",FORM:"Form",TABLE:"Table",SVG:"Icon",I:"Icon",BLOCKQUOTE:"Quote"}[e]||e.toLowerCase()}function fm(e,t){switch(e){case"edit-text":Ee({type:"vx-editor:start-edit",mode:"text"}),Tt();break;case"swap-image":Vm(t);break;case"edit-style":wm(t);break;case"edit-link":Gm(t);break;case"open-source":{Tt(),Ee({type:"vx-editor:start-source-edit"});break}case"delete":xm(t);break;case"ask-ai":Fm(t);break}}var In=null;function gm(e){let t=e.replace(/>\s+</g,"><").trim();t=t.replace(/(<\/[^>]+>)(<)/g,`$1
$2`),t=t.replace(/(\/?>)(<[^/])/g,`$1
$2`);let s=t.split(`
`),n=0,o=[];for(let a of s){let i=a.trim();i&&(/^<\//.test(i)&&n>0&&n--,o.push("  ".repeat(n)+i),/^<[^/!][^>]*[^/]>$/.test(i)&&!/^<(br|hr|img|input|meta|link)/i.test(i)&&n++)}return o.join(`
`)}function hm(e,t,s){let n=t.lastIndexOf(":");if(n===-1)return null;let o=parseInt(t.substring(n+1),10);if(isNaN(o)||o<0)return null;let a=new Set(["html","head","body","script","style","link","meta","noscript","br","hr","wbr","col","colgroup","iframe","template","svg","path","circle","line","polyline","rect","ellipse","polygon","g","defs","use","symbol","clippath","mask"]),i=/<([a-z][a-z0-9]*)[\s>]/gi,r,l=0;for(;(r=i.exec(e))!==null;){let c=r[1].toLowerCase();if(!(a.has(c)||e.substring(r.index,r.index+500).includes("data-vx-source"))){if(l===o){let u=kc(e,r.index,c);return u&&c===s.toLowerCase()?u:null}l++}}return null}function bm(e,t){if(t<0)return null;let s=new Set(["html","head","body","script","style","link","meta","noscript","br","hr","wbr","col","colgroup","iframe","template","svg","path","circle","line","polyline","rect","ellipse","polygon","g","defs","use","symbol","clippath","mask"]),n=/<([a-z][a-z0-9]*)[\s>]/gi,o,a=0;for(;(o=n.exec(e))!==null;){let i=o[1].toLowerCase();if(!(s.has(i)||e.substring(o.index,o.index+500).includes("data-vx-source"))){if(a===t)return kc(e,o.index,i);a++}}return null}function wc(e,t){let s=t,n=!1,o=!1;for(;s<e.length;){let a=e[s];if(a==='"'&&!o)n=!n;else if(a==="'"&&!n)o=!o;else if(a===">"&&!n&&!o)return e.substring(t,s+1);if(s++,s-t>2e3)return null}return null}function kc(e,t,s){let n=wc(e,t);if(!n)return null;if(new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]).has(s)||n.trimEnd().endsWith("/>"))return n;let a=t+n.length,i=new RegExp(`<${s}[\\s>]`,"gi"),r=new RegExp(`</${s}\\s*>`,"gi"),l=1,c=a,d=Math.min(e.length,t+5e4);for(;c<d&&l>0;){i.lastIndex=c,r.lastIndex=c;let u=i.exec(e),p=r.exec(e);if(!p)return null;let m=u?u.index:1/0,f=p.index;m<f&&m<d?(l++,c=m+u[0].length):(l--,c=f+p[0].length)}return l!==0?null:e.substring(t,c)}async function ym(e){var R,P;Vo(!1);let{html:t,tagName:s,rect:n,filePath:o,sourceAddress:a}=e,i=document.getElementById("preview-iframe");if(!i||!t)return;let r=i.getBoundingClientRect(),l=450,c=180,d=r.width-40,u=Math.max(l,Math.min(n.width+40,d)),p=Math.max(c,Math.min(n.height+60,400)),m=r.left+n.left+n.width/2-u/2,f=r.top+n.top;m=Math.max(r.left+10,Math.min(m,r.right-u-10)),f=Math.max(r.top+10,Math.min(f,r.bottom-p-10));let y=document.createElement("div");y.className="vx-source-editor",y.style.left=`${m}px`,y.style.top=`${f}px`,y.style.width=`${u}px`,y.style.height=`${p}px`;let b=((R=navigator.platform)==null?void 0:R.includes("Mac"))?"\u2318S":"Ctrl+S";y.innerHTML=`
    <div class="vx-source-header">
      <div class="vx-source-label">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        <span>Source</span>
      </div>
      <div class="vx-source-actions">
        <button class="vx-source-btn vx-source-btn-cancel" data-action="cancel">Cancel <kbd>Esc</kbd></button>
        <button class="vx-source-btn vx-source-btn-apply" data-action="apply">Apply <kbd>${b}</kbd></button>
      </div>
    </div>
    <div class="vx-source-warn" hidden></div>
    <div class="vx-source-body"></div>
  `,document.body.appendChild(y),ut();let v=y.querySelector(".vx-source-header"),w=null;v.addEventListener("mousedown",O=>{O.target.closest("button")||(w={x:O.clientX-y.offsetLeft,y:O.clientY-y.offsetTop},O.preventDefault())});let k=O=>{w&&(y.style.left=`${O.clientX-w.x}px`,y.style.top=`${O.clientY-w.y}px`)},$=()=>{w=null};document.addEventListener("mousemove",k),document.addEventListener("mouseup",$);let x=y.querySelector(".vx-source-body"),E=(a==null?void 0:a.sourceFile)||o||hs(),S=(a==null?void 0:a.nodeKey)||"",_=null;if(S)try{let O=await ot(E);O.ok&&((P=O.data)!=null&&P.content)&&(_=hm(O.data.content,S,s))}catch{}let q=!_,G=_||t,H=gm(G),Y=y.querySelector('[data-action="apply"]'),K=y.querySelector(".vx-source-warn"),J=!0,I=null;q&&(K.textContent="\u2139 Live HTML \u2014 save may not work for this element",K.hidden=!1,K.style.color="var(--vs-text-ghost)",K.style.background="transparent");function C(O){let U=$c(O,s);if(U){if(K.style.color="",K.style.background="",K.textContent=`\u26A0 ${U.message}`,K.hidden=!1,Y.disabled=!0,Y.classList.add("vx-source-btn-disabled"),J=!1,I&&U.line)try{let ee=I.getModel();if(ee){let pe=window.monaco||globalThis.monaco;pe!=null&&pe.editor&&pe.editor.setModelMarkers(ee,"preflight",[{startLineNumber:U.line,startColumn:1,endLineNumber:U.line,endColumn:ee.getLineMaxColumn(U.line),message:U.message,severity:pe.MarkerSeverity.Error}])}}catch{}}else if(q?(K.textContent="\u2139 Live HTML \u2014 save may not work for this element",K.hidden=!1,K.style.color="var(--vs-text-ghost)",K.style.background="transparent"):(K.hidden=!0,K.style.color="",K.style.background=""),Y.disabled=!1,Y.classList.remove("vx-source-btn-disabled"),J=!0,I)try{let ee=I.getModel(),pe=window.monaco||globalThis.monaco;ee&&(pe!=null&&pe.editor)&&pe.editor.setModelMarkers(ee,"preflight",[])}catch{}return J}let j=null;try{let O=await si();if(!(O!=null&&O.editor))throw new Error("Monaco unavailable");let U=Cn();O.editor.setTheme(U),j=O.editor.create(x,{value:H,language:"html",theme:U,automaticLayout:!0,minimap:{enabled:!1},fontSize:12,lineHeight:18,tabSize:2,insertSpaces:!0,scrollBeyondLastLine:!1,wordWrap:"on",lineNumbers:"off",glyphMargin:!1,folding:!1,renderLineHighlight:"none",overviewRulerLanes:0,hideCursorInOverviewRuler:!0,overviewRulerBorder:!1,scrollbar:{verticalScrollbarSize:6,horizontalScrollbarSize:6},padding:{top:8,bottom:8},fontFamily:"ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"}),I=j,j.addCommand(O.KeyMod.CtrlCmd|O.KeyCode.KeyS,()=>{J&&zr()}),j.addCommand(O.KeyCode.Escape,()=>{Vo(!1)});let ee=null;j.onDidChangeModelContent(()=>{clearTimeout(ee),ee=setTimeout(()=>{C(j.getValue())},400)}),setTimeout(()=>{j.focus(),Ee({type:"vx-editor:source-editor-mounted"})},100)}catch{x.innerHTML=`<textarea class="vx-source-fallback" spellcheck="false">${gt(H)}</textarea>`;let O=x.querySelector("textarea");O.addEventListener("keydown",ee=>{ee.key==="Escape"&&(ee.preventDefault(),Vo(!1)),(ee.metaKey||ee.ctrlKey)&&ee.key==="s"&&(ee.preventDefault(),J&&zr())});let U=null;O.addEventListener("input",()=>{clearTimeout(U),U=setTimeout(()=>C(O.value),400)}),setTimeout(()=>{O.focus(),Ee({type:"vx-editor:source-editor-mounted"})},100)}Y.addEventListener("click",()=>{J&&zr()}),y.querySelector('[data-action="cancel"]').addEventListener("click",()=>Vo(!1)),In={container:y,monacoInstance:j,originalHTML:G,formattedHTML:H,tagName:s,sourceFile:E,cleanupDrag:()=>{document.removeEventListener("mousemove",k),document.removeEventListener("mouseup",$)}},requestAnimationFrame(()=>y.classList.add("vx-source-visible"))}async function zr(){var u,p;if(!In||(u=window.demoGuard)!=null&&u.call(window))return;let{monacoInstance:e,container:t,tagName:s,originalHTML:n,formattedHTML:o,sourceFile:a,cleanupDrag:i}=In,r;if(e)r=e.getValue().trim();else{let m=t.querySelector("textarea");r=((p=m==null?void 0:m.value)==null?void 0:p.trim())||""}let l=$c(r,s);if(l){let m=t.querySelector(".vx-source-warn");m&&(m.textContent=`\u26A0 ${l.message}`,m.hidden=!1);return}if(r===o){Vo(!1);return}if(e)try{e.dispose()}catch{}i(),t.classList.remove("vx-source-visible"),setTimeout(()=>t.remove(),200),In=null;let c=Gd(Et,n,r,a);ye(c,"created"),Ee({type:"vx-editor:source-edit-saving"});let[d]=await Promise.all([Cc({filePath:a,originalHTML:n,newHTML:r}),new Promise(m=>setTimeout(m,500))]);if(ye(c,d?"persisted":"failed"),d)if(/\<\?(?:php\b|=)/.test(r)){Ee({type:"vx-editor:end-source-edit",apply:!1});let f=document.getElementById("preview-iframe");f&&f.contentWindow.location.reload()}else Ee({type:"vx-editor:end-source-edit",apply:!0,html:r});else Ee({type:"vx-editor:end-source-edit",apply:!1})}function $c(e,t){if(!e||!e.trim())return{message:"HTML is empty"};let s=e.trim();if(/<script\b/i.test(s))return{message:"<script> elements are not allowed"};if(/<iframe\b/i.test(s))return{message:"<iframe> elements are not allowed"};if(/\bon[a-z]+\s*=/i.test(s))return{message:"Inline event handlers (on*=) are not allowed"};let n=document.createElement("template");n.innerHTML=s;let o=n.content,a=Array.from(o.childNodes).filter(p=>p.nodeType===Node.ELEMENT_NODE);if(a.length===0)return{message:"No HTML element found"};if(a.length>1)return{message:`Expected 1 root element, found ${a.length}`};for(let p of o.childNodes)if(p.nodeType===Node.TEXT_NODE&&p.textContent.trim())return{message:"Text found outside root element \u2014 check for broken tags"};let i=a[0],r=(t||"").toUpperCase();if(r&&i.tagName!==r)return{message:`Root changed: <${r.toLowerCase()}> \u2192 <${i.tagName.toLowerCase()}>`,line:1};if(/\<\?(?:php\s+)?(?:foreach|for|while|if|else|elseif|switch)\b/.test(s)||/\<\?(?:php\s+)?(?:endforeach|endfor|endwhile|endif|endswitch)\b/.test(s))return null;let c=new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]),d=s.split(`
`),u=[];for(let p=0;p<d.length;p++){let m=d[p],f=/<([a-z][a-z0-9]*)\b(?:[^<>"']|"[^"]*"|'[^']*')*(\/?)\s*>/gi,y;for(;(y=f.exec(m))!==null;){let b=y[1].toLowerCase(),v=y[2]==="/";c.has(b)||v||u.push({tag:b,line:p+1})}let g=/<\/([a-z][a-z0-9]*)\s*>/gi;for(;(y=g.exec(m))!==null;){let b=y[1].toLowerCase();if(c.has(b))continue;if(u.length===0)return{message:`Extra </${b}> \u2014 no matching opening tag`,line:p+1,tag:b};let v=u[u.length-1];if(v.tag!==b)return{message:`Misnested: </${b}> but <${v.tag}> is still open (line ${v.line})`,line:p+1,tag:b};u.pop()}}if(u.length>0){let p=u[u.length-1];return{message:`Unclosed <${p.tag}> (line ${p.line})`,line:p.line,tag:p.tag}}return null}function Vo(e,t){if(!In)return;let{container:s,monacoInstance:n,cleanupDrag:o}=In;if(Ee({type:"vx-editor:end-source-edit",apply:!!e,html:e?t:void 0}),n)try{n.dispose()}catch{}o(),s.classList.remove("vx-source-visible"),setTimeout(()=>{s.remove(),ut()},200),In=null}function xm(e){Tt();let t=pi(e.tagName,e.classList),s=(e.text||"").substring(0,60),n=document.createElement("div");n.className="vx-modal-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.innerHTML=`
    <div class="vx-modal vx-modal-sm">
      <div class="vx-modal-header"><span>Delete ${t}?</span>
        <button class="vx-modal-close" data-close>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button></div>
      <div class="vx-modal-body">
        <p style="margin:0;font-size:13px;color:var(--vs-text-secondary);line-height:1.5">
          This will remove the element${s?` <strong>"${gt(s)}\u2026"</strong>`:""} from the page source.
        </p>
      </div>
      <div class="vx-modal-footer">
        <button class="vx-btn-secondary" data-close>Cancel</button>
        <button class="vx-btn-danger" id="vx-delete-confirm">Delete</button>
      </div>
    </div>`,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("vx-modal-visible")),ut();let o=()=>{n.classList.remove("vx-modal-visible"),n.removeEventListener("keydown",a),setTimeout(()=>{n.remove(),ut()},200)},a=i=>{i.key==="Escape"&&(i.preventDefault(),o())};n.addEventListener("keydown",a),n.querySelectorAll("[data-close]").forEach(i=>i.addEventListener("click",o)),Re(n,o),n.tabIndex=-1,n.focus(),document.getElementById("vx-delete-confirm").addEventListener("click",()=>{var i;(i=window.demoGuard)!=null&&i.call(window)||(Ee({type:"vx-editor:delete-element"}),o())})}var it=new Set,qs="",Tn=null,vi="text",Rs="padding",Ds="all",Mn="all",Ps="tl",An="",sn=!1;function jt({revertUnsaved:e=!0}={}){e&&sn&&qs&&(Ee({type:"vx-editor:update-classes",classes:qs.split(" ").filter(Boolean),silent:!0}),it=new Set(qs.split(" ").filter(Boolean)));let t=document.getElementById("vx-style-panel");t&&(typeof t.__vxOnResize=="function"&&window.removeEventListener("resize",t.__vxOnResize),typeof t.__vxDestroyDrag=="function"&&t.__vxDestroyDrag(),t.classList.remove("vx-sp-visible"),setTimeout(()=>{t.remove(),ut()},200)),sn=!1,Tn=null,vi="text",Rs="padding",Ds="all",Mn="all",Ps="tl",An=""}function wm(e){var a;Tt(),jt();let t=(a=document.getElementById("preview-iframe"))==null?void 0:a.contentDocument;if(t&&!t.querySelector('link[rel="stylesheet"][href*="tailwind"]')){ie("This site is not styled with Tailwind, so the Style panel cannot change it. Ask the AI to change the style.",!0);return}let s=(e.classList||[]).filter(i=>i.trim());it=new Set(s),qs=s.join(" "),sn=!1,Tn=null,vi=sf(s),Rs="padding",Ds="all",Mn="all",Ps="tl",An="";let n=document.createElement("div");n.id="vx-style-panel",n.className="vx-style-panel",n.tabIndex=-1;let o=[{id:"typography",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="m6 16 6-12 6 12"/><path d="M8 12h8"/></svg>',tip:"Typography"},{id:"spacing",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3v18"/><path d="M19 3v18"/><path d="M5 12h14"/><path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/></svg>',tip:"Spacing"},{id:"colors",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',tip:"Colors"},{id:"layout",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',tip:"Layout"},{id:"borders",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>',tip:"Borders"},{id:"effects",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m10-10h-2M4 12H2m16.95 6.95-1.41-1.41M6.46 6.46 5.05 5.05m13.9 0-1.41 1.41M6.46 17.54l-1.41 1.41"/></svg>',tip:"Effects"},{id:"classes",icon:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',tip:"All Classes"}];n.innerHTML=`
    <div class="vx-sp-header" id="vx-sp-drag-handle">
      <span class="vx-sp-title">${pi(e.tagName,s)}</span>
      <div class="vx-sp-header-actions">
        <span class="vx-sp-drag-hint">\u22EE\u22EE</span>
        <button class="vx-sp-close" id="vx-style-close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="vx-sp-nav" id="vx-sp-nav">
      ${o.map((i,r)=>`<button class="vx-sp-seg${r===0?" vx-sp-seg-active":""}" data-tab="${i.id}" title="${i.tip}" aria-label="${i.tip}">${i.icon}</button>`).join("")}
    </div>
    <div class="vx-sp-breakpoints" id="vx-sp-breakpoints">
      ${Wr()}
    </div>
    <div class="vx-sp-body" id="vx-sp-body"></div>
    <div class="vx-sp-footer">
      <button class="vx-sp-reset vx-sp-footer-btn" id="vx-style-reset">Reset</button>
      <button class="vx-sp-apply vx-sp-footer-btn" id="vx-style-apply"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Apply & Compile</button>
    </div>`,document.body.appendChild(n),Yr(n),n.__vxOnResize=()=>Yr(n),window.addEventListener("resize",n.__vxOnResize),requestAnimationFrame(()=>n.classList.add("vx-sp-visible")),n.__vxDestroyDrag=Qr(n,n.querySelector("#vx-sp-drag-handle")),n.focus(),n.querySelector("#vx-sp-nav").addEventListener("click",i=>{let r=i.target.closest("[data-tab]");r&&(n.querySelectorAll(".vx-sp-seg").forEach(l=>l.classList.remove("vx-sp-seg-active")),r.classList.add("vx-sp-seg-active"),Tn=null,Dt(r.dataset.tab))}),n.querySelector("#vx-style-close").addEventListener("click",()=>jt()),n.addEventListener("keydown",i=>{i.key==="Escape"&&(i.preventDefault(),jt())}),n.querySelector("#vx-style-reset").addEventListener("click",()=>{it=new Set(qs.split(" ").filter(Boolean)),sn=!1,Ee({type:"vx-editor:update-classes",classes:[...it],silent:!0}),Dt(Gr())}),n.querySelector("#vx-style-apply").addEventListener("click",()=>jm(e)),n.querySelector("#vx-sp-breakpoints").addEventListener("click",i=>{let r=i.target.closest("[data-bp]");r&&(An=r.dataset.bp||"",n.querySelector("#vx-sp-breakpoints").innerHTML=Wr(),Dt(Gr()))}),Dt("typography"),ut()}function Wr(){return[{id:"",label:"Base",tip:"No breakpoint"},{id:"sm",label:"sm",tip:"\u2265640px"},{id:"md",label:"md",tip:"\u2265768px"},{id:"lg",label:"lg",tip:"\u22651024px"},{id:"xl",label:"xl",tip:"\u22651280px"},{id:"2xl",label:"2xl",tip:"\u22651536px"}].map(t=>{let s=An===t.id,n=t.id?[...it].some(o=>o.startsWith(t.id+":")):!0;return`<button class="vx-sp-bp${s?" vx-sp-bp-active":""}" data-bp="${t.id}" title="${t.tip}">
      ${t.label}${n&&t.id?'<span class="vx-sp-bp-dot"></span>':""}
    </button>`}).join("")}function Gr(){var e;return((e=document.querySelector(".vx-sp-seg-active"))==null?void 0:e.dataset.tab)||"typography"}function Dt(e){let t=document.getElementById("vx-sp-body");if(!t)return;let s={typography:km,spacing:$m,colors:Em,layout:Sm,borders:Cm,effects:_m,classes:Lm};t.innerHTML=(s[e]||s.classes)(),Hm(t);let n=t.querySelector(".vx-cm-active");n&&n.scrollIntoView({block:"nearest"})}function km(){let e=Ke(/^font-(sans|serif|mono)$/)||"",t=Ke(/^text-(xs|sm|base|lg|xl|[2-9]xl)$/)||"text-base",s=Ke(/^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/)||"font-normal",n=Ke(/^text-(left|center|right|justify)$/)||"text-left",o=Ke(/^leading-(none|tight|snug|normal|relaxed|loose|3|4|5|6|7|8|9|10)$/)||"leading-normal",a=Ke(/^tracking-(tighter|tight|normal|wide|wider|widest)$/)||"tracking-normal",i=Ke(/^(normal-case|uppercase|lowercase|capitalize)$/)||"normal-case",r=Ke(/^(no-underline|underline|line-through)$/)||"no-underline";return`
    <div class="vx-sp-section">
      <div class="vx-sp-grid-2">
        ${at("Font","^font-(sans|serif|mono)$",e,[{label:"Default",value:""},{label:"Sans",value:"font-sans"},{label:"Serif",value:"font-serif"},{label:"Mono",value:"font-mono"}])}
        ${at("Size","^text-(xs|sm|base|lg|xl|[2-9]xl)$",t,Qe.sizes.map(l=>({label:l,value:`text-${l}`})))}
      </div>
    </div>
    <div class="vx-sp-section">
      <div class="vx-sp-grid-2">
        ${at("Weight","^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$",s,Qe.weights.map(l=>({label:l,value:`font-${l}`})))}
        <div class="vx-sp-control">
          <label class="vx-sp-field-label">Align</label>
          ${Tm(Qe.aligns.map(l=>({value:`text-${l}`,label:l,icon:Dm(l)})),n,"^text-(left|center|right|justify)$")}
        </div>
      </div>
    </div>
    <div class="vx-sp-section">
      <div class="vx-sp-grid-2 vx-sp-grid-compact">
        ${at("Leading","^leading-(none|tight|snug|normal|relaxed|loose|3|4|5|6|7|8|9|10)$",o,Qe.leadings.map(l=>({label:l,value:`leading-${l}`})))}
        ${at("Tracking","^tracking-(tighter|tight|normal|wide|wider|widest)$",a,Qe.trackings.map(l=>({label:l,value:`tracking-${l}`})))}
        ${at("Case","^(normal-case|uppercase|lowercase|capitalize)$",i,Qe.transforms.map(l=>({label:l,value:l})))}
        ${at("Decoration","^(no-underline|underline|line-through)$",r,Qe.decorations.map(l=>({label:l,value:l})))}
      </div>
    </div>
  `}function $m(){let e={padding:{label:"Padding",sides:["all","x","y","t","r","b","l"],prefixes:{all:"p",x:"px",y:"py",t:"pt",r:"pr",b:"pb",l:"pl"}},margin:{label:"Margin",sides:["all","x","y","t","r","b","l"],prefixes:{all:"m",x:"mx",y:"my",t:"mt",r:"mr",b:"mb",l:"ml"}},gap:{label:"Gap",sides:["all","x","y"],prefixes:{all:"gap",x:"gap-x",y:"gap-y"}}};e[Rs]||(Rs="padding"),e[Rs].prefixes[Ds]||(Ds="all");let t=e[Rs],s=t.prefixes[Ds],n=Am(s),o=Rm(s)||"",a=Rs==="margin";return`
    <div class="vx-sp-section">
      <label class="vx-sp-field-label">Property</label>
      ${Ec(Object.keys(e).map(i=>({value:i,label:e[i].label})),Rs,"data-space-mode",3)}
    </div>
    <div class="vx-sp-section">
      <label class="vx-sp-field-label">Target Side</label>
      <div class="vx-side-picker">
        ${t.sides.map(i=>`
          <button class="vx-side-btn${Ds===i?" vx-side-btn-active":""}" data-space-side="${i}" title="${ac(i)}">
            ${Pm(i)}
          </button>
        `).join("")}
      </div>
    </div>
    <div class="vx-sp-section">
      <div class="vx-sp-value-header">
        <span class="vx-sp-field-label">Value</span>
        <span class="vx-sp-value-readout">${t.label} ${ac(Ds)}: ${o||"none"}</span>
      </div>
      <div class="vx-value-strip">
        ${Qe.compactSpacings.map(i=>{let r=`${s}-${i}`;return`<button class="vx-sp-pill vx-sp-pill-compact${Bn(r)?" vx-sp-pill-active":""}" data-set="${r}" data-pattern="${n}" data-toggle="false">${i}</button>`}).join("")}
        ${a?`<button class="vx-sp-pill vx-sp-pill-compact${Bn(`${s}-auto`)?" vx-sp-pill-active":""}" data-set="${s}-auto" data-pattern="${n}" data-toggle="false">auto</button>`:""}
      </div>
    </div>
  `}function Em(){let e=[{id:"text",label:"Text"},{id:"bg",label:"Bg"},{id:"border",label:"Border"}],t=vi||"text",s=t,n=Bm(s),o=`<div class="vx-sp-section">
    <div class="vx-sp-color-props">${e.map(i=>`<button class="vx-sp-cprop${i.id===t?" vx-sp-cprop-active":""}" data-cprop="${i.id}">${i.label}</button>`).join("")}</div>
  </div>`;o+=`<div class="vx-sp-section">
    <div class="vx-sp-section-title">Special</div>
    <div class="vx-sp-color-specials">${Qe.specialColors.map(i=>{let r=`${s}-${i.name}`,l=i.hex==="transparent"?"background:repeating-conic-gradient(#ccc 0% 25%,#fff 0% 50%) 50%/8px 8px":`background:${i.hex}`,c=i.name==="white"?";border:1px solid #e5e7eb":"";return`<button class="vx-sp-color-dot${Bn(r)?" vx-sp-dot-active":""}" data-set="${r}" data-pattern="${n}" style="${l}${c}" title="${i.name}"></button>`}).join("")}</div>
  </div>`;let a=["50","100","200","300","400","500","600","700","800","900","950"];return o+=`<div class="vx-sp-section">
    <div class="vx-sp-section-title">Palette</div>
    <div class="vx-color-matrix">
      ${Qe.colors.map(i=>`
        <div class="vx-cm-row" title="${i.name}">
          ${a.map(r=>{let l=`${s}-${i.name}-${r}`;return`<button class="vx-cm-cell${Bn(l)?" vx-cm-active":""}" data-set="${l}" data-pattern="${n}" data-toggle="false" style="background:${i.shades[r]}" title="${i.name}-${r}"></button>`}).join("")}
        </div>
      `).join("")}
    </div>
  </div>`,o}function Sm(){let e=Mm(),t=Ke(/^(static|relative|absolute|fixed|sticky)$/)||"static",s=e==="flex",n=e==="grid",o=t==="absolute"||t==="fixed",a=Ke(/^gap(?:-[xy])?-/)||"",i=Ke(/^grid-cols-\d+$/)||"",r=Ke(/^grid-rows-\d+$/)||"";return`
    <div class="vx-sp-section">
      <label class="vx-sp-field-label">Display</label>
      ${Im(e)}
    </div>

    ${s?`
      <div class="vx-sp-section vx-sp-subpanel">
        <div class="vx-sp-section-title">Flex Layout</div>
        <div class="vx-sp-grid-2">
          ${at("Direction","^flex-(row|col|row-reverse|col-reverse)$",Ke(/^flex-(row|col|row-reverse|col-reverse)$/)||"flex-row",[{label:"Row",value:"flex-row"},{label:"Column",value:"flex-col"},{label:"Row Rev",value:"flex-row-reverse"},{label:"Col Rev",value:"flex-col-reverse"}])}
          ${at("Justify","^justify-(start|center|end|between|around|evenly)$",Ke(/^justify-(start|center|end|between|around|evenly)$/)||"justify-start",[{label:"Start",value:"justify-start"},{label:"Center",value:"justify-center"},{label:"End",value:"justify-end"},{label:"Between",value:"justify-between"},{label:"Around",value:"justify-around"},{label:"Evenly",value:"justify-evenly"}])}
          ${at("Align","^items-(start|center|end|stretch|baseline)$",Ke(/^items-(start|center|end|stretch|baseline)$/)||"items-stretch",[{label:"Start",value:"items-start"},{label:"Center",value:"items-center"},{label:"End",value:"items-end"},{label:"Stretch",value:"items-stretch"},{label:"Baseline",value:"items-baseline"}])}
          ${at("Gap","^gap(?:-[xy])?-[\\d.]+$",a,[{label:"None",value:""},...Qe.gaps.map(l=>({label:l,value:`gap-${l}`}))])}
        </div>
      </div>
    `:""}

    ${n?`
      <div class="vx-sp-section vx-sp-subpanel">
        <div class="vx-sp-section-title">Grid Layout</div>
        <div class="vx-sp-grid-3">
          ${at("Cols","^grid-cols-\\d+$",i,[{label:"Auto",value:""},...Qe.gridCols.map(l=>({label:l,value:`grid-cols-${l}`}))])}
          ${at("Rows","^grid-rows-\\d+$",r,[{label:"Auto",value:""},...Qe.gridRows.map(l=>({label:l,value:`grid-rows-${l}`}))])}
          ${at("Gap","^gap(?:-[xy])?-[\\d.]+$",a,[{label:"0",value:"gap-0"},...Qe.gaps.slice(1).map(l=>({label:l,value:`gap-${l}`}))])}
        </div>
      </div>
    `:""}

    <div class="vx-sp-section">
      ${at("Position","^(static|relative|absolute|fixed|sticky)$",t,Qe.positions.map(l=>({label:l,value:l})))}
    </div>

    ${o?`
      <div class="vx-sp-section vx-sp-subpanel">
        <div class="vx-sp-section-title">Offset</div>
        <div class="vx-sp-grid-2">
          ${at("Top","^top-",Ke(/^top-(auto|0|0\\.5|1|2|4|6|8|10|12|16|20|24|32|40|48|64)$/)||"",Qe.coordinates.map(l=>({label:l,value:`top-${l}`})))}
          ${at("Right","^right-",Ke(/^right-(auto|0|0\\.5|1|2|4|6|8|10|12|16|20|24|32|40|48|64)$/)||"",Qe.coordinates.map(l=>({label:l,value:`right-${l}`})))}
          ${at("Bottom","^bottom-",Ke(/^bottom-(auto|0|0\\.5|1|2|4|6|8|10|12|16|20|24|32|40|48|64)$/)||"",Qe.coordinates.map(l=>({label:l,value:`bottom-${l}`})))}
          ${at("Left","^left-",Ke(/^left-(auto|0|0\\.5|1|2|4|6|8|10|12|16|20|24|32|40|48|64)$/)||"",Qe.coordinates.map(l=>({label:l,value:`left-${l}`})))}
        </div>
      </div>
    `:""}
  `}function Cm(){let e={none:"0",sm:"sm","":"base",md:"md",lg:"lg",xl:"xl","2xl":"2xl","3xl":"3xl",full:"full"},t=Mn==="all"?"all":Ps;return`
    <div class="vx-sp-section vx-sp-grid-2">
      <div>
        <label class="vx-sp-field-label">Width</label>
        <div class="vx-sp-pills">${Qe.borderWidths.map(s=>{let n=s===""?"border":`border-${s}`;return`<button class="vx-sp-pill vx-sp-pill-compact${Bn(n)?" vx-sp-pill-active":""}" data-set="${n}" data-pattern="^border(?:-(0|2|4|8))?$" data-toggle="false">${s===""?"1":s}</button>`}).join("")}</div>
      </div>
      <div>
        ${at("Style","^border-(solid|dashed|dotted|double|none)$",Ke(/^border-(solid|dashed|dotted|double|none)$/)||"",[{label:"Default",value:""},...Qe.borderStyles.map(s=>({label:s,value:`border-${s}`}))])}
      </div>
    </div>
    <div class="vx-sp-section vx-sp-subpanel">
      <div class="vx-sp-section-title">Radius</div>
      ${Ec([{value:"all",label:"All corners"},{value:"corners",label:"Individual"}],Mn==="all"?"all":"corners","data-radius-mode")}
      <div class="vx-radius-widget">
        <div class="vx-radius-card">
          <button class="vx-radius-corner${Ps==="tl"?" vx-radius-corner-active":""}" data-radius-corner="tl">TL</button>
          <button class="vx-radius-corner${Ps==="tr"?" vx-radius-corner-active":""}" data-radius-corner="tr">TR</button>
          <button class="vx-radius-corner${Ps==="bl"?" vx-radius-corner-active":""}" data-radius-corner="bl">BL</button>
          <button class="vx-radius-corner${Ps==="br"?" vx-radius-corner-active":""}" data-radius-corner="br">BR</button>
          <div class="vx-radius-center">${Mn==="all"?"ALL":Ps.toUpperCase()}</div>
        </div>
      </div>
      <div class="vx-value-strip">
        ${Qe.radii.map(s=>{let n=qm(t,s);return`<button class="vx-sp-pill vx-sp-pill-compact${Bn(n)?" vx-sp-pill-active":""}" data-set="${n}" data-pattern="${Nm(t)}" data-toggle="false">${e[s]}</button>`}).join("")}
      </div>
    </div>
  `}function _m(){let e=Om();return`
    <div class="vx-sp-section">
      <div class="vx-sp-section-title">Shadow</div>
      <div class="vx-shadow-list">${[{label:"Flat",value:"shadow-none",style:"box-shadow:none"},{label:"Soft",value:"shadow-sm",style:"box-shadow:0 1px 2px rgba(0,0,0,.08)"},{label:"Base",value:"shadow",style:"box-shadow:0 4px 10px rgba(0,0,0,.12)"},{label:"Lift",value:"shadow-md",style:"box-shadow:0 10px 20px rgba(0,0,0,.16)"},{label:"High",value:"shadow-xl",style:"box-shadow:0 18px 38px rgba(0,0,0,.22)"}].map(s=>`<button class="vx-shadow-card${Bn(s.value)?" vx-shadow-card-active":""}" data-set="${s.value}" data-pattern="^shadow(?:-(none|sm|md|lg|xl|2xl|inner))?$" data-toggle="false">
          <span class="vx-shadow-preview" style="${s.style}"></span>
          <span class="vx-shadow-label">${s.label}</span>
        </button>`).join("")}</div>
    </div>
    <div class="vx-sp-section vx-sp-subpanel">
      <div class="vx-sp-value-header">
        <span class="vx-sp-field-label">Opacity</span>
        <span class="vx-sp-value-readout"><span id="vx-opacity-val">${e}</span>%</span>
      </div>
      <input id="vx-opacity-slider" class="vx-opacity-slider" type="range" min="0" max="100" step="5" value="${e}" />
    </div>
  `}function Lm(){return`
    <div class="vx-sp-section">
      <div class="vx-sp-section-title">All Classes</div>
      <div class="vx-sp-class-editor">
        <input type="text" class="vx-sp-class-input" id="vx-add-class" placeholder="Add class\u2026" autocomplete="off" spellcheck="false">
      </div>
      <div class="vx-sp-classes" id="vx-all-classes">
        ${[...it].map(e=>`<span class="vx-sp-class" data-class="${e}">${e} <button class="vx-sp-class-remove">\xD7</button></span>`).join("")}
      </div>
    </div>`}function at(e,t,s,n){return`<div class="vx-sp-control">
    <label class="vx-sp-field-label">${e}</label>
    <select class="vx-sp-select" data-select-pattern="${t}">
      ${n.map(o=>`<option value="${Kt(o.value)}"${s===o.value?" selected":""}>${gt(o.label)}</option>`).join("")}
    </select>
  </div>`}function Ec(e,t,s,n){return`<div class="vx-sp-segment${n===3?" vx-sp-segment-3col":""}">
    ${e.map(a=>`<button class="vx-sp-segment-btn${a.value===t?" vx-sp-segment-btn-active":""}" ${s}="${a.value}">${gt(a.label)}</button>`).join("")}
  </div>`}function Tm(e,t,s){return`<div class="vx-icon-segment">
    ${e.map(n=>`
      <button class="vx-icon-segment-btn${n.value===t?" vx-icon-segment-btn-active":""}" data-set="${n.value}" data-pattern="${s}" data-toggle="false" title="${Kt(n.label)}">
        ${n.icon}
      </button>
    `).join("")}
  </div>`}function Im(e){let t=n=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${n}</svg>`;return`<div class="vx-display-row">
    ${[{value:"block",label:"Block",icon:t('<rect x="3" y="3" width="18" height="18" rx="2"/>')},{value:"flex",label:"Flex",icon:t('<path d="M5.5 8.5 9 12l-3.5 3.5L2 12l3.5-3.5Z"/><path d="m12 2 3.5 3.5L12 9 8.5 5.5 12 2Z"/><path d="M18.5 8.5 22 12l-3.5 3.5L15 12l3.5-3.5Z"/><path d="m12 15 3.5 3.5L12 22l-3.5-3.5L12 15Z"/>')},{value:"grid",label:"Grid",icon:t('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>')},{value:"inline",label:"Inline",icon:t('<path d="M13 4v16"/><path d="M17 4v16"/><path d="M19 4H9.5a4.5 4.5 0 0 0 0 9H13"/>')},{value:"hidden",label:"Hide",icon:t('<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><line x1="2" y1="2" x2="22" y2="22"/>')}].map(n=>`
      <button class="vx-display-btn${e===n.value?" vx-display-btn-active":""}" data-set="${n.value}" data-pattern="^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|hidden)$" data-toggle="false">
        <span class="vx-display-icon">${n.icon}</span>
        <span class="vx-display-label">${n.label}</span>
      </button>
    `).join("")}
  </div>`}function Mm(){let e=Ke(/^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|hidden)$/)||"block";return e==="inline-flex"?"flex":e==="inline-grid"?"grid":e==="inline-block"?"block":e}function Am(e){return e==="gap"?"^gap(?:-[xy])?-(?:[\\d.]+)$":e==="gap-x"?"^gap-x-(?:[\\d.]+)$":e==="gap-y"?"^gap-y-(?:[\\d.]+)$":`^${e}-(?:auto|[\\d.]+)$`}function Bm(e){return`^${e}-(white|black|transparent|[a-z]+-(50|100|200|300|400|500|600|700|800|900|950))$`}function Rm(e){let t=Ke(new RegExp(`^${e}-(auto|[\\d.]+)$`));return t?t.replace(`${e}-`,""):""}function ac(e){return{all:"All",x:"X-Axis",y:"Y-Axis",t:"Top",r:"Right",b:"Bottom",l:"Left"}[e]||e}function Pm(e){let t=s=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;return{all:t('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><polyline points="21 15 21 21 15 21"/><polyline points="3 9 3 3 9 3"/>'),x:t('<path d="M5 12h14"/><path d="m9 8-4 4 4 4"/><path d="m15 8 4 4-4 4"/>'),y:t('<path d="M12 5v14"/><path d="m8 9 4-4 4 4"/><path d="m8 15 4 4 4-4"/>'),t:t('<path d="M12 5v14"/><path d="m18 11-6-6-6 6"/>'),r:t('<path d="M5 12h14"/><path d="m13 18 6-6-6-6"/>'),b:t('<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>'),l:t('<path d="M5 12h14"/><path d="m11 18-6-6 6-6"/>')}[e]||e}function Dm(e){let t=s=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;return{left:t('<line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/>'),center:t('<line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/>'),right:t('<line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="7" y2="18"/>'),justify:t('<line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="3" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/>')}[e]||e}function qm(e,t){let s=t===""?"":`-${t}`;if(e==="all")return t===""?"rounded":`rounded${s}`;let n={tl:"rounded-tl",tr:"rounded-tr",br:"rounded-br",bl:"rounded-bl"}[e]||"rounded-tl";return t===""?n:`${n}${s}`}function Nm(e){return e==="all"?"^rounded":`^${{tl:"rounded-tl",tr:"rounded-tr",br:"rounded-br",bl:"rounded-bl"}[e]||"rounded-tl"}(?:-(none|sm|md|lg|xl|2xl|3xl|full))?$`}function Om(){let e=Ke(/^opacity-(\d+)$/);if(!e)return 100;let t=parseInt(e.replace("opacity-",""),10);return Number.isNaN(t)?100:Math.min(100,Math.max(0,t))}function Bn(e){let t=An;return it.has(t?t+":"+e:e)}function Ur(e,t,{toggle:s=!0,rerender:n=!0}={}){let o=An,a=o?o+":":"",i=t?new RegExp(t):null,r=e?a+e:"",l=!!r&&it.has(r);if(i)for(let d of[...it])if(o){if(d.startsWith(a)){let u=d.slice(a.length);i.test(u)&&it.delete(d)}}else!/^(sm|md|lg|xl|2xl):/.test(d)&&i.test(d)&&it.delete(d);r&&(!s||!l)&&it.add(r),sn=!0,Ee({type:"vx-editor:update-classes",classes:[...it],silent:!0});let c=document.getElementById("vx-sp-breakpoints");if(c&&(c.innerHTML=Wr()),n){let d=document.querySelector(".vx-color-matrix"),u=d?d.scrollTop:0;if(Dt(Gr()),u){let p=document.querySelector(".vx-color-matrix");p&&(p.scrollTop=u)}}}function Ke(e){let t=An;for(let s of it)if(t){if(s.startsWith(t+":")){let n=s.slice(t.length+1);if(e.test(n))return n}}else if(!/^(sm|md|lg|xl|2xl):/.test(s)&&e.test(s))return s;return null}function Hm(e){e.querySelectorAll("[data-set]").forEach(n=>{n.addEventListener("click",()=>{let o=n.dataset.set||"",a=n.dataset.pattern||"",i=n.dataset.toggle!=="false";Ur(o,a,{toggle:i,rerender:!0})})}),e.querySelectorAll("[data-select-pattern]").forEach(n=>{n.addEventListener("change",()=>{let o=n.dataset.selectPattern||"",a=n.value||"";Ur(a,o,{toggle:!1,rerender:!0})})}),e.querySelectorAll("[data-family]").forEach(n=>{n.addEventListener("click",()=>{Tn=Tn===n.dataset.family?null:n.dataset.family,Dt("colors")})}),e.querySelectorAll("[data-family-back]").forEach(n=>{n.addEventListener("click",()=>{Tn=null,Dt("colors")})}),e.querySelectorAll("[data-cprop]").forEach(n=>{n.addEventListener("click",()=>{vi=n.dataset.cprop||"text",Tn=null,Dt("colors")})}),e.querySelectorAll("[data-space-mode]").forEach(n=>{n.addEventListener("click",()=>{Rs=n.dataset.spaceMode||"padding",Ds="all",Dt("spacing")})}),e.querySelectorAll("[data-space-side]").forEach(n=>{n.addEventListener("click",()=>{Ds=n.dataset.spaceSide||"all",Dt("spacing")})}),e.querySelectorAll("[data-radius-mode]").forEach(n=>{n.addEventListener("click",()=>{Mn=n.dataset.radiusMode==="corners"?"corners":"all",Dt("borders")})}),e.querySelectorAll("[data-radius-corner]").forEach(n=>{n.addEventListener("click",()=>{Ps=n.dataset.radiusCorner||"tl",Mn="corners",Dt("borders")})});let t=e.querySelector("#vx-opacity-slider");if(t){let n=()=>{let a=String(t.value||"100"),i=e.querySelector("#vx-opacity-val");i&&(i.textContent=a)},o=()=>{let a=String(t.value||"100");Ur(`opacity-${a}`,"^opacity-(\\d+)$",{toggle:!1,rerender:!1}),n()};t.addEventListener("input",o),t.addEventListener("change",()=>Dt("effects"))}let s=e.querySelector("#vx-add-class");s&&s.addEventListener("keydown",n=>{n.key==="Enter"&&s.value.trim()&&(n.preventDefault(),s.value.trim().split(/\s+/).forEach(a=>{it.add(a)}),sn=!0,Ee({type:"vx-editor:update-classes",classes:[...it],silent:!0}),s.value="",Dt("classes"))}),e.addEventListener("click",n=>{if(n.target.classList.contains("vx-sp-class-remove")){let o=n.target.closest(".vx-sp-class");if(o){let a=o.dataset.class;it.delete(a),sn=!0,Ee({type:"vx-editor:update-classes",classes:[...it],silent:!0}),o.remove()}}})}async function jm(e){let t=[...it].join(" ");if(t===qs){jt({revertUnsaved:!1});return}let s=new Set(qs.split(" ").filter(Boolean)),n=new Set(t.split(" ").filter(Boolean)),o=[...n].filter(l=>!s.has(l)),a=[...s].filter(l=>!n.has(l)),i=Sn(e.sourceAddress||Et),r=Vd(i,qs,t,o,a,e.filePath);ye(r,"created"),Ln.push({type:"class-change",filePath:e.filePath,originalHTML:`class="${qs}"`,newHTML:`class="${t}"`,additions:o,removals:a,timestamp:Date.now(),_op:r}),sn=!1,jt({revertUnsaved:!1}),ie("Saving & compiling\u2026"),await no(),Ee({type:"vx-editor:update-classes",classes:[...it],silent:!0}),setTimeout(()=>{let l=document.getElementById("preview-iframe");l&&l.contentWindow&&l.contentWindow.postMessage("voxelsite:reload","*")},500)}function Qr(e,t){let s=!1,n,o,a,i,r=!1,l=u=>{if(u.target.closest("button, input, select"))return;s=!0;let p=u.touches?u.touches[0]:u;n=p.clientX,o=p.clientY;let m=e.getBoundingClientRect();a=m.left,i=m.top,t.style.cursor="grabbing",u.preventDefault(),r||(r=!0,document.addEventListener("mousemove",c),document.addEventListener("touchmove",c,{passive:!1}),document.addEventListener("mouseup",d),document.addEventListener("touchend",d))},c=u=>{if(!s)return;let p=u.touches?u.touches[0]:u,m=12,f=e.getBoundingClientRect(),y=f.width||300,g=f.height||500,b=a+p.clientX-n,v=i+p.clientY-o,w=m,k=Math.max(m,window.innerWidth-y-m),$=52,x=Math.max($,window.innerHeight-g-m),E=Math.min(Math.max(b,w),k),S=Math.min(Math.max(v,$),x);e.style.left=`${E}px`,e.style.top=`${S}px`,e.style.right="auto"},d=()=>{s&&(s=!1,t.style.cursor="",r&&(r=!1,document.removeEventListener("mousemove",c),document.removeEventListener("touchmove",c),document.removeEventListener("mouseup",d),document.removeEventListener("touchend",d)))};return t.addEventListener("mousedown",l),t.addEventListener("touchstart",l,{passive:!1}),()=>{t.removeEventListener("mousedown",l),t.removeEventListener("touchstart",l),r&&(document.removeEventListener("mousemove",c),document.removeEventListener("touchmove",c),document.removeEventListener("mouseup",d),document.removeEventListener("touchend",d))}}function Sc(e){let t=e.querySelector(".vx-modal"),s=e.querySelector(".vx-modal-header");if(!t||!s)return;s.style.cursor="grab";let n=!1,o=()=>{if(n)return;n=!0;let r=t.getBoundingClientRect();e.style.display="block",t.style.position="fixed",t.style.left=`${r.left}px`,t.style.top=`${r.top}px`,t.style.margin="0"},a=r=>{r.target.closest("button, input, select")||o()};s.addEventListener("mousedown",a,{capture:!0}),s.addEventListener("touchstart",a,{capture:!0,passive:!0});let i=Qr(t,s);e.__vxDestroyDrag=()=>{s.removeEventListener("mousedown",a,{capture:!0}),s.removeEventListener("touchstart",a,{capture:!0}),i()}}var ft=null,Gt=null;function os(){let e=document.getElementById("vx-ai-panel");e&&(ft&&(ft.abort(),ft=null),typeof e.__vxDestroyDrag=="function"&&e.__vxDestroyDrag(),typeof e.__vxOnResize=="function"&&window.removeEventListener("resize",e.__vxOnResize),e.classList.remove("vx-ai-visible"),setTimeout(()=>{e.remove(),ut()},180))}function Fm(e){var m;if((m=window.builtInAiGuard)!=null&&m.call(window))return;Tt(),jt(),os();let t=pi(e.tagName,e.classList),s=document.createElement("div");s.id="vx-ai-panel",s.className="vx-ai-panel",s.tabIndex=-1,s.innerHTML=`
    <div class="vx-ai-header" id="vx-ai-drag-handle">
      <div class="vx-ai-header-left">
        <svg class="vx-ai-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        <span class="vx-ai-title">Edit ${gt(t)}</span>
      </div>
      <div class="vx-ai-header-right">
        <span class="vx-sp-drag-hint">\u22EE\u22EE</span>
        <button class="vx-sp-close" id="vx-ai-close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>
    <div class="vx-ai-body">
      <div class="vx-ai-input-wrap">
        <textarea class="vx-ai-input" id="vx-ai-input" rows="1" placeholder="Describe your changes\u2026" spellcheck="false"></textarea>
        <button class="vx-ai-send" id="vx-ai-send" title="Generate (\u2318\u21B5)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
        </button>
        <button class="vx-ai-cancel" id="vx-ai-cancel-btn" hidden title="Cancel generation">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
        </button>
      </div>
      <div class="vx-ai-status" id="vx-ai-status" hidden>
        <div class="vx-ai-spinner"><i></i><i></i><i></i></div>
        <span id="vx-ai-status-text">Thinking\u2026</span>
      </div>
    </div>`,document.body.appendChild(s),uc(s,null,e.rect),s.__vxOnResize=()=>uc(s,null,e.rect),window.addEventListener("resize",s.__vxOnResize),requestAnimationFrame(()=>s.classList.add("vx-ai-visible")),s.__vxDestroyDrag=Qr(s,s.querySelector("#vx-ai-drag-handle"));let n=s.querySelector("#vx-ai-input"),o=s.querySelector("#vx-ai-send"),a=s.querySelector("#vx-ai-cancel-btn"),i=s.querySelector("#vx-ai-status"),r=s.querySelector("#vx-ai-status-text"),l=s.querySelector("#vx-ai-close");setTimeout(()=>n==null?void 0:n.focus(),200),ut(),l.addEventListener("click",()=>os()),s.addEventListener("keydown",f=>{f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),os())});let c=()=>{n.style.height="auto";let f=parseFloat(getComputedStyle(n).lineHeight||"20")*6+28;n.style.height=Math.min(n.scrollHeight,f)+"px"};n.addEventListener("input",c),n.addEventListener("keydown",f=>{f.key==="Enter"&&(f.metaKey||f.ctrlKey)&&(f.preventDefault(),p())}),o.addEventListener("click",p),a.addEventListener("click",()=>{ft&&(ft.abort(),ft=null),u()});function d(){n.disabled=!0,o.hidden=!0,a.hidden=!1,i.hidden=!1,r.textContent="Reading your site\u2026"}function u(){n.disabled=!1,o.hidden=!1,a.hidden=!0,i.hidden=!0,n.focus()}async function p(){let f=n.value.trim();if(!f)return;os(),vc("AI is editing\u2026"),ft=new AbortController,Gt=null;let y=e.outerHTML||"",g=e.filePath||hs(),b=0;try{await ms("/ai/prompt",{user_prompt:f,action_type:"section_edit",page_scope:g,action_data:{path:g,sectionHtml:y.substring(0,15e3)}},{signal:ft.signal,onPromptId(v){Gt=v},onStatus(v){let w=typeof v=="string"?v:v.message||"Working\u2026";eo(w,b)},onFile(){eo("Applying changes\u2026",b)},onToken(){b++,eo("Generating\u2026",b)},onError(v){Gt=null,tn(),ie(v.message||"AI edit failed",!0)},onDone(v){if(ft=null,Gt=null,tn(),v.cancelled){ie("Generation cancelled",!1);return}(v.files_modified||[]).length>0?(ie("Section updated \u2713"),setTimeout(()=>{let k=document.getElementById("preview-iframe");k!=null&&k.contentWindow&&k.contentWindow.postMessage("voxelsite:reload","*")},400)):v.partial||ie("No changes made",!1)},onWarning(v){typeof window.showToast=="function"&&window.showToast(v,"warning")}})}catch(v){v.name!=="AbortError"&&ie("AI edit failed",!0),tn()}}}var ic=[{id:"hero",label:"Hero",description:"Bold headline, subtitle, and call-to-action",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/></svg>'},{id:"features",label:"Features",description:"Feature cards with icons or images",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/></svg>'},{id:"about",label:"About",description:"Story, mission, or biography section",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'},{id:"testimonials",label:"Testimonials",description:"Customer reviews and social proof",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1"/></svg>'},{id:"team",label:"Team",description:"Team member cards with photos",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'},{id:"pricing",label:"Pricing",description:"Pricing plans, packages, or menu",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>'},{id:"faq",label:"FAQ",description:"Frequently asked questions",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>'},{id:"cta",label:"Call to Action",description:"Conversion-focused banner",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>'},{id:"gallery",label:"Gallery",description:"Image or project showcase",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>'},{id:"contact",label:"Contact",description:"Contact details, map, or form",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'},{id:"stats",label:"Stats",description:"Key figures, counters, or metrics",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>'},{id:"content",label:"Content",description:"Rich text, article, or story block",icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>'}];function zm(e){var b;if((b=window.builtInAiGuard)!=null&&b.call(window))return;Tt(),jt(),os();let t=(e.existingSections||"").toLowerCase(),s=new Set;for(let v of ic)(t.includes(v.id)||t.includes(v.label.toLowerCase()))&&s.add(v.id);let n=document.createElement("div");n.className="vx-modal-overlay vx-section-picker-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Add section");let o=e.insertAfterIndex===-1?"at the top of the page":`after section ${e.insertAfterIndex+1} of ${e.totalSections}`;n.innerHTML=`
    <div class="vx-modal vx-section-picker">
      <div class="vx-section-picker-header">
        <div class="vx-section-picker-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>Add Section</span>
        </div>
        <div class="vx-section-picker-meta">${gt(o)}</div>
        <button class="vx-modal-close" data-close aria-label="Close">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="vx-section-picker-grid">
        ${ic.map(v=>{let w=s.has(v.id);return`
            <button class="vx-section-card${w?" vx-section-card-exists":""}" data-section-type="${v.id}" data-section-label="${Kt(v.label)}" data-section-desc="${Kt(v.description)}">
              <div class="vx-section-card-icon">${v.icon}</div>
              <div class="vx-section-card-label">${v.label}</div>
              <div class="vx-section-card-desc">${v.description}</div>
              ${w?'<div class="vx-section-card-badge">On page</div>':""}
            </button>`}).join("")}
      </div>
      <div class="vx-section-picker-footer" id="vx-section-footer" hidden>
        <div class="vx-section-footer-selected">
          <span class="vx-section-footer-type" id="vx-section-footer-type"></span>
          <button class="vx-section-footer-change" id="vx-section-change">Change</button>
        </div>
        <div class="vx-section-footer-input-row">
          <input type="text" class="vx-section-footer-input" id="vx-section-instruction" placeholder="Optional: describe what you want\u2026" spellcheck="false" />
          <button class="vx-section-footer-generate" id="vx-section-generate">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            Generate
          </button>
        </div>
      </div>
    </div>`,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("vx-modal-visible")),ut();let a=()=>{n.classList.remove("vx-modal-visible"),n.removeEventListener("keydown",i),setTimeout(()=>{n.remove(),ut()},200)},i=v=>{v.key==="Escape"&&a()};n.addEventListener("keydown",i),n.querySelector("[data-close]").addEventListener("click",a),Re(n,a),n.tabIndex=-1,n.focus();let r=null,l=null,c=n.querySelector("#vx-section-footer"),d=n.querySelector("#vx-section-footer-type"),u=n.querySelector("#vx-section-instruction"),p=n.querySelector("#vx-section-generate"),m=n.querySelector("#vx-section-change"),f=n.querySelector(".vx-section-picker-grid"),y={Hero:'e.g. "with a background image and two CTAs"',Features:'e.g. "3 features with icons"',About:'e.g. "about our 20-year history in sustainable farming"',Testimonials:'e.g. "3 customer quotes with star ratings"',Team:'e.g. "4 team members with photos and roles"',Pricing:'e.g. "3 tiers: starter, pro, enterprise"',FAQ:'e.g. "5 questions about our delivery process"',"Call to Action":'e.g. "book a free consultation"',Gallery:'e.g. "6 project photos in a masonry grid"',Contact:'e.g. "with a contact form and office address"',Stats:'e.g. "4 key numbers: years, clients, projects, awards"',Content:'e.g. "about our sustainability practices"'};n.querySelectorAll(".vx-section-card").forEach(v=>{v.addEventListener("click",()=>{r=v.dataset.sectionLabel,l=v.dataset.sectionDesc,n.querySelectorAll(".vx-section-card").forEach(w=>w.classList.remove("vx-section-card-selected")),v.classList.add("vx-section-card-selected"),d.textContent=r,u.placeholder=y[r]||"Optional: describe what you want\u2026",u.value="",c.hidden=!1,f.classList.add("vx-section-grid-collapsed"),setTimeout(()=>u.focus(),100)})}),m.addEventListener("click",()=>{r=null,l=null,c.hidden=!0,f.classList.remove("vx-section-grid-collapsed"),n.querySelectorAll(".vx-section-card").forEach(v=>v.classList.remove("vx-section-card-selected"))});let g=()=>{if(!r)return;let v=u.value.trim();a(),Um(e,r,l,v)};p.addEventListener("click",g),u.addEventListener("keydown",v=>{v.key==="Enter"&&(v.preventDefault(),g())})}async function Um(e,t,s,n=""){var d;if((d=window.builtInAiGuard)!=null&&d.call(window))return;vc(`Adding ${t}\u2026`);let o=e.filePath||hs();ft=new AbortController,Gt=null;let a=ft,i=`Add a ${t} section to this page.`;n&&(i+=` ${n}`);let r=0,l=0,c=e.insertAfterIndex===-1?0:e.insertAfterIndex+1;try{await ms("/ai/prompt",{user_prompt:i,action_type:"add_section",page_scope:o,action_data:{path:o,sectionType:t,sectionDescription:s,insertPosition:e.insertAfterIndex===-1?"At the very beginning of the main content, before the first section":`After section ${e.insertAfterIndex+1}`,existingSections:e.existingSections||""}},{signal:a.signal,onPromptId(u){Gt=u},onStatus(u){let p=typeof u=="string"?u:u.message||`Adding ${t}\u2026`;eo(p,r)},onFile(){eo("Writing files\u2026",r)},onToken(){r++;let u=Date.now();u-l>500&&(l=u,eo(`Generating ${t}\u2026`,r))},onError(u){ft=null,Gt=null,tn(),ie(u.message||"Failed to add section",!0)},onDone(u){if(ft=null,Gt=null,tn(),u.cancelled){ie("Generation cancelled",!1);return}(u.files_modified||[]).length>0?(ie(`${t} added \u2713`),setTimeout(()=>{let m=document.getElementById("preview-iframe");m!=null&&m.contentWindow&&m.contentWindow.postMessage("voxelsite:reload","*"),setTimeout(()=>{Ee({type:"vx-editor:toggle",active:!0}),setTimeout(()=>{Ee({type:"vx-editor:scroll-to-section",sectionIndex:c}),Ee({type:"vx-editor:rebuild-section-dividers"})},200)},800)},400)):u.partial||ie("No changes made",!1)},onWarning(u){typeof window.showToast=="function"&&window.showToast(u,"warning")}})}catch(u){ft=null,Gt=null,u.name!=="AbortError"&&ie("Failed to add section",!0),tn()}}function Vm(e){Tt();let t=!1,s=document.createElement("div");s.className="vx-modal-overlay",s.setAttribute("role","dialog"),s.setAttribute("aria-modal","true"),s.innerHTML=`<div class="vx-modal"><div class="vx-modal-header"><span>Choose Image</span>
    <button class="vx-modal-close" data-close><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="vx-modal-body"><div class="vx-img-grid" id="vx-img-grid"><div class="vx-img-loading">Loading assets\u2026</div></div></div></div>`,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("vx-modal-visible")),ut();let n=()=>{s.classList.remove("vx-modal-visible"),s.removeEventListener("keydown",o),setTimeout(()=>{s.remove(),ut(),!t&&mt&&xc(mt)},200)},o=a=>{a.key==="Escape"&&(a.stopPropagation(),a.preventDefault(),n())};s.addEventListener("keydown",o),s.querySelector("[data-close]").addEventListener("click",n),Re(s,n),s.tabIndex=-1,s.focus(),Wm(s)}async function Wm(e){let t=e.querySelector("#vx-img-grid");try{let s=await W.get("/assets");if(!s.ok){t.innerHTML=`<div class="vx-img-empty">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p class="vx-img-empty-title">Failed to load assets</p>
        <p class="vx-img-empty-desc">Check the browser console for details.</p>
      </div>`;return}let n=(s.data.assets||[]).filter(o=>/\.(jpg|jpeg|png|gif|webp|avif|svg)$/i.test(o.path));if(!n.length){t.innerHTML=`<div class="vx-img-empty">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        <p class="vx-img-empty-title">No images yet</p>
        <p class="vx-img-empty-desc">Upload images in the Assets tab first.</p>
      </div>`;return}t.innerHTML=n.map(o=>{let a=o.thumbnail||o.path;return`<button class="vx-img-item" data-path="${o.path}"><img src="${a}" alt="" loading="lazy"><span class="vx-img-name">${(o.filename||o.path).split("/").pop()}</span></button>`}).join(""),t.querySelectorAll(".vx-img-item").forEach(o=>{o.addEventListener("click",async()=>{var c,d;let a=o.dataset.path,i=Ym((mt==null?void 0:mt.src)||""),r=(Et==null?void 0:Et.sourceFile)||(mt==null?void 0:mt.filePath)||hs();await Jm({filePath:r,oldSrc:i,newSrc:a,alt:((d=(c=mt==null?void 0:mt.outerHTML)==null?void 0:c.match(/alt="([^"]*)"/))==null?void 0:d[1])||"",sourceAddress:Et})&&Ee({type:"vx-editor:swap-image",src:a}),Go(),e.classList.remove("vx-modal-visible"),setTimeout(()=>e.remove(),200)})})}catch{t.innerHTML=`<div class="vx-img-empty">
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    <p class="vx-img-empty-title">Failed to load assets</p>
    <p class="vx-img-empty-desc">Check the browser console for details.</p>
  </div>`}}function Gm(e){Tt();let t=e.href||"",s=e.text||"",n=e.target||"",o=e.linkClass||"",a=e.linkClasses||[],i=(Et==null?void 0:Et.sourceFile)||e.filePath||hs(),r=`<option value=""${o?"":" selected"}>No class</option>`,l=a.includes(o);a.forEach(p=>{r+=`<option value="${Kt(p)}"${o===p?" selected":""}>${gt(p)}</option>`}),o&&!l&&(r+=`<option value="${Kt(o)}" selected>${gt(o)}</option>`);let c=document.createElement("div");c.className="vx-modal-overlay",c.setAttribute("role","dialog"),c.setAttribute("aria-modal","true"),c.innerHTML=`<div class="vx-modal vx-modal-sm"><div class="vx-modal-header"><span>Edit Link</span>
    <button class="vx-modal-close" data-close><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>
    <div class="vx-modal-body">
      <div class="vx-form-group"><label class="vx-form-label">URL</label><input type="text" class="vx-form-input" id="vx-link-href" value="${Kt(t)}" placeholder="https://\u2026 or /page" spellcheck="false"></div>
      <div class="vx-form-group"><label class="vx-form-label">Text</label><input type="text" class="vx-form-input" id="vx-link-text" value="${Kt(s)}" placeholder="Link text"></div>
      ${a.length>0||o?`<div class="vx-form-group"><label class="vx-form-label">Link Style</label>
        <select class="vx-form-input" id="vx-link-style">${r}</select>
      </div>`:""}
      <div class="vx-form-group" style="margin-bottom:0;">
        <label class="vs-checkbox-label" style="display: flex; align-items: center; gap: 8px; cursor: pointer; user-select: none; position: relative;">
          <input type="checkbox" id="vx-link-target" class="vs-checkbox" ${n==="_blank"?"checked":""}>
          <span class="vs-checkbox-box"></span>
          <span style="font: 400 13px/1.4 var(--font-sans); color: var(--vs-text-primary);">Open in new window</span>
        </label>
      </div>
    </div>
    <div class="vx-modal-footer"><button class="vx-btn-secondary" data-close>Cancel</button><button class="vx-btn-primary" id="vx-link-save">Save</button></div></div>`,document.body.appendChild(c),requestAnimationFrame(()=>c.classList.add("vx-modal-visible")),ut(),Sc(c);let d=()=>{c.classList.remove("vx-modal-visible"),c.removeEventListener("keydown",u),c.__vxDestroyDrag&&c.__vxDestroyDrag(),setTimeout(()=>{c.remove(),ut()},200)},u=p=>{p.key==="Escape"&&d()};c.addEventListener("keydown",u),c.querySelectorAll("[data-close]").forEach(p=>p.addEventListener("click",d)),Re(c,d),document.getElementById("vx-link-save").addEventListener("click",async()=>{var k;if((k=window.demoGuard)!=null&&k.call(window)){d();return}let p=document.getElementById("vx-link-href").value.trim(),m=document.getElementById("vx-link-text").value.trim(),f=document.getElementById("vx-link-target").checked?"_blank":"",y=document.getElementById("vx-link-style"),g=y?y.value:"",b=Et,v=[];p!==t&&v.push(jo(b,"href",t,p,i)),f!==n&&v.push(jo(b,"target",n||null,f||null,i)),g!==o&&v.push(jo(b,"class",o||null,g||null,i)),m!==s&&v.push(Nr(b,s,m,i)),v.forEach($=>ye($,"created")),await Km(i,{oldHref:t,oldText:s,oldTarget:n,oldClass:o,newHref:p,newText:m,newTarget:f,newClass:g},v)&&(Ee({type:"vx-editor:update-link",href:p,text:m,target:f,className:g}),setTimeout(()=>Ee({type:"vx-editor:refresh-highlight"}),100)),d()}),setTimeout(()=>{var p;return(p=document.getElementById("vx-link-href"))==null?void 0:p.focus()},100)}function rc(e,{oldHref:t,oldText:s,oldTarget:n,oldClass:o,newHref:a,newText:i,newTarget:r,newClass:l}){let c=w=>w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),d=c(t),u=new RegExp(`(<a\\s[^>]*?href=["']${d}["'][^>]*>)([\\s\\S]*?)(</a>)`,"gi"),p=[...e.matchAll(u)];if(p.length===0)return null;if(p.length>1)return"ambiguous";let m=p[0],f=m[1],y=m[2],g=m[3];a!==t&&(f=f.replace(new RegExp(`href=["']${c(t)}["']`),`href="${a}"`)),r!==n&&(r&&f.includes("target=")?f=f.replace(/target=["'][^"']*["']/,`target="${r}"`):r&&!f.includes("target=")?f=f.replace(/>$/,` target="${r}" rel="noopener">`):!r&&f.includes("target=")&&(f=f.replace(/\s*target=["'][^"']*["']/,""),f=f.replace(/\s*rel=["'][^"']*["']/,""))),l!==o&&(l&&f.includes("class=")?f=f.replace(/class=["'][^"']*["']/,`class="${l}"`):l&&!f.includes("class=")?f=f.replace(/>$/,` class="${l}">`):!l&&f.includes("class=")&&(f=f.replace(/\s*class=["'][^"']*["']/,""))),i!==s&&!y.includes("<")&&(y=i);let b=f+y+g,v=e.replace(m[0],b);return v!==e?v:e}async function Km(e,t,s){var o;let n=e||hs();try{let a=await ot(n);if(!a.ok)return s&&s.forEach(c=>ye(c,"failed",{reason:"cannot read file"})),ie("Cannot read source file",!0),!1;let i=a.data.content,r=rc(i,t);if(r==="ambiguous")return s&&s.forEach(c=>ye(c,"failed",{reason:"ambiguous match \u2014 multiple links share this href"})),ie("Save failed \u2014 link appears multiple times. Edit in the Code Editor instead.",!0),!1;if(r!==null)return(await ct({path:n,content:r},a.data)).ok?(s&&s.forEach(d=>ye(d,"persisted",{strategy:"contentMatch"})),ie(`Saved \u2192 ${n.split("/").pop()}`),!0):(s&&s.forEach(d=>ye(d,"failed",{reason:"API write failed"})),ie("Save failed",!0),!1);let l=await W.get("/files");if(l.ok){let c=(l.data.files||[]).filter(d=>d.path.endsWith(".php")&&d.path!==n);for(let d of c){let u=await ot(d.path);if(!u.ok||!((o=u.data)!=null&&o.content))continue;let p=rc(u.data.content,t);if(p==="ambiguous")return s&&s.forEach(m=>ye(m,"failed",{reason:"ambiguous match in partial",file:d.path})),ie("Save failed \u2014 link appears multiple times. Edit in the Code Editor instead.",!0),!1;if(p!==null)return(await ct({path:d.path,content:p},u.data)).ok?(s&&s.forEach(f=>ye(f,"persisted",{strategy:"partialSearch"})),ie(`Saved \u2192 ${d.path.split("/").pop()}`),!0):(s&&s.forEach(f=>ye(f,"failed",{reason:"API write failed in partial",file:d.path})),ie("Save failed",!0),!1)}}return s&&s.forEach(c=>ye(c,"failed",{reason:"link not found in source"})),ie("Save failed \u2014 link not found in source",!0),!1}catch(a){return console.error("[VX] saveLinkToSource error:",a),s&&s.forEach(i=>ye(i,"failed",{reason:"exception",error:a.message})),ie("Save failed \u2014 unexpected error",!0),!1}}function Ym(e){try{let t=new URL(e,window.location.href),s=t.searchParams.get("path");if(t.searchParams.get("_path")==="/preview"&&s)return"/"+s.replace(/^\/+/,"")}catch{}return e}async function Jm(e){var l;if((l=window.demoGuard)!=null&&l.call(window))return!1;let{filePath:t,oldSrc:s,newSrc:n,alt:o}=e,a=t||hs(),i=Sn(e.sourceAddress||Et),r=jo(i,"src",s,n,a);ye(r,"created");try{let c=await ot(a);if(!c.ok)return console.warn("[VX] Cannot read file for image save:",a),ye(r,"failed",{reason:"cannot read file"}),ie("Save failed",!0),!1;let d=c.data.content,u=!1,p=`src="${s}"`,m=d.split(p).length-1;if(m>1)return ye(r,"failed",{reason:"ambiguous match \u2014 multiple elements share this src"}),ie("Save failed \u2014 image source appears multiple times. Edit in the Code Editor instead.",!0),!1;if(m===1&&(d=d.replace(p,`src="${n}"`),u=!0),!u&&d.includes(s)){if(d.split(s).length-1>1)return ye(r,"failed",{reason:"ambiguous match \u2014 image path appears multiple times in source"}),ie("Save failed \u2014 image path appears multiple times. Edit in the Code Editor instead.",!0),!1;d=d.replace(s,n),u=!0}if(!u&&o){let y=lc(d,o,n);if(y==="ambiguous")return ye(r,"failed",{reason:"ambiguous alt-anchor match \u2014 multiple images share this alt text"}),ie("Save failed \u2014 multiple images share this alt text. Edit in the Code Editor instead.",!0),!1;y!==!1&&(d=y,u=!0)}if(u)return(await ct({path:a,content:d},c.data)).ok?(ye(r,"persisted",{strategy:"contentMatch"}),ie(`Saved \u2192 ${a.split("/").pop()}`),!0):(ye(r,"failed",{reason:"API write failed"}),ie("Save failed",!0),!1);let f=await W.get("/files");if(f.ok){let y=(f.data.files||[]).filter(g=>g.path.endsWith(".php")&&g.path!==a);for(let g of y){let b=await ot(g.path);if(!b.ok||!b.data.content)continue;let v=b.data.content,w=v.split(p).length-1;if(w>1)return ye(r,"failed",{reason:"ambiguous match in partial",file:g.path}),ie("Save failed \u2014 image source appears multiple times. Edit in the Code Editor instead.",!0),!1;if(w===1)return v=v.replace(p,`src="${n}"`),(await ct({path:g.path,content:v},b.data)).ok?(ye(r,"persisted",{strategy:"partialSearch"}),ie(`Saved \u2192 ${g.path.split("/").pop()}`),!0):(ye(r,"failed",{reason:"API write failed in partial",file:g.path}),ie("Save failed",!0),!1);if(v.includes(s))return v.split(s).length-1>1?(ye(r,"failed",{reason:"ambiguous match in partial",file:g.path}),ie("Save failed \u2014 image path appears multiple times. Edit in the Code Editor instead.",!0),!1):(v=v.replace(s,n),(await ct({path:g.path,content:v},b.data)).ok?(ye(r,"persisted",{strategy:"partialSearch"}),ie(`Saved \u2192 ${g.path.split("/").pop()}`),!0):(ye(r,"failed",{reason:"API write failed in partial",file:g.path}),ie("Save failed",!0),!1));if(o){let k=lc(v,o,n);if(k==="ambiguous")return ye(r,"failed",{reason:"ambiguous alt-anchor match in partial",file:g.path}),ie("Save failed \u2014 multiple images share this alt text. Edit in the Code Editor instead.",!0),!1;if(k!==!1)return(await ct({path:g.path,content:k},b.data)).ok?(ye(r,"persisted",{strategy:"altAnchor"}),ie(`Saved \u2192 ${g.path.split("/").pop()}`),!0):(ye(r,"failed",{reason:"API write failed in partial",file:g.path}),ie("Save failed",!0),!1)}}}return console.warn("[VX] Image src not found in any source file. oldSrc:",s,"alt:",o),ye(r,"failed",{reason:"source not found"}),ie("Not saved: this image is set in code, not in the page. Ask the AI to change it.",!0),!1}catch(c){return console.error("[VX] Image save error:",c),ye(r,"failed",{reason:"exception",error:c.message}),ie("Save failed",!0),!1}}function lc(e,t,s){let n=e.split("<img"),o=[];for(let u=1;u<n.length;u++){let p=n[u];if(p.includes(`alt="${t}"`)||p.includes(`alt='${t}'`)){let m=p.indexOf("src=");if(m!==-1){let f=p[m+4];(f==='"'||f==="'")&&p.indexOf(f,m+5)!==-1&&o.push(u)}}}if(o.length===0)return!1;if(o.length>1)return"ambiguous";let a=o[0],i=n[a],r=i.indexOf("src="),l=i[r+4],c=r+5,d=i.indexOf(l,c);return n[a]=i.substring(0,c)+s+i.substring(d),n.join("<img")}function li(e){var n;if((n=window.demoGuard)!=null&&n.call(window))return;let t=Sn(e.sourceAddress),s=Nr(t,e.originalHTML,e.newHTML,e.filePath);ye(s,"created"),Ln.push({type:"text",filePath:e.filePath,originalHTML:e.originalHTML,newHTML:e.newHTML,sourceAddress:e.sourceAddress||null,timestamp:Date.now(),_op:s}),clearTimeout(li._timer),li._timer=setTimeout(()=>no(),800)}async function Cc(e){let{filePath:t,originalHTML:s,newHTML:n}=e;if(!s||!n)return ie("Source edit failed \u2014 missing data",!0),!1;let o=t||hs();try{let a=await ot(o);if(!a.ok)return ie("Cannot read source file",!0),!1;let i=a.data.content,r=await dc(o,i,s,n);if(r==="saved")return!0;if(r==="ambiguous")return!1;let l=await W.get("/files");if(!l.ok)return ie("Save failed \u2014 source not found in file",!0),!1;let c=(l.data.files||[]).filter(d=>d.path.endsWith(".php")&&d.path!==o);for(let d of c){let u=await ot(d.path);if(!u.ok||!u.data.content)continue;let p=await dc(d.path,u.data.content,s,n);if(p==="saved")return!0;if(p==="ambiguous")return!1}return console.warn("[VX] Source edit needle not found in any file:",s.substring(0,100)),ie("Save failed \u2014 source not found. The file may have changed.",!0),!1}catch(a){return console.error("[VX] Source edit save error:",a),ie("Save failed",!0),!1}}async function dc(e,t,s,n){var l;let o=0,a=0;for(;;){let c=t.indexOf(s,a);if(c===-1||(o++,a=c+s.length,o>1))break}if(o===0)return"not_found";if(o>1)return ie("Save failed \u2014 source fragment appears multiple times. Edit in the Code Editor instead.",!0),"ambiguous";let i=t.replace(s,n),r=await ct({path:e,content:i},t);if(r.ok){let c=e.split("/").pop();return ie(`Saved \u2192 ${c}`),(l=r.data)!=null&&l.tailwindCompiled&&setTimeout(()=>{let d=document.getElementById("preview-iframe");d!=null&&d.contentWindow&&d.contentWindow.postMessage("voxelsite:reload-css","*")},300),"saved"}else return ie("Save failed",!0),"not_found"}function Kr(e){var a;if((a=window.demoGuard)!=null&&a.call(window))return;let t=Sn(e.sourceAddress),s=e.parentAddress?Sn(e.parentAddress):null,n=typeof e.siblingIndex=="number"?e.siblingIndex:-1,o=Wd(t,e.outerHTML,e.filePath,s,n);ye(o,"created"),Ln.push({type:"delete",filePath:e.filePath,outerHTML:e.outerHTML,sourceAddress:e.sourceAddress||null,timestamp:Date.now(),_op:o}),clearTimeout(Kr._timer),Kr._timer=setTimeout(()=>no(),300)}function Xm(e){let t=e.match(/class="([^"]*)"/);return t?t[1].split(/\s+/).filter(Boolean):[]}function Zm(e,t,s,n){let o=new Set(["is-visible","is-active","is-open","active","open","show","shown","visible","in","entered","transitioning"]),a=/class="([^"]*)"/g,i;for(;(i=a.exec(e))!==null;){let r=i[1].split(/\s+/).filter(Boolean);if(r.length===0||!r.every(f=>t.has(f))||![...t].filter(f=>!r.includes(f)).every(f=>o.has(f)||s.includes(f)||n.includes(f)))continue;let u=r.filter(f=>!n.includes(f));for(let f of s)!o.has(f)&&!u.includes(f)&&u.push(f);let p=i[0],m=`class="${u.join(" ")}"`;return e.substring(0,i.index)+m+e.substring(i.index+p.length)}return null}async function no(){var t,s,n,o,a,i,r;if(ii||Ln.length===0)return;ii=!0;let e=[...Ln];Ln=[];try{let l={};for(let p of e){let m=((s=(t=p._op)==null?void 0:t.address)==null?void 0:s.sourceFile)||((n=p.sourceAddress)==null?void 0:n.sourceFile)||p.filePath||hs();l[m]||(l[m]=[]),l[m].push(p)}let c=!1,d=!1,u={filesByMain:new Map,contentByPath:new Map};for(let[p,m]of Object.entries(l))try{let f=await ot(p);if(!f.ok){console.error("[VX] Cannot read:",p);continue}let y=f.data.content,g=!1,b=[];for(let v of m){if(v._op&&v._op.type!==ge.FALLBACK){let $=oi(v._op,y);if($.applied){y=$.content,g=!0,b.push({op:v._op,strategy:$.strategy});continue}console.warn("[VX] applyOp failed:",$.reason,"\u2014 falling back to legacy for",v._op.type),ye(v._op,"fallback",{fallbackReason:$.reason,via:"applyOp"})}let w=v.type==="delete"?v.outerHTML:v.originalHTML;if(!w)continue;if((o=v.sourceAddress)!=null&&o.nodeKey&&v.type==="text"){let $=v.sourceAddress,x=$.sourceFile||p,E=y;if(x!==p)try{let q=await ot(x);q.ok&&((a=q.data)!=null&&a.content)&&(E=q.data.content)}catch{}let S=$.nodeKey.lastIndexOf(":"),_=!1;if(S!==-1){let q=parseInt($.nodeKey.substring(S+1),10);if(!isNaN(q)){let G=bm(E,q);if(G){let H=wc(E,E.indexOf(G));if(H){let Y=H.length,K=G.lastIndexOf("</"),J=(I,C)=>I.replace(/\s+/g," ").trim()===C.replace(/\s+/g," ").trim();if(K>Y&&J(G.substring(Y,K),v.originalHTML)){let I=G.substring(K),C=H+v.newHTML+I;if(x!==p){let j=E.replace(G,C),R=await ct({path:x,content:j},E);R.ok&&(ie(`Saved \u2192 ${x.split("/").pop()}`),(i=R.data)!=null&&i.tailwindCompiled&&(c=!0),_=!0,v._op&&(ye(v._op,"persisted",{strategy:"nodeKey",via:"legacy"}),Uo(v._op,x)))}else y=y.replace(G,C),g=!0,_=!0,v._op&&b.push({op:v._op,strategy:"nodeKey",via:"legacy"})}}}}}if(_)continue;console.warn("[VX] Legacy nodeKey extraction failed for",$.nodeKey,"\u2014 trying content match"),v._op&&ye(v._op,"fallback",{fallbackReason:"legacy nodeKey extraction failed",nodeKey:$.nodeKey})}let k=y.split(w).length-1;if(k>1)v._op&&ye(v._op,"failed",{reason:"ambiguous: appears multiple times"}),d=!0,ie(v.type==="class-change"?"Not saved: other elements in this file have exactly the same classes. Ask the AI to change this one.":"Not saved: this text appears more than once in the page source. Ask the AI to change it.",!0);else if(k===1)y=v.type==="delete"?y.replace(w,""):y.replace(w,v.newHTML),g=!0,v._op&&b.push({op:v._op,strategy:"contentMatch",via:"legacy"});else if(v.type==="class-change"&&v.additions){let $=new Set(Xm(w)),x=Zm(y,$,v.additions,v.removals);if(x)y=x,g=!0,v._op&&b.push({op:v._op,strategy:"subsetMatch",via:"legacy"});else{let E=await cc(p,v,u);if(E.status==="saved"){v._op&&(ye(v._op,"persisted",{strategy:"partialSearch",via:"legacy",sourceFile:E.path}),Uo(v._op,E.path)),c=!0;continue}E.status==="write_failed"?(d=!0,v._op&&ye(v._op,"failed",{reason:"partial write failed",file:E.path})):(console.warn("[VX] Not found in source:",w.substring(0,80)),v._op&&ye(v._op,"failed",{reason:"source not found"}),d=!0,ie("Not saved: the style of this element is set in code, not in the page. Ask the AI to change it.",!0))}}else{let $=await cc(p,v,u);if($.status==="saved"){v._op&&(ye(v._op,"persisted",{strategy:"partialSearch",via:"legacy",sourceFile:$.path}),Uo(v._op,$.path)),c=!0;continue}$.status==="write_failed"?(d=!0,v._op&&ye(v._op,"failed",{reason:"partial write failed",file:$.path})):(console.warn("[VX] Not found in source:",w.substring(0,80)),v._op&&ye(v._op,"failed",{reason:"source not found"}),d=!0,ie("Not saved: this text is not literally in the page source. Ask the AI to change it.",!0))}}if(g){let v=await ct({path:p,content:y},f.data);if(v.ok){ie(`Saved \u2192 ${p.split("/").pop()}`),(r=v.data)!=null&&r.tailwindCompiled&&(c=!0);for(let{op:w,strategy:k,via:$}of b)ye(w,"persisted",{strategy:k,via:$||"applyOp"}),Uo(w,p)}else{d=!0,ie("Save failed",!0);for(let{op:w,via:k}of b)ye(w,"failed",{reason:"file write failed",via:k||"applyOp"})}}}catch(f){console.error("[VX] Save error:",f),d=!0,ie("Save failed",!0)}d&&setTimeout(()=>Ee("voxelsite:reload"),600),c&&setTimeout(()=>{let p=document.getElementById("preview-iframe");p!=null&&p.contentWindow&&p.contentWindow.postMessage("voxelsite:reload-css","*")},300)}finally{ii=!1,Ln.length>0?setTimeout(()=>no(),0):Ee({type:"vx-editor:save-feedback"})}}async function cc(e,t,s=null){let n=t.type==="delete"?t.outerHTML:t.originalHTML,o=["partials","includes","components","layouts","sections","blocks"],a=s||{filesByMain:new Map,contentByPath:new Map};try{let i=a.filesByMain.get(e);if(!i){let r=await W.get("/files");if(!r.ok)return{status:"not_found"};i=(r.data.files||[]).filter(l=>l.path.endsWith(".php")&&l.path!==e).filter(l=>o.some(c=>l.path.includes(c+"/"))||l.path.includes("partial")||l.path.includes("header")||l.path.includes("footer")||l.path.includes("nav")),a.filesByMain.set(e,i)}for(let r of i){let l=a.contentByPath.get(r.path);if(l==null){let c=await ot(r.path);if(!c.ok||!c.data.content)continue;l=c.data.content,a.contentByPath.set(r.path,l)}if(l.includes(n)){let c=t.type==="delete"?l.replace(n,""):l.replace(n,t.newHTML);return(await ct({path:r.path,content:c},l)).ok?(a.contentByPath.set(r.path,c),ie(`Saved \u2192 ${r.path.split("/").pop()}`),{status:"saved",path:r.path}):(ie("Save failed",!0),{status:"write_failed",path:r.path})}}}catch(i){console.error("[VX] Partial search error:",i)}return{status:"not_found"}}async function Qm(e){var a;let{filePath:t,sectionIndex:s,neighborIndex:n}=e,o=t||hs();try{let i=await ot(o);if(!i.ok){ie("Could not read file",!0);return}let r=i.data.content,l=ef(r);if(s>=l.length||n>=l.length){ie("Section not found in source. Try asking the AI to move it.",!0);return}let c=tf(r,l,s,n);if(!c){ie("Could not swap sections in source",!0);return}let d=await ct({path:o,content:c},i.data);d.ok?(ie("Section moved"),(a=d.data)!=null&&a.tailwindCompiled&&setTimeout(()=>{let u=document.getElementById("preview-iframe");u!=null&&u.contentWindow&&u.contentWindow.postMessage("voxelsite:reload-css","*")},300)):ie("Save failed",!0)}catch(i){console.error("[VX] Section move error:",i),ie("Section move failed",!0)}}function ef(e){let t=[],s=/<section\b/gi,n;for(;(n=s.exec(e))!==null;){let o=n.index,i=e.substring(Math.max(0,o-500),o).match(/(<!--[\s\S]*?-->\s*)$/);i&&(o-=i[0].length);let r="</section>",l=1,c=n.index+n[0].length;for(;l>0&&c<e.length;){let d=e.indexOf("<section",c),u=e.indexOf(r,c);if(u===-1)break;if(d!==-1&&d<u){let p=e[d+8];(p===" "||p===">"||p===`
`||p==="\r"||p==="	"||p==="/")&&l++,c=d+9}else{if(l--,l===0){let p=u+r.length;t.push({start:o,end:p,content:e.substring(o,p)})}c=u+r.length}}}return t}function tf(e,t,s,n){if(s===n)return e;let o=Math.min(s,n),a=Math.max(s,n),i=t[o],r=t[a];if(!i||!r||i.end>r.start)return null;let l=e.substring(0,i.start),c=e.substring(i.end,r.start),d=e.substring(r.end);return l+r.content+c+i.content+d}function _c(){let e=document.getElementById("btn-visual-editor");e&&(e.classList.toggle("vx-editor-active",$t),e.title=$t?"Exit visual editor (V)":"Enter visual editor (V)",e.setAttribute("aria-pressed",String($t))),document.body.classList.toggle("vx-editing",$t)}function ie(e,t=!1){if(typeof window.showToast=="function"){window.showToast(e,t?"error":"success",t?6e3:2e3);return}let s=document.getElementById("vx-save-indicator");s||(s=document.createElement("div"),s.id="vx-save-indicator",s.className="vx-save-indicator",document.body.appendChild(s)),s.textContent=e,s.classList.toggle("vx-save-error",t),s.classList.add("vx-save-visible"),clearTimeout(ie._timer),ie._timer=setTimeout(()=>s.classList.remove("vx-save-visible"),t?6e3:2e3)}function Ee(e){let t=document.getElementById("preview-iframe");if(t!=null&&t.contentWindow)try{t.contentWindow.postMessage(e,"*")}catch{}}function hs(){return window.__vsCurrentPreviewPath||"index.php"}function Yr(e){let t=document.getElementById("preview-iframe"),s=e.offsetWidth||300,n=e.offsetHeight||520,o=32,a=56;if(!t){e.style.left=`${Math.max(o,window.innerWidth-s-o)}px`,e.style.top=`${Math.min(Math.max(80,a),Math.max(a,window.innerHeight-n-o))}px`;return}let i=t.getBoundingClientRect(),r=i.right-s-o,l=Math.max(o,i.left+10),c=Math.max(o,window.innerWidth-s-o),d=Math.min(Math.max(r,l),c),u=Math.max(i.top+12,a),p=Math.max(a,window.innerHeight-n-o),m=Math.min(u,p);e.style.left=`${d}px`,e.style.top=`${m}px`,e.style.right="auto"}function uc(e,t,s){let n=e.offsetWidth||380,o=e.offsetHeight||180,a=16,i=56,r=document.getElementById("preview-iframe");if(!r||!s){Yr(e);return}let l=r.getBoundingClientRect(),c=l.top+s.top,d=l.top+s.top+s.height,p=l.left+s.left+s.width/2-n/2,m,f=c-o-4;f>=i?m=f:m=d+8;let y=Math.max(a,window.innerWidth-n-a),b=Math.min(Math.max(p,a),y),v=Math.max(i,window.innerHeight-o-a),w=Math.min(Math.max(m,i),v);e.style.left=`${b}px`,e.style.top=`${w}px`,e.style.right="auto"}function sf(e){let t=(s,n)=>new RegExp(`^${n}-(white|black|transparent|[a-z]+-(50|100|200|300|400|500|600|700|800|900|950))$`).test(s);return e.some(s=>t(s,"bg"))?"bg":e.some(s=>t(s,"border"))?"border":(e.some(s=>t(s,"text")),"text")}function Kt(e){return(e||"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function gt(e){return(e||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ye(e,t,s={}){var o,a;let n={opId:(e==null?void 0:e.id)||"unknown",type:(e==null?void 0:e.type)||"unknown",event:t,sourceKind:((o=e==null?void 0:e.address)==null?void 0:o.sourceKind)||"unknown",sourceFile:((a=e==null?void 0:e.address)==null?void 0:a.sourceFile)||(e==null?void 0:e.filePath)||"unknown",timestamp:Date.now(),...s};Fr.push(n),Fr.length>lm&&Fr.shift(),t==="failed"||t==="fallback"?console.warn(`[VX-OPS] ${t}:`,Hr(e==null?void 0:e.type),n):console.debug(`[VX-OPS] ${t}:`,Hr(e==null?void 0:e.type),n.sourceFile)}async function nf(){var s;let e=Qd();if(!e){ie("Nothing to undo");return}let t=e.filePath;if(!t){ie("Undo failed \u2014 no file path",!0);return}try{let n=await ot(t);if(!n.ok){ie("Undo failed \u2014 cannot read file",!0);return}let o=oi(e.inverseOp,n.data.content);if(!o.applied){console.warn("[VX History] Undo applyOp failed:",o.reason),ie("Undo failed \u2014 source has changed",!0);return}let a=await ct({path:t,content:o.content},n.data);if(!a.ok){ie("Undo failed \u2014 save error",!0);return}ec(),ye(e.inverseOp,"persisted",{strategy:o.strategy,via:"undo"}),ie("Undone"),to+=2,Ee({type:"vx-editor:replay-op",op:e.inverseOp}),(s=a.data)!=null&&s.tailwindCompiled&&setTimeout(()=>{let i=document.getElementById("preview-iframe");i!=null&&i.contentWindow&&i.contentWindow.postMessage("voxelsite:reload-css","*")},300)}catch(n){console.error("[VX History] Undo error:",n),ie("Undo failed",!0)}}async function of(){var s;let e=tc();if(!e){ie("Nothing to redo");return}let t=e.filePath;if(!t){ie("Redo failed \u2014 no file path",!0);return}try{let n=await ot(t);if(!n.ok){ie("Redo failed \u2014 cannot read file",!0);return}let o=oi(e.forwardOp,n.data.content);if(!o.applied){console.warn("[VX History] Redo applyOp failed:",o.reason),ie("Redo failed \u2014 source has changed",!0);return}let a=await ct({path:t,content:o.content},n.data);if(!a.ok){ie("Redo failed \u2014 save error",!0);return}sc(),ye(e.forwardOp,"persisted",{strategy:o.strategy,via:"redo"}),ie("Redone"),to+=2,Ee({type:"vx-editor:replay-op",op:e.forwardOp}),(s=a.data)!=null&&s.tailwindCompiled&&setTimeout(()=>{let i=document.getElementById("preview-iframe");i!=null&&i.contentWindow&&i.contentWindow.postMessage("voxelsite:reload-css","*")},300)}catch(n){console.error("[VX History] Redo error:",n),ie("Redo failed",!0)}}var Lc="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",af=["claude","openai","gemini","deepseek","openai_compatible"],rf={claude:"Claude",openai:"OpenAI",gemini:"Gemini",deepseek:"DeepSeek",openai_compatible:"OpenAI-Compatible"},lf={governor_configuration:"Routing needs a TypeSafe key. Default editing remains available.",forbidden_claims:"The proposed claim is not supported by the known business facts.",gate_unavailable:"The claim check was unavailable. No candidate was approved.",gate_invalid:"The claim check returned an invalid result. No candidate was approved.",routing_unavailable:"The routing check was unavailable.",routing_invalid:"The routing check returned an invalid result.",routing_uncertain:"The router could not choose confidently.",content_changed:"The page changed during the request. Refresh before trying again.",invalid_target:"Select one plain-text heading in a registered page.",missing_address:"Select one plain-text heading in a registered page.",ambiguous_address:"The selection matched more than one heading. Select a unique heading.",explicit_replacement_required:"Provide the exact replacement heading.",repair_limit_exhausted:"Two targeted repairs were used. Revise the request before starting a new edit.",prompt_injection:"The request could expand the edit beyond its allowed scope.",ledger_unavailable:"Call accounting was unavailable. Ask the owner to check the database.",generation_failed:"Generation failed. Try the edit again.",generation_cancelled:"The request was cancelled.",identical_candidate:"The proposed heading was unchanged.",invalid_candidate:"The proposed heading did not pass validation.",unsupported_action:"This historical check did not support the requested action.",unsupported_route:"This historical check did not support the requested action.",invalid_request:"Use a text request of at most 4,000 characters."},df={configuration_error:"Add a TypeSafe key to enable routing.",classification_unavailable:"The router was unavailable.",low_confidence:"The router was unsure.",invalid_classification:"The router returned an invalid choice.",unsafe_classification:"The request needs default handling.",ambiguous_write:"The request needs default handling.",request_too_large:"The request needs full instructions.",routing_unavailable:"The router was unavailable.",routing_invalid:"The router returned an invalid choice.",routing_uncertain:"The router was unsure.",model_map_missing:"Choose both routing models.",model_map_invalid:"Check your routing models.",model_map_mismatch:"Models do not match your AI provider.",unsupported_action:"This request uses its normal editing path.",ledger_unavailable:"Routing could not be recorded."},cf={edit_copy:"Copy edit",edit_layout:"Layout edit",add_page:"New page",new_site:"New site",theme:"Design change",restyle:"Restyle",question:"Question",noop:"No change"},uf={create_site:"Create site",import_site:"Import site",restyle_site:"Restyle site",edit_page:"Edit page",change_design:"Change design",add_page:"Add page",optimize_aeo:"Search visibility",section_edit:"Edit section",add_section:"Add section",inline_edit:"Edit selection",free_prompt:"General request",question:"Answer question",noop:"No change",replace_text:"Exact replacement"},pf={legacy:"Default",focused:"Selected content",full:"Full site context",readonly:"Relevant site details"};function vf(e){var t;return e!=null&&e.available?(t=e.items)!=null&&t.length?`<ul class="flex flex-col gap-4">${e.items.map(s=>{var i;if(s.kind==="routing"){let r=s.status==="preview"?"Preview: suggested choices only. Editing used defaults.":s.status==="routed"?"Automatic routing used.":s.status==="off"?"AI Router off. Default settings used.":"Default settings used. "+(df[s.reason]||"Routing was unavailable."),l=(i=s.models)!=null&&i.length?`Model: ${s.models.join(", ")}.`:"No generation model recorded.",c=s.status==="preview"?` Suggested model: ${s.proposed_model||"default"}.`:"",d=`${s.status==="preview"?"Suggested work":"Work"}: ${cf[s.intent]||"Default"}; instructions: ${uf[s.recipe]||"Default"}; context: ${pf[s.context]||"Default"}.`;return`<li class="text-sm text-vs-text-secondary"><strong>Turn ${Number(s.id)}</strong><p>${X(r)}</p><p class="text-xs mt-1">${X(l+c+" "+d)}</p></li>`}let n;s.mode==="shadow"?n=`Historical preview; request ${s.status}. No edit check.`:s.status==="applied"?n=s.reason==="accepted_owner_override"?"This edit was applied with an owner override.":"Historical heading check: edit applied.":s.status==="answered"?n="Answered the question. No files changed.":s.status==="acknowledged"?n="No changes requested. No files changed.":n="This edit was not applied. "+(lf[s.reason]||"The edit could not be completed safely.");let o=s.generation_calls>0?`${s.generation_calls} recorded generation/repair call(s) via ${s.providers.join(", ")}.`:"No generation calls recorded.",a=s.mode==="enforce"&&s.intent!=="unknown"?`Route: ${s.intent}; requested tier: ${s.requested_tier}. `:"";return`<li class="text-sm text-vs-text-secondary"><strong>Historical turn ${Number(s.id)}</strong><p>${X(n)}</p><p class="text-xs mt-1">${X(a+o)}</p></li>`}).join("")}</ul>`:'<p class="text-sm text-vs-text-secondary">No recorded requests yet.</p>':'<p class="text-sm text-vs-warning" role="status">Recorded outcomes could not be loaded. Reload Settings to try again.</p>'}function Tc(e,t,s){var p;if(!e)return'<section class="vs-settings-card"><h2 class="vs-settings-card-title">AI Router</h2><p class="text-sm text-vs-error" role="alert">AI Router settings could not be loaded. Reload Settings before making changes.</p></section>';let n=e["governor.mode"],o=e["governor.model_map"]||{},a=e["governor.configuration_error"],i=e.ai_provider??"claude",l=!(Object.keys(o).length>0)||Object.keys(o).length===2&&["cheap","frontier"].every(m=>{var f,y;return((f=o[m])==null?void 0:f.provider)===i&&typeof((y=o[m])==null?void 0:y.model)=="string"}),c=((p=e["governor.model_map_error"])==null?void 0:p.message)||(l?"":"The saved models do not match this provider. Choose two models or clear them, then click Save AI Router."),d=t==="owner",u=["cheap","frontier"].map(m=>{var f;return`
    <div class="flex flex-col gap-2"><label for="governor-${m}-model" class="block text-sm font-medium text-vs-text-secondary">${m==="cheap"?"Faster":"Stronger"} model</label>
      <select id="governor-${m}-model" class="vs-input" disabled aria-describedby="governor-model-help governor-model-save-help governor-model-status">${Ic([],c?"":((f=o[m])==null?void 0:f.model)||"","loading")}</select></div>`}).join("");return`<section id="governor-settings" class="vs-settings-card" aria-labelledby="governor-title">
    <h2 id="governor-title" class="vs-settings-card-title">AI Router</h2>
    <p class="vs-settings-card-subtitle">Automatically selects the model and instructions for each request.</p>
    <p class="text-sm text-vs-text-secondary mb-4">Powered by TypeSafe\u2019s Jev model. If routing is unavailable, editing uses your default settings.</p>
    <p class="text-sm text-vs-text-secondary mb-4">Saved setting: ${n==="off"?"Off":"On"}. TypeSafe key: ${e["governor.typesafe_configured"]?"stored":"not stored"}.</p>
    ${c?`<p class="text-sm text-vs-warning mb-4" role="alert">${X(c)}</p>`:""}
    ${a?`<p class="text-sm text-vs-error mb-4" role="alert">${X(a.message)}</p>`:""}
    ${d?`<form id="governor-form" data-provider="${X(i)}" data-key-stored="${!!e["governor.typesafe_configured"]}" data-model-state="loading" data-map-mismatch="${!!c}" class="flex flex-col gap-6">
      <label class="flex min-h-11 items-center gap-3 cursor-pointer">
        <span class="relative inline-flex h-5 w-9 shrink-0">
          <input id="governor-enabled" type="checkbox" role="switch" class="peer sr-only" ${n!=="off"?"checked":""} aria-describedby="governor-enabled-help" />
          <span aria-hidden="true" class="vs-toggle-track absolute inset-0 rounded-full bg-vs-border-medium peer-checked:bg-vs-accent peer-focus-visible:outline-2 peer-focus-visible:outline-vs-accent peer-focus-visible:outline-offset-2"></span>
          <span aria-hidden="true" class="vs-toggle-thumb pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-150 ease-out peer-checked:translate-x-4 motion-reduce:transition-none"></span>
        </span>
        <span class="min-w-0"><span class="block text-sm font-medium text-vs-text-primary">Enable AI Router</span><span id="governor-enabled-help" class="block text-xs text-vs-text-secondary mt-1">Off uses your default model and instructions.</span></span>
      </label>
      <p class="text-sm text-vs-text-secondary">Save to apply your choice. All editing tools remain available.</p>
      <input id="governor-remove-key" type="checkbox" hidden />
      <div id="governor-key-controls"${n==="off"&&!e["governor.typesafe_configured"]?" hidden":""}><div class="flex flex-col gap-2"><label for="governor-key" class="block text-sm font-medium text-vs-text-secondary">TypeSafe key</label>
        <div class="flex flex-wrap items-center gap-2">
          <input id="governor-key" value="${e["governor.typesafe_configured"]?Lc:""}" type="password" autocomplete="new-password" class="vs-input flex-1 min-w-0" maxlength="4096" ${n==="off"?"disabled":""} aria-describedby="governor-key-help governor-key-removal-status governor-save-status" />
          ${e["governor.typesafe_configured"]?'<button id="governor-remove-key-button" type="button" class="vs-btn vs-btn-ghost vs-btn-sm">Remove key</button>':""}
        </div>
        <p id="governor-key-help" class="text-xs text-vs-text-secondary mt-1">${e["governor.typesafe_configured"]?n==="off"?"Turn on AI Router to replace this key.":"Leave unchanged to keep your key. Enter a new key to replace it.":"Enter your TypeSafe key, then save."}</p>
        <p id="governor-key-removal-status" class="text-sm text-vs-warning empty:hidden" role="status" aria-live="polite"></p>
        <a href="https://console.typesafe.ai/keys" target="_blank" rel="noopener noreferrer" class="text-xs text-vs-accent">Get a key in the TypeSafe console</a>
      </div></div>
      <div id="governor-model-controls"${n==="off"?" hidden":""}><fieldset class="min-w-0 flex flex-col gap-4"><legend class="text-sm font-medium text-vs-text-secondary mb-2">Models</legend>
        <p id="governor-model-help" class="text-sm text-vs-text-secondary">Use the faster model for small edits and the stronger model for larger changes.</p>
        <p id="governor-model-save-help" class="text-sm text-vs-text-secondary">Choose both models for ${X(rf[i]||"Unknown provider")}, then save. Leave both empty to use your default model.</p>
        ${u}
        <p id="governor-model-status" class="text-xs text-vs-text-secondary" role="status" aria-live="polite">Loading models\u2026</p>
        <button id="governor-clear-models" type="button" class="vs-btn vs-btn-secondary vs-btn-sm">Clear saved models</button>
      </fieldset></div>
      <p id="governor-save-status" class="text-sm text-vs-text-secondary empty:hidden" role="status" aria-live="polite"></p>
      <div class="vs-settings-card-footer"><button type="submit" class="vs-btn vs-btn-primary vs-btn-sm">Save AI Router</button></div>
    </form>`:'<p class="text-sm text-vs-text-secondary mb-4">Only the owner can change these settings.</p>'}
    <h3 class="text-sm font-medium mt-4 mb-4">Your recent requests</h3>
    ${vf(s)}
  </section>`}function Ic(e,t,s="ready"){let n=e.filter(u=>typeof(u==null?void 0:u.id)=="string"&&/^[a-zA-Z0-9_.:/+\-]{1,200}$/.test(u.id)&&!u.id.includes("://")),o=u=>{let p=u.match(/^claude-(?:\d+(?:-\d+)?-)?([a-z]+)(?:-|$)/i);if(p)return`Claude ${p[1][0].toUpperCase()}${p[1].slice(1)}`;let m=u.match(/^(gpt-\d+(?:\.\d+)?[a-z]?)(?:-|$)/i);if(m)return m[1].toUpperCase();let f=u.match(/^(o\d+)(?:-|$)/i);if(f)return f[1];let y=u.match(/^(gemini-\d+(?:\.\d+)?)(?:-|$)/i);if(y)return y[1].replace(/^gemini-/i,"Gemini ");let g=u.match(/^deepseek-(v\d+(?:\.\d+)?|r\d+)(?:-|$)/i);return g?`DeepSeek ${g[1].toUpperCase()}`:"Other models"},a=u=>{let p=typeof u.created_at=="string"&&/^\d{4}-\d{2}-\d{2}(?:T|$)/.test(u.created_at)?Date.parse(u.created_at):NaN;return Number.isFinite(p)&&p>0?p:-1/0},i=(u,p)=>u===p?0:u>p?-1:1,r=new Map;for(let u of n){let p=o(u.id);r.has(p)||r.set(p,{label:p,date:-1/0,models:[]});let m=r.get(p);m.models.push(u),m.date=Math.max(m.date,a(u))}let l=[...r.values()].sort((u,p)=>{if(u.label==="Other models"||p.label==="Other models")return u.label===p.label?0:u.label==="Other models"?1:-1;let m=i(u.date,p.date);if(m)return m;let f=u.label.match(/^(GPT-|Gemini |o|DeepSeek [VR])(\d+(?:\.\d+)?)$/),y=p.label.match(/^(GPT-|Gemini |o|DeepSeek [VR])(\d+(?:\.\d+)?)$/);return f&&y&&f[1]===y[1]?y[2].localeCompare(f[2],"en",{numeric:!0}):0}),c=t&&!n.some(u=>u.id===t),d=l.map(u=>{u.models.sort((m,f)=>i(a(m),a(f)));let p=u.models.map(m=>`<option value="${X(m.id)}" ${m.id===t?"selected":""}>${X(m.name||m.id)}</option>`).join("");return l.length===1&&u.label==="Other models"?p:`<optgroup label="${X(u.label)}">${p}</optgroup>`}).join("");return`<option value="" ${t?"":"selected"}>No saved model</option>`+(c?`<option value="${X(t)}" selected>${X(t)} (${s==="loading"?"saved":"saved; unavailable in model list"})</option>`:"")+d}async function mf(e,t){let s=["cheap","frontier"].map(a=>e.querySelector(`#governor-${a}-model`)),n=e.querySelector("#governor-model-status"),o=e.querySelector("#governor-clear-models");for(let a of s)a.addEventListener("change",()=>{e.dataset.modelsDirty="true"});o.addEventListener("click",()=>{for(let a of s)a.value="";e.dataset.modelsDirty="true",n.textContent="Click Save AI Router to remove the saved models."});try{let{ok:a,data:i}=await t();if((i==null?void 0:i.provider)!==void 0&&i.provider!==e.dataset.provider){e.dataset.modelState="stale",o.disabled=!0,n.textContent="The AI provider changed. Reload Settings before saving AI Router.";return}if(!a||(i==null?void 0:i.provider)!==e.dataset.provider||!Array.isArray(i.models))throw new Error;let r=i.models.filter(l=>typeof(l==null?void 0:l.id)=="string"&&/^[a-zA-Z0-9_.:/+\-]{1,200}$/.test(l.id)&&!l.id.includes("://"));e.dataset.modelState=r.length?"ready":"empty";for(let l of s)l.innerHTML=Ic(r,l.value),l.disabled=!r.length;if(e.dataset.modelsDirty==="true")return;n.textContent=r.length?e.dataset.mapMismatch==="true"?"Choose both models for this provider or clear the saved models, then click Save AI Router.":"Choose both models to replace your saved choices.":"No models available. Check AI Provider settings; saved models are kept."}catch{e.dataset.modelState="error",e.dataset.modelsDirty!=="true"&&(n.textContent="Models could not be loaded. Reload Settings to retry; saved models will be kept.")}}function ff(e){let t=i=>e.querySelector("#"+i).value,s=e.querySelector("#governor-enabled").checked?"enforce":"off",n=e.querySelector("#governor-remove-key").checked;if(n&&s!=="off")throw new Error("Select Off before removing the TypeSafe key.");if(s==="off")return n?{"governor.mode":s,"governor.typesafe_api_key":null}:{"governor.mode":s};let o={};if(e.dataset.modelState==="stale")throw new Error("The AI provider changed. Reload Settings before saving AI Router.");for(let i of["cheap","frontier"]){let r=t(`governor-${i}-model`).trim();r&&(o[i]={provider:e.dataset.provider,model:r})}if(Object.keys(o).length===1)throw new Error("Choose both models, or click Clear saved models, then click Save AI Router.");if(Object.values(o).some(i=>!af.includes(i.provider)||i.model.includes("://")||!/^[a-zA-Z0-9_.:/+\-]{1,200}$/.test(i.model)))throw new Error("Use a model ID without spaces, credentials or a provider URL.");let a={"governor.mode":s,"governor.model_map":Object.keys(o).length?o:[]};return e.dataset.modelState&&e.dataset.modelsDirty!=="true"&&delete a["governor.model_map"],n?a["governor.typesafe_api_key"]=null:t("governor-key")&&t("governor-key")!==Lc&&(a["governor.typesafe_api_key"]=t("governor-key")),a}function Mc(e,{getRole:t,put:s,reload:n,getModels:o,demoGuard:a=()=>!1}){let i="Could not confirm the save. Reload Settings to check the stored configuration before trying again.",r=e.querySelector("#governor-form");if(!r||t()!=="owner")return;let l=!1,c=()=>{let p=!r.querySelector("#governor-enabled").checked,m=r.dataset.keyStored==="true",f=r.querySelector("#governor-remove-key").checked;r.querySelector("#governor-key-controls").hidden=p&&!m,r.querySelector("#governor-key").disabled=p||f,r.querySelector("#governor-enabled").disabled=f;let y=r.querySelector("#governor-key-help");y&&(y.hidden=f,y.textContent=m?p?"Turn on AI Router to replace this key.":"Leave unchanged to keep your key. Enter a new key to replace it.":"Enter your TypeSafe key, then save."),r.querySelector("#governor-model-controls").hidden=p,!p&&o&&!l&&(l=!0,mf(r,o))},d=r.querySelector("#governor-remove-key-button"),u=!1;d==null||d.addEventListener("click",()=>{if(a()||t()!=="owner"||r.querySelector('button[type="submit"]').disabled)return;let p=r.querySelector("#governor-remove-key"),m=r.querySelector("#governor-enabled");p.checked=!p.checked,p.checked?(u=m.checked,m.checked=!1):m.checked=u,d.textContent=p.checked?"Undo":"Remove key",r.querySelector("#governor-key-removal-status").textContent=p.checked?"Save to remove this key and turn off AI Router.":"",c()}),r.addEventListener("change",c),c(),r.addEventListener("submit",async p=>{var g,b;if(p.preventDefault(),t()!=="owner"||a())return;let m=r.querySelector('button[type="submit"]');if(m.disabled)return;let f=r.querySelector("#governor-save-status"),y;try{y=ff(r)}catch(v){f.textContent=v.message;return}m.disabled=!0,f.textContent="Saving AI Router\u2026";try{let v=await s("/settings",y);r.querySelector("#governor-key").value="",delete y["governor.typesafe_api_key"],v.ok?await n():((g=v.error)==null?void 0:g.code)==="network_error"?f.textContent=i:f.textContent=((b=v.error)==null?void 0:b.code)==="governor_configuration"?"Enter a readable TypeSafe key to enable routing. Editing can still use your default settings.":"AI Router settings were not saved. Reload Settings to check the saved AI provider, then check your owner access and field values."}catch{f.textContent=i}finally{r.querySelector("#governor-key").value="",delete y["governor.typesafe_api_key"],m.disabled=!1}})}function mi(e,t=""){let s=new Map;for(let n of Array.isArray(e)?e:[])typeof(n==null?void 0:n.id)=="string"&&n.id&&s.set(n.id,n.name||n.id);return t&&!s.has(t)&&s.set(t,t),s.size?[...s].map(([n,o])=>`<option value="${X(n)}"${n===t?" selected":""}>${X(o)}</option>`).join(""):'<option value="">Test your connection to load available models</option>'}function Ac(e){let t=(String(e||"").trim()||"http://localhost:11434").replace(/\/+$/,"");return/\/v\d+$/.test(t)?t:`${t}/v1`}function Bc(e,t){let s=Ac(t),n=e!=null&&e.base_url&&Ac(e.base_url)===s&&e.models&&typeof e.models=="object"&&!Array.isArray(e.models)?{...e.models}:{};return{base_url:s,models:n}}function gf(e,t,s,n){let o=String(s).trim(),a=String(n).trim(),i={...e.models};if(!o&&!a)return delete i[t],{settings:{...e,models:i}};if(!t)return{error:"Choose a model before setting its limits."};if(!o||!a)return{error:"Enter both limits, or leave both blank to use detected limits."};let r=Number(o),l=Number(a);return!Number.isInteger(r)||r<1||r>2e6||!Number.isInteger(l)||l<1||l>1e7?{error:"Use whole numbers: output from 1 to 2,000,000 and context from 1 to 10,000,000."}:r>l?{error:"The output limit cannot exceed the context window."}:{settings:{...e,models:{...i,[t]:{max_output_tokens:r,context_window:l}}}}}function hf(e){let t=e==null?void 0:e.budget,s=e==null?void 0:e.focused_budget;if(!t||!s)return"Model limits could not be loaded. Try again after testing your connection.";let n=a=>Number(a).toLocaleString(),o={documented:"Using documented model limits.",metadata:"Using model limits reported by your endpoint.",override:"Using your limits for this endpoint and exact model ID.",fallback:t.provider==="openai_compatible"?"This model has no reported limits. Conservative defaults are in use; set limits below if your host documents different values.":"Limits are not known for this model. Conservative defaults are in use."}[e.source]||"";return`
    <dl class="grid grid-cols-1 sm:grid-cols-3 gap-2">
      ${[["Configured ceiling",t.configured],["Full generation",t.effective],["Section edits",s.effective]].map(([a,i])=>`
        <div><dt class="text-vs-text-ghost">${a}</dt><dd class="text-vs-text-secondary font-medium">${n(i)} tokens</dd></div>
      `).join("")}
    </dl>
    <p class="mt-2">Model output limit: ${n(t.model_limit)} \xB7 Context window: ${n(t.context_window)} tokens.</p>
    <p class="mt-1">${o} Section edits use at most 16,000 tokens.</p>`}function Rc(e,{settings:t,post:s,delay:n=180,demoMode:o=!1,canEditModelLimits:a=!1}){let i=S=>e.querySelector(`#${S}`),r=i("set-ai-model"),l=i("set-max-tokens"),c=i("set-base-url"),d=i("set-model-output-limit"),u=i("set-model-context-window"),p=i("set-model-budget"),m=i("set-model-limits-error"),f=t.ai_provider==="openai_compatible",y=Bc(t.ai_openai_compatible_model_limits,c==null?void 0:c.value),g=r.value,b=0,v;function w(){if(!f)return;let S=Object.hasOwn(y.models,g)?y.models[g]:null;d.value=(S==null?void 0:S.max_output_tokens)??"",u.value=(S==null?void 0:S.context_window)??"",d.readOnly=!a,u.readOnly=!a,k("")}function k(S){f&&(m.textContent=S,m.hidden=!S,d.setCustomValidity(S),u.setCustomValidity(S))}function $(){if(!f)return;if(!a)return y;let S=gf(y,g,d.value,u.value);return k(S.error||""),S.error?null:(y=S.settings,y)}async function x(S){var H,Y;if(!p.isConnected||S!==b)return;let _=$();if(_===null){p.textContent="Complete both model limits to preview the generation budget.";return}let q=Number(l.value);if(!Number.isInteger(q)||q<1e3||q>128e3){p.textContent="Enter a whole-number output ceiling from 1,000 to 128,000 tokens.";return}if(!r.value){p.textContent="Choose a model to see its generation budget.";return}let G={provider:t.ai_provider||"claude",model:r.value,max_tokens:q,base_url:((H=c==null?void 0:c.value)==null?void 0:H.trim())||"",...f&&a?{model_limits:_}:{}};try{let K=await s("/settings/model-budget",G,{silent:!0});if(!p.isConnected||S!==b)return;K.ok?p.innerHTML=hf(K.data):p.textContent=((Y=K.error)==null?void 0:Y.message)||"Model limits could not be loaded. Try again after testing your connection."}catch{p.isConnected&&S===b&&(p.textContent="Model limits could not be loaded. Try again after testing your connection.")}}function E(){clearTimeout(v);let S=++b;if(o){p.textContent="Model limits appear after setup.";return}p.textContent="Checking model limits\u2026",v=setTimeout(()=>x(S),n)}return r.addEventListener("change",()=>{if($()===null){r.value=g,d.reportValidity();return}g=r.value,w(),E()}),l.addEventListener("input",E),f&&(a&&(d.addEventListener("input",E),u.addEventListener("input",E)),c.addEventListener("input",()=>{y=Bc(a?y:t.ai_openai_compatible_model_limits,c.value),w(),E()})),w(),E(),{collectLimits(){if(!a)return;let S=$();return S===null&&d.reportValidity(),S},refresh:E,invalidate(){clearTimeout(v),b++}}}var bf={read:"Read website files and preview the draft.",edit:"Read and edit the draft, upload assets, and restore draft versions.",publish:"Edit the draft and publish changes to the live website."},Pn={codex:"Codex",claude:"Claude Code",other:"Other MCP client"},el="Read the website and summarize its pages, design, and granted access. Suggest one useful draft improvement. Do not change or publish anything yet.",Pc=e=>Object.keys(Pn).find(t=>Pn[t]===e)||"other",Ko=(e,t)=>`${Pn[e]||Pn.other} \xB7 ${t||"My website"}`.slice(0,100),Rn=e=>typeof e=="number"&&Number.isFinite(e)?new Date(e*1e3).toLocaleString():"not recorded";function fi(e,t){return e==="codex"?{instructions:"Add this to ~/.codex/config.toml. Set VOXELSITE_MCP_TOKEN in the environment that starts Codex, then restart Codex and open /mcp.",snippet:`[mcp_servers.voxelsite]
url = ${JSON.stringify(t||"")}
bearer_token_env_var = "VOXELSITE_MCP_TOKEN"`,url:"https://developers.openai.com/codex/mcp"}:e==="claude"?{instructions:"Merge this server into .mcp.json in your project. Set VOXELSITE_MCP_TOKEN in the environment that starts Claude Code, then restart it and approve the server in /mcp.",snippet:JSON.stringify({mcpServers:{voxelsite:{type:"http",url:t||"",headers:{Authorization:"Bearer ${VOXELSITE_MCP_TOKEN}"}}}},null,2),url:"https://code.claude.com/docs/en/mcp#environment-variable-expansion-in-mcpjson"}:{instructions:"Choose a client that supports Streamable HTTP and bearer authentication. Use its secret store or documented environment-variable setting. If it cannot send an Authorization header, use Codex or Claude Code.",snippet:`Transport: Streamable HTTP
URL: ${t||"Finish private draft setup first"}
Authentication: Bearer token from your client\u2019s secret store`,url:null}}function yf(e,t){var i,r,l,c;if(t.demo)return{state:"sample",values:[`Sample last used ${Rn(e.last_used_at)}`,"Example activity only. No real connection or credential exists.","View sample permissions","permissions"]};let s=e.connection_state||(e.revoked_at?"revoked":t.enabled?"waiting":"disabled"),n=e.client_name||"your AI tool",o={audience_mismatch:"This credential was used with the wrong interface. Use the Studio MCP endpoint and a Studio MCP credential.",credential_revoked:"This credential has been revoked. Create a replacement.",credential_expired:"This credential has expired. Create a replacement.",account_inactive:"The account for this credential is inactive. Choose an active account."}[(i=e.last_auth_failure)==null?void 0:i.code],a={waiting:[`Waiting for ${n} to connect`,"Open the client with your credential, then check the result here.","View setup","setup"],authenticated:["Authenticated request received","Studio verified this credential. Its granted access is listed below.","Start the first task","task"],used:[`Last used ${Rn(e.last_used_at)}`,"This is the last successful request, not an active session.","View permissions","permissions"],authentication_failed:["Authentication failed",o||"Check the client\u2019s credential variable and whether your host forwards the Authorization header. Replace the credential if it is unavailable.","Review setup","setup"],permission_denied:["Insufficient permission",`The request${(r=e.last_permission_denial)!=null&&r.tool?` for ${e.last_permission_denial.tool}`:""} needs ${((c=(l=e.last_permission_denial)==null?void 0:l.required_scopes)==null?void 0:c.join(", "))||"access this credential does not have"}. Ask the owner for the required access or use a permitted task.`,"Choose a permitted task","task"],disabled:e.disabled_reason==="account_inactive"?["Account is inactive","This credential cannot make requests for an inactive account.","Choose an active account","account"]:["Connections are disabled",t.configuration_override?"Ask your host administrator to enable connections in the server configuration.":"Enable connections to allow requests. Your credentials are retained.",t.configuration_override?"Review setup":"Enable connections",t.configuration_override?"setup":"enable"],revoked:["Credential revoked","This credential no longer works. Remove it from your client.","Create a replacement","replace"],expired:["Credential expired","Create a replacement and update your client\u2019s secret.","Create a replacement","replace"]};return{state:s,values:a[s]||["Status unavailable","The last result could not be determined. Check the result before creating another credential.","Check result","refresh"]}}function xf(e,t,s={}){var d;let n=h,o=e.accounts||[],a=o.map(u=>`<option value="${Number(u.id)}" ${Number(u.id)===Number(t)?"selected":""}>${n(u.name)} \xB7 ${n(u.role)}</option>`).join(""),r=(e.connections||[]).map(u=>{var w;let{state:p,values:[m,f,y,g]}=yf(u,e),b=["revoked","expired"].includes(p),v=o.find(k=>Number(k.id)===Number(u.user_id));return`<li class="py-4 border-b border-vs-border-subtle">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <p class="text-sm font-medium text-vs-text-primary break-words">${n(u.label)}</p>
          <p class="text-xs text-vs-text-tertiary mt-1">${n((v==null?void 0:v.name)||"Unavailable account")}${u.expires_at?` \xB7 Expires ${n(Rn(u.expires_at))}`:""}</p>
          <p class="text-sm text-vs-text-secondary mt-2">${n(m)}</p>
          <p class="text-xs text-vs-text-tertiary mt-1">${n(f)}</p>
          ${!e.demo&&u.first_authenticated_at?`<p class="text-xs text-vs-text-tertiary mt-1">First authenticated ${n(Rn(u.first_authenticated_at))} \xB7 Last authenticated ${n(Rn(u.last_authenticated_at))}</p>`:""}
          ${!e.demo&&u.last_used_at&&p!=="used"?`<p class="text-xs text-vs-text-tertiary mt-1">Last used ${n(Rn(u.last_used_at))}</p>`:""}
          ${p==="authentication_failed"&&((w=u.last_auth_failure)!=null&&w.at)?`<p class="text-xs text-vs-text-tertiary mt-1">Authentication failure ${n(Rn(u.last_auth_failure.at))}</p>`:""}
          <button type="button" class="vs-btn vs-btn-ghost vs-btn-sm mt-2" data-mcp-next="${g}" data-connection="${Number(u.id)}">${n(y)}</button>
          <details id="mcp-permissions-${Number(u.id)}" class="text-xs text-vs-text-tertiary mt-2"><summary class="cursor-pointer">View permissions</summary>
            <p class="mt-2 break-words">${(u.scopes||[]).map(n).join(", ")}</p>
          </details>
        </div>
        ${b?"":`<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm shrink-0" data-mcp-revoke="${Number(u.id)}" aria-label="Revoke ${X(u.label)}" ${e.demo?"disabled":""}>Revoke</button>`}
      </div>
    </li>`}).join(""),l=(e.rest_connections||[]).filter(u=>!u.user_id),c=u=>{var f;let p=(f=e.pages)==null?void 0:f[u],m=Number(s[`${u}_offset`]||0);return!p||!m&&p.next_offset===null?"":`<div class="flex items-center gap-3 mt-3">
      <span class="text-xs text-vs-text-tertiary">${p.total} ${u==="rest"?"REST keys":"connections"}</span>
      ${m?`<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-mcp-page="${u}" data-offset="${Math.max(0,m-50)}">Previous</button>`:""}
      ${p.next_offset!==null?`<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-mcp-page="${u}" data-offset="${p.next_offset}">Next</button>`:""}</div>`};return`
    <div class="flex items-start justify-between gap-4">
      <div><h2 class="vs-settings-card-title">Connect your AI tool</h2>
        <p class="vs-settings-card-subtitle">Work on this website from a connected AI conversation.</p></div>
      <span class="text-xs text-vs-text-tertiary shrink-0">${e.demo?"Demo data":e.enabled?"Enabled":"Disabled"}</span>
    </div>
    ${e.demo?'<p class="text-sm text-vs-text-secondary mb-4" role="note">This is a read-only example. No real connection or credential exists. The endpoint and activity below are sample data; creating credentials and changing access are disabled.</p>':""}
    <p class="text-sm text-vs-text-secondary mb-4">Your conversation stays in your AI tool. Changes appear in Studio\u2019s draft and history. Publishing needs separate access.</p>
    <p class="text-xs text-vs-text-tertiary mb-4">${n(e.billing||"")}</p>
    <div class="flex flex-wrap items-center gap-3 mb-4">
      <button type="button" id="mcp-toggle" class="vs-btn vs-btn-secondary vs-btn-sm" ${e.demo||e.configuration_override||!e.enabled&&(!e.workspace_ready||!e.endpoint)?"disabled":""}>${e.enabled?"Disable connections":"Enable connections"}</button>
      <button type="button" id="mcp-check-result" class="vs-btn vs-btn-ghost vs-btn-sm">Check result</button>
      ${!e.workspace_ready||!e.endpoint?'<a href="./workspace.php" class="text-sm text-vs-text-secondary underline">Finish private draft setup</a>':""}
      ${e.configuration_override?'<span class="text-xs text-vs-text-tertiary">Access is controlled by the server configuration.</span>':""}
    </div>
    ${e.endpoint?`<label for="mcp-endpoint" class="block text-sm font-medium text-vs-text-secondary mb-1">Studio MCP endpoint</label>
      <div class="flex gap-2 mb-2"><input id="mcp-endpoint" type="text" readonly class="vs-input min-w-0" value="${X(e.endpoint)}" spellcheck="false">
        <button type="button" id="mcp-copy-endpoint" class="vs-btn vs-btn-secondary vs-btn-sm shrink-0">Copy URL</button></div>
      <p class="text-xs text-vs-text-tertiary mb-4">Use remote HTTP with a bearer credential. Enter the credential in your client\u2019s secret settings. Keep it out of shared configuration.</p>`:""}
    ${e.demo?"":`<p class="text-xs text-vs-text-tertiary mb-4">${((d=e.qualification)==null?void 0:d.status)==="qualified"?`Client compatibility qualified for ${n(e.qualification.product_version||"this release")}.`:"No qualified client run is recorded for this release. Setup below follows the client\u2019s documented method."}</p>`}
    <div id="mcp-feedback" class="text-sm text-vs-text-secondary mb-4" role="status" aria-live="polite"></div>
    <form id="mcp-create" class="flex flex-col gap-4">
      <fieldset><legend class="text-sm font-medium text-vs-text-secondary mb-2">Choose your AI tool</legend>
        <div class="flex flex-wrap gap-4">${Object.entries(Pn).map(([u,p])=>`<label class="flex items-center gap-2 text-sm text-vs-text-secondary"><input type="radio" name="client" value="${u}" ${u==="codex"?"checked":""}>${p}</label>`).join("")}</div></fieldset>
      <details id="mcp-connection-options"><summary class="text-sm text-vs-text-secondary cursor-pointer">Connection name, account, and expiry</summary>
      <div class="mt-3 mb-3"><label for="mcp-label" class="block text-sm font-medium text-vs-text-secondary mb-1">Connection name</label>
        <input id="mcp-label" name="label" class="vs-input" maxlength="100" value="${X(Ko("codex",e.site_name))}" autocomplete="off"></div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label for="mcp-account" class="block text-sm font-medium text-vs-text-secondary mb-1">Account</label>
          <select id="mcp-account" name="user_id" class="vs-input">${a}</select></div>
        <div><label for="mcp-expiry" class="block text-sm font-medium text-vs-text-secondary mb-1">Expires after</label>
          <select id="mcp-expiry" name="expiry_days" class="vs-input"><option value="7">7 days</option><option value="30" selected>30 days</option><option value="90">90 days</option></select></div>
      </div>
      </details>
      <fieldset class="min-w-0"><legend class="text-sm font-medium text-vs-text-secondary mb-2">Access</legend>
        <div class="flex flex-col gap-3">${Object.entries(bf).map(([u,p])=>`
          <label class="flex items-start gap-3 cursor-pointer"><input type="radio" name="preset" value="${u}" ${u==="edit"?"checked":""} class="mt-1">
            <span><span class="block text-sm font-medium text-vs-text-primary">${u==="read"?"Read the site":u==="edit"?"Edit drafts":"Edit and publish"}</span>
              <span class="block text-xs text-vs-text-tertiary mt-1">${p}</span></span></label>`).join("")}</div>
      </fieldset>
      <p class="text-xs text-vs-text-tertiary">Draft editing allows trusted PHP code. Grant it only to a tool and account you trust with your server.</p>
      <label class="flex items-start gap-3 cursor-pointer"><input id="mcp-live-restore" name="live_restore" type="checkbox" class="mt-1">
        <span class="text-sm text-vs-text-secondary">Also allow restoring the live website
          <span class="block text-xs text-vs-text-tertiary mt-1">Owner accounts only. This can replace the published version while preserving the draft.</span></span></label>
      <details><summary class="text-sm text-vs-text-secondary cursor-pointer">Additional access</summary>
        <p class="text-xs text-vs-text-tertiary mt-2 mb-3">Choose only what this connection needs. Administrative approval still happens separately in Studio.</p>
        <div class="flex flex-col gap-3">${Object.entries(e.access_groups||{}).map(([u,p])=>`
          <label class="flex items-start gap-3 cursor-pointer"><input type="checkbox" name="access_groups" value="${X(u)}" class="mt-1">
            <span class="text-sm text-vs-text-secondary">${n(p.label)}
              <span class="block text-xs text-vs-text-tertiary mt-1">${n(p.description)}</span></span></label>`).join("")}</div>
      </details>
      <div><button type="submit" class="vs-btn vs-btn-primary vs-btn-sm" ${e.demo||!e.endpoint||!e.workspace_ready?"disabled":""}>Create credential</button></div>
    </form>
    <div id="mcp-secret" class="hidden mt-4" role="region" aria-label="New connection credential">
      <p class="text-sm font-medium text-vs-text-primary">Save this credential now</p>
      <p class="text-xs text-vs-text-tertiary mt-1 mb-2">It is shown once. Anyone with this credential has the access you selected.</p>
      <label class="sr-only" for="mcp-secret-value">New credential</label>
      <div class="flex gap-2"><input id="mcp-secret-value" type="password" readonly autocomplete="off" class="vs-input min-w-0" spellcheck="false">
        <button id="mcp-copy-secret" type="button" class="vs-btn vs-btn-secondary vs-btn-sm shrink-0">Copy credential</button></div>
      <div class="flex items-center gap-4 mt-2"><label class="text-xs text-vs-text-secondary"><input id="mcp-show-secret" type="checkbox"> Show credential</label>
        <button id="mcp-dismiss-secret" type="button" class="vs-btn vs-btn-ghost vs-btn-sm">I\u2019ve saved it</button></div>
    </div>
    <section id="mcp-setup" class="mt-6" aria-label="Client setup">
      <h3 class="text-sm font-medium text-vs-text-primary">Add this website to your AI tool</h3>
      <p id="mcp-setup-instructions" class="text-xs text-vs-text-secondary mt-2">${n(fi("codex",e.endpoint).instructions)}</p>
      <label for="mcp-config" class="block text-xs text-vs-text-secondary mt-3 mb-1">Client configuration</label>
      <textarea id="mcp-config" readonly rows="6" class="vs-input w-full font-mono text-xs" spellcheck="false">${n(fi("codex",e.endpoint).snippet)}</textarea>
      <div class="flex flex-wrap items-center gap-3 mt-2"><button id="mcp-copy-config" type="button" class="vs-btn vs-btn-secondary vs-btn-sm" ${e.endpoint?"":"disabled"}>Copy configuration</button>
        <a id="mcp-setup-docs" href="https://developers.openai.com/codex/mcp" target="_blank" rel="noopener noreferrer" class="text-xs text-vs-text-secondary underline">Official setup guide</a></div>
      <p class="text-xs text-vs-text-tertiary mt-2">Requires Streamable HTTP with bearer authentication. Copying configuration does not confirm a connection. Open your client, then choose Check result.</p>
      <details class="mt-3"><summary class="text-xs text-vs-text-secondary cursor-pointer">Set the credential without putting it in shell history</summary>
        <p class="text-xs text-vs-text-tertiary mt-2">Use your secret manager to supply VOXELSITE_MCP_TOKEN, or run this in Bash or Zsh, paste the credential at the hidden prompt, and start your client from the same terminal. Never paste the credential into chat.</p>
        <pre class="text-xs whitespace-pre-wrap break-words mt-2">printf 'Credential: '; IFS= read -r -s VOXELSITE_MCP_TOKEN; printf '\\n'; export VOXELSITE_MCP_TOKEN</pre></details>
    </section>
    <section class="mt-6" aria-label="First useful task"><h3 class="text-sm font-medium text-vs-text-primary">Try your first task</h3>
      <p id="mcp-first-task" class="text-sm text-vs-text-secondary mt-2">${el}</p>
      <button id="mcp-copy-task" type="button" class="vs-btn vs-btn-secondary vs-btn-sm mt-2">Copy first task</button></section>
    <div class="mt-6"><h3 class="text-sm font-medium text-vs-text-primary">Your connections</h3>
      ${r?`<ul>${r}</ul>`:'<p class="text-sm text-vs-text-tertiary mt-2">Create a credential, then add this website in your AI tool.</p>'}${c("mcp")}</div>
    ${(e.pending_secrets||[]).length?`<section class="mt-6" aria-label="Credentials ready to save">
      <h3 class="text-sm font-medium text-vs-text-primary">Credentials ready to save</h3>
      <p class="text-xs text-vs-text-tertiary mt-2">These were created from requests you approved. Claim and save each credential once within 15 minutes. If a response is lost, revoke that credential and create a replacement.</p>
      <ul>${e.pending_secrets.map(u=>`<li class="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-vs-border-subtle">
        <span class="text-sm text-vs-text-secondary break-words">${n(u.label)} \xB7 ${u.audience==="rest"?"REST API":"Studio MCP"}</span>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-mcp-reveal="${X(u.plan_id)}">Claim credential</button>
      </li>`).join("")}</ul></section>`:""}
    ${l.length?`<section class="mt-6" aria-labelledby="rest-migration-heading"><h3 id="rest-migration-heading" class="text-sm font-medium text-vs-text-primary">Connect existing REST keys to an account</h3>
      <p class="text-xs text-vs-text-tertiary mt-2">These REST keys could not be connected automatically. Choose an account before they can read, edit or publish. Their API audience and granted scopes stay the same.</p>
      ${l.map(u=>`<div class="flex flex-wrap items-center gap-2 mt-3"><span class="text-sm text-vs-text-secondary">${n(u.label)}</span>
        <label class="sr-only" for="mcp-rest-${Number(u.id)}">Account for ${n(u.label)}</label>
        <select class="vs-input" id="mcp-rest-${Number(u.id)}">${a}</select>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-mcp-bind="${Number(u.id)}">Connect account</button></div>`).join("")}</section>`:""}
    ${c("rest")}
    ${(e.approvals||[]).length?`<section class="mt-6" aria-label="Administrative approvals">
      <h3 class="text-sm font-medium text-vs-text-primary">Requests for your approval</h3>
      <p class="text-xs text-vs-text-tertiary mt-2">Review the exact effects below. Approval lasts five minutes and applies only to this connection and operation. The connection must then apply it.</p>
      <ul class="mt-3">${e.approvals.map(u=>`<li class="py-4 border-b border-vs-border-subtle">
        <p class="text-sm font-medium text-vs-text-primary break-words">${n(u.review.summary)}</p>
        <p class="text-xs text-vs-text-tertiary mt-1">${n(u.requested_by.connection_name)} \xB7 ${u.status==="approved"?"Approved; waiting for application":"Awaiting your review"}</p>
        <ul class="list-disc pl-5 text-sm text-vs-text-secondary mt-2">${u.review.effects.map(p=>`<li>${n(p)}</li>`).join("")}</ul>
        <p class="text-xs text-vs-text-tertiary mt-2">Preserved: ${u.review.preserved.map(n).join(", ")}.</p>
        ${(u.review.files||[]).length?`<details class="text-xs text-vs-text-secondary mt-2"><summary class="cursor-pointer">Exact file changes (${u.review.files.length})</summary>
          <ul class="max-h-64 overflow-auto mt-2">${u.review.files.map(p=>`<li class="py-1 break-all">${n(p.effect)} \xB7 ${n(p.path)}
            <span class="block text-vs-text-ghost">${n(p.before_hash||"absent")} \u2192 ${n(p.after_hash||"absent")}</span></li>`).join("")}</ul></details>`:""}
        ${(u.review.tables||[]).length?`<p class="text-xs text-vs-text-secondary mt-2">Records to clear: ${u.review.tables.map(p=>`${n(p.name)} (${Number(p.rows)})`).join(", ")}.</p>`:""}
        ${u.review.final_boundary?`<p class="text-sm text-vs-text-secondary mt-2">${n(u.review.final_boundary)}</p>`:""}
        ${u.review.secret_fields.length?`<p class="text-xs text-vs-text-tertiary mt-2">Write-only fields: ${u.review.secret_fields.map(n).join(", ")}. Their values remain hidden.</p>`:""}
        <details class="text-xs text-vs-text-tertiary mt-2"><summary class="cursor-pointer">Review identity</summary>
          <p class="break-all mt-1">${n(u.operation_id)}<br>${n(u.digest)}</p></details>
        <div class="flex flex-wrap gap-2 mt-3">
          <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" data-mcp-approve="${X(u.plan_id)}" data-digest="${X(u.digest)}">Approve exact changes</button>
          <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-mcp-cancel="${X(u.plan_id)}" data-digest="${X(u.digest)}">Decline</button>
        </div></li>`).join("")}</ul></section>`:""}
  `}async function gi(e,{api:t,user:s,clipboard:n=navigator.clipboard,page:o={},client:a="codex",operation:i=we,pending:r=Ze}){var C,j;if(!e)return;if((s==null?void 0:s.role)!=="owner"){e.innerHTML='<h2 class="vs-settings-card-title">Connect your AI tool</h2><p class="vs-settings-card-subtitle">Ask the site owner to create a connection for your account.</p>';return}let l=new URLSearchParams(o).toString(),c;try{c=await t.get(`/settings/mcp${l?`?${l}`:""}`)}catch{c={ok:!1}}if(!e.isConnected)return;if(!c.ok){let R=e.querySelector("#mcp-feedback");if(R){R.textContent="Could not check the result. Last known states are still shown. Choose Check result to try again.",R.classList.add("text-vs-error");return}e.innerHTML='<h2 class="vs-settings-card-title">Connect your AI tool</h2><p class="text-sm text-vs-error" role="alert">Connections could not be loaded.</p><button id="mcp-load-retry" type="button" class="vs-btn vs-btn-secondary vs-btn-sm mt-3">Check result</button>',e.querySelector("#mcp-load-retry").addEventListener("click",()=>gi(e,{api:t,user:s,clipboard:n,page:o,client:a,operation:i,pending:r}));return}let d=c.data;e.innerHTML=xf(d,s.id,o);let u=!1,p=Object.hasOwn(Pn,a)?a:"codex",m=R=>gi(e,{api:t,user:s,clipboard:n,page:R||{},client:p,operation:i,pending:r});e.querySelectorAll("[data-mcp-page]").forEach(R=>R.addEventListener("click",()=>{if(g){f("Save the credential and choose \u201CI\u2019ve saved it\u201D before leaving this result.");return}let P=R.dataset.mcpPage;k({...o,[`${P}_offset`]:R.dataset.offset,[`${P}_version`]:d.pages[P].inventory_version})}));let f=(R,P=!1)=>{let O=e.querySelector("#mcp-feedback");O.textContent=R,O.classList.toggle("text-vs-error",P)},y=async(R,P)=>{try{await n.writeText(R),f(`${P} copied.`)}catch{f("Copy is unavailable. Select the field and copy it manually.",!0)}},g="",b=()=>{g="",e.querySelector("#mcp-secret-value").value="",e.querySelector("#mcp-secret").classList.add("hidden")},v=R=>{g=R.key;let P=e.querySelector("#mcp-secret-value");P.value=g,P.type="password",e.querySelector("#mcp-show-secret").checked=!1,e.querySelector("#mcp-secret").classList.remove("hidden"),e.querySelector("#mcp-create").querySelector('[type="submit"]').disabled=!0,P.focus()},w=async(R,P,O,U=!0)=>{var ee,pe;if(d.demo)return f("Demo mode \u2014 changing connections is disabled."),null;if(u)return null;if(g)return f("Save the credential and choose \u201CI\u2019ve saved it\u201D before changing connection access."),null;u=!0,R.disabled=!0;try{let be=await P();return be.ok?(U&&(await m(),(pe=e.querySelector(R.id==="mcp-toggle"?"#mcp-toggle":"#mcp-check-result"))==null||pe.focus()),f(O),be.data):(f(((ee=be.error)==null?void 0:ee.message)||"The connection could not be updated.",!0),null)}catch{return f("The request could not finish. Reload Settings to check its result.",!0),null}finally{u=!1,R.isConnected&&(R.disabled=!1)}};(C=e.querySelector("#mcp-toggle"))==null||C.addEventListener("click",R=>w(R.currentTarget,()=>i("/settings/mcp",r("/settings/mcp")||{enabled:!d.enabled,version:d.version}),"Connection access updated.")),(j=e.querySelector("#mcp-copy-endpoint"))==null||j.addEventListener("click",()=>y(d.endpoint,"Endpoint"));let k=async(R=o)=>{var P;if(!u){if(g){f("Save the credential and choose \u201CI\u2019ve saved it\u201D before checking the result.");return}u=!0;try{await m(R),(P=e.querySelector("#mcp-check-result"))==null||P.focus()}finally{u=!1}}};e.querySelector("#mcp-check-result").addEventListener("click",()=>k());let $=()=>{let R=fi(p,d.endpoint);e.querySelector("#mcp-config").value=R.snippet,e.querySelector("#mcp-setup-instructions").textContent=R.instructions;let P=e.querySelector("#mcp-setup-docs");P.href=R.url||"#mcp-setup",P.classList.toggle("hidden",!R.url),e.querySelectorAll('[name="client"]').forEach(O=>{O.checked=O.value===p})},x=Ko("codex",d.site_name),E=R=>{let P=e.querySelector("#mcp-label");(!P.value.trim()||P.value===x)&&(P.value=Ko(R,d.site_name)),x=Ko(R,d.site_name),p=R,$()};e.querySelectorAll('[name="client"]').forEach(R=>R.addEventListener("change",()=>{R.checked&&E(R.value)})),E(p),e.querySelector("#mcp-copy-config").addEventListener("click",()=>y(fi(p,d.endpoint).snippet,"Configuration")),e.querySelector("#mcp-copy-task").addEventListener("click",()=>y(el,"First task")),e.querySelectorAll("[data-mcp-next]").forEach(R=>R.addEventListener("click",()=>{let P=S(R.dataset.connection);switch(R.dataset.mcpNext){case"setup":E(Pc(P==null?void 0:P.client_name)),e.querySelector("#mcp-config").focus();break;case"replace":E(Pc(P==null?void 0:P.client_name)),e.querySelector("#mcp-create").querySelector('[type="submit"]').focus();break;case"account":e.querySelector("#mcp-connection-options").open=!0,e.querySelector("#mcp-account").focus();break;case"enable":return e.querySelector("#mcp-toggle").click();case"permissions":{let O=e.querySelector(`#mcp-permissions-${Number(R.dataset.connection)}`);O.open=!0,O.querySelector("summary").focus();break}case"task":return y(el,"First task");default:return k()}}));function S(R){return(d.connections||[]).find(P=>String(P.id)===R)}e.querySelector("#mcp-copy-secret").addEventListener("click",()=>{g&&y(g,"Credential")}),e.querySelector("#mcp-show-secret").addEventListener("change",R=>{e.querySelector("#mcp-secret-value").type=R.target.checked?"text":"password"}),e.querySelector("#mcp-dismiss-secret").addEventListener("click",async()=>{var R;b(),await m(),(R=e.querySelector("#mcp-check-result"))==null||R.focus()});let _=()=>{var O;let R=(O=d.accounts.find(U=>Number(U.id)===Number(e.querySelector("#mcp-account").value)))==null?void 0:O.role,P=e.querySelector("#mcp-live-restore");P.disabled=R!=="owner",P.disabled&&(P.checked=!1),e.querySelectorAll('[name="preset"]').forEach(U=>{U.disabled=R==="viewer"&&U.value!=="read"}),e.querySelectorAll('[name="access_groups"]').forEach(U=>{var ee,pe;U.disabled=!(((pe=(ee=d.access_groups)==null?void 0:ee[U.value])==null?void 0:pe.roles)||[]).includes(R),U.disabled&&(U.checked=!1)}),R==="viewer"&&(e.querySelector('[name="preset"][value="read"]').checked=!0)};e.querySelector("#mcp-account").addEventListener("change",_),_();let q=!1,G=!1,H="/settings/mcp/connections",Y=e.querySelector("#mcp-create"),K=Y.querySelector('[type="submit"]'),J=()=>e.isConnected&&e.querySelector("#mcp-create")===Y;r(H)&&(K.textContent="Retry creation",f("A creation result is still unknown. Retry creation to check the same request before starting another."));let I=async(R,P=null)=>{var O;P&&(P.disabled=!0);try{let U=await t.post(`/settings/mcp/approvals/${encodeURIComponent(R)}/reveal`,{});if(!J())return;if(!U.ok||typeof((O=U.data)==null?void 0:O.key)!="string"||!U.data.key){f("The credential cannot be shown again. Check result, revoke that credential, and create a replacement.",!0),K.disabled=!0,e.querySelector("#mcp-check-result").focus();return}v(U.data),f("Save this credential once, then follow the client setup below. Waiting for an authenticated request."),P&&(P.textContent="Revealed")}catch{if(!J())return;f("The credential response was not received. Check result before retrying. If it is no longer ready to save, revoke it and create a replacement.",!0),K.disabled=!0,e.querySelector("#mcp-check-result").focus()}};Y.addEventListener("submit",async R=>{var be,Fe;if(R.preventDefault(),d.demo){f("Demo mode \u2014 creating credentials is disabled.");return}let P=R.currentTarget;if(u||q||G||g||!d.endpoint||!d.workspace_ready)return;let O=r(H);if(!O&&!P.reportValidity())return;q=!0,u=!0,K.disabled=!0,b();let U=new FormData(P),ee=O||{user_id:Number(U.get("user_id")),preset:U.get("preset"),label:(U.get("label")||"").trim()||Ko(p,d.site_name),client_name:Pn[p],expiry_days:Number(U.get("expiry_days")),live_restore:U.get("live_restore")==="on",access_groups:U.getAll("access_groups")},pe=!1;try{let st=await i(H,ee);if(!J())return;if(!st.ok){f(((be=st.error)==null?void 0:be.message)||"Creation could not finish. Retry the same request to check its result.",!0);return}if(pe=!0,G=!0,!((Fe=st.data)!=null&&Fe.plan_id)){f("Creation was acknowledged. Check result to find the credential ready to save.",!0);return}await I(st.data.plan_id)}catch{J()&&f("The creation result was not received. Retry creation to check the same request; do not create a second credential.",!0)}finally{q=!1,u=!1,J()&&(K.disabled=pe,!pe&&r(H)&&(K.textContent="Retry creation"))}}),e.querySelectorAll("[data-mcp-reveal]").forEach(R=>R.addEventListener("click",async()=>{if(d.demo){f("Demo mode \u2014 no real credential exists.");return}if(!(R.disabled||u||q||g)){u=!0,b();try{await I(R.dataset.mcpReveal,R)}finally{u=!1}}})),e.querySelectorAll("[data-mcp-revoke]").forEach(R=>R.addEventListener("click",()=>w(R,()=>{var O;let P=`/settings/mcp/connections/${R.dataset.mcpRevoke}`;return i(P,r(P,"delete")||{version:(O=d.connections.find(U=>String(U.id)===R.dataset.mcpRevoke))==null?void 0:O.version},"delete")},"Connection revoked.")));for(let R of["approve","cancel"])e.querySelectorAll(`[data-mcp-${R}]`).forEach(P=>P.addEventListener("click",()=>w(P,()=>t.post(`/settings/mcp/approvals/${P.dataset[R==="approve"?"mcpApprove":"mcpCancel"]}/${R}`,{digest:P.dataset.digest}),R==="approve"?"Exact changes approved for five minutes.":"Request declined.")));e.querySelectorAll("[data-mcp-bind]").forEach(R=>R.addEventListener("click",()=>w(R,()=>{var P;return i("/settings/mcp/rest-bind",r("/settings/mcp/rest-bind")||{credential_id:Number(R.dataset.mcpBind),version:(P=d.rest_connections.find(O=>String(O.id)===R.dataset.mcpBind))==null?void 0:P.version,user_id:Number(e.querySelector(`#mcp-rest-${R.dataset.mcpBind}`).value)})},"REST account connected.")))}function wf(e,t,s=globalThis.sessionStorage){let n=Wt(`vs_owner_recovery:${t}`),o={};try{o=JSON.parse(s.getItem(n)||"{}")}catch{}let a=()=>{try{s.setItem(n,JSON.stringify(o))}catch{}};return{pending:()=>({...o}),async review(i){let r=await e.post(`/settings/recovery/${encodeURIComponent(i)}/review`,{});return r.ok&&(o[i]=r.data,a()),r},async restore(i){let r=o[i];if(!r)return{ok:!1,error:{message:"Review the affected state before restoring it."}};let l=await e.post(`/settings/recovery/${encodeURIComponent(i)}/restore`,{review_id:r.review_id,digest:r.digest});return l.ok&&["failed_restored","succeeded"].includes(l.data.status)&&(delete o[i],a()),l}}}function kf(e,t={}){let s=new Map(e.map(n=>[n.recovery_id,n]));for(let[n,o]of Object.entries(t))s.has(n)||s.set(n,o);return`<h2 class="vs-settings-card-title">Interrupted changes</h2>
    <p class="vs-settings-card-subtitle">Review changes that stopped before completion. Restore their original affected files even when the requesting connection has been revoked.</p>
    <div id="recovery-feedback" class="text-sm text-vs-text-secondary mb-3" role="status" aria-live="polite" tabindex="-1"></div>
    ${s.size?`<ul>${[...s.values()].map(n=>{let o=n.recovery_id,a=t[o],i=n.original_actor||{},r=(a||n).action==="acknowledge_delivery";return`<li class="py-4 border-b border-vs-border-subtle">
        <p class="text-sm font-medium text-vs-text-primary break-words">${X(n.kind)}</p>
        <p class="text-xs text-vs-text-tertiary mt-1 break-words">${X(i.client_name||`Account ${i.user_id}`)} \xB7 ${X(n.operation_id)}</p>
        ${n.diagnostic?`<p class="text-sm text-vs-error mt-2">${X(n.diagnostic)}</p>`:""}
        ${a?`<div class="mt-3">
          <p class="text-sm text-vs-text-secondary">${r?"Acknowledge the retained email outcome. This does not send again or confirm delivery.":"Restore the exact original files below. This will not resume the interrupted request."}</p>
          ${a.delivery_intent?`<p class="text-sm text-vs-text-secondary mt-2">${X(a.delivery_intent.recipient)} \xB7 ${X(a.delivery_intent.delivery_status)}</p>`:""}
          <details class="text-xs text-vs-text-secondary mt-2" open><summary class="cursor-pointer">Affected paths (${a.paths.length})</summary>
            ${a.paths.length?`<ul class="max-h-64 overflow-auto mt-2">${a.paths.map(l=>`<li class="py-2 break-all">
              ${X(l.domain)}/${X(l.path)} \xB7 ${X(l.state)}
              <span class="block text-vs-text-tertiary">Current: ${X(l.current_hash||"absent")}</span>
              <span class="block text-vs-text-tertiary">Restore: ${X(l.before_hash||"absent")}</span>
            </li>`).join("")}</ul>`:'<p class="mt-2">No website files are replaced. Only the retained operation or private capture state is resolved.</p>'}
          </details>
          <button type="button" class="vs-btn vs-btn-primary vs-btn-sm mt-3" data-recovery-restore="${X(o)}">${r?"Acknowledge email outcome":"Restore original state"}</button>
        </div>`:""}
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm mt-3" data-recovery-review="${X(o)}" ${n.eligible?"":"disabled"}>${a?"Review current state again":"Review recovery"}</button>
      </li>`}).join("")}</ul>`:'<p class="text-sm text-vs-text-secondary">No retained changes need recovery.</p>'}`}async function tl(e,{api:t,user:s,client:n=null}){var i;if(!e)return!1;if((s==null?void 0:s.role)!=="owner")return e.hidden=!0,!1;n||(n=wf(t,s.id));let o=await t.get("/settings/recovery");if(!e.isConnected)return!1;if(!o.ok)return e.innerHTML=`<h2 class="vs-settings-card-title">Interrupted changes</h2>
      <div id="recovery-feedback" class="text-sm text-vs-text-secondary mb-3" role="status" aria-live="polite" tabindex="-1"></div>
      <p class="text-sm text-vs-error" role="alert">${X(((i=o.error)==null?void 0:i.message)||"Recovery could not be loaded.")} Reload Settings to refresh the recovery list.</p>`,!1;e.innerHTML=kf(o.data.items,n.pending());let a=(r,l=!1)=>{let c=e.querySelector("#recovery-feedback");!e.isConnected||!c||(c.textContent=r,c.classList.toggle("text-vs-error",l))};for(let r of e.querySelectorAll("[data-recovery-review], [data-recovery-restore]"))r.addEventListener("click",async()=>{var c,d,u,p,m,f;if((d=(c=globalThis.window)==null?void 0:c.demoGuard)!=null&&d.call(c))return;let l=document.activeElement;r.disabled=!0;try{let y=r.dataset.recoveryReview||r.dataset.recoveryRestore,g=r.dataset.recoveryReview?await n.review(y):await n.restore(y);if(!g.ok){a(((u=g.error)==null?void 0:u.message)||"The request could not finish. Retry the same review to check its result.",!0);return}let b=await tl(e,{api:t,user:s,client:n});if(!e.isConnected)return;let v=!document.activeElement||document.activeElement===document.body||document.activeElement===l;if(r.dataset.recoveryRestore){let w=["failed_restored","succeeded"].includes(g.data.status);a(g.data.acknowledged?"Email outcome acknowledged. No message was resent.":w?"Original affected state restored. The interrupted request will not resume.":"Recovery still needs attention. Conflicting files were preserved; review the current state again.",!w),v&&((p=e.querySelector("#recovery-feedback"))==null||p.focus())}else v&&(b?(m=[...e.querySelectorAll("[data-recovery-restore]")].find(w=>w.dataset.recoveryRestore===y))==null||m.focus():(a("Recovery review saved. Reload Settings to continue from this review."),(f=e.querySelector("#recovery-feedback"))==null||f.focus()))}catch{a("The response was lost. Retry this retained review to check its result.",!0)}finally{r.isConnected&&(r.disabled=!1)}});return!0}async function Dc(e,t,s,n){var r;let o=`vs_reset_review:${e}`,a;try{a=JSON.parse(s.getItem(o)||"null")}catch{}if(a!=null&&a.plan_id)return t.get(`/site/reset?plan_id=${encodeURIComponent(a.plan_id)}`);if(!a){let l=await t.get("/site/reset");if(!l.ok)return l;if(n()!==e)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Open the review again."}};a={operation_id:`reset_${crypto.randomUUID().replaceAll("-","")}`,base_draft_version:l.data.draft_version};try{s.setItem(o,JSON.stringify(a))}catch{}}let i=await t.post("/site/reset/prepare",a);if(i.ok)try{s.setItem(o,JSON.stringify({plan_id:i.data.plan_id}))}catch{}else if(["content_conflict","review_expired","invalid_schema"].includes((r=i.error)==null?void 0:r.code))try{s.removeItem(o)}catch{}return i}async function qc(e,t,s){var r,l,c;let n={plan_id:e.plan_id,digest:e.digest,confirm:"RESET"},o=await t("/site/reset",n);if(!o.ok&&((r=o.error)==null?void 0:r.code)==="network_error"&&(o=await s(`/site/reset?operation_id=${encodeURIComponent(e.operation_id)}`)),!o.ok)return o;let a=o.data,i=0;for(;["prepared","applying"].includes(a.status);){if(a.kind!=="site.reset"||a.operation_id!==e.operation_id||++i>100)return{ok:!1,error:{code:"recovery_required",message:"Inspect the retained reset operation in Connections before continuing."}};let d=a.checkpoint;if(o=await t("/site/reset/continue",{operation_id:a.operation_id,checkpoint:d}),!o.ok&&["network_error","content_conflict"].includes((l=o.error)==null?void 0:l.code)&&(o=await s(`/site/reset?operation_id=${encodeURIComponent(e.operation_id)}`)),!o.ok)return o;if(a=o.data,a.status==="applying"&&a.checkpoint<=d)return{ok:!1,data:a,error:{code:"site_busy",message:"The reset worker is still active. Retry to read its retained result."}}}return a.status!=="succeeded"?{ok:!1,data:a,error:((c=a.result)==null?void 0:c.error)||{code:"recovery_required",message:"The reset needs review in Connections."}}:{ok:!0,data:a}}function Nc({api:e,runtime:t,ownerId:s,currentOwner:n,storage:o=globalThis.sessionStorage,crypto:a=globalThis.crypto}){let i=Wt(`vs-reviewed-update:${s}`),r={},l=!1;try{r=JSON.parse((o==null?void 0:o.getItem(i))||"{}")}catch{}let c=()=>{if(n()!==s)throw new Error("The Studio account changed. Reopen Updates from the current account.")},d=()=>{c(),o==null||o.setItem(i,JSON.stringify(r))},u=async(b,v,w=!1)=>{var $,x;c();let k=await(w?t(v):e.post(b,v));if(c(),!(k!=null&&k.ok)){let E=new Error((($=k==null?void 0:k.error)==null?void 0:$.message)||"The update request was not acknowledged. Retry the same step.");throw E.code=(x=k==null?void 0:k.error)==null?void 0:x.code,E}return k.data},p=async b=>{if(c(),l)throw new Error("Wait for the current update request.");l=!0;try{return await b()}finally{l=!1}},m=()=>{if(!(a!=null&&a.randomUUID))throw new Error("Secure request identities are unavailable in this browser.");return a.randomUUID()},f=b=>{if(r.source&&JSON.stringify(r.source)!==JSON.stringify(b))throw new Error("Finish the retained update or clear its completed review before selecting another package.");r.source||(r={source:b,request_id:m(),operation_id:m()},d())},y=async b=>{if(!(a!=null&&a.subtle))throw new Error("This browser cannot verify update upload hashes.");return[...new Uint8Array(await a.subtle.digest("SHA-256",b))].map(v=>v.toString(16).padStart(2,"0")).join("")},g=b=>{let v="";for(let w=0;w<b.length;w+=8192)v+=String.fromCharCode(...b.subarray(w,w+8192));return btoa(v)};return{state:()=>(c(),structuredClone(r)),stageLocal:b=>p(async()=>(f({kind:"local",filename:b}),r.package=await u("/update/apply-local",{request_id:r.request_id,filename:b}),d(),r.package)),stageGit:()=>p(async()=>(f({kind:"git"}),r.package=await u("/update/git-update",{request_id:r.request_id}),d(),r.package)),stageFile:b=>p(async()=>{if(b.size<1||b.size>134217728||!/^[A-Za-z0-9][A-Za-z0-9_.-]{0,119}\.zip$/.test(b.name))throw new Error("Choose a ZIP package with a simple filename, up to 128 MiB.");let v=new Uint8Array(await b.arrayBuffer());c();let w=await y(v);c(),f({kind:"upload",filename:b.name,bytes:v.length,sha256:w}),r.package=await u("/update/package-begin",{request_id:r.request_id,filename:b.name,bytes:v.length,sha256:w}),d();for(let k=r.package.received_bytes;k<v.length;){let $=v.subarray(k,Math.min(k+262144,v.length)),x={package_id:r.package.package_id,request_id:`${r.request_id}_${k}`,offset:k,data_base64:g($),sha256:await y($)};if(r.package=await u("/update/package-chunk",x),d(),r.package.received_bytes<=k)throw new Error("The server did not acknowledge this upload chunk.");k=r.package.received_bytes}return r.package}),validate:()=>p(async()=>(r.package=await u("/update/package-finish",{package_id:r.package.package_id,expected_index:r.package.next_index}),d(),r.package)),review:()=>p(async()=>(r.review=await u("/update/prepare",{package_id:r.package.package_id,operation_id:r.operation_id}),d(),r.review)),approve:()=>p(async()=>{let b={plan_id:r.review.plan_id,digest:r.review.digest};if(r.activationRequested)try{return r.operation=await u(null,{action:"status",operation_id:r.operation_id},!0),d(),r.operation}catch{c()}return r.approved||(r.review=await u("/update/approve",b),r.approved=!0,d()),r.activationRequested=!0,d(),r.operation=await u("/update/apply",b),d(),r.operation}),status:()=>p(async()=>(r.operation=await u(null,{action:"status",operation_id:r.operation_id},!0),d(),r.operation)),continue:()=>p(async()=>(r.operation=await u(null,{action:"continue",operation_id:r.operation_id,checkpoint:r.operation.checkpoint},!0),d(),r.operation)),clear:()=>{var b;if(c(),r.activationRequested&&!["succeeded","failed_restored","expired","cancelled"].includes((b=r.operation)==null?void 0:b.status))throw new Error("Read and finish or recover the retained operation before clearing it.");r={},o==null||o.removeItem(i)}}}async function Oc(){var m,f,y;let e=document.getElementById("vs-update-zone");if(!e)return;let t=(m=B.get("user"))==null?void 0:m.id;if(((f=B.get("user"))==null?void 0:f.role)!=="owner"){e.textContent="A current owner account is required to review system updates.";return}let s=document.createElement("div");s.className="mt-4 min-w-0 break-words",s.setAttribute("aria-live","polite"),s.tabIndex=-1,e.after(s);let n=Ce("update-runtime.php"),o=Nc({api:W,ownerId:t,currentOwner:()=>{var g;return(g=B.get("user"))==null?void 0:g.id},runtime:async g=>(await fetch(n,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-VS-Token":B.get("sessionToken")||""},body:JSON.stringify(g)})).json()}),a=(g,b)=>`<button type="button" class="vs-btn vs-btn-primary vs-btn-sm" data-update-action="${g}">${b}</button>`,i=(g="")=>{var w,k,$;if(((w=B.get("user"))==null?void 0:w.id)!==t){s.replaceChildren();return}let b=o.state(),v="";if(b.operation){let x=b.operation;v=`<p><strong>${h(x.status==="succeeded"?`Updated to v${x.result.to_version}`:`Update: ${x.status.replaceAll("_"," ")}`)}</strong></p><p class="text-sm">Operation ${h(x.operation_id)} \xB7 checkpoint ${x.checkpoint}</p>`,x.status==="applying"||x.status==="prepared"?v+=a("continue","Continue update")+" "+a("status","Refresh status"):(x.status==="succeeded"||x.status==="failed_restored")&&(v+=a("reload","Reload Studio")),x.status==="recovery_required"&&(v+=`<p>${h((($=(k=x.result)==null?void 0:k.error)==null?void 0:$.message)||"The retained update needs owner recovery.")}</p><a class="vs-btn vs-btn-ghost vs-btn-sm" href="${h(n)}">Open update recovery</a>`)}else if(b.activationRequested)v="<p>The activation response was not acknowledged. Read its retained status before another step.</p>"+a("approve","Check activation");else if(b.review){let x=b.review.review;v=`<p><strong>${h(x.summary)}</strong></p><ul>${x.effects.map(E=>`<li>${h(E)}</li>`).join("")}</ul><p class="text-sm">${h(x.final_boundary)}</p><details class="my-3"><summary>Review exact affected files (${x.files.length})</summary><div class="max-h-64 overflow-auto"><table><thead><tr><th>File</th><th>Before \u2192 after</th></tr></thead><tbody>${x.files.map(E=>`<tr><td>${h(E.path)}</td><td><code>${h(E.before_hash||"absent")} \u2192 ${h(E.after_hash||"absent")}</code></td></tr>`).join("")}</tbody></table></div></details><p class="text-xs break-all">Review digest: ${h(b.review.digest)}</p>${a("approve",b.approved?"Start approved update":"Approve and start update")}`}else if(b.package){let x=b.package;v=`<p><strong>${h(x.filename)}</strong> \xB7 ${h(x.status)}</p><p class="text-sm">${x.next_index} of ${x.total_files||"?"} files validated. Website and private data remain preserved.</p>`+(x.status==="staged"?a("review","Review exact update"):a("validate","Continue package validation"))}b.source&&!b.activationRequested&&(v+=" "+a("clear","Choose another package")),s.innerHTML=(g?`<p role="alert" class="text-vs-error">${h(g)}</p>`:"")+v},r=async g=>{var w,k;if((w=window.demoGuard)!=null&&w.call(window))return;let b=document.activeElement,v=(k=b==null?void 0:b.dataset)==null?void 0:k.updateAction;s.querySelectorAll("button").forEach($=>{$.disabled=!0});try{await g(),i()}catch($){i($.message||"The update request was not acknowledged.")}if(s.isConnected&&(!document.activeElement||document.activeElement===document.body||document.activeElement===b)){let $=[...s.querySelectorAll("button:not([disabled]),a[href]")];($.find(x=>x.dataset.updateAction===v)||$[0]||e).focus()}};s.addEventListener("click",g=>{var v;let b=(v=g.target.closest("[data-update-action]"))==null?void 0:v.dataset.updateAction;if(b){if(b==="reload"){location.reload();return}r(()=>o[b]())}});let l=document.getElementById("vs-update-file");e.tabIndex=0,e.setAttribute("role","button"),e.setAttribute("aria-label","Choose an update ZIP package"),e.addEventListener("keydown",g=>{var b;g.target===e&&(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),(b=window.demoGuard)!=null&&b.call(window)||l==null||l.click())}),e.addEventListener("click",g=>{var b;g.target.closest("button,a")||(b=window.demoGuard)!=null&&b.call(window)||l.click()}),l==null||l.addEventListener("change",()=>{var b;let g=(b=l.files)==null?void 0:b[0];l.value="",g&&r(()=>o.stageFile(g))}),e.addEventListener("dragover",g=>g.preventDefault()),e.addEventListener("drop",g=>{var v,w;g.preventDefault();let b=(w=(v=g.dataTransfer)==null?void 0:v.files)==null?void 0:w[0];b&&r(()=>o.stageFile(b))}),i();let[c,d]=await Promise.all([W.get("/update/inspect"),W.get("/update/dist-packages")]);if(((y=B.get("user"))==null?void 0:y.id)!==t)return;let u=document.getElementById("vs-git-update-card");u&&c.ok&&c.data.git_supported&&(u.innerHTML='<div class="vs-settings-card"><h2 class="vs-settings-card-title">Git updates</h2><p class="vs-settings-card-subtitle">Fetch and stage the exact upstream revision for review. Activation preserves website and private files.</p><button type="button" class="vs-btn vs-btn-primary vs-btn-sm">Prepare Git update</button></div>',u.querySelector("button").addEventListener("click",()=>r(()=>o.stageGit())));let p=document.getElementById("vs-dist-packages");p&&d.ok&&(p.innerHTML=d.data.packages.map(g=>`<div class="flex items-center justify-between gap-3 py-2"><span>${h(g.filename)} \xB7 v${h(g.version)}</span><button type="button" class="vs-btn vs-btn-primary vs-btn-sm" data-package="${h(g.filename)}">Prepare review</button></div>`).join("")+'<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-cleanup>Clean expired staging</button>',p.addEventListener("click",g=>{var v;let b=(v=g.target.closest("[data-package]"))==null?void 0:v.dataset.package;b&&r(()=>o.stageLocal(b)),g.target.closest("[data-cleanup]")&&r(async()=>{let w=await W.post("/update/cleanup",{});if(!w.ok)throw new Error(w.error.message)})})),c.ok&&!c.data.runtime_supported&&i(c.data.message)}var sl=Wt("vs_factory_completion_v1"),Os=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Hc=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),e=>e.toString(16).padStart(2,"0")).join(""),nl=e=>["succeeded","failed_restored"].includes(e);function $f({api:e,endpoint:t,storage:s=sessionStorage,request:n=fetch}){let o=()=>{try{return JSON.parse(s.getItem(sl)||"null")}catch{return null}},a=l=>(s.setItem(sl,JSON.stringify(l)),l),i=l=>{var c,d;if(!(l!=null&&l.ok)){let u=new Error(((c=l==null?void 0:l.error)==null?void 0:c.message)||"Cleanup has not been verified. Keep this receipt and retry status.");throw u.details=(d=l==null?void 0:l.error)==null?void 0:d.details,u}return l.data},r=async(l,c)=>{let d=o();if(!(d!=null&&d.plan_id)||!(d!=null&&d.token))throw new Error("Import the saved Studio completion receipt.");let u=await n(t+(l==="GET"?`?id=${encodeURIComponent(d.plan_id)}`:""),{method:l,cache:"no-store",credentials:"omit",headers:{"X-VS-Reset-Token":d.token,...l==="POST"?{"Content-Type":"application/json"}:{}},...l==="POST"?{body:JSON.stringify({id:d.plan_id,...c})}:{}}),p=i(await u.json());return a({...d,state:p}),p};return{read:o,importReceipt(l){if(!l||!/^factory_[a-f0-9]{32}$/.test(l.plan_id)||!/^[a-f0-9]{64}$/.test(l.token))throw new Error("Choose a valid completion receipt file.");return a({plan_id:l.plan_id,token:l.token})},async prepare(){var u,p,m;let l=o();if(l!=null&&l.started&&!nl((u=l.state)==null?void 0:u.status))throw new Error("An installation cleanup is already retained. Open its completion screen.");let c=(l==null?void 0:l.pending)||{operation_id:`factory-${Hc().slice(0,32)}`,base_draft_version:i(await e.get("/site/reset-install")).draft_version};a({pending:c});let d;try{d=i(await e.post("/site/reset-install/prepare",c))}catch(f){throw(p=f.details)!=null&&p.plan_id&&((m=f.details)!=null&&m.digest)&&a({pending:c,plan_id:f.details.plan_id,digest:f.details.digest}),f}return a({pending:c,plan_id:d.plan_id,digest:d.digest,plan:d}),d},async start(){var p;let l=o();if(!(l!=null&&l.plan_id)||!(l!=null&&l.digest))throw new Error("Prepare and read the exact installation review first.");let c=a({...l,token:l.token||Hc(),started:!0}),d=await e.post("/site/reset-install",{plan_id:c.plan_id,digest:c.digest,confirm:"RESET INSTALLATION",receipt_token:c.token});!(d!=null&&d.ok)&&["review_expired","invalid_schema","permission_denied","content_conflict","site_busy","not_found"].includes((p=d==null?void 0:d.error)==null?void 0:p.code)&&a({...c,started:!1});let u=i(d);return a({...c,state:u}),u},async discard(){let l=o();if(!(l!=null&&l.plan_id)||!l.digest||l.started)throw new Error("Only an unstarted review can be discarded here.");let c;for(let d=0;d<10;d++)if(c=i(await e.post("/site/reset-install/discard",{plan_id:l.plan_id,digest:l.digest})),c.complete){s.removeItem(sl);break}return c},status:()=>r("GET"),async advance(l="continue",c=10){let d=await r("GET");for(let u=0;u<c&&(!nl(d.status)||d.maintenance_active)&&!(d.status==="recovery_required"&&l!=="restore"||(d=await r("POST",{action:u===0?l:"continue",checkpoint:d.checkpoint}),d.error_code||d.status==="recovery_required"));u++);return d}}}function Ef(e){return`<p>${Os(e.review.summary)}</p><p>${Os(e.review.final_boundary)}</p>
    <details><summary>${e.review.files.length} exact file changes</summary><ul>${e.review.files.map(t=>`<li><code>${Os(t.path)}</code> \u2014 ${Os(t.effect)}<br><small>Before: ${Os(t.before_hash||"Reviewed by table digests / absent")}<br>After: ${Os(t.after_hash||"absent")}</small></li>`).join("")}</ul></details>
    <details><summary>${e.review.tables.length} database tables to remove</summary><ul>${e.review.tables.map(t=>`<li>${Os(t.name)} \u2014 ${t.rows} rows <code>${Os(t.sha256)}</code></li>`).join("")}</ul></details>
    <details><summary>Preserved</summary><ul>${e.review.preserved.map(t=>`<li>${Os(t)}</li>`).join("")}</ul></details>`}async function jc({api:e,completionUrl:t}){var u,p,m,f;let s=$f({api:e,endpoint:t}),n=s.read();if(n!=null&&n.started&&!nl((u=n.state)==null?void 0:u.status)){window.location.assign(t);return}(p=document.getElementById("reset-install-modal-overlay"))==null||p.remove();let o=document.activeElement,a=document.createElement("div");a.id="reset-install-modal-overlay",a.className="vs-modal-overlay is-visible",a.innerHTML=`<div class="vs-modal" role="dialog" aria-modal="true" aria-labelledby="factory-review-title" style="width:min(680px,calc(100vw - 32px));max-width:680px"><div class="vs-modal-header"><h2 class="vs-modal-title" id="factory-review-title">Review installation removal</h2></div>
    <div class="vs-modal-body" style="max-height:60vh;overflow:auto;overflow-wrap:anywhere"><p id="factory-review-message" role="status">Preparing the exact deletion and preservation sets\u2026</p><div id="factory-review"></div>
    <label class="vs-modal-confirm-label" for="factory-confirm">Type <code>RESET INSTALLATION</code> after reviewing the changes.</label>
    <input id="factory-confirm" class="vs-modal-confirm-input" autocomplete="off" spellcheck="false"></div>
    <div class="vs-modal-footer flex-wrap"><button class="vs-btn vs-btn-secondary" id="factory-close">Cancel</button>
    <button class="vs-btn vs-btn-danger" id="factory-start" disabled>Start reviewed cleanup</button></div></div>`,document.body.appendChild(a);let i=!1,r=()=>{if(i)return;i=!0;let y=!document.activeElement||document.activeElement===document.body||a.contains(document.activeElement);a.remove();let g=o!=null&&o.isConnected?o:o!=null&&o.id?document.getElementById(o.id):null;y&&(g!=null&&g.isConnected)&&g.focus()},l=a.querySelector("#factory-review-message"),c=a.querySelector("#factory-start"),d=a.querySelector("#factory-confirm");a.querySelector("#factory-close").onclick=r,a.querySelector("#factory-close").focus(),a.addEventListener("keydown",y=>{var g;if(y.key==="Escape"&&!((g=s.read())!=null&&g.started)&&(y.preventDefault(),r()),y.key==="Tab"){let b=[...a.querySelectorAll("button:not([disabled]),input:not([disabled]),summary")],v=b[0],w=b.at(-1);y.shiftKey&&document.activeElement===v?(y.preventDefault(),w==null||w.focus()):!y.shiftKey&&document.activeElement===w&&(y.preventDefault(),v==null||v.focus())}});try{let y=await s.prepare();a.querySelector("#factory-review").innerHTML=Ef(y),l.textContent=`Review expires ${new Date(y.expires_at*1e3).toLocaleTimeString()}.`,a.querySelector("#factory-close").textContent="Discard review",a.querySelector("#factory-close").onclick=async()=>{try{(await s.discard()).complete?r():l.textContent="More private staging remains. Select Discard review again to finish."}catch(g){l.textContent=g.message}},d.oninput=()=>{c.disabled=y.status!=="ready"||d.value!=="RESET INSTALLATION"},y.status==="expired"&&(l.textContent="This review expired. Discard it before preparing a new one."),c.onclick=async()=>{var g;c.disabled=!0,d.disabled=!0,l.textContent="Retaining the completion receipt and entering maintenance\u2026";try{await s.start(),window.location.assign(t)}catch(b){(g=s.read())!=null&&g.started?(l.textContent=`${b.message} The receipt is saved in this tab. Open completion to inspect the actual status.`,c.textContent="Open completion",c.disabled=!1,c.onclick=()=>window.location.assign(t)):l.textContent=`${b.message} Discard this unstarted review and prepare the current installation.`}}}catch(y){l.textContent=y.message,(m=s.read())!=null&&m.plan_id&&!((f=s.read())!=null&&f.started)&&(a.querySelector("#factory-close").textContent="Discard retained review",a.querySelector("#factory-close").onclick=async()=>{try{(await s.discard()).complete?r():l.textContent="Select Discard retained review again to finish private staging cleanup."}catch(g){l.textContent=g.message}})}}var Yo=0,xi={},bi={},yi=null,It=null,nn=null;async function Dn(e,t="/settings",s="put"){let n=Object.fromEntries(Object.entries(e).filter(([l,c])=>!(typeof c=="string"&&c.startsWith("\u2022\u2022")))),o=Object.keys(bi).filter(l=>bi[l].some(c=>Object.hasOwn(n,c))),a=Ze(t,s),i=(a==null?void 0:a.versions)||Object.fromEntries(o.map(l=>[l,xi[l]])),r=await we(t,{values:n,versions:i},s,{retainInput:!1,publicInput:{versions:i}});if(r.ok){let l=await W.get("/settings");l.ok&&(xi=l.data.versions,bi=l.data.group_keys)}return r}function Fc(e){return Object.fromEntries(Object.entries(e).filter(([t,s])=>t!=="test_recipient"&&!(t==="smtp_password"&&!s)).map(([t,s])=>["mail."+t.replace(/^smtp_/,"smtp.").replace(/^mailpit_/,"mailpit."),s]))}async function zc(e){var o;let s=Ze("/settings/logs","delete")||{files:e,inventory_version:It==null?void 0:It.inventory_version},n=await we("/settings/logs",s,"delete");return n.ok||T(((o=n.error)==null?void 0:o.message)||"Could not delete logs.","error"),n.ok&&(nn=null),n}function Kc(){return setTimeout(()=>as(),0),`
    <div>
      <div class="vs-page-header">
        <h1 class="vs-page-title">Settings</h1>
        <p class="vs-page-subtitle">AI configuration, site settings, and system info.</p>
      </div>

      <div id="settings-content">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading settings...</div>
      </div>
    </div>
  `}async function as(){var I,C,j,R,P,O,U,ee,pe,be,Fe,st,Ge,kt,qt,D;let e=document.getElementById("settings-content");if(!e)return;let[t,s,n,o,a,i,r]=await Promise.all([W.get("/settings"),W.get("/settings/system"),W.get("/settings/mail"),W.get("/settings/usage"),W.get("/files/content?path="+encodeURIComponent("assets/data/memory.json")),W.get("/files/content?path="+encodeURIComponent("assets/data/design-intelligence.json")),W.get("/settings/logs"+(nn?`?offset=${nn.offset}&inventory_version=${encodeURIComponent(nn.version)}`:""))]);It=r.ok?r.data:null,xi=((I=t.data)==null?void 0:I.versions)||{},bi=((C=t.data)==null?void 0:C.group_keys)||{},yi=((R=(j=t.data)==null?void 0:j.favicon)==null?void 0:R.version)||null;let l=((P=r.data)==null?void 0:P.logs)||[],c=((O=t.data)==null?void 0:O.settings)||{};t.ok&&B.set("aiConfigured",c.ai_configured===!0);let d=((U=s.data)==null?void 0:U.system)||{},u=c.site_favicon||null,p=u?`/${u}?v=${Date.now()}`:"/favicon.ico?v="+Date.now(),m=null,f=null;try{a.ok&&((ee=a.data)!=null&&ee.content)&&(m=JSON.parse(a.data.content))}catch{}try{i.ok&&((pe=i.data)!=null&&pe.content)&&(f=JSON.parse(i.data.content))}catch{}let y=m||f,g=o.data||{models:[],totals:{request_count:0,total_input_tokens:0,total_output_tokens:0}},b=c.available_providers||{},v=((be=n.data)==null?void 0:be.config)||{},w=((Fe=n.data)==null?void 0:Fe.presets)||{},k=Object.keys(b),$=c.ai_provider||"claude",E=(b[$]||{name:"Claude",models:[],config_fields:[]}).config_fields||[],S=c[`ai_${$}_model`]||"",_=c[`ai_${$}_api_key_set`]||!1,q=((st=B.get("user"))==null?void 0:st.role)==="owner",G=k.map(N=>{let te=b[N];return`<option value="${h(N)}" ${N===$?"selected":""}>${h(te.name)}</option>`}).join(""),H="";for(let N of E)N.key==="api_key"?H+=`
        <div>
          <label for="set-api-key" class="block text-sm font-medium text-vs-text-secondary mb-1">${h(N.label)}${N.required?"":' <span class="text-vs-text-ghost font-normal">(optional)</span>'}</label>
          <div class="flex gap-2">
            <input id="set-api-key" type="password" value="${_?"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022":""}"
              class="vs-input font-mono" style="flex: 1;"
              placeholder="${h(N.placeholder)}" />
            <button id="btn-test-api"
              class="vs-btn vs-btn-secondary vs-btn-sm" style="white-space: nowrap;">
              Test Connection
            </button>
          </div>
          <p id="api-key-status" class="text-xs mt-1.5 hidden"></p>
          ${_?'<p class="text-xs text-vs-text-ghost mt-1">Key is configured. Enter a new key to replace it.</p>':N.required?'<p class="text-xs text-vs-warning mt-1">No API key set. Add one to enable AI features.</p>':`<p class="text-xs text-vs-text-ghost mt-1">${h(N.help_text||"Optional for local servers")}</p>`}
          ${N.help_url?`<a href="${N.help_url}" target="_blank" rel="noopener" class="text-xs text-vs-text-secondary underline mt-1 inline-block">${h(N.help_text||"Get a key")} \u2192</a>`:""}
        </div>`:N.key==="base_url"&&(H+=`
        <div>
          <label for="set-base-url" class="block text-sm font-medium text-vs-text-secondary mb-1">${h(N.label)}${N.required?"":' <span class="text-vs-text-ghost font-normal">(optional)</span>'}</label>
          <input id="set-base-url" type="url" value="${h(c.ai_openai_compatible_base_url||"")}"
            class="vs-input"
            placeholder="${h(N.placeholder)}" />
          ${N.help_text?`<p class="text-xs text-vs-text-ghost mt-1">${h(N.help_text)}</p>`:""}
        </div>`);e.innerHTML=`
    <!-- Card: Site Identity -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">Site Identity</h2>
      <p class="vs-settings-card-subtitle">Your website name and description.</p>
      <div class="flex flex-col gap-4">
        <div>
          <label for="set-site-name" class="block text-sm font-medium text-vs-text-secondary mb-1">Site Name</label>
          <input id="set-site-name" type="text" value="${h(c.site_name||"")}"
            class="vs-input" />
        </div>
        <div>
          <label for="set-site-tagline" class="block text-sm font-medium text-vs-text-secondary mb-1">Tagline</label>
          <input id="set-site-tagline" type="text" value="${h(c.site_tagline||"")}"
            class="vs-input"
            placeholder="A short description of your site" />
        </div>

        <!-- Favicon -->
        <div>
          <label class="block text-sm font-medium text-vs-text-secondary mb-2">Favicon</label>
          <div class="vs-favicon-zone" id="vs-favicon-zone">
            <div class="vs-favicon-preview" id="vs-favicon-preview">
              <img src="${p}" alt="Current favicon" class="vs-favicon-img" id="vs-favicon-img"
                onerror="this.style.display='none'; this.parentElement.innerHTML = '<div class=\\'vs-favicon-placeholder\\'><svg width=\\'20\\' height=\\'20\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'1.5\\' stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\'><rect x=\\'3\\' y=\\'3\\' width=\\'18\\' height=\\'18\\' rx=\\'2\\'/><circle cx=\\'8.5\\' cy=\\'8.5\\' r=\\'1.5\\'/><path d=\\'m21 15-5-5L5 21\\'/></svg></div>';" />
            </div>
            <div class="vs-favicon-info">
              <div class="vs-favicon-actions">
                <button type="button" class="vs-btn vs-btn-secondary vs-btn-xs" id="btn-favicon-upload">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                  Upload
                </button>
                ${u?`
                <button type="button" class="vs-btn vs-btn-ghost vs-btn-xs vs-favicon-remove" id="btn-favicon-remove" title="Remove favicon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
                `:""}
              </div>
              <p class="vs-favicon-hint">.ico format \u2014 max 512 KB</p>
              <p class="vs-favicon-hint">Live change: uploads and removals take effect immediately. Publishing and website restores do not change the favicon.</p>
            </div>
            <input type="file" id="vs-favicon-file" accept=".ico,image/x-icon,image/vnd.microsoft.icon" class="hidden" />
          </div>
        </div>
      </div>
      <div class="vs-settings-card-footer">
        <span id="save-identity-status" class="text-xs text-vs-text-ghost hidden"></span>
        <button id="btn-save-identity" class="vs-btn vs-btn-primary vs-btn-sm">
          Save Identity
        </button>
      </div>
    </div>

    <section id="settings-mcp" class="vs-settings-card" aria-label="AI tool connections">
      <p class="text-sm text-vs-text-tertiary">Loading connections\u2026</p>
    </section>
    <section id="settings-recovery" class="vs-settings-card" aria-label="Interrupted changes">
      <p class="text-sm text-vs-text-tertiary">Loading interrupted changes\u2026</p>
    </section>

    <!-- Card: AI Engine -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">Built-in AI ${c.ai_configured?"":'<span class="text-xs font-normal text-vs-text-tertiary">Unconfigured</span>'}</h2>
      <p class="vs-settings-card-subtitle">Choose the provider and default model for creating and editing your site.</p>
      <div class="flex flex-col gap-4">
        <div>
          <label for="set-ai-provider" class="block text-sm font-medium text-vs-text-secondary mb-1">Provider</label>
          <select id="set-ai-provider" class="vs-input">
            ${G}
          </select>
        </div>

        <div id="settings-config-fields">
          ${H}
        </div>

        <div>
          <label for="set-ai-model" class="block text-sm font-medium text-vs-text-secondary mb-1">Default model</label>
          <select id="set-ai-model" class="vs-input">
            ${S?mi([],S):'<option value="">Loading models\u2026</option>'}
          </select>
        </div>

        <div>
          <label for="set-max-tokens" class="block text-sm font-medium text-vs-text-secondary mb-1">Max Output Tokens</label>
          <input id="set-max-tokens" type="number" value="${c.ai_max_tokens||32e3}" min="1000" max="128000" step="1"
            class="vs-input" aria-describedby="set-max-tokens-help set-model-budget" />
          <p id="set-max-tokens-help" class="text-xs text-vs-text-ghost mt-1">An output ceiling, not a target. Actual usage can be lower.</p>
          <div id="set-model-budget" class="text-xs text-vs-text-ghost mt-3" role="status" aria-live="polite">Checking model limits\u2026</div>
        </div>

        ${$==="openai_compatible"?`
        <fieldset id="set-model-limits" class="min-w-0">
          <legend class="text-sm font-medium text-vs-text-secondary">Advanced model limits <span class="text-vs-text-ghost font-normal">(optional)</span></legend>
          <p id="set-model-limits-help" class="text-xs text-vs-text-ghost mt-2">${q?"Set both limits for the selected model, or leave both blank to use detected limits.":"Only the site owner can change these limits."} Overrides apply only to this endpoint and exact model ID.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div>
              <label for="set-model-output-limit" class="block text-sm font-medium text-vs-text-secondary mb-1">Model output limit</label>
              <input id="set-model-output-limit" type="number" min="1" max="2000000" step="1" class="vs-input" ${q?"":"readonly"}
                placeholder="Detected or default" aria-describedby="set-model-limits-help set-model-limits-error" />
            </div>
            <div>
              <label for="set-model-context-window" class="block text-sm font-medium text-vs-text-secondary mb-1">Context window</label>
              <input id="set-model-context-window" type="number" min="1" max="10000000" step="1" class="vs-input" ${q?"":"readonly"}
                placeholder="Detected or default" aria-describedby="set-model-limits-help set-model-limits-error" />
            </div>
          </div>
          <p id="set-model-limits-error" class="text-xs text-vs-error mt-2" role="alert" hidden></p>
        </fieldset>`:""}

        <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 16px; margin-top: 4px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; flex: 1; min-width: 0;">
              <span style="position: relative; display: inline-flex; align-items: center; width: 36px; height: 20px; flex-shrink: 0;">
                <input type="checkbox" id="set-evaluator-enabled" ${c.evaluator_enabled?"checked":""} style="position: absolute; opacity: 0; width: 0; height: 0;" />
                <span class="vs-toggle-track" style="
                  position: absolute; inset: 0; border-radius: 10px;
                  background: ${c.evaluator_enabled?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"};
                  transition: background 0.2s ease;
                "></span>
                <span class="vs-toggle-thumb" style="
                  position: absolute; left: ${c.evaluator_enabled?"18px":"2px"}; top: 2px;
                  width: 16px; height: 16px; border-radius: 50%;
                  background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                  transition: left 0.2s ease;
                "></span>
              </span>
              <div style="display: flex; flex-direction: column; gap: 1px;">
                <span style="font-size: 13px; font-weight: 500; color: var(--vs-text-secondary);">
                  Expert review after generation
                </span>
                <span style="font-size: 11px; color: var(--vs-text-ghost); line-height: 1.4;">Surfaces heuristic HTML, accessibility, and SEO suggestions after each generation. Does not auto-fix issues \u2014 results are advisory for users comfortable reviewing web-design advice. Adds a few seconds and extra tokens per generation.</span>
              </div>
            </label>
          </div>
        </div>

        <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 16px; margin-top: 4px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; flex: 1; min-width: 0;">
              <span style="position: relative; display: inline-flex; align-items: center; width: 36px; height: 20px; flex-shrink: 0;">
                <input type="checkbox" id="set-design-review-enabled" ${c.design_review_enabled?"checked":""} style="position: absolute; opacity: 0; width: 0; height: 0;" />
                <span class="vs-toggle-track" style="
                  position: absolute; inset: 0; border-radius: 10px;
                  background: ${c.design_review_enabled?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"};
                  transition: background 0.2s ease;
                "></span>
                <span class="vs-toggle-thumb" style="
                  position: absolute; left: ${c.design_review_enabled?"18px":"2px"}; top: 2px;
                  width: 16px; height: 16px; border-radius: 50%;
                  background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                  transition: left 0.2s ease;
                "></span>
              </span>
              <div style="display: flex; flex-direction: column; gap: 1px;">
                <span style="font-size: 13px; font-weight: 500; color: var(--vs-text-secondary);">
                  Design review after generation
                </span>
                <span style="font-size: 11px; color: var(--vs-text-ghost); line-height: 1.4;">A second AI pass judges the page the way a design studio would: hierarchy, typography, color, spacing, distinctiveness and copy. Scored out of 10 with the three biggest gaps, shown in the Expert Review panel. Advisory only. Adds one extra AI call per generation.</span>
              </div>
            </label>
          </div>
        </div>
      </div>
      <div class="vs-settings-card-footer">
        <span id="save-status" class="text-xs text-vs-text-ghost hidden"></span>
        <button id="btn-save-settings" class="vs-btn vs-btn-primary vs-btn-sm">
          Save Settings
        </button>
      </div>
    </div>

    <!-- Card: AI Router \u2014 follows its provider and default model -->
    ${Tc(t.ok?c:null,(Ge=B.get("user"))==null?void 0:Ge.role,(kt=t.data)==null?void 0:kt.governor_activity)}

    <!-- Card: Email & Notifications -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">Email & Notifications</h2>
      <p class="vs-settings-card-subtitle">Configure how VoxelSite sends transactional emails.</p>
      <div class="flex flex-col gap-4">
        <div>
          <label for="set-mail-driver" class="block text-sm font-medium text-vs-text-secondary mb-1">Delivery Method</label>
          <select id="set-mail-driver" class="vs-input">
            <option value="none" ${v.driver==="none"?"selected":""}>Not configured</option>
            <option value="php_mail" ${v.driver==="php_mail"?"selected":""}>PHP mail()</option>
            <option value="smtp" ${v.driver==="smtp"?"selected":""}>SMTP</option>
            <option value="mailpit" ${v.driver==="mailpit"?"selected":""}>Mailpit (local dev)</option>
          </select>
        </div>

        <!-- SMTP Fields -->
        <div id="mail-smtp-fields" style="display: ${v.driver==="smtp"?"block":"none"};">
          <div class="flex flex-col gap-4">
            <div>
              <label for="set-smtp-preset" class="block text-sm font-medium text-vs-text-secondary mb-1">Provider</label>
              <select id="set-smtp-preset" class="vs-input">
                ${Object.entries(w).map(([N,te])=>`<option value="${h(N)}">${h(te.label)}</option>`).join("")}
              </select>
              <p id="smtp-preset-help" class="text-xs text-vs-text-ghost mt-1"></p>
            </div>

            <div>
              <label for="set-smtp-host" class="block text-sm font-medium text-vs-text-secondary mb-1">SMTP Host</label>
              <input id="set-smtp-host" type="text" value="${h(v.smtp_host||"")}"
                class="vs-input"
                placeholder="smtp.example.com" />
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label for="set-smtp-port" class="block text-sm font-medium text-vs-text-secondary mb-1">Port</label>
                <input id="set-smtp-port" type="number" value="${v.smtp_port||587}" min="1" max="65535"
                  class="vs-input" />
              </div>
              <div>
                <label for="set-smtp-encryption" class="block text-sm font-medium text-vs-text-secondary mb-1">Encryption</label>
                <select id="set-smtp-encryption" class="vs-input">
                  <option value="tls" ${v.smtp_encryption==="tls"?"selected":""}>TLS (STARTTLS)</option>
                  <option value="ssl" ${v.smtp_encryption==="ssl"?"selected":""}>SSL</option>
                  <option value="none" ${v.smtp_encryption==="none"?"selected":""}>None</option>
                </select>
              </div>
            </div>

            <div>
              <label for="set-smtp-username" class="block text-sm font-medium text-vs-text-secondary mb-1">Username</label>
              <input id="set-smtp-username" type="text" value="${h(v.smtp_username||"")}"
                class="vs-input"
                placeholder="user@example.com" />
            </div>

            <div>
              <label for="set-smtp-password" class="block text-sm font-medium text-vs-text-secondary mb-1">Password</label>
              <div class="relative">
                <input id="set-smtp-password" type="password" value="${v.smtp_password||""}"
                  class="vs-input font-mono"
                  style="padding-right: 40px;"
                  placeholder="Enter SMTP password" />
                <button id="btn-toggle-smtp-pass" type="button" class="absolute right-2 top-1/2 -translate-y-1/2 text-vs-text-ghost hover:text-vs-text-secondary transition-colors cursor-pointer" tabindex="-1" style="background:none;border:none;padding:4px;">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Mailpit Fields -->
        <div id="mail-mailpit-fields" style="display: ${v.driver==="mailpit"?"block":"none"};">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="set-mailpit-host" class="block text-sm font-medium text-vs-text-secondary mb-1">Mailpit Host</label>
              <input id="set-mailpit-host" type="text" value="${h(v.mailpit_host||"localhost")}"
                class="vs-input" />
            </div>
            <div>
              <label for="set-mailpit-port" class="block text-sm font-medium text-vs-text-secondary mb-1">Mailpit Port</label>
              <input id="set-mailpit-port" type="number" value="${v.mailpit_port||1025}" min="1" max="65535"
                class="vs-input" />
            </div>
          </div>
        </div>

        <!-- Common Fields (From address, test) -->
        <div id="mail-common-fields" style="display: ${v.driver==="none"?"none":"block"};">
        <div class="border-t border-vs-border-subtle my-2"></div>
        <div class="flex flex-col gap-4">
        <div>
          <label for="set-mail-from-address" class="block text-sm font-medium text-vs-text-secondary mb-1">From Address</label>
          <input id="set-mail-from-address" type="email" value="${h(v.from_address||"")}"
            class="vs-input"
            placeholder="noreply@yourdomain.com" />
          <p class="text-xs text-vs-text-ghost mt-1">Shown as the sender on notification emails.</p>
        </div>

        <div>
          <label for="set-mail-from-name" class="block text-sm font-medium text-vs-text-secondary mb-1">From Name</label>
          <input id="set-mail-from-name" type="text" value="${h(v.from_name||"")}"
            class="vs-input"
            placeholder="Your Site Name" />
          <p class="text-xs text-vs-text-ghost mt-1">Shown as the sender name on notification emails.</p>
        </div>

        <div class="border-t border-vs-border-subtle"></div>

        <!-- Test Email -->
        <div>
          <label class="block text-sm font-medium text-vs-text-secondary mb-1">Test Email</label>
          <div class="flex gap-2">
            <input id="set-mail-test-recipient" type="email" value="${h(c.user_email||"")}"
              class="vs-input" style="flex: 1;"
              placeholder="your@email.com" />
            <button id="btn-mail-test"
              class="vs-btn vs-btn-secondary vs-btn-sm" style="white-space: nowrap;">
              Send Test
            </button>
          </div>
          <p id="mail-test-status" class="text-xs mt-1.5 hidden"></p>
        </div>
        </div>
      </div>
      </div>
      <div class="vs-settings-card-footer">
        <span id="save-mail-status" class="text-xs text-vs-text-ghost hidden"></span>
        <button id="btn-save-mail" class="vs-btn vs-btn-primary vs-btn-sm">
          Save Email Settings
        </button>
      </div>
    </div>

    ${y?`
    <!-- Card: AI Knowledge -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">AI Knowledge</h2>
      <p class="vs-settings-card-subtitle">What the AI knows about your site. These values are learned from your conversations.</p>
      <div class="vs-knowledge-cards">
        ${m?`
        <button class="vs-knowledge-card" id="btn-view-memory">
          <div class="vs-knowledge-card-icon">${L.book}</div>
          <div class="vs-knowledge-card-info">
            <span class="vs-knowledge-card-label">Site Memory</span>
            <span class="vs-knowledge-card-desc">${Object.keys(m).length} facts remembered</span>
          </div>
          <div class="vs-knowledge-card-arrow">${L.chevronRight}</div>
        </button>
        `:""}
        ${f?`
        <button class="vs-knowledge-card" id="btn-view-design">
          <div class="vs-knowledge-card-icon">${L.eye}</div>
          <div class="vs-knowledge-card-info">
            <span class="vs-knowledge-card-label">Design Intelligence</span>
            <span class="vs-knowledge-card-desc">${Object.keys(f).length} design decisions</span>
          </div>
          <div class="vs-knowledge-card-arrow">${L.chevronRight}</div>
        </button>
        `:""}
      </div>
      <p class="vs-knowledge-hint">
        ${L.info}
        You can't edit these values directly \u2014 ask VoxelSite in chat to update them.
      </p>
    </div>
    `:""}

    <!-- Card: AI Usage -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">AI Usage</h2>
      <p class="vs-settings-card-subtitle">Token consumption and cost tracking across models.</p>
      ${g.models.length===0?`
        <div class="text-sm text-vs-text-ghost py-4 text-center">No usage data yet. Start generating to see stats.</div>
      `:`
        <div class="vs-sys-grid">
          ${Yt("Total Requests",Number(g.totals.request_count).toLocaleString())}
          ${Yt("Input Tokens",Number(g.totals.total_input_tokens).toLocaleString())}
          ${Yt("Output Tokens",Number(g.totals.total_output_tokens).toLocaleString())}

        </div>
        ${g.models.length>1?`
          <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--vs-border-subtle);">
            <div class="text-xs text-vs-text-ghost mb-2" style="text-transform: uppercase; letter-spacing: 0.05em;">Per Model</div>
            ${g.models.map(N=>`
              <div class="vs-sys-grid" style="margin-bottom: 8px;">
                ${Yt(N.ai_model||"Unknown",Number(N.request_count).toLocaleString()+" requests")}
                ${Yt("Tokens",Number(N.total_input_tokens).toLocaleString()+" in / "+Number(N.total_output_tokens).toLocaleString()+" out")}

              </div>
            `).join("")}
          </div>
        `:""}
      `}
    </div>

    <!-- Card: System Status -->
    <div class="vs-settings-card">
      <h2 class="vs-settings-card-title">System Status</h2>
      <p class="vs-settings-card-subtitle">Runtime environment and resource usage.</p>
      <div class="vs-sys-grid">
        ${Yt("VoxelSite",d.version||"1.0.0")}
        ${Yt("PHP",d.php_version||"?")}
        ${Yt("SQLite",d.sqlite_version||"?")}
        ${Yt("Private draft",d.workspace_ready?"Ready":"Upgrade required")}
        ${Yt("Draft version",String(d.draft_version??"?"))}
        ${Yt("Upload Limit",d.max_upload||"?")}
        ${Yt("Memory Limit",d.memory_limit||"?")}
      </div>
    </div>

    <!-- Card: Git Updates (renders only when this install is a Git checkout) -->
    <div id="vs-git-update-card"></div>

    <!-- Card: Update -->
    <div class="vs-settings-card">
      <div class="flex items-center justify-between mb-1">
        <h2 class="vs-settings-card-title mb-0">Update</h2>
        <span class="vs-pill vs-pill-subtle">v${h(d.version||"1.0.0")}</span>
      </div>
      <p class="vs-settings-card-subtitle">Upload a VoxelSite update package (.zip) to update to the latest version. Your pages, settings, database, and uploaded files are preserved.</p>

      <!-- Detected dist packages (populated dynamically) -->
      <div id="vs-dist-packages"></div>

      <div class="vs-update-zone" id="vs-update-zone">
        <div class="vs-update-zone-idle" id="vs-update-idle">
          <div class="vs-update-zone-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <div class="vs-update-zone-text">
            <span class="vs-update-zone-label">Drop update .zip here or click to browse</span>
            <span class="vs-update-zone-hint">Stage a package, review its exact changes, then approve activation</span>
            <span class="vs-update-zone-hint" style="margin-top: 4px; opacity: 0.6;">Upload limit too low? Upload the .zip to <code>/dist/</code> via FTP and it will appear above.</span>
          </div>
          <input type="file" id="vs-update-file" accept=".zip" class="hidden" />
        </div>

        <div class="vs-update-zone-progress hidden" id="vs-update-progress">
          <div class="vs-update-spinner"></div>
          <span id="vs-update-status">Uploading...</span>
        </div>

        <div class="vs-update-zone-result hidden" id="vs-update-result">
          <div id="vs-update-result-icon"></div>
          <div id="vs-update-result-message"></div>
        </div>
      </div>
    </div>

    <!-- Server Logs -->
    <div class="vs-settings-card">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: ${l.length>0?"16px":"0"};">
        <div>
          <h3 class="vs-settings-card-title">Server Logs</h3>
          <p class="vs-settings-card-subtitle" style="margin-bottom: 0;">Download redacted log files for debugging. Showing ${l.length} of ${(It==null?void 0:It.total)||0}.</p>
        </div>
        ${l.length>0?`<button id="btn-delete-all-logs" class="vs-btn vs-btn-ghost vs-btn-xs" style="color: var(--vs-text-ghost); white-space: nowrap;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          Delete listed logs
        </button>`:""}
      </div>
      <div id="log-files-list" style="display: flex; flex-direction: column; gap: 6px;">
        ${l.length===0?'<p style="color: var(--vs-text-ghost); font-size: var(--text-xs); margin: 0;">No log files yet.</p>':l.map(N=>{let te=(N.size/1024).toFixed(1),ne=new Date(N.modified*1e3).toLocaleDateString("en-US",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});return`<div class="vs-log-row" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border: 1px solid var(--vs-border-subtle); border-radius: var(--radius-md);">
              <span style="font-family: var(--font-mono); font-size: 12px; color: var(--vs-text-primary);">${N.name}</span>
              <span style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 11px; color: var(--vs-text-ghost); white-space: nowrap;">${te} KB \xB7 ${ne}</span>
                <a href="${Ce("api/router.php")}?_path=%2Fsettings%2Flogs%2Fdownload&file=${encodeURIComponent(N.name)}" download class="vs-btn vs-btn-ghost vs-btn-xs" style="text-decoration: none; padding: 2px 8px;">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                </a>
                <button class="vs-btn vs-btn-ghost vs-btn-xs btn-delete-log" data-file="${N.name}" style="padding: 2px 8px; color: var(--vs-text-ghost);" title="Delete">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
              </span>
            </div>`}).join("")}
      </div>
      ${(It==null?void 0:It.next_offset)!==null||nn?`<div class="flex gap-2 mt-3">
        ${nn?'<button id="logs-first-page" class="vs-btn vs-btn-ghost vs-btn-xs">First logs</button>':""}
        ${(It==null?void 0:It.next_offset)!=null?'<button id="logs-next-page" class="vs-btn vs-btn-ghost vs-btn-xs">Next logs</button>':""}
      </div>`:""}
    </div>

    <!-- Card: API Access -->
    <div class="vs-settings-card" id="api-access-card">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
        <div>
          <h2 class="vs-settings-card-title" style="display: flex; align-items: center; gap: 8px;">API Access <span style="font-size: 10px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; padding: 2px 7px; border-radius: 4px; background: color-mix(in srgb, var(--vs-accent) 12%, transparent); color: var(--vs-accent); border: 1px solid color-mix(in srgb, var(--vs-accent) 25%, transparent);">Beta</span></h2>
          <p class="vs-settings-card-subtitle" style="margin-bottom: 0;">Manage Agent API keys for external integrations and automations.</p>
        </div>
        <a href="${Ce("api/agent/v1/schema")}" target="_blank" rel="noopener" class="vs-btn vs-btn-ghost vs-btn-xs" style="color: var(--vs-text-ghost); white-space: nowrap; text-decoration: none;">
          ${L.externalLink} View API schema
        </a>
      </div>
      <div class="flex flex-col gap-4">
        <div style="display: flex; align-items: center; gap: 10px;">
          <label style="display: flex; align-items: center; gap: 10px; cursor: pointer; flex: 1; min-width: 0;">
            <span style="position: relative; display: inline-flex; align-items: center; width: 36px; height: 20px; flex-shrink: 0;">
              <input type="checkbox" id="set-api-enabled" ${c.agent_api_enabled?"checked":""} style="position: absolute; opacity: 0; width: 0; height: 0;" />
              <span class="vs-toggle-track" style="
                position: absolute; inset: 0; border-radius: 10px;
                background: ${c.agent_api_enabled?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"};
                transition: background 0.2s ease;
              "></span>
              <span class="vs-toggle-thumb" style="
                position: absolute; left: ${c.agent_api_enabled?"18px":"2px"}; top: 2px;
                width: 16px; height: 16px; border-radius: 50%;
                background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                transition: left 0.2s ease;
              "></span>
            </span>
            <div style="display: flex; flex-direction: column; gap: 1px;">
              <span style="font-size: 13px; font-weight: 500; color: var(--vs-text-secondary);">
                Enable Agent API
              </span>
              <span style="font-size: 11px; color: var(--vs-text-ghost); line-height: 1.4;">Allow external applications to manage your site via authenticated REST API.</span>
            </div>
          </label>
        </div>

        <div id="api-access-body" style="${c.agent_api_enabled?"":"opacity: 0.4; pointer-events: none;"}">
          <div style="margin-bottom: 16px;">
            <label for="set-api-origins" style="display: block; font-size: 13px; font-weight: 500; color: var(--vs-text-secondary); margin-bottom: 6px;">Allowed Origins</label>
            <textarea id="set-api-origins"
              class="vs-input" rows="3"
              style="resize: vertical; font-family: var(--font-mono); font-size: 12px; height: auto; padding: 10px 14px; line-height: 1.5;"
              placeholder="*">${h(c.agent_api_allowed_origins||"*")}</textarea>
            <p style="font-size: 11px; color: var(--vs-text-ghost); margin: 6px 0 0;">Enter <code>*</code> to allow all origins, or one origin per line (e.g. <code>https://example.com</code>).</p>
          </div>

          <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 16px;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px;">
              <span style="font-size: 13px; font-weight: 500; color: var(--vs-text-secondary);">API Keys</span>
              <button id="btn-generate-api-key" class="vs-btn vs-btn-secondary vs-btn-xs">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Generate Key
              </button>
            </div>
            <div id="api-keys-list">
              <div class="text-xs text-vs-text-ghost text-center py-4">Loading keys...</div>
            </div>
          </div>
        </div>
      </div>
      <div class="vs-settings-card-footer">
        <span id="save-api-status" class="text-xs text-vs-text-ghost hidden"></span>
        <button id="btn-save-api-settings" class="vs-btn vs-btn-primary vs-btn-sm">
          Save API Settings
        </button>
      </div>
    </div>

    <!-- Danger Zone -->
    <div class="vs-danger-zone">
      <h3 class="vs-danger-zone-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        Danger Zone
      </h3>

      <p class="vs-danger-zone-desc">
        Clear the entire website and start fresh. This removes all pages, styles, scripts,
        conversation history, forms, and revisions. Your settings, API keys, and uploaded images are preserved.
      </p>
      <button id="btn-reset-site" class="vs-btn vs-btn-danger vs-btn-sm">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
        Reset Website
      </button>

      <div style="border-top: 1px solid var(--vs-border-subtle); margin: 16px 0;"></div>

      <p class="vs-danger-zone-desc">
        Completely wipe the installation \u2014 database, config, uploaded files, and all generated content.
        The installation wizard will appear so you can start from scratch.
      </p>
      <button id="btn-reset-install" class="vs-btn vs-btn-danger vs-btn-sm">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
        Reset Installation
      </button>
    </div>
  `,Af(c,b),tl(e.querySelector("#settings-recovery"),{api:W,user:B.get("user")}),gi(e.querySelector("#settings-mcp"),{api:W,user:B.get("user")}).then(()=>{var N;if(window.__vsSettingsSection==="settings-mcp"){delete window.__vsSettingsSection;let te=e.querySelector("#settings-mcp");te==null||te.scrollIntoView({block:"start"}),(N=te==null?void 0:te.querySelector("button, input, a"))==null||N.focus({preventScroll:!0})}}),Mc(e,{getRole:()=>{var N;return(N=B.get("user"))==null?void 0:N.role},getModels:()=>W.get("/settings/models"),put:(N,te)=>N==="/settings"?Dn(te):W.put(N,te),reload:as,demoGuard:()=>{var N;return(N=window.demoGuard)==null?void 0:N.call(window)}}),Bf(v,w),Cf(),_f(),Rf(c),document.querySelectorAll(".btn-delete-log").forEach(N=>{N.addEventListener("click",async()=>{var _e;if((_e=window.demoGuard)!=null&&_e.call(window))return;if(N.dataset.confirm!=="true"){N.dataset.confirm="true",N.innerHTML='<span style="font-size: 11px;">Sure?</span>',N.style.color="var(--vs-error)",setTimeout(()=>{N.dataset.confirm==="true"&&(N.dataset.confirm="",N.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',N.style.color="")},3e3);return}let te=N.dataset.file,ne=N.closest(".vs-log-row");ne&&(ne.style.opacity="0.4"),await zc([te]),as()})});let Y=document.getElementById("btn-delete-all-logs");(qt=document.getElementById("logs-first-page"))==null||qt.addEventListener("click",()=>{nn=null,as()}),(D=document.getElementById("logs-next-page"))==null||D.addEventListener("click",()=>{nn={offset:It.next_offset,version:It.inventory_version},as()}),Y&&Y.addEventListener("click",async()=>{var N;if(!((N=window.demoGuard)!=null&&N.call(window))){if(Y.dataset.confirm!=="true"){Y.dataset.confirm="true",Y.textContent="Sure?",Y.style.color="var(--vs-error)",setTimeout(()=>{Y.dataset.confirm==="true"&&(Y.dataset.confirm="",Y.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Delete listed logs',Y.style.color="")},3e3);return}Y.disabled=!0,Y.textContent="Deleting...",await zc(l.map(te=>te.name)),as()}});let K=document.getElementById("btn-view-memory");K&&m&&K.addEventListener("click",()=>Uc("Site Memory",m,"memory"));let J=document.getElementById("btn-view-design");if(J&&f&&J.addEventListener("click",()=>Uc("Design Intelligence",f,"design")),Oc(),Sf(),c.ai_configured)Mf(S);else{let N=document.getElementById("set-ai-model");N&&!S&&(N.innerHTML='<option value="">Configure a provider to choose a model</option>')}}function Sf(){let e=document.getElementById("vs-favicon-zone"),t=document.getElementById("vs-favicon-file"),s=document.getElementById("btn-favicon-upload"),n=document.getElementById("btn-favicon-remove");if(!e||!t)return;s==null||s.addEventListener("click",a=>{var i;a.stopPropagation(),!((i=window.demoGuard)!=null&&i.call(window))&&t.click()}),e.addEventListener("dragover",a=>{a.preventDefault(),e.classList.add("is-dragover")}),e.addEventListener("dragleave",()=>e.classList.remove("is-dragover")),e.addEventListener("drop",a=>{var r,l,c;if(a.preventDefault(),e.classList.remove("is-dragover"),(r=window.demoGuard)!=null&&r.call(window))return;let i=(c=(l=a.dataTransfer)==null?void 0:l.files)==null?void 0:c[0];i&&o(i)}),t.addEventListener("change",()=>{var i;let a=(i=t.files)==null?void 0:i[0];a&&o(a),t.value=""}),n==null||n.addEventListener("click",async a=>{var i,r;if(a.stopPropagation(),!((i=window.demoGuard)!=null&&i.call(window))){n.disabled=!0,n.style.opacity="0.5";try{let l=await we("/settings/favicon",Ze("/settings/favicon","delete")||{version:yi},"delete");l.ok?(T("Favicon removed.","success"),as()):T(((r=l.error)==null?void 0:r.message)||"Could not remove favicon.","error")}catch{T("Could not remove favicon.","error")}}});async function o(a){var d;if(a.size>524288){T("Favicon must be under 512 KB.","error");return}let r=["image/x-icon","image/vnd.microsoft.icon"];if(!/\.ico$/i.test(a.name)&&!r.includes(a.type)){T("Favicon must be a .ico file.","error");return}let c=document.getElementById("vs-favicon-preview");c&&(c.innerHTML=`<div class="vs-favicon-placeholder vs-favicon-uploading">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="vs-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      </div>`);try{let u=new Uint8Array(await a.arrayBuffer()),p="";for(let y of u)p+=String.fromCharCode(y);let m=Ze("/settings/favicon"),f=await we("/settings/favicon",{version:(m==null?void 0:m.version)||yi,content_base64:btoa(p)},"post",{retainInput:!1,publicInput:{version:(m==null?void 0:m.version)||yi}});f.ok?(T("Favicon updated.","success"),as()):(T(((d=f.error)==null?void 0:d.message)||"Upload failed.","error"),as())}catch{T("Upload failed. Check your connection.","error"),as()}}}function Uc(e,t,s){var l,c,d;(l=document.getElementById("vs-knowledge-overlay"))==null||l.remove();let n=u=>u.replace(/[_-]/g," ").replace(/\b\w/g,p=>p.toUpperCase()),o="";s==="memory"?o=Object.entries(t).map(([u,p])=>{let m=typeof p=="object"?p.value||JSON.stringify(p):String(p),f=typeof p=="object"?p.confidence:null,y=f==="stated"?"vs-kv-badge-stated":"vs-kv-badge-inferred";return`
        <div class="vs-kv-row">
          <div class="vs-kv-label">${h(n(u))}</div>
          <div class="vs-kv-value">
            <span>${h(m)}</span>
            ${f?`<span class="vs-kv-badge ${y}">${h(f)}</span>`:""}
          </div>
        </div>`}).join(""):o=Object.entries(t).map(([u,p])=>`
      <div class="vs-kv-section">
        <div class="vs-kv-section-label">${h(n(u))}</div>
        <div class="vs-kv-section-body">${h(String(p))}</div>
      </div>
    `).join("");let a=document.createElement("div");a.id="vs-knowledge-overlay",a.className="vs-modal-overlay",a.innerHTML=`
    <div class="vs-modal vs-knowledge-modal">
      <div class="vs-knowledge-modal-header">
        <div class="vs-knowledge-modal-title-row">
          <div class="vs-knowledge-modal-icon">${s==="memory"?L.book:L.eye}</div>
          <div>
            <h2 class="vs-knowledge-modal-title">${h(e)}</h2>
            <p class="vs-knowledge-modal-subtitle">${s==="memory"?"Facts the AI has learned about your business from conversations.":"Design decisions the AI uses to maintain visual consistency."}</p>
          </div>
        </div>
        <button id="vs-knowledge-close" class="vs-btn vs-btn-ghost vs-btn-icon" title="Close">${L.x}</button>
      </div>
      <div class="vs-knowledge-modal-body">
        ${o}
      </div>
      <div class="vs-knowledge-modal-footer">
        <span class="vs-knowledge-modal-hint">
          ${L.info}
          These values are managed by VoxelSite. Ask in chat to update them.
        </span>
        <button id="vs-knowledge-done" class="vs-btn vs-btn-primary vs-btn-sm">Done</button>
      </div>
    </div>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-visible"));let i=()=>{a.classList.remove("is-visible"),setTimeout(()=>a.remove(),300),document.removeEventListener("keydown",r)},r=u=>{u.key==="Escape"&&i()};document.addEventListener("keydown",r),(c=a.querySelector("#vs-knowledge-close"))==null||c.addEventListener("click",i),(d=a.querySelector("#vs-knowledge-done"))==null||d.addEventListener("click",i),Re(a,i)}function Cf(){let e=document.getElementById("btn-reset-site");e&&e.addEventListener("click",()=>{var t;(t=window.demoGuard)!=null&&t.call(window)||If()})}function _f(){let e=document.getElementById("btn-reset-install");e&&e.addEventListener("click",()=>{var t;(t=window.demoGuard)!=null&&t.call(window)||Lf()})}function Lf(){return jc({api:W,completionUrl:Ce("factory-reset.php")})}function Yc(){return new Promise(e=>{let t=document.getElementById("unsaved-modal-overlay");t&&t.remove();let s=document.createElement("div");s.id="unsaved-modal-overlay",s.className="vs-modal-overlay",s.innerHTML=`
      <div class="vs-modal" id="unsaved-modal">
        <div class="vs-modal-header">
          <div class="vs-modal-icon vs-modal-icon-warning">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          </div>
          <h2 class="vs-modal-title">Unsaved Changes</h2>
          <p class="vs-modal-desc">You have unsaved changes in the Code Editor. If you leave now, these changes will be permanently lost.</p>
        </div>
        <div class="vs-modal-body" style="padding-top: 12px; padding-bottom: 24px;"></div>
        <div class="vs-modal-footer">
          <button id="unsaved-cancel-btn" class="vs-btn vs-btn-secondary vs-btn-sm">Stay to Save</button>
          <button id="unsaved-discard-btn" class="vs-btn vs-btn-primary vs-btn-sm" style="background: var(--vs-error); border-color: var(--vs-error);">Discard Changes</button>
        </div>
      </div>
    `,document.body.appendChild(s),s.offsetHeight,s.classList.add("is-visible");let n=a=>{document.removeEventListener("keydown",o,{capture:!0}),s.classList.remove("is-visible"),setTimeout(()=>{s.remove(),e(a)},300)},o=a=>{a.key==="Escape"&&(a.preventDefault(),a.stopPropagation(),n(!1))};document.addEventListener("keydown",o,{capture:!0}),document.getElementById("unsaved-cancel-btn").addEventListener("click",()=>n(!1)),document.getElementById("unsaved-discard-btn").addEventListener("click",()=>n(!0))})}async function Tf(e){var r,l,c;let t=(r=B.get("user"))==null?void 0:r.id,s=e.querySelector("#reset-exact-review"),n=await Dc(t,W,sessionStorage,()=>{var d;return(d=B.get("user"))==null?void 0:d.id});if(!e.isConnected||((l=B.get("user"))==null?void 0:l.id)!==t)return;if(!n.ok){s.textContent=((c=n.error)==null?void 0:c.message)||"Could not prepare the reset review.";return}let o=n.data;if(["cancelled","succeeded"].includes(o.status)||o.status!=="authorized"&&o.expires_at*1e3<=Date.now()){sessionStorage.removeItem(`vs_reset_review:${t}`),s.textContent="This review has ended. Close and open Reset Website to prepare a fresh review.";return}e.resetReview=o,s.innerHTML=`<ul class="list-disc pl-5">${o.review.effects.map(d=>`<li>${h(d)}</li>`).join("")}</ul>
    <details class="mt-3"><summary class="cursor-pointer">Exact files (${(o.review.files||[]).length})</summary>
      <ul class="max-h-48 overflow-auto mt-2">${(o.review.files||[]).map(d=>`<li class="break-all">${h(d.effect)} \xB7 ${h(d.path)}</li>`).join("")}</ul></details>
    <p class="mt-3">Records to clear: ${(o.review.tables||[]).map(d=>`${h(d.name)} (${Number(d.rows)})`).join(", ")}.</p>
    <p class="mt-3">Preserved: ${o.review.preserved.map(h).join(", ")}.</p>`;let a=e.querySelector("#reset-confirm-input"),i=e.querySelector("#reset-confirm-btn");i.disabled=a.value.trim()!=="RESET"}function If(){let e=document.getElementById("reset-modal-overlay");e&&e.remove();let t=document.createElement("div");t.id="reset-modal-overlay",t.className="vs-modal-overlay",t.innerHTML=`
    <div class="vs-modal" id="reset-modal" role="dialog" aria-modal="true" aria-labelledby="reset-modal-title">
      <div class="vs-modal-header">
        <div class="vs-modal-icon vs-modal-icon-danger">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
        </div>
        <h2 class="vs-modal-title" id="reset-modal-title">Reset Website</h2>
        <p class="vs-modal-desc">Review the exact files and records below before approving this reset.</p>
      </div>

      <div class="vs-modal-body">
        <div id="reset-exact-review" class="text-sm text-vs-text-secondary mb-4" aria-live="polite">Preparing the exact reset review\u2026</div>

        <label class="vs-modal-confirm-label" for="reset-confirm-input">
          Type <code>RESET</code> to confirm
        </label>
        <input
          type="text"
          id="reset-confirm-input"
          class="vs-modal-confirm-input"
          placeholder="Type RESET here"
          autocomplete="off"
          spellcheck="false"
        />
      </div>

      <div class="vs-modal-footer">
        <button id="reset-cancel-btn" class="vs-btn vs-btn-secondary vs-btn-sm">Cancel</button>
        <button id="reset-confirm-btn" disabled class="vs-btn vs-btn-confirm-danger vs-btn-sm" style="position: relative; overflow: hidden;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
          Approve and reset website
        </button>
      </div>
    </div>
  `,document.body.appendChild(t),Tf(t),requestAnimationFrame(()=>{requestAnimationFrame(()=>{t.classList.add("is-visible")})}),setTimeout(()=>{var r;(r=document.getElementById("reset-confirm-input"))==null||r.focus()},350);let s=document.getElementById("reset-confirm-input"),n=document.getElementById("reset-confirm-btn"),o=document.getElementById("reset-cancel-btn"),a=document.getElementById("reset-modal");s==null||s.addEventListener("input",()=>{let r=s.value.trim()==="RESET"&&!!t.resetReview;n.disabled=!r,n==null||n.classList.toggle("is-enabled",r),s.classList.toggle("is-matched",r)}),s==null||s.addEventListener("keydown",r=>{r.key==="Enter"&&(s.value.trim()==="RESET"&&t.resetReview?Vc(t):(a==null||a.classList.add("shake"),setTimeout(()=>a==null?void 0:a.classList.remove("shake"),400)))}),n==null||n.addEventListener("click",()=>{(s==null?void 0:s.value.trim())==="RESET"&&t.resetReview?Vc(t):(a==null||a.classList.add("shake"),setTimeout(()=>a==null?void 0:a.classList.remove("shake"),400))}),o==null||o.addEventListener("click",()=>Be(t)),t.addEventListener("click",r=>{r.target===t&&Be(t)});let i=r=>{r.key==="Escape"&&(Be(t),document.removeEventListener("keydown",i))};document.addEventListener("keydown",i)}async function Vc(e){var n,o,a,i;let t=document.getElementById("reset-confirm-btn"),s=document.getElementById("reset-confirm-input");if(!(!t||!e.resetReview||e.resetRunning)){e.resetRunning=!0,t.classList.add("is-loading"),t.classList.remove("is-enabled"),t.innerHTML=`
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
    Resetting\u2026
  `,s&&(s.disabled=!0);try{let{ok:r,data:l,error:c}=await qc(e.resetReview,W.post,W.get);if(e.resetRunning=!1,r){try{sessionStorage.removeItem(`vs_reset_review:${(n=B.get("user"))==null?void 0:n.id}`)}catch{}B.set("pages",[]),B.set("hasFormSchemas",!1),B.set("conversations",null),B.set("activeConversationId",null);try{localStorage.removeItem("vs-active-conversation")}catch{}window.__vsPublishState&&(window.__vsPublishState.hasChanges=!1,window.__vsPublishState.counts={added:0,modified:0,deleted:0},window.__vsPublishState.error=null),(o=window.applyPublishStateUi)==null||o.call(window),(a=window.refreshPublishState)==null||a.call(window,{silent:!0}),t.innerHTML=`
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        Done!
      `,t.style.background="var(--vs-success)",t.style.opacity="1",setTimeout(()=>{Be(e),window.location.hash!=="#/chat"?Pt.navigate("chat"):Pt.refresh()},800)}else{if(["failed_restored","expired","cancelled"].includes(l==null?void 0:l.status)||["content_conflict","review_expired","approval_expired"].includes(c==null?void 0:c.code)){try{sessionStorage.removeItem(`vs_reset_review:${(i=B.get("user"))==null?void 0:i.id}`)}catch{}e.resetReview=null,t.disabled=!0}t.classList.remove("is-loading"),t.classList.add("is-enabled"),t.innerHTML=`
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
        Reset Everything
      `,s&&(s.disabled=!1);let d=e.querySelector(".vs-modal-desc");if(d){let u=d.textContent;d.textContent=(c==null?void 0:c.message)||"Reset failed. Please try again.",d.style.color="var(--vs-error)",setTimeout(()=>{d.textContent=u,d.style.color=""},4e3)}}}catch{e.resetRunning=!1,t.classList.remove("is-loading"),t.classList.add("is-enabled"),t.textContent="Reset Everything",s&&(s.disabled=!1)}}}async function Mf(e){var a,i;let t=document.getElementById("set-ai-model");if(!t)return;let s=++Yo,n=((a=document.getElementById("set-base-url"))==null?void 0:a.value)||"",o=[];try{let{ok:r,data:l}=await W.get("/settings/models");r&&(o=(l==null?void 0:l.models)||[])}catch{}!t.isConnected||s!==Yo||n!==(((i=document.getElementById("set-base-url"))==null?void 0:i.value)||"")||(t.innerHTML=mi(o,t.value||e),t.dispatchEvent(new Event("change")))}function Yt(e,t){return`
    <div class="vs-sys-item">
      <span class="vs-sys-label">${e}</span>
      <span class="vs-sys-value">${t}</span>
    </div>
  `}function Af(e,t){var u;let s=e.ai_provider||"claude",n=Rc(document.getElementById("settings-content"),{settings:e,post:(p,m,f)=>W.post(p,m,f),demoMode:document.documentElement.dataset.demo==="true",canEditModelLimits:((u=B.get("user"))==null?void 0:u.role)==="owner"}),o=document.getElementById("set-ai-provider");o&&o.addEventListener("change",async p=>{var m;if((m=window.demoGuard)!=null&&m.call(window)){p.target.value=s;return}n.invalidate(),Yo++,s=p.target.value,await Dn({ai_provider:s}),as()});let a=document.getElementById("btn-test-api"),i=document.getElementById("set-api-key");a&&a.addEventListener("click",async()=>{var w,k,$,x,E,S,_;if((w=window.demoGuard)!=null&&w.call(window))return;let p=((k=i==null?void 0:i.value)==null?void 0:k.trim())||"",m=((x=($=document.getElementById("set-base-url"))==null?void 0:$.value)==null?void 0:x.trim())||"";if(s!=="openai_compatible"&&(!p||p.startsWith("\u2022\u2022"))){al("Enter a new API key to test.","warning");return}a.textContent="Testing...",a.disabled=!0;let f=++Yo,y=document.getElementById("set-ai-model"),{ok:g,data:b,error:v}=await W.post("/settings/test-api",{provider:s,api_key:p.startsWith("\u2022\u2022")?"":p,base_url:m});if(a.textContent="Test Connection",a.disabled=!1,!(!(y!=null&&y.isConnected)||f!==Yo||m!==(((S=(E=document.getElementById("set-base-url"))==null?void 0:E.value)==null?void 0:S.trim())||""))){if(g){if(al("\u2713 Connected successfully!","success"),(_=b==null?void 0:b.models)!=null&&_.length&&y){let q=y.value||e[`ai_${s}_model`]||"";y.innerHTML=mi(b.models,q),y.dispatchEvent(new Event("change"))}}else al("\u2717 "+((v==null?void 0:v.message)||"Connection failed."),"error");n.refresh()}});let r=document.getElementById("btn-save-identity"),l=document.getElementById("save-identity-status");r&&r.addEventListener("click",async()=>{var y,g,b,v,w;if((y=window.demoGuard)!=null&&y.call(window))return;r.textContent="Saving...",r.disabled=!0;let p={site_name:((b=(g=document.getElementById("set-site-name"))==null?void 0:g.value)==null?void 0:b.trim())||"",site_tagline:((w=(v=document.getElementById("set-site-tagline"))==null?void 0:v.value)==null?void 0:w.trim())||""},{ok:m,error:f}=await Dn(p);if(r.textContent="Save Identity",r.disabled=!1,l){if(l.classList.remove("hidden"),m){l.textContent="\u2713 Saved",l.className="text-xs text-vs-success ml-3",B.set("siteName",p.site_name),document.title=p.site_name?`Studio \u2014 ${p.site_name}`:"Studio \u2014 VoxelSite";let k=document.querySelector(".vs-logo-text");k&&(k.textContent=p.site_name||"VoxelSite")}else l.textContent="\u2717 "+((f==null?void 0:f.message)||"Failed to save."),l.className="text-xs text-vs-error ml-3";setTimeout(()=>l==null?void 0:l.classList.add("hidden"),3e3)}});let c=document.getElementById("btn-save-settings"),d=document.getElementById("save-status");c&&c.addEventListener("click",async()=>{var v,w,k,$,x,E,S,_;if((v=window.demoGuard)!=null&&v.call(window)||!((w=document.getElementById("set-max-tokens"))!=null&&w.reportValidity()))return;let p=n.collectLimits();if(p===null)return;c.textContent="Saving...",c.disabled=!0;let m={ai_provider:s,[`ai_${s}_model`]:((k=document.getElementById("set-ai-model"))==null?void 0:k.value)||"",ai_max_tokens:parseInt((($=document.getElementById("set-max-tokens"))==null?void 0:$.value)||"32000",10),evaluator_enabled:((x=document.getElementById("set-evaluator-enabled"))==null?void 0:x.checked)===!0,design_review_enabled:((E=document.getElementById("set-design-review-enabled"))==null?void 0:E.checked)===!0},f=document.getElementById("set-base-url");f&&(m.ai_openai_compatible_base_url=f.value.trim(),p!==void 0&&(m.ai_openai_compatible_model_limits=p));let y=(S=i==null?void 0:i.value)==null?void 0:S.trim();y&&!y.startsWith("\u2022\u2022")&&(m[`ai_${s}_api_key`]=y);let{ok:g,error:b}=await Dn(m);if(c.textContent="Save Settings",c.disabled=!1,g){let q=await W.get("/auth/session");q.ok&&B.set("aiConfigured",((_=q.data)==null?void 0:_.ai_configured)===!0)}d&&(d.classList.remove("hidden"),g?(d.textContent="\u2713 Saved",d.className="text-xs text-vs-success ml-3"):(d.textContent="\u2717 "+((b==null?void 0:b.message)||"Failed to save."),d.className="text-xs text-vs-error ml-3"),setTimeout(()=>d==null?void 0:d.classList.add("hidden"),3e3))}),["set-evaluator-enabled","set-design-review-enabled"].forEach(p=>{let m=document.getElementById(p);if(!m)return;let f=m.closest("label")||m.parentElement,y=f==null?void 0:f.querySelector(".vs-toggle-track"),g=f==null?void 0:f.querySelector(".vs-toggle-thumb");m.addEventListener("change",()=>{y&&(y.style.background=m.checked?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"),g&&(g.style.left=m.checked?"18px":"2px")})})}function Bf(e,t){var m;let s=document.getElementById("set-mail-driver"),n=document.getElementById("mail-smtp-fields"),o=document.getElementById("mail-mailpit-fields"),a=document.getElementById("set-smtp-preset"),i=document.getElementById("smtp-preset-help");function r(){if(!e.smtp_host)return"gmail";for(let[f,y]of Object.entries(t))if(y.host&&y.host===e.smtp_host)return f;return"custom"}if(a){let f=r();a.value=f,i&&((m=t[f])!=null&&m.help)&&(i.textContent=t[f].help)}s&&s.addEventListener("change",()=>{let f=s.value;n&&(n.style.display=f==="smtp"?"block":"none"),o&&(o.style.display=f==="mailpit"?"block":"none");let y=document.getElementById("mail-common-fields");y&&(y.style.display=f==="none"?"none":"block")}),a&&a.addEventListener("change",()=>{let f=t[a.value];if(!f)return;let y=document.getElementById("set-smtp-host"),g=document.getElementById("set-smtp-port"),b=document.getElementById("set-smtp-encryption");y&&(y.value=f.host||""),g&&(g.value=f.port||587),b&&(b.value=f.encryption||"tls"),i&&(i.textContent=f.help||"")});let l=document.getElementById("btn-toggle-smtp-pass"),c=document.getElementById("set-smtp-password");l&&c&&l.addEventListener("click",()=>{let f=c.type==="password";c.type=f?"text":"password",l.innerHTML=f?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'});let d=document.getElementById("btn-mail-test");d&&d.addEventListener("click",async()=>{var $,x,E;if(($=window.demoGuard)!=null&&$.call(window))return;let f=(E=(x=document.getElementById("set-mail-test-recipient"))==null?void 0:x.value)==null?void 0:E.trim();if(!f){ol("Enter an email address to send the test to.","warning");return}d.textContent="Sending...",d.disabled=!0;let y=Wc(),g=await Dn(Fc(y),"/settings/mail","post"),b=Ze("/settings/mail/test")||{recipient:f,configuration_version:xi.mail},{ok:v,data:w,error:k}=g.ok?await we("/settings/mail/test",b):g;d.textContent="Send Test",d.disabled=!1,v?ol((w==null?void 0:w.message)||"Mail test finished.",(w==null?void 0:w.delivery_status)==="accepted"?"success":"warning"):ol("\u2717 "+((k==null?void 0:k.message)||"Test failed."),"error")});let u=document.getElementById("btn-save-mail"),p=document.getElementById("save-mail-status");u&&u.addEventListener("click",async()=>{var b;if((b=window.demoGuard)!=null&&b.call(window))return;u.textContent="Saving...",u.disabled=!0;let f=Wc(),{ok:y,error:g}=await Dn(Fc(f),"/settings/mail","post");u.textContent="Save Email Settings",u.disabled=!1,p&&(p.classList.remove("hidden"),y?(p.textContent="\u2713 Saved",p.className="text-xs text-vs-success ml-3"):(p.textContent="\u2717 "+((g==null?void 0:g.message)||"Failed to save."),p.className="text-xs text-vs-error ml-3"),setTimeout(()=>p==null?void 0:p.classList.add("hidden"),3e3))})}function Wc(){var t,s,n,o,a,i,r,l,c,d,u,p,m,f,y;let e=((t=document.getElementById("set-smtp-password"))==null?void 0:t.value)||"";return{driver:((s=document.getElementById("set-mail-driver"))==null?void 0:s.value)||"none",from_address:((o=(n=document.getElementById("set-mail-from-address"))==null?void 0:n.value)==null?void 0:o.trim())||"",from_name:((i=(a=document.getElementById("set-mail-from-name"))==null?void 0:a.value)==null?void 0:i.trim())||"",smtp_host:((l=(r=document.getElementById("set-smtp-host"))==null?void 0:r.value)==null?void 0:l.trim())||"",smtp_port:parseInt(((c=document.getElementById("set-smtp-port"))==null?void 0:c.value)||"587",10),smtp_username:((u=(d=document.getElementById("set-smtp-username"))==null?void 0:d.value)==null?void 0:u.trim())||"",smtp_password:e.startsWith("\u2022\u2022")?"":e,smtp_encryption:((p=document.getElementById("set-smtp-encryption"))==null?void 0:p.value)||"tls",mailpit_host:((f=(m=document.getElementById("set-mailpit-host"))==null?void 0:m.value)==null?void 0:f.trim())||"localhost",mailpit_port:parseInt(((y=document.getElementById("set-mailpit-port"))==null?void 0:y.value)||"1025",10)}}function ol(e,t){let s=document.getElementById("mail-test-status");s&&(s.classList.remove("hidden"),s.textContent=e,s.className=`text-xs mt-1.5 ${t==="success"?"text-vs-success":t==="error"?"text-vs-error":"text-vs-warning"}`)}function al(e,t){let s=document.getElementById("api-key-status");s&&(s.classList.remove("hidden"),s.textContent=e,s.className=`text-xs mt-1.5 ${t==="success"?"text-vs-success":t==="error"?"text-vs-error":"text-vs-warning"}`)}function Rf(e){let t=document.getElementById("set-api-enabled"),s=document.getElementById("api-access-body"),n=document.getElementById("btn-save-api-settings"),o=document.getElementById("btn-generate-api-key");t&&t.addEventListener("change",()=>{let a=t.checked,i=t.parentElement.querySelector(".vs-toggle-track"),r=t.parentElement.querySelector(".vs-toggle-thumb");i&&(i.style.background=a?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"),r&&(r.style.left=a?"18px":"2px"),s&&(s.style.opacity=a?"":"0.4",s.style.pointerEvents=a?"":"none")}),n&&n.addEventListener("click",async()=>{var l,c,d,u,p;if((l=window.demoGuard)!=null&&l.call(window))return;let a=document.getElementById("save-api-status");n.disabled=!0,n.textContent="Saving...";let i={agent_api_enabled:((c=document.getElementById("set-api-enabled"))==null?void 0:c.checked)||!1,agent_api_allowed_origins:((u=(d=document.getElementById("set-api-origins"))==null?void 0:d.value)==null?void 0:u.trim())||"*"},r=await Dn(i);n.disabled=!1,n.textContent="Save API Settings",r.ok?(T("API settings saved","success"),a&&(a.textContent="Saved",a.className="text-xs text-vs-success",a.classList.remove("hidden"),setTimeout(()=>a.classList.add("hidden"),2e3))):T(((p=r.error)==null?void 0:p.message)||"Failed to save","error")}),Jo(),o&&o.addEventListener("click",()=>{var a;(a=window.demoGuard)!=null&&a.call(window)||Pf()})}var hi={owner:["pages:read","pages:write","settings:read","settings:write","compile:trigger","publish:trigger","submissions:read","assets:read","assets:write","tools:invoke"],editor:["pages:read","pages:write","compile:trigger","submissions:read","assets:read","assets:write","tools:invoke"],agent:["pages:read","pages:write","settings:read","compile:trigger","publish:trigger","submissions:read","assets:read","assets:write","tools:invoke"],viewer:["pages:read","settings:read","submissions:read","assets:read"]},Gc={"prompt:execute":["owner","editor","agent"],"mail:send":["owner"]};async function Jo(e={}){var s,n;let t=document.getElementById("api-keys-list");if(t)try{let o=new URLSearchParams(e).toString(),a=await W.get(`/settings/api-keys${o?`?${o}`:""}`);if(!a.ok){T(((s=a.error)==null?void 0:s.message)||"API keys could not be loaded.","error");return}let i=((n=a.data)==null?void 0:n.keys)||[];if(i.length===0&&!(a.data.pending_secrets||[]).length&&!Number(e.offset)){t.innerHTML=`
        <div style="text-align: center; padding: 24px 16px; color: var(--vs-text-ghost);">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 8px; opacity: 0.35;">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <rect x="10" y="10" width="4" height="5" rx="1"/>
            <circle cx="12" cy="9" r="1.5"/>
          </svg>
          <p style="font-size: 13px; margin: 0 0 4px; font-weight: 500;">No API keys yet</p>
          <p style="font-size: 11px; margin: 0;">Generate a key to let external applications manage your site.</p>
        </div>`;return}t.innerHTML=`
      <div style="display: flex; flex-direction: column; gap: 8px;">
        ${i.map(l=>{let c=l.last_used_at?new Date(l.last_used_at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"Never",d=new Date(l.created_at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}),p={agent:"var(--vs-accent)",editor:"#3b82f6",viewer:"var(--vs-text-ghost)",owner:"#8b5cf6"}[l.role]||"var(--vs-text-ghost)",f=(Array.isArray(l.scopes)?l.scopes:typeof l.scopes=="string"?JSON.parse(l.scopes||"[]"):[]).includes("prompt:execute");return`
            <div class="vs-api-key-row" style="display: flex; align-items: center; gap: 14px; padding: 14px 16px; border: 1px solid var(--vs-border-subtle); border-radius: var(--radius-lg); background: var(--vs-bg-base); transition: border-color 0.15s ease, box-shadow 0.2s ease;">
              <div style="width: 36px; height: 36px; border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: color-mix(in srgb, ${p} 10%, var(--vs-bg-surface)); border: 1px solid color-mix(in srgb, ${p} 18%, transparent);">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${p}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div style="display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1;">
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span style="font-size: 13px; font-weight: 600; color: var(--vs-text-primary); letter-spacing: -0.01em;">${h(l.label||"Unnamed")}</span>
                  <span style="font-size: 10px; font-weight: 600; padding: 1px 7px; border-radius: var(--radius-full); color: ${p}; background: color-mix(in srgb, ${p} 10%, var(--vs-bg-surface)); border: 1px solid color-mix(in srgb, ${p} 20%, transparent); text-transform: capitalize;">${h(l.role||"agent")}</span>
                  ${f?'<span style="font-size: 9px; font-weight: 700; padding: 1px 6px; border-radius: var(--radius-full); color: var(--vs-accent); background: color-mix(in srgb, var(--vs-accent) 8%, var(--vs-bg-surface)); border: 1px solid color-mix(in srgb, var(--vs-accent) 20%, transparent); letter-spacing: 0.5px;">AI</span>':""}
                </div>
                <div style="font-size: 11px; color: var(--vs-text-ghost); display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                  <code style="font-size: 10px; font-family: var(--font-mono); background: var(--vs-bg-inset); padding: 1px 5px; border-radius: var(--radius-xs); border: 1px solid var(--vs-border-subtle);">${h(l.key_prefix||"???")}\u2026</code>
                  <span>Created ${d}</span>
                  <span>\xB7 Last used: ${c}</span>
                </div>
              </div>
              <button class="vs-btn vs-btn-ghost vs-btn-xs btn-revoke-key" data-id="${l.id}" style="color: var(--vs-text-ghost); white-space: nowrap; flex-shrink: 0;" title="Revoke">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                Revoke
              </button>
            </div>`}).join("")}
      </div>`;let r=a.data.pending_secrets||[];r.length&&t.insertAdjacentHTML("beforeend",`<div class="mt-4">
      <p class="text-xs text-vs-text-tertiary">Claim each new key once within 15 minutes. If a claim response is lost, revoke the key and create a replacement.</p>
      ${r.map(l=>`<div class="flex items-center justify-between gap-3 mt-3">
        <span class="text-sm text-vs-text-secondary">${h(l.label)}</span>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-rest-claim="${h(l.plan_id)}">Claim credential</button>
      </div>`).join("")}</div>`),t.querySelectorAll("[data-rest-claim]").forEach(l=>l.addEventListener("click",async()=>{var d,u;l.disabled=!0;let c=await W.post(`/settings/mcp/approvals/${l.dataset.restClaim}/reveal`,{});if(!c.ok){T(((d=c.error)==null?void 0:d.message)||"This key could not be claimed. Reload the list to check it.","error");return}Df(c.data.key,((u=r.find(p=>p.plan_id===l.dataset.restClaim))==null?void 0:u.label)||"API key"),Jo()})),(Number(e.offset)||a.data.next_offset!==null)&&(t.insertAdjacentHTML("beforeend",`<div class="flex gap-3 items-center mt-4">
        <span class="text-xs text-vs-text-tertiary">${a.data.total} API keys</span>
        ${Number(e.offset)?`<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-key-page="${Math.max(0,Number(e.offset)-50)}">Previous</button>`:""}
        ${a.data.next_offset!==null?`<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-key-page="${a.data.next_offset}">Next</button>`:""}</div>`),t.querySelectorAll("[data-key-page]").forEach(l=>l.addEventListener("click",()=>Jo({offset:l.dataset.keyPage,inventory_version:a.data.inventory_version})))),t.querySelectorAll(".btn-revoke-key").forEach(l=>{l.addEventListener("click",async()=>{var m,f,y;if((m=window.demoGuard)!=null&&m.call(window))return;let c=l.dataset.id;if(l.dataset.confirm!=="true"){l.dataset.confirm="true",l.innerHTML='<span style="font-size: 11px; color: var(--vs-error);">Sure?</span>',setTimeout(()=>{l.dataset.confirm==="true"&&(l.dataset.confirm="",l.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg> Revoke')},3e3);return}let d=l.closest(".vs-api-key-row");d&&(d.style.opacity="0.4");let u=`/settings/api-keys/${c}`,p=await we(u,Ze(u,"delete")||{version:(f=i.find(g=>String(g.id)===c))==null?void 0:f.version},"delete");if(!p.ok){d&&(d.style.opacity=""),T(((y=p.error)==null?void 0:y.message)||"The key could not be revoked.","error");return}T("API key revoked","success"),Jo()})})}catch{t.innerHTML='<div style="font-size: 12px; color: var(--vs-text-ghost); text-align: center; padding: 16px 0;">Could not load API keys.</div>'}}function Pf(){let e=document.getElementById("generate-key-modal");e&&e.remove();let t=document.createElement("div");t.className="vs-modal-overlay",t.id="generate-key-modal",t.innerHTML=`
    <div class="vs-modal" style="max-width: 440px;">
      <div class="vs-modal-header">
        <h3 class="vs-modal-title">Generate API Key</h3>
        <p class="vs-modal-desc">Create a key to let external tools and AI agents manage your site programmatically.</p>
      </div>
      <div class="vs-modal-body">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label for="gen-key-label" style="display: block; font-size: 13px; font-weight: 500; color: var(--vs-text-secondary); margin-bottom: 6px;">Label</label>
            <input id="gen-key-label" type="text" class="vs-input" placeholder="e.g. My Website Automation" autofocus />
          </div>
          <div>
            <label for="gen-key-role" style="display: block; font-size: 13px; font-weight: 500; color: var(--vs-text-secondary); margin-bottom: 6px;">Role</label>
            <select id="gen-key-role" class="vs-input">
              <option value="agent" selected>Agent \u2014 full access (pages, assets, publish, tools)</option>
              <option value="editor">Editor \u2014 pages, assets, & tools (no publish or settings)</option>
              <option value="viewer">Viewer \u2014 read-only access</option>
              <option value="owner">Owner \u2014 all API settings and optional email access</option>
            </select>
          </div>
          <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 14px; margin-top: 2px;">
            <div style="font-size: 11px; font-weight: 600; color: var(--vs-text-ghost); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">Optional capabilities</div>
            <label id="gen-key-prompt-toggle" class="vs-checkbox-label" style="display: flex; align-items: flex-start; gap: 10px; cursor: pointer; padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--vs-border-subtle); background: var(--vs-bg-base); transition: border-color 0.15s ease, background 0.15s ease; position: relative;">
              <input type="checkbox" id="gen-key-prompt-execute" class="vs-checkbox" />
              <span class="vs-checkbox-box" style="margin-top: 1px;"></span>
              <div style="display: flex; flex-direction: column; gap: 3px; min-width: 0;">
                <span style="font-size: 13px; font-weight: 500; color: var(--vs-text-primary);">AI Prompt Execution</span>
                <span style="font-size: 11px; color: var(--vs-text-ghost); line-height: 1.4;">Allow this key to run AI prompts that can create pages, edit content, and modify your site. Requires exec() on the server.</span>
              </div>
            </label>
            <label id="gen-key-mail-toggle" class="vs-checkbox-label" style="display: flex; align-items: flex-start; gap: 10px; margin-top: 10px; padding: 10px 12px; border: 1px solid var(--vs-border-subtle); border-radius: var(--radius-md);">
              <input type="checkbox" id="gen-key-mail-send" class="vs-checkbox" />
              <span class="vs-checkbox-box" style="margin-top: 1px;"></span>
              <span><span style="display: block; font-size: 13px; font-weight: 500;">Send form and Action notifications</span><span style="display: block; font-size: 11px; color: var(--vs-text-ghost);">Owner access required. Real submissions may send the notifications configured for that form or Action.</span></span>
            </label>
          </div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button class="vs-btn vs-btn-secondary vs-btn-sm" id="cancel-generate-key">Cancel</button>
        <button class="vs-btn vs-btn-primary vs-btn-sm" id="confirm-generate-key">Generate</button>
      </div>
    </div>`,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-visible"));let s=()=>Be(t),n=p=>{p.key==="Escape"&&(p.preventDefault(),s())};document.addEventListener("keydown",n);let o=new MutationObserver(()=>{document.body.contains(t)||(document.removeEventListener("keydown",n),o.disconnect())});o.observe(document.body,{childList:!0}),Re(t,s),t.querySelector("#cancel-generate-key").addEventListener("click",s);let a=t.querySelector("#gen-key-label");a==null||a.addEventListener("keydown",p=>{var m;p.key==="Enter"&&(p.preventDefault(),(m=t.querySelector("#confirm-generate-key"))==null||m.click())});let i=t.querySelector("#gen-key-prompt-execute"),r=t.querySelector("#gen-key-prompt-toggle"),l=i,c=r==null?void 0:r.querySelector('span[style*="font-size: 11px"]'),d=p=>{let m=t.querySelector("#gen-key-mail-send"),f=t.querySelector("#gen-key-mail-toggle");m&&(m.disabled=!Gc["mail:send"].includes(p),m.disabled&&(m.checked=!1),f.style.opacity=m.disabled?"0.45":"1"),(Gc["prompt:execute"]||[]).includes(p)?(l.disabled=!1,r.style.opacity="1",r.style.cursor="pointer",c&&(c.textContent="Allow this key to run AI prompts that can create pages, edit content, and modify your site. Requires exec() on the server.")):(l.checked=!1,l.disabled=!0,r.style.opacity="0.45",r.style.cursor="not-allowed",r.style.borderColor="var(--vs-border-subtle)",r.style.background="var(--vs-bg-base)",c&&(c.textContent="Not available for read-only roles. Prompt execution requires write access."))},u=t.querySelector("#gen-key-role");u==null||u.addEventListener("change",()=>d(u.value)),d((u==null?void 0:u.value)||"agent"),i==null||i.addEventListener("change",()=>{i.checked?(r.style.borderColor="color-mix(in srgb, var(--vs-accent) 40%, transparent)",r.style.background="color-mix(in srgb, var(--vs-accent) 4%, var(--vs-bg-base))"):(r.style.borderColor="var(--vs-border-subtle)",r.style.background="var(--vs-bg-base)")}),t.querySelector("#confirm-generate-key").addEventListener("click",async()=>{var w,k,$,x,E,S,_;let p=(k=(w=document.getElementById("gen-key-label"))==null?void 0:w.value)==null?void 0:k.trim(),m=(($=document.getElementById("gen-key-role"))==null?void 0:$.value)||"agent",f=(x=document.getElementById("gen-key-prompt-execute"))==null?void 0:x.checked,y=(E=document.getElementById("gen-key-mail-send"))==null?void 0:E.checked;if(!p){T("Please enter a label for the key","error");return}let g=t.querySelector("#confirm-generate-key");g.disabled=!0,g.textContent="Generating\u2026";let b={label:p,role:m,scopes:[...hi[m]||hi.agent]};f&&(b.scopes=[...hi[m]||hi.agent,"prompt:execute"]),y&&m==="owner"&&b.scopes.push("mail:send");let v=await we("/settings/api-keys",Ze("/settings/api-keys")||b);v.ok&&((S=v.data)!=null&&S.plan_id)?(s(),T("API key created. Claim it from the list to save it once.","success"),Jo()):(g.disabled=!1,g.textContent="Generate",T(((_=v.error)==null?void 0:_.message)||"Failed to generate key","error"))})}function Df(e,t){let s=document.getElementById("key-reveal-modal");s&&s.remove();let n=document.createElement("div");n.className="vs-modal-overlay",n.id="key-reveal-modal",n.innerHTML=`
    <div class="vs-modal" style="max-width: 640px;">
      <div class="vs-modal-header">
        <div style="display: flex; align-items: center; gap: 12px;">
          <div style="width: 36px; height: 36px; border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; background: color-mix(in srgb, #22c55e 10%, var(--vs-bg-surface)); border: 1px solid color-mix(in srgb, #22c55e 20%, transparent); flex-shrink: 0;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div>
            <h3 class="vs-modal-title" style="margin: 0;">Key Generated</h3>
            <p class="vs-modal-desc" style="margin: 2px 0 0;">${h(t)}</p>
          </div>
        </div>
      </div>
      <div class="vs-modal-body">
        <div style="position: relative; margin-bottom: 16px;">
          <input type="password" readonly id="revealed-key-input" class="vs-input" autocomplete="off" style="width: 100%; font-family: var(--font-mono); font-size: 12.5px; padding-right: 44px; letter-spacing: 0.01em; color: var(--vs-text-primary);" />
          <button id="copy-api-key" type="button" title="Copy" style="position: absolute; right: 1px; top: 1px; bottom: 1px; width: 40px; display: flex; align-items: center; justify-content: center; background: var(--vs-bg-surface); border: none; border-left: 1px solid var(--vs-border-subtle); border-radius: 0 var(--radius-md) var(--radius-md) 0; cursor: pointer; color: var(--vs-text-ghost); transition: color 0.15s ease;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>
        <div style="display: flex; gap: 10px; padding: 12px 14px; background: color-mix(in srgb, var(--vs-accent) 5%, var(--vs-bg-surface)); border: 1px solid color-mix(in srgb, var(--vs-accent) 15%, transparent); border-radius: var(--radius-md);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--vs-accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0; margin-top: 1px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          <div>
            <p style="font-size: 12px; color: var(--vs-text-secondary); margin: 0; font-weight: 500;">Store this key securely</p>
            <p style="font-size: 11px; color: var(--vs-text-ghost); margin: 3px 0 0; line-height: 1.45;">This key won\u2019t be shown again. If you lose it, revoke it and generate a new one.</p>
          </div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button class="vs-btn vs-btn-primary vs-btn-sm" id="close-key-reveal">Done</button>
      </div>
    </div>`,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("is-visible"));let o=()=>{e="";let l=n.querySelector("#revealed-key-input");l&&(l.value="",l.removeAttribute("value")),Be(n)},a=l=>{l.key==="Escape"&&(l.preventDefault(),o())};document.addEventListener("keydown",a);let i=new MutationObserver(()=>{document.body.contains(n)||(document.removeEventListener("keydown",a),i.disconnect())});i.observe(document.body,{childList:!0}),Re(n,o),n.querySelector("#close-key-reveal").addEventListener("click",o);let r=n.querySelector("#revealed-key-input");r.value=e,r.focus(),r==null||r.addEventListener("focus",()=>r.select()),n.querySelector("#copy-api-key").addEventListener("click",async()=>{let l=n.querySelector("#copy-api-key");try{await navigator.clipboard.writeText(e),l.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',l.style.color="#22c55e",setTimeout(()=>{l.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',l.style.color=""},2e3)}catch{r==null||r.select()}})}function Jc(e,{actor:t=()=>null,storage:s=globalThis.sessionStorage,onError:n=()=>{}}={}){let o=new Map,a=new Map,i=new Map,r=t(),l=()=>(r!==t()&&(r=t(),o.clear(),a.clear()),r),c=async w=>[...new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",new TextEncoder().encode(w)))].map(k=>k.toString(16).padStart(2,"0")).join(""),d=w=>typeof w=="string"&&/^[a-f0-9]{64}$/.test(w),u=(w,k,$)=>`${w}:${k}:${$}`,p=w=>{var k;return w.includes("/bar-settings")?"bar":((k=/^\/agentic\/actions\/([^/?]+)(?:\/(?:duplicate))?$/.exec(w))==null?void 0:k[1])||"inventory"},m=(w,k)=>`vs_form_action:${t()}:${w}:${k}`,f=(w,k)=>{var E,S;if(!k)return;let $=w.split("?")[0],x=k.records||k.submissions||(k.record?[k.record]:[]);for(let _ of x){let q=_.kind||($.startsWith("/forms/")?"form":"action"),G=_.entity_id||_.form_id||_.action_id;G&&d(_.version)&&!o.has(u(q,G,_.record_id??_.id))&&o.set(u(q,G,_.record_id??_.id),_.version)}if(d(k.configuration_version)&&(a.has(p($))||a.set(p($),k.configuration_version),k.actions))for(let _ of k.actions)a.has(_.id)||a.set(_.id,k.configuration_version);if($.endsWith("/bar-settings")&&d(k.version)&&!a.has("bar")&&a.set("bar",k.version),d((E=k.operation)==null?void 0:E.version)){for(let _ of a.keys())a.set(_,k.operation.version);a.set(p($),k.operation.version)}for(let _ of[...k.changed_records||[],...(((S=k.operation)==null?void 0:S.versions)||[]).map(q=>({...q,kind:k.operation.kind,entity_id:k.operation.entity_id}))])d(_.version)&&o.set(u(_.kind,_.entity_id,_.record_id),_.version)},y=w=>({ok:!1,error:{code:"content_conflict",message:w}}),g=()=>y("The signed-in account changed. Reload before continuing."),b=async(w,k)=>{let $=l(),x=await e.get(w,k);return l()!==$?g():(x.ok&&f(w,x.data),x)},v=(w,k,$={},x)=>{let E=l(),S=k.split("?")[0];if(S.endsWith("/test")||S.endsWith("/manifest"))return e[w](k,$,x).then(H=>l()===E?H:g());let _=m(w,k),q=JSON.stringify($??{});if(i.has(_))return i.get(_).fingerprint===q?i.get(_).promise:Promise.resolve(y("Wait for the pending change before changing its input."));let G=(async()=>{var I;let H;try{H=JSON.parse((s==null?void 0:s.getItem(_))||"null")}catch{}let Y;try{Y=await c(q)}catch{return y("This browser cannot retain a secure change identity. Use a secure connection and retry.")}if(l()!==E)return g();if(H&&H.inputHash!==Y)return y("A previous change has no confirmed response. Retry that change before starting another.");let K=H?{...$||{},...H.metadata}:null;if(!K){if(typeof globalThis.crypto.randomUUID!="function")return y("This browser cannot create a secure change identity. Use a secure connection and retry.");K={...$||{},request_id:`studio_${globalThis.crypto.randomUUID().replaceAll("-","")}`};let C=/^\/forms\/([^/]+)\/submissions\/(\d+)$/.exec(S),j=/^\/agentic\/actions\/([^/]+)\/records\/(\d+)$/.exec(S);if(C||j){let P=C||j;if(K.version=o.get(u(C?"form":"action",decodeURIComponent(P[1]),P[2])),!K.version)return y("Reload this record before changing it. Its displayed version is unavailable.")}else if(S.endsWith("/records/bulk")){let P=decodeURIComponent(S.split("/")[3]);if(K.records=(K.record_ids||[]).map(O=>({record_id:Number(O),version:o.get(u("action",P,O))})),!K.records.length||K.records.some(O=>!O.version))return y("Reload the selected records before changing them.")}else if(S.endsWith("/records/purge")){let P=decodeURIComponent(S.split("/")[3]);K.before=new Date(Date.now()-Number(K.older_than_days??90)*864e5).toISOString();let O=await b(`/agentic/actions/${encodeURIComponent(P)}/records?date_to=${encodeURIComponent(K.before)}&per_page=100`);if(!O.ok)return O;K.records=O.data.records.map(U=>({record_id:U.id,version:U.version})),K.more=O.data.total>K.records.length}else if(K.configuration_version=a.get(p(S))||a.get("inventory"),!K.configuration_version)return y("Reload Action settings before changing them. Their displayed version is unavailable.");let R=Object.fromEntries(["request_id","version","configuration_version","records","before","more"].filter(P=>P in K).map(P=>[P,K[P]]));H={inputHash:Y,metadata:R};try{s==null||s.setItem(_,JSON.stringify(H))}catch{return y("This browser cannot retain the change identity. Enable session storage and retry.")}}if(l()!==E)return g();let J=await e[w](k,K,x);if(l()!==E)return g();if(J.ok){try{s==null||s.removeItem(_)}catch{}f(k,J.data)}else if(((I=J.error)==null?void 0:I.code)!=="network_error")try{s==null||s.removeItem(_)}catch{}return J.ok||n(J,{retry:()=>t()===E?v(w,k,$,x):Promise.resolve(y("The signed-in account changed. Reload before retrying."))}),J})();return i.set(_,{fingerprint:q,promise:G}),G.finally(()=>i.delete(_)),G};return{get:b,post:(w,k,$)=>v("post",w,k,$),put:(w,k,$)=>v("put",w,k,$),delete:(w,k,$)=>v("delete",w,k,$)}}var Le=Jc(W,{actor:()=>{var e;return((e=B.get("user"))==null?void 0:e.id)??null},onError(e,{retry:t}){var s,n;((s=e.error)==null?void 0:s.code)==="network_error"?fs("Change not confirmed. The exact request is kept.","Retry change",t,"warning"):((n=e.error)==null?void 0:n.code)==="content_conflict"&&T("This information changed elsewhere. Reload and review before saving.","warning")}});var on=()=>{var e;return((e=window.demoGuard)==null?void 0:e.call(window))||!1},qn=()=>{var e;return((e=window.viewerGuard)==null?void 0:e.call(window))||!1},il={confirmed:{bg:"var(--vs-success-dim)",text:"var(--vs-success)",label:"Confirmed"},pending:{bg:"var(--vs-info-dim)",text:"var(--vs-info)",label:"Pending"},cancelled:{bg:"var(--vs-error-dim)",text:"var(--vs-error)",label:"Cancelled"},completed:{bg:"var(--vs-accent-dim)",text:"var(--vs-accent)",label:"Completed"},rejected:{bg:"var(--vs-error-dim)",text:"var(--vs-error)",label:"Rejected"},"no-show":{bg:"var(--vs-bg-raised)",text:"var(--vs-text-ghost)",label:"No-show"},archived:{bg:"var(--vs-bg-raised)",text:"var(--vs-text-ghost)",label:"Archived"}},qf={contact:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',newsletter:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',reservation:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',appointment:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',"event-registration":'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',callback:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',"quote-request":'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',feedback:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',waitlist:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>'};function Zc(){return setTimeout(()=>Qc(),0),`
    <div>
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h1 class="vs-page-title">Agent Actions</h1>
            <p class="vs-page-subtitle">Define what AI agents and visitors can do on your website.</p>
          </div>
          <button id="btn-new-action" class="vs-btn vs-btn-primary vs-btn-sm">New Action</button>
        </div>
      </div>
      <div id="bar-settings-card"></div>
      <div id="actions-list-container">
        <div class="flex flex-col gap-4">
          ${[1,2,3].map(()=>`
            <div class="vs-form-card" style="pointer-events: none;">
              <div class="vs-form-card-icon" style="background: var(--vs-bg-raised); color: transparent;">
                <svg width="22" height="22" viewBox="0 0 24 24"></svg>
              </div>
              <div class="vs-form-card-body">
                <div style="height: 14px; width: 140px; background: var(--vs-bg-raised); border-radius: 4px; margin-bottom: 6px; animation: vs-skeleton-pulse 1.5s ease-in-out infinite;"></div>
                <div style="height: 11px; width: 220px; background: var(--vs-bg-raised); border-radius: 4px; animation: vs-skeleton-pulse 1.5s ease-in-out 0.1s infinite;"></div>
              </div>
              <div class="vs-form-card-right" style="opacity: 0.3;">
                <svg width="16" height="16" viewBox="0 0 24 24"></svg>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `}async function Qc(){var i,r,l,c,d,u,p;let e=document.getElementById("actions-list-container");if(!e)return;(i=document.getElementById("btn-new-action"))==null||i.addEventListener("click",async()=>{let m=await Xc();m!=null&&m.ok&&m.actionId&&(window.location.hash=`#/actions/${m.actionId}`)});let t=document.getElementById("bar-settings-card");if(t){let $=function(x){let E=document.getElementById("bar-color-swatch"),S=document.getElementById("bar-brand-hex"),_=document.getElementById("bar-brand-color");E&&(E.style.background=x),S&&S!==document.activeElement&&(S.value=x),_&&(_.value=x),document.querySelectorAll(".bar-color-preset").forEach(q=>{q.style.borderColor=q.dataset.color.toLowerCase()===x.toLowerCase()?"var(--vs-text-primary)":"transparent"})},{ok:m,data:f}=await Le.get("/agentic/actions/bar-settings"),y=m&&(f==null?void 0:f.settings)||{theme:"bottom-bar",visibility:"all-pages"},g=y.theme||"bottom-bar",b=y.visibility||"all-pages",v={"bottom-bar":`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: auto;">
        <rect x="1" y="1" width="118" height="70" rx="6" stroke="currentColor" stroke-width="1" opacity="0.2"/>
        <rect x="8" y="8" width="40" height="4" rx="2" fill="currentColor" opacity="0.12"/>
        <rect x="8" y="16" width="70" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <rect x="8" y="22" width="55" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <rect x="0" y="56" width="120" height="16" rx="0" fill="currentColor" opacity="0.1"/>
        <circle cx="30" cy="64" r="3.5" fill="currentColor" opacity="0.35"/>
        <circle cx="52" cy="64" r="3.5" fill="currentColor" opacity="0.35"/>
        <circle cx="74" cy="64" r="3.5" fill="currentColor" opacity="0.35"/>
      </svg>`,"floating-fab":`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: auto;">
        <rect x="1" y="1" width="118" height="70" rx="6" stroke="currentColor" stroke-width="1" opacity="0.2"/>
        <rect x="8" y="8" width="40" height="4" rx="2" fill="currentColor" opacity="0.12"/>
        <rect x="8" y="16" width="70" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <rect x="8" y="22" width="55" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <circle cx="100" cy="56" r="10" fill="currentColor" opacity="0.15" stroke="currentColor" stroke-width="1.5" stroke-opacity="0.3"/>
        <line x1="96" y1="56" x2="104" y2="56" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
        <line x1="100" y1="52" x2="100" y2="60" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
      </svg>`,"minimal-pill":`<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: auto;">
        <rect x="1" y="1" width="118" height="70" rx="6" stroke="currentColor" stroke-width="1" opacity="0.2"/>
        <rect x="8" y="8" width="40" height="4" rx="2" fill="currentColor" opacity="0.12"/>
        <rect x="8" y="16" width="70" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <rect x="8" y="22" width="55" height="3" rx="1.5" fill="currentColor" opacity="0.08"/>
        <rect x="32" y="56" width="56" height="12" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor" stroke-width="1" stroke-opacity="0.25"/>
        <circle cx="48" cy="62" r="2.5" fill="currentColor" opacity="0.3"/>
        <circle cx="60" cy="62" r="2.5" fill="currentColor" opacity="0.3"/>
        <circle cx="72" cy="62" r="2.5" fill="currentColor" opacity="0.3"/>
      </svg>`},w={"bottom-bar":"Bottom Bar","floating-fab":"Floating FAB","minimal-pill":"Minimal Pill"},k={"all-pages":"All Pages","homepage-only":"Homepage Only",hidden:"Hidden"};t.innerHTML=`
      <div class="vs-settings-card" style="margin-bottom: 20px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px;">
          <div>
            <h2 class="vs-settings-card-title" style="margin-bottom: 2px;">Actions Bar</h2>
            <p style="font-size: 12px; color: var(--vs-text-tertiary); margin: 0;">Bar settings are saved to your draft. Publish to update your site.</p>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <label style="font-size: 12px; color: var(--vs-text-secondary); white-space: nowrap;">Show on</label>
            <select id="bar-visibility" class="vs-input" style="font-size: 12px; height: 30px; padding: 4px 8px; min-width: 130px;">
              ${Object.entries(k).map(([x,E])=>`<option value="${x}" ${b===x?"selected":""}>${E}</option>`).join("")}
            </select>
          </div>
        </div>
        ${f!=null&&f.migration_required?'<p class="vs-settings-hint">Your saved bar settings need to be added to the draft before publishing.</p><button id="bar-migrate-settings" class="vs-btn vs-btn-secondary" type="button">Save these settings to draft</button>':""}
        <div id="bar-theme-picker" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
          ${Object.entries(v).map(([x,E])=>{let S=x===g;return`
              <button type="button" class="bar-theme-option" data-theme="${x}" style="
                border: 2px solid ${S?"var(--vs-accent)":"var(--vs-border-subtle)"};
                background: ${S?"color-mix(in srgb, var(--vs-accent) 5%, var(--vs-bg-surface))":"var(--vs-bg-surface)"};
                border-radius: var(--radius-lg, 10px);
                padding: 14px 12px 10px;
                cursor: pointer;
                display: flex; flex-direction: column; align-items: center; gap: 8px;
                transition: border-color 0.2s, background 0.2s, box-shadow 0.2s, transform 0.12s;
                color: ${S?"var(--vs-accent)":"var(--vs-text-ghost)"};
                position: relative;
                outline: none;
              "
                onmouseenter="if(!this.classList.contains('active')){this.style.borderColor='var(--vs-border-medium)';this.style.transform='translateY(-1px)';this.style.boxShadow='0 2px 8px rgba(0,0,0,0.06)';}"
                onmouseleave="if(!this.classList.contains('active')){this.style.borderColor='var(--vs-border-subtle)';this.style.transform='';this.style.boxShadow='';}"
              >
                <div style="width: 100%; max-width: 120px;">${E}</div>
                <span style="font-size: 11px; font-weight: 500; letter-spacing: 0.01em;
                  color: ${S?"var(--vs-accent)":"var(--vs-text-secondary)"};">${w[x]}</span>
                ${S?`<div style="
                  position: absolute; top: 8px; right: 8px; width: 16px; height: 16px;
                  background: var(--vs-accent); border-radius: 50%; display: flex;
                  align-items: center; justify-content: center;
                "><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>`:""}
              </button>
            `}).join("")}
        </div>
        <div style="display: flex; gap: 20px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--vs-border-subtle); flex-wrap: wrap; align-items: flex-start;">
          <div style="min-width: 140px;">
            <label style="font-size: 12px; font-weight: 500; color: var(--vs-text-secondary); display: block; margin-bottom: 8px;">Color Scheme</label>
            <div id="bar-scheme-picker" style="display: inline-flex; border: 1px solid var(--vs-border-subtle); border-radius: 8px; overflow: hidden;">
              ${["light","dark"].map(x=>{let E=x===(y.color_scheme||"light");return`<button type="button" class="bar-scheme-btn" data-scheme="${x}" style="
                  border: none; padding: 7px 16px; font-size: 12px; font-weight: 500; cursor: pointer;
                  background: ${E?"var(--vs-accent)":"var(--vs-bg-surface)"};
                  color: ${E?"#fff":"var(--vs-text-secondary)"};
                  transition: background 0.15s, color 0.15s;
                  display: inline-flex; align-items: center; gap: 6px;
                ">${{light:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',dark:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'}[x]} ${x.charAt(0).toUpperCase()+x.slice(1)}</button>`}).join("")}
            </div>
          </div>
          <div style="flex: 1; min-width: 200px;">
            <label style="font-size: 12px; font-weight: 500; color: var(--vs-text-secondary); display: block; margin-bottom: 8px;">Brand Color</label>
            <div style="display: flex; align-items: center; gap: 10px;">
              <label style="position: relative; cursor: pointer; flex-shrink: 0;">
                <input type="color" id="bar-brand-color" value="${y.brand_color||"#EA580C"}" style="
                  position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
                ">
                <div id="bar-color-swatch" style="
                  width: 32px; height: 32px; border-radius: 8px;
                  background: ${y.brand_color||"#EA580C"};
                  border: 2px solid var(--vs-border-subtle);
                  transition: border-color 0.15s, box-shadow 0.15s;
                  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
                "></div>
              </label>
              <input type="text" id="bar-brand-hex" class="vs-input" value="${y.brand_color||"#EA580C"}" placeholder="#EA580C" style="
                font-size: 12px; height: 32px; padding: 4px 8px; width: 88px; font-family: var(--font-mono, monospace); letter-spacing: 0.02em;
              ">
              <div style="display: flex; gap: 5px; flex-wrap: wrap;">
                ${["#EA580C","#2563EB","#059669","#7C3AED","#DB2777","#D97706","#0891B2","#374151"].map(x=>`
                  <button type="button" class="bar-color-preset" data-color="${x}" title="${x}" style="
                    width: 22px; height: 22px; border-radius: 50%; border: 2.5px solid transparent;
                    background: ${x}; cursor: pointer; transition: border-color 0.12s, transform 0.12s;
                    flex-shrink: 0; box-shadow: inset 0 0 0 1px rgba(0,0,0,0.1);
                  "
                    onmouseenter="this.style.transform='scale(1.15)';"
                    onmouseleave="this.style.transform='';"
                  ></button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>
    `,document.querySelectorAll(".bar-theme-option").forEach(x=>{x.addEventListener("click",async()=>{let E=x.dataset.theme;document.querySelectorAll(".bar-theme-option").forEach(_=>{let q=_.dataset.theme===E;_.style.borderColor=q?"var(--vs-accent)":"var(--vs-border-subtle)",_.style.background=q?"color-mix(in srgb, var(--vs-accent) 5%, var(--vs-bg-surface))":"var(--vs-bg-surface)",_.style.color=q?"var(--vs-accent)":"var(--vs-text-ghost)",_.classList.toggle("active",q);let G=_.querySelector("span");G&&(G.style.color=q?"var(--vs-accent)":"var(--vs-text-secondary)");let H=_.querySelector('[style*="position: absolute"]');if(H&&!q&&H.remove(),q&&!_.querySelector('[style*="position: absolute"]')){let Y=document.createElement("div");Y.style.cssText="position:absolute;top:8px;right:8px;width:16px;height:16px;background:var(--vs-accent);border-radius:50%;display:flex;align-items:center;justify-content:center;",Y.innerHTML='<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',_.appendChild(Y)}});let{ok:S}=await Le.put("/agentic/actions/bar-settings",{theme:E});S&&(x.style.boxShadow="0 0 0 3px var(--vs-accent-dim)",setTimeout(()=>x.style.boxShadow="",400),T("Bar style saved to draft","success"))})}),(r=document.getElementById("bar-migrate-settings"))==null||r.addEventListener("click",async()=>{let{ok:x,error:E}=await Le.put("/agentic/actions/bar-settings",y);x?(T("Bar settings saved to draft","success"),await Qc()):T((E==null?void 0:E.message)||"Could not save bar settings.","error")}),(l=document.getElementById("bar-visibility"))==null||l.addEventListener("change",async x=>{let{ok:E}=await Le.put("/agentic/actions/bar-settings",{visibility:x.target.value});E&&T("Bar visibility saved to draft","success")}),document.querySelectorAll(".bar-scheme-btn").forEach(x=>{x.addEventListener("click",async()=>{let E=x.dataset.scheme;document.querySelectorAll(".bar-scheme-btn").forEach(_=>{let q=_.dataset.scheme===E;_.style.background=q?"var(--vs-accent)":"var(--vs-bg-surface)",_.style.color=q?"#fff":"var(--vs-text-secondary)"});let{ok:S}=await Le.put("/agentic/actions/bar-settings",{color_scheme:E});S&&T("Color scheme updated","success")})}),(c=document.getElementById("bar-brand-color"))==null||c.addEventListener("input",x=>{$(x.target.value)}),(d=document.getElementById("bar-brand-color"))==null||d.addEventListener("change",async x=>{let{ok:E}=await Le.put("/agentic/actions/bar-settings",{brand_color:x.target.value});E&&T("Brand color updated","success")}),(u=document.getElementById("bar-brand-hex"))==null||u.addEventListener("change",async x=>{let E=x.target.value.trim();if(E.startsWith("#")||(E="#"+E),/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(E)){$(E);let{ok:S}=await Le.put("/agentic/actions/bar-settings",{brand_color:E});S&&T("Brand color updated","success")}}),document.querySelectorAll(".bar-color-preset").forEach(x=>{x.addEventListener("click",async()=>{let E=x.dataset.color;$(E);let{ok:S}=await Le.put("/agentic/actions/bar-settings",{brand_color:E});S&&T("Brand color updated","success")})}),$(y.brand_color||"#EA580C")}let{ok:s,data:n}=await Le.get("/agentic/actions");if(!s||!n){e.innerHTML='<div class="text-sm text-vs-error py-6">Failed to load actions.</div>';return}let o=n.actions||[];if(!o.length){e.innerHTML=`
      <div class="vs-empty-state">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon" style="color: var(--vs-accent);">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <p class="vs-empty-state-title">No actions yet</p>
          <p class="vs-empty-state-desc">Create your first agent action to let AI assistants and website visitors interact with your business \u2014 reservations, appointments, quotes, and more.</p>
          <button id="btn-empty-new-action" class="vs-btn vs-btn-primary vs-btn-sm" style="margin-top: 12px;">${L.plus} New Action</button>
        </div>
      </div>
    `,(p=document.getElementById("btn-empty-new-action"))==null||p.addEventListener("click",async()=>{let m=await Xc();m!=null&&m.ok&&m.actionId&&(window.location.hash=`#/actions/${m.actionId}`)});return}e.innerHTML=`
    <div id="actions-list" class="flex flex-col gap-4">
      ${o.map((m,f)=>{let y=m.active,g=m._stats||m.stats||{},b=g.total||0,v=g.last_created_at?As(g.last_created_at):"\u2014",w={calendar:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',utensils:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',"file-text":'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',list:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',"shopping-bag":'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',ticket:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',"message-square":'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',users:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',mail:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/></svg>'},k=w[m.icon]||w.circle;return`
          <div class="vs-action-list-row vs-form-card" data-action-id="${h(m.id)}" style="cursor: pointer; transition: box-shadow 0.15s ease;">
            <div class="vs-action-reorder" style="
              display: flex; flex-direction: column; gap: 1px; flex-shrink: 0;
              padding-right: 10px; margin-right: 4px;
              border-right: 1px solid var(--vs-border-subtle);
            ">
              <button type="button" class="action-move-up" title="Move up" style="
                border: none; background: none; cursor: pointer; padding: 2px; color: var(--vs-text-ghost);
                display: flex; align-items: center; justify-content: center; border-radius: 4px;
                transition: color 0.12s, background 0.12s;
              "
                onmouseenter="this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';"
                onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
              </button>
              <button type="button" class="action-move-down" title="Move down" style="
                border: none; background: none; cursor: pointer; padding: 2px; color: var(--vs-text-ghost);
                display: flex; align-items: center; justify-content: center; border-radius: 4px;
                transition: color 0.12s, background 0.12s;
              "
                onmouseenter="this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';"
                onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
            </div>
            <div class="vs-form-card-icon" style="color: ${y?"var(--vs-success)":"var(--vs-text-ghost)"}; background: ${y?"color-mix(in srgb, var(--vs-success) 10%, transparent)":"var(--vs-bg-raised)"};">
              ${k}
            </div>
            <div class="vs-form-card-body">
              <div class="vs-form-card-name">${h(m.name||m.id)}</div>
              ${m.description?`<div class="vs-form-card-desc">${h(m.description)}</div>`:""}
              <div class="vs-form-card-meta">
                <span class="vs-status-pill" style="
                  background: ${y?"var(--vs-success-dim)":"var(--vs-bg-raised)"};
                  color: ${y?"var(--vs-success)":"var(--vs-text-ghost)"};
                  font-size: 11px; padding: 1px 8px;
                ">${y?"Active":"Draft"}</span>
                <span class="vs-form-card-dot">\xB7</span>
                <span>${b} submission${b!==1?"s":""}</span>
                ${g.today>0?`<span class="vs-form-card-dot">\xB7</span><span>+${g.today} today</span>`:""}
                <span class="vs-form-card-dot">\xB7</span>
                <span>${v}</span>
              </div>
            </div>
            <div class="vs-form-card-right">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="vs-form-card-chevron"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>
        `}).join("")}
    </div>
  `,document.querySelectorAll(".vs-action-list-row").forEach(m=>{m.addEventListener("click",f=>{if(f.target.closest(".vs-action-reorder"))return;let y=m.dataset.actionId;y&&(window.location.hash="#/actions/"+encodeURIComponent(y))})});async function a(){let m=document.querySelectorAll("#actions-list .vs-action-list-row"),f=Array.from(m).map(y=>y.dataset.actionId);await Le.post("/agentic/actions/reorder",{order:f})}document.querySelectorAll(".action-move-up").forEach(m=>{m.addEventListener("click",async f=>{f.preventDefault(),f.stopPropagation();let y=m.closest(".vs-action-list-row"),g=y==null?void 0:y.previousElementSibling;g&&(y.parentNode.insertBefore(y,g),y.style.boxShadow="0 0 0 2px var(--vs-accent-dim)",setTimeout(()=>y.style.boxShadow="",300),await a())})}),document.querySelectorAll(".action-move-down").forEach(m=>{m.addEventListener("click",async f=>{f.preventDefault(),f.stopPropagation();let y=m.closest(".vs-action-list-row"),g=y==null?void 0:y.nextElementSibling;g&&(y.parentNode.insertBefore(g,y),y.style.boxShadow="0 0 0 2px var(--vs-accent-dim)",setTimeout(()=>y.style.boxShadow="",300),await a())})})}async function Xc(){return new Promise(async e=>{var r;let{ok:t,data:s}=await Le.get("/agentic/actions/templates"),n=t&&(s==null?void 0:s.templates)||[],o=document.createElement("div");o.className="vs-modal-overlay",o.innerHTML=`
      <div class="vs-modal" style="max-width: 580px;">
        <div class="vs-modal-header" style="display: flex; align-items: flex-start; justify-content: space-between;">
          <h2 class="vs-modal-title" style="margin: 0;">${L.zap} New Agent Action</h2>
          <button id="close-new-action-modal" style="background: none; border: none; cursor: pointer; color: var(--vs-text-ghost); padding: 4px; margin: -4px -4px 0 0; line-height: 0; border-radius: var(--radius-md); transition: color 0.15s ease;" onmouseenter="this.style.color='var(--vs-text-primary)'" onmouseleave="this.style.color='var(--vs-text-ghost)'">${L.x}</button>
        </div>
        <div class="vs-modal-body" style="padding: 20px;">
          <p class="text-sm text-vs-text-secondary" style="margin-bottom: 16px;">Choose a template to get started:</p>
          <div id="template-grid" style="
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
            gap: 12px;
          ">
            ${n.map(l=>`
              <button class="vs-template-card" data-template-id="${h(l.id)}" style="
                display: flex; flex-direction: column; align-items: center;
                padding: 16px 12px; border-radius: 10px;
                border: 1.5px solid var(--vs-border);
                background: var(--vs-bg-floating);
                cursor: pointer; transition: all 0.15s ease;
                text-align: center; gap: 6px;
              ">
                <span style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: var(--radius-md); background: var(--vs-bg-raised); color: var(--vs-accent);">${qf[l.id]||L.zap}</span>
                <span style="font-size: 13px; font-weight: 600; color: var(--vs-text-primary);">${h(l.name)}</span>
                <span style="font-size: 11px; color: var(--vs-text-tertiary); line-height: 1.3;">${h(l.description||"")}</span>
              </button>
            `).join("")}
            <button class="vs-template-card" data-template-id="blank" style="
              display: flex; flex-direction: column; align-items: center;
              padding: 16px 12px; border-radius: 10px;
              border: 1.5px dashed var(--vs-border);
              background: transparent;
              cursor: pointer; transition: all 0.15s ease;
              text-align: center; gap: 6px;
            ">
              <span style="display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: var(--radius-md); background: transparent; color: var(--vs-text-ghost);">${L.plus}</span>
              <span style="font-size: 13px; font-weight: 600; color: var(--vs-text-secondary);">Blank</span>
              <span style="font-size: 11px; color: var(--vs-text-ghost); line-height: 1.3;">Start from scratch</span>
            </button>
          </div>
        </div>
      </div>
    `,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("is-visible"));let a=(l=null)=>{document.removeEventListener("keydown",i),o.classList.remove("is-visible"),setTimeout(()=>o.remove(),200),e(l)},i=l=>{l.key==="Escape"&&(l.preventDefault(),a())};document.addEventListener("keydown",i),Re(o,a),(r=document.getElementById("close-new-action-modal"))==null||r.addEventListener("click",()=>a()),o.querySelectorAll(".vs-template-card").forEach(l=>{l.addEventListener("mouseenter",()=>{l.style.borderColor="var(--vs-accent)",l.style.background="var(--vs-bg-raised)"}),l.addEventListener("mouseleave",()=>{l.style.borderColor=(l.dataset.templateId==="blank","var(--vs-border)"),l.style.background=l.dataset.templateId==="blank"?"transparent":"var(--vs-bg-floating)"}),l.addEventListener("click",async()=>{var d,u;let c=l.dataset.templateId;if(o.querySelectorAll(".vs-template-card").forEach(p=>{p.style.pointerEvents="none",p.style.opacity="0.5"}),l.style.opacity="1",l.style.borderColor="var(--vs-accent)",c==="blank"){let p={id:"new-action-"+Date.now().toString(36).slice(-4),name:"New Action",description:"",category:"general",active:!1,fields:[{name:"email",type:"email",label:"Email",placeholder:"you@example.com",required:!0}],responses:{success:"Submission received. Your confirmation code is {confirmation_code}."}},{ok:m,data:f}=await Le.post("/agentic/actions",p);m&&(f!=null&&f.action)?(T("Action created","success"),a({ok:!0,actionId:f.action.id})):(T(((d=f==null?void 0:f.error)==null?void 0:d.message)||"Failed to create action","error"),a())}else{let{ok:p,data:m}=await Le.post("/agentic/actions/from-template",{template_id:c});p&&(m!=null&&m.action)?(T(`${m.action.name} created`,"success"),a({ok:!0,actionId:m.action.id})):(T(((u=m==null?void 0:m.error)==null?void 0:u.message)||"Failed to create action","error"),a())}})})})}function eu(e){return setTimeout(()=>wi(e),0),`
    <div>
      <div id="action-detail-header">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading action...</div>
      </div>
      <div id="action-detail-body"></div>
      <div id="action-records">
        <div class="text-sm text-vs-text-ghost py-4 text-center">Loading records...</div>
      </div>
    </div>
  `}async function wi(e){var c,d,u,p,m,f,y,g,b,v,w,k,$,x,E,S,_,q,G,H;let t=document.getElementById("action-detail-header"),s=document.getElementById("action-detail-body"),n=document.getElementById("action-records");if(!t)return;let{ok:o,data:a}=await Le.get(`/agentic/actions/${encodeURIComponent(e)}`);if(!o||!a){t.innerHTML='<div class="text-sm text-vs-error py-6">Action not found.</div>',s&&(s.innerHTML=""),n&&(n.innerHTML="");return}let i=a.action,r=a.stats||{},l=i.active;if(t.innerHTML=`
    <div class="vs-page-header" style="margin-bottom: 0;">
      <div class="flex items-center gap-2 mb-2">
        <a href="#/actions" class="text-sm text-vs-text-tertiary hover:text-vs-text-secondary transition-colors">Actions</a>
        <span class="text-sm text-vs-text-ghost">/</span>
        <span class="text-sm text-vs-text-secondary font-medium">${h(i.name||e)}</span>
      </div>
      <div class="flex items-center justify-between gap-4 flex-wrap">
        <h1 class="vs-page-title">${h(i.name||e)}</h1>
        <div class="flex items-center gap-2 flex-wrap">
          <button id="btn-toggle-active" class="vs-btn ${l?"vs-btn-secondary":"vs-btn-primary"} vs-btn-sm" title="${l?"Deactivate this action":"Activate this action on your website"}">
            ${l?"\u25CF Live \u2014 click to deactivate":"\u25CB Draft \u2014 click to go live"}
          </button>
          <button id="btn-duplicate-action" class="vs-btn vs-btn-ghost vs-btn-sm" title="Duplicate">
            ${L.copy} Duplicate
          </button>
          <button id="btn-delete-action" class="vs-btn vs-btn-ghost vs-btn-sm" style="color: var(--vs-error);" title="Delete">
            ${L.trash}
          </button>
        </div>
      </div>
    </div>

    <div class="vs-form-stats-row">
      <div class="vs-form-stat">
        <span class="vs-form-stat-value">${r.total||0}</span>
        <span class="vs-form-stat-label">Total</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-info)">${((c=r.by_status)==null?void 0:c.pending)||0}</span>
        <span class="vs-form-stat-label">Pending</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-success)">${((d=r.by_status)==null?void 0:d.confirmed)||0}</span>
        <span class="vs-form-stat-label">Confirmed</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-accent)">${((u=r.by_status)==null?void 0:u.completed)||0}</span>
        <span class="vs-form-stat-label">Completed</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value">${r.today||0}</span>
        <span class="vs-form-stat-label">Today</span>
      </div>
    </div>
  `,s){let U=function(D){let N=D.querySelector(".field-required");if(!N)return;let te=D.querySelectorAll("span")[0],ne=D.querySelectorAll("span")[1],_e=()=>{te.style.background=N.checked?"var(--vs-accent)":"var(--vs-border-medium, #ccc)",ne.style.left=N.checked?"18px":"2px"};N.addEventListener("change",_e)},pe=function(D){return D.toLowerCase().replace(/[àáâãäå]/g,"a").replace(/[èéêë]/g,"e").replace(/[ìíîï]/g,"i").replace(/[òóôõö]/g,"o").replace(/[ùúûü]/g,"u").replace(/[ñ]/g,"n").replace(/[ç]/g,"c").replace(/\s+/g,"_").replace(/[^a-z0-9_]/g,"").replace(/^[0-9_]+/,"").replace(/_+/g,"_").replace(/_$/,"")},be=function(){let D=document.querySelectorAll("#action-fields-builder .vs-field-row"),N=[],te=new Set;return D.forEach(ne=>{var F,V,z,oe;let _e=((V=(F=ne.querySelector(".field-label"))==null?void 0:F.value)==null?void 0:V.trim())||"",Q=((z=ne.querySelector(".field-type"))==null?void 0:z.value)||"text",M=((oe=ne.querySelector(".field-required"))==null?void 0:oe.checked)||!1,A=_e?pe(_e):"";if(te.has(A)){let Z=2;for(;te.has(A+"_"+Z);)Z++;A=A+"_"+Z}if(te.add(A),A&&_e){let Z={name:A,type:Q,label:_e,required:M},ae=ne.dataset.placeholder;ae&&(Z.placeholder=ae);let le=ne.dataset.default;le&&(Z.default_value=le);let ce=ne.dataset.description;ce&&(Z.description=ce);let $e=ne.dataset.min;$e!==""&&$e!==void 0&&(Z.min=Number($e));let he=ne.dataset.max;he!==""&&he!==void 0&&(Z.max=Number(he));let He=ne.dataset.maxlength;He&&(Z.max_length=Number(He));let ke=ne.dataset.minlength;ke&&(Z.min_length=Number(ke));let xe=ne.dataset.options;if(xe)try{Z.options=JSON.parse(xe)}catch{Z.options=xe.split(",").map(dt=>dt.trim()).filter(Boolean)}if(Q==="file"){let Me=ne.dataset.allowedExtensions;if(Me)try{Z.allowed_extensions=JSON.parse(Me)}catch{Z.allowed_extensions=Me.split(",").map(de=>de.trim().toLowerCase()).filter(Boolean)}let dt=ne.dataset.maxSizeMb;dt&&(Z.max_size_mb=Number(dt))}Q==="checkbox"&&ne.dataset.checkedDefault==="true"&&(Z.checked_default=!0),N.push(Z)}}),N},st=function(D){var N,te;(N=D.querySelector(".field-move-up"))==null||N.addEventListener("click",()=>{let ne=D.previousElementSibling;ne&&(D.parentNode.insertBefore(D,ne),D.style.boxShadow="0 0 0 2px var(--vs-accent-dim)",setTimeout(()=>D.style.boxShadow="",300))}),(te=D.querySelector(".field-move-down"))==null||te.addEventListener("click",()=>{let ne=D.nextElementSibling;ne&&(D.parentNode.insertBefore(ne,D),D.style.boxShadow="0 0 0 2px var(--vs-accent-dim)",setTimeout(()=>D.style.boxShadow="",300))})},Ge=function(D){D.addEventListener("click",async()=>{let N=D.closest(".vs-field-row");await Ie({title:"Remove Field",description:"Remove this field from this action? Click Save Fields to apply the change.",confirmLabel:"Remove",danger:!0})&&(N.style.opacity="0",N.style.transform="translateX(20px)",N.style.transition="opacity 0.2s, transform 0.2s",setTimeout(()=>N.remove(),200))})},kt=function(D){D&&D.addEventListener("click",()=>{var _e,Q,M;let N=D.closest(".vs-field-row");if(!N)return;let te=((_e=N.querySelector(".field-type"))==null?void 0:_e.value)||"text",ne=((Q=N.querySelector(".field-label"))==null?void 0:Q.value)||((M=N.querySelector(".field-name"))==null?void 0:M.value)||"Field";qt(N,te,ne)})},qt=function(D,N,te){var de,Ae,ss,Nt,rt;(de=document.getElementById("vs-field-settings-modal"))==null||de.remove();let ne=D.dataset.placeholder||"",_e=D.dataset.default||"",Q=D.dataset.min||"",M=D.dataset.max||"",A=D.dataset.maxlength||"",F=D.dataset.options||"[]",V=D.dataset.description||"",z=["text","email","tel","url","textarea"].includes(N),oe=N==="number",Z=["text","email","tel","url","textarea"].includes(N),ae=["select","radio","multiselect"].includes(N),le=N==="multiselect",ce=N==="file",$e=N==="checkbox",he="display: block; font-size: 12px; font-weight: 500; color: var(--vs-text-secondary); margin-bottom: 6px;",He="margin-bottom: 16px;",ke="";if(z&&(ke+=`<div style="${He}">
          <label style="${he}">Placeholder</label>
          <input type="text" id="fs-placeholder" class="vs-input" value="${X(ne)}" placeholder="e.g. Enter your email\u2026" />
        </div>`),!ce&&!$e&&(ke+=`<div style="${He}">
          <label style="${he}">Default Value</label>
          <input type="${oe?"number":"text"}" id="fs-default" class="vs-input" value="${X(_e)}" placeholder="Pre-filled value" />
        </div>`),$e&&(ke+=`<div style="${He}">
          <label style="${he}">Value <span style="color: var(--vs-text-ghost); font-weight: 400;">(sent when checked \u2014 defaults to field name if empty)</span></label>
          <input type="text" id="fs-default" class="vs-input" value="${X(_e)}" placeholder="e.g. yes, true, 1" />
        </div>
        <div style="${He}">
          <label style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
            <span style="position: relative; display: inline-flex; align-items: center; width: 36px; height: 20px; flex-shrink: 0;">
              <input type="checkbox" id="fs-checked-default" ${D.dataset.checkedDefault==="true"?"checked":""} style="position: absolute; opacity: 0; width: 0; height: 0;" />
              <span style="
                position: absolute; inset: 0; border-radius: 10px;
                background: ${D.dataset.checkedDefault==="true"?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"};
                transition: background 0.2s ease;
              "></span>
              <span style="
                position: absolute; left: ${D.dataset.checkedDefault==="true"?"18px":"2px"}; top: 2px;
                width: 16px; height: 16px; border-radius: 50%;
                background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                transition: left 0.2s ease;
              "></span>
            </span>
            <span style="font-size: 12px; font-weight: 500; color: var(--vs-text-secondary);">Selected by default</span>
          </label>
        </div>`),oe&&(ke+=`<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; ${He}">
          <div>
            <label style="${he}">Minimum</label>
            <input type="number" id="fs-min" class="vs-input" value="${X(Q)}" placeholder="No limit" />
          </div>
          <div>
            <label style="${he}">Maximum</label>
            <input type="number" id="fs-max" class="vs-input" value="${X(M)}" placeholder="No limit" />
          </div>
        </div>`),Z&&(ke+=`<div style="${He}">
          <label style="${he}">Max Length</label>
          <input type="number" id="fs-maxlength" class="vs-input" value="${X(A)}" placeholder="No limit" min="1" />
        </div>`),ae){let Oe;try{Oe=JSON.parse(F)}catch{Oe=F.split(",").map(nt=>nt.trim()).filter(Boolean)}let Xe;if(le){let ze=(D.dataset.default||"").split(",").map(nt=>nt.trim()).filter(Boolean);Xe=Oe.map(nt=>ze.includes(nt)?"[x] "+nt:nt).join(`
`)}else Xe=Oe.join(`
`);ke+=`<div style="${He}">
          <label style="${he}">Options <span style="color: var(--vs-text-ghost); font-weight: 400;">${le?"(one per line, prefix [x] for default)":"(one per line)"}</span></label>
          <textarea id="fs-options" class="vs-input" rows="5" placeholder="${le?`Option 1
[x] Option 2
[x] Option 3
Option 4`:`Option 1
Option 2
Option 3`}" style="height: auto; resize: vertical; min-height: 64px;">${h(Xe)}</textarea>
        </div>`}if(ce){let Oe=D.dataset.allowedExtensions||"",Xe=D.dataset.maxSizeMb||"10",ze;try{ze=Oe?JSON.parse(Oe):[]}catch{ze=[]}let nt=ze.join(", "),Vt=["pdf","doc","docx","xls","xlsx","csv","txt"],Co=["jpg","jpeg","png","gif","webp"],_o=["zip","rar"],Va=Vt.some(Xs=>ze.includes(Xs)),Wa=Co.some(Xs=>ze.includes(Xs)),Ga=_o.some(Xs=>ze.includes(Xs));ke+=`<div style="${He}">
          <label style="${he}">Allowed File Types</label>
          <div style="display: flex; gap: 12px; margin-bottom: 8px; flex-wrap: wrap;">
            <label class="vs-checkbox-label" style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; position: relative;">
              <input type="checkbox" class="vs-checkbox fs-ext-group" data-exts='${JSON.stringify(Vt)}' ${Va?"checked":""} />
              <span class="vs-checkbox-box"></span>
              Documents
            </label>
            <label class="vs-checkbox-label" style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; position: relative;">
              <input type="checkbox" class="vs-checkbox fs-ext-group" data-exts='${JSON.stringify(Co)}' ${Wa?"checked":""} />
              <span class="vs-checkbox-box"></span>
              Images
            </label>
            <label class="vs-checkbox-label" style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer; position: relative;">
              <input type="checkbox" class="vs-checkbox fs-ext-group" data-exts='${JSON.stringify(_o)}' ${Ga?"checked":""} />
              <span class="vs-checkbox-box"></span>
              Archives
            </label>
          </div>
          <input type="text" id="fs-allowed-extensions" class="vs-input" value="${X(nt)}" placeholder="pdf, jpg, png, doc, docx" />
          <div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 4px;">Comma-separated extensions. Leave empty for default set.</div>
        </div>
        <div style="${He}">
          <label style="${he}">Max File Size (MB)</label>
          <input type="number" id="fs-max-size-mb" class="vs-input" value="${X(Xe)}" placeholder="10" min="1" max="50" />
          <div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 4px;">Maximum: 50 MB</div>
        </div>`}ke+=`<div style="${He}">
        <label style="${he}">Help Text <span style="color: var(--vs-text-ghost); font-weight: 400;">(shown below field)</span></label>
        <input type="text" id="fs-description" class="vs-input" value="${X(V)}" placeholder="Optional description or instructions" />
      </div>`;let xe=document.createElement("div");if(xe.id="vs-field-settings-modal",xe.style.cssText="position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center;",xe.innerHTML=`
        <div style="
          position: absolute; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px);
        " id="fs-backdrop"></div>
        <div style="
          position: relative; background: var(--vs-bg-floating, #fff); border-radius: var(--radius-lg, 12px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.2); width: 440px; max-width: 90vw; max-height: 85vh;
          overflow: hidden; animation: vsSlideUp 200ms ease-out;
        ">
          <div style="
            padding: 20px 24px 16px; border-bottom: 1px solid var(--vs-border-subtle);
            display: flex; align-items: center; justify-content: space-between;
          ">
            <div>
              <h3 style="margin: 0; font-size: 16px; font-weight: 600; color: var(--vs-text-primary);">
                ${h(te)} Settings
              </h3>
              <span style="font-size: 12px; color: var(--vs-text-ghost); margin-top: 2px; display: block;">
                Type: ${N}
              </span>
            </div>
            <button id="fs-close" style="
              border: none; background: none; cursor: pointer; padding: 6px; color: var(--vs-text-ghost);
              display: flex; border-radius: var(--radius-md); transition: all 0.12s;
            " onmouseenter="this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';"
              onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div style="padding: 20px 24px; overflow-y: auto; max-height: calc(85vh - 140px);">
            ${ke}
          </div>
          <div style="
            padding: 16px 24px; border-top: 1px solid var(--vs-border-subtle);
            display: flex; justify-content: flex-end; gap: 8px;
          ">
            <button id="fs-cancel" class="vs-btn vs-btn-secondary vs-btn-sm">Cancel</button>
            <button id="fs-save" class="vs-btn vs-btn-primary vs-btn-sm">Apply</button>
          </div>
        </div>
      `,document.body.appendChild(xe),setTimeout(()=>{var Oe;return(Oe=xe.querySelector("input, textarea"))==null?void 0:Oe.focus()},100),ce&&xe.querySelectorAll(".fs-ext-group").forEach(Oe=>{Oe.addEventListener("change",()=>{let Xe=xe.querySelector("#fs-allowed-extensions");if(!Xe)return;let ze=Xe.value.split(",").map(Vt=>Vt.trim().toLowerCase()).filter(Boolean),nt=JSON.parse(Oe.dataset.exts||"[]");Oe.checked?nt.forEach(Vt=>{ze.includes(Vt)||ze.push(Vt)}):ze=ze.filter(Vt=>!nt.includes(Vt)),Xe.value=ze.join(", ")})}),$e){let Oe=(Ae=xe.querySelector("#fs-checked-default"))==null?void 0:Ae.closest("label");if(Oe){let Xe=xe.querySelector("#fs-checked-default"),ze=Oe.querySelectorAll("span > span")[0],nt=Oe.querySelectorAll("span > span")[1];Xe==null||Xe.addEventListener("change",()=>{ze&&(ze.style.background=Xe.checked?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"),nt&&(nt.style.left=Xe.checked?"18px":"2px")})}}let Me=()=>xe.remove(),dt=xe.querySelector("#fs-backdrop");dt&&Re(dt,Me),(ss=xe.querySelector("#fs-close"))==null||ss.addEventListener("click",Me),(Nt=xe.querySelector("#fs-cancel"))==null||Nt.addEventListener("click",Me);let Lt=Oe=>{Oe.key==="Escape"&&(Me(),document.removeEventListener("keydown",Lt))};document.addEventListener("keydown",Lt),(rt=xe.querySelector("#fs-save"))==null||rt.addEventListener("click",()=>{var Oe,Xe,ze,nt,Vt,Co,_o,Va,Wa,Ga;if(z&&(D.dataset.placeholder=((Oe=xe.querySelector("#fs-placeholder"))==null?void 0:Oe.value)||""),ce||(D.dataset.default=((Xe=xe.querySelector("#fs-default"))==null?void 0:Xe.value)||""),$e&&(D.dataset.checkedDefault=(ze=xe.querySelector("#fs-checked-default"))!=null&&ze.checked?"true":"false"),oe&&(D.dataset.min=((nt=xe.querySelector("#fs-min"))==null?void 0:nt.value)||"",D.dataset.max=((Vt=xe.querySelector("#fs-max"))==null?void 0:Vt.value)||""),Z&&(D.dataset.maxlength=((Co=xe.querySelector("#fs-maxlength"))==null?void 0:Co.value)||""),ae){let Lo=(((_o=xe.querySelector("#fs-options"))==null?void 0:_o.value)||"").split(/[\n]/).map($n=>$n.trim()).filter(Boolean);if(le){let $n=[],Ka=[];Lo.forEach(bd=>{let xr=bd.match(/^\[x\]\s*(.+)$/i);xr?($n.push(xr[1].trim()),Ka.push(xr[1].trim())):$n.push(bd)}),D.dataset.options=JSON.stringify($n),D.dataset.default=Ka.join(",")}else D.dataset.options=JSON.stringify(Lo)}if(ce){let Lo=(((Va=xe.querySelector("#fs-allowed-extensions"))==null?void 0:Va.value)||"").split(",").map(Ka=>Ka.trim().toLowerCase()).filter(Boolean);D.dataset.allowedExtensions=Lo.length>0?JSON.stringify(Lo):"";let $n=((Wa=xe.querySelector("#fs-max-size-mb"))==null?void 0:Wa.value)||"10";D.dataset.maxSizeMb=String(Math.min(Math.max(parseInt($n)||10,1),50))}D.dataset.description=((Ga=xe.querySelector("#fs-description"))==null?void 0:Ga.value)||"",D.style.boxShadow="0 0 0 2px var(--vs-accent-dim)",setTimeout(()=>D.style.boxShadow="",400),Me(),T("Field settings updated","success")})},Y="make_"+e.replace(/-/g,"_"),K={number:"number",checkbox:"boolean",multiselect:"array"},J={},I=[];(i.fields||[]).forEach(D=>{let te={type:K[D.type]||"string"},ne=D.label||D.name;D.require_future?te.description=ne+" (must be in the future)":ne&&(te.description=ne),D.min!==void 0&&D.min!==""&&(te.minimum=D.min),D.max!==void 0&&D.max!==""&&(te.maximum=D.max),D.min_length&&(te.minLength=D.min_length),D.max_length&&(te.maxLength=D.max_length),D.options&&D.options.length>0&&(D.type==="multiselect"?te.items={type:"string",enum:D.options}:te.enum=D.options),J[D.name]=te,D.required&&I.push(D.name)});let C={name:Y,description:i.description||i.name,inputSchema:{type:"object",properties:J,required:I}},j=JSON.stringify(C,null,2),R=h(j),P=l?'<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:3px 8px;border-radius:4px;color:var(--vs-success);background:rgba(34,197,94,0.06);">\u25CF Discoverable by agents</span>':'<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;padding:3px 8px;border-radius:4px;color:var(--vs-text-ghost);background:var(--vs-bg-raised);">\u25CB Draft \u2014 not visible to agents</span>',O=['<div style="margin-bottom: 16px;">','<div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">','<span style="font-size: 12px; color: var(--vs-text-ghost);">Tool name</span>',`<code style="font-size:13px;font-weight:600;font-family:'SF Mono','Fira Code','Cascadia Code',monospace;color:var(--vs-accent);background:var(--vs-bg-raised);padding:3px 10px;border-radius:var(--radius-sm);letter-spacing:-0.01em;">`+h(Y)+"</code>","</div>",'<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px;">','<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--vs-text-ghost);background:var(--vs-bg-raised);padding:3px 8px;border-radius:4px;">','<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'," /mcp.php","</span>",'<span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--vs-text-ghost);background:var(--vs-bg-raised);padding:3px 8px;border-radius:4px;">','<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>'," /actions/manifest.json","</span>",P,"</div>","</div>",'<div style="position: relative;">',`<pre style="margin:0;padding:16px;border-radius:var(--radius-md);background:var(--vs-bg-surface);border:1px solid var(--vs-border-subtle);font-size:12px;line-height:1.6;overflow-x:auto;font-family:'SF Mono','Fira Code','Cascadia Code',monospace;color:var(--vs-text-secondary);-webkit-overflow-scrolling:touch;"><code id="agent-schema-json">`+R+"</code></pre>",`<button id="btn-copy-schema" title="Copy schema" style="position:absolute;top:8px;right:8px;display:flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:var(--radius-md);border:1px solid var(--vs-border-subtle);background:var(--vs-bg-floating);color:var(--vs-text-ghost);cursor:pointer;transition:all 0.15s ease;" onmouseenter="this.style.borderColor='var(--vs-border)';this.style.color='var(--vs-text-secondary)';" onmouseleave="this.style.borderColor='var(--vs-border-subtle)';this.style.color='var(--vs-text-ghost)';">`+L.copy+"</button>","</div>",'<p style="margin:12px 0 0;font-size:11px;color:var(--vs-text-ghost);line-height:1.5;">',`This schema is generated from your fields above. AI agents receive it when they call <code style="font-size:10px;background:var(--vs-bg-raised);padding:1px 5px;border-radius:3px;">tools/list</code> on your site's MCP endpoint.<br>`,'Open <code style="font-size:10px;background:var(--vs-bg-raised);padding:1px 5px;border-radius:3px;">/actions/manifest.json</code> in a browser to see the full manifest.',"</p>"].join("");s.innerHTML=`
      <div class="vs-settings-card" style="margin-top: 16px;">
        <h2 class="vs-settings-card-title">Action</h2>
        <div class="flex flex-col gap-4">
          <div>
            <label for="action-name" class="block text-sm font-medium text-vs-text-secondary mb-1">Name <span style="font-weight: 400; color: var(--vs-text-ghost);">\u2014 form title and email subject</span></label>
            <input type="text" id="action-name" class="vs-input" value="${h(i.name||"")}" />
          </div>
          <div>
            <label for="action-description" class="block text-sm font-medium text-vs-text-secondary mb-1">Description <span style="font-weight: 400; color: var(--vs-text-ghost);">\u2014 shown to visitors and AI agents</span></label>
            <input type="text" id="action-description" class="vs-input" value="${h(i.description||"")}" placeholder="e.g. Register for our quarterly workshops" />
          </div>

          <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 16px; margin-top: 4px;">
            <label style="font-size: 13px; font-weight: 600; color: var(--vs-text-primary); margin-bottom: 4px; display: block;">Actions Bar</label>
            <p style="font-size: 12px; color: var(--vs-text-ghost); margin: 0 0 12px 0;">How this action appears on your website.</p>
            <div style="margin-bottom: 12px;">
              <label for="action-button-label" class="block text-sm font-medium text-vs-text-secondary mb-1">Button Label</label>
              <input type="text" id="action-button-label" class="vs-input" value="${h(i.bar_button_label||"")}" placeholder="${X(i.name||"e.g. Register")}" />
              <div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 4px;">Short label for the bar button. Defaults to the action name.</div>
            </div>
            <div>
              <label class="block text-sm font-medium text-vs-text-secondary mb-1">Icon</label>
              <div id="icon-picker-grid" style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${[["calendar","Calendar"],["clock","Clock"],["utensils","Utensils"],["file-text","Document"],["list","List"],["shopping-bag","Shop"],["ticket","Ticket"],["message-square","Message"],["users","People"],["mail","Mail"],["star","Star"],["circle","Default"]].map(([D,N])=>`
                  <button type="button" class="vs-icon-pick" data-icon="${D}" title="${N}" style="
                    display: flex; align-items: center; justify-content: center;
                    width: 42px; height: 42px; border-radius: var(--radius-md);
                    border: 1.5px solid ${(i.icon||"circle")===D?"var(--vs-accent)":"var(--vs-border)"};
                    background: ${(i.icon||"circle")===D?"var(--vs-accent-dim, rgba(var(--vs-accent-rgb, 200,80,40), 0.08))":"var(--vs-bg-floating)"};
                    color: ${(i.icon||"circle")===D?"var(--vs-accent)":"var(--vs-text-ghost)"};
                    cursor: pointer; transition: all 0.15s ease;
                  "><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${{calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',utensils:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',"file-text":'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',"shopping-bag":'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',ticket:'<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',"message-square":'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',circle:'<circle cx="12" cy="12" r="10"/>'}[D]}</svg></button>
                `).join("")}
              </div>
              <input type="hidden" id="action-icon" value="${h(i.icon||"circle")}" />
            </div>
          </div>

          <div style="border-top: 1px solid var(--vs-border-subtle); padding-top: 16px; margin-top: 4px;">
            <label style="font-size: 13px; font-weight: 600; color: var(--vs-text-primary); margin-bottom: 4px; display: block;">Submission Rules</label>
            <p style="font-size: 12px; color: var(--vs-text-ghost); margin: 0 0 12px 0;">Control how submissions are handled.</p>
            <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
              <label style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                <span style="position: relative; display: inline-flex; align-items: center; width: 36px; height: 20px; flex-shrink: 0;">
                  <input type="checkbox" id="action-allow-duplicates" ${(m=(p=i.constraints)==null?void 0:p.uniqueness)!=null&&m.enabled?"":"checked"} style="position: absolute; opacity: 0; width: 0; height: 0;" />
                  <span class="vs-toggle-track" style="
                    position: absolute; inset: 0; border-radius: 10px;
                    background: ${(y=(f=i.constraints)==null?void 0:f.uniqueness)!=null&&y.enabled?"var(--vs-border-medium, #ccc)":"var(--vs-accent)"};
                    transition: background 0.2s ease;
                  "></span>
                  <span class="vs-toggle-thumb" style="
                    position: absolute; left: ${(b=(g=i.constraints)==null?void 0:g.uniqueness)!=null&&b.enabled?"2px":"18px"}; top: 2px;
                    width: 16px; height: 16px; border-radius: 50%;
                    background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                    transition: left 0.2s ease;
                  "></span>
                </span>
                <span style="font-size: 13px; color: var(--vs-text-secondary);">Same email can submit multiple times</span>
              </label>
            </div>
            <div id="action-duplicate-msg-wrap" style="${(w=(v=i.constraints)==null?void 0:v.uniqueness)!=null&&w.enabled?"":"display: none;"}">
              <label for="action-duplicate-msg" class="block text-sm font-medium text-vs-text-secondary mb-1">Rejection message</label>
              <input type="text" id="action-duplicate-msg" class="vs-input" value="${h(((k=i.responses)==null?void 0:k.duplicate)||"")}"
                placeholder="You have already submitted this form." />
            </div>
          </div>
        </div>
        <div class="vs-settings-card-footer">
          <button id="btn-save-action" class="vs-btn vs-btn-primary vs-btn-sm">Save Changes</button>
        </div>
      </div>

      <div class="vs-settings-card" style="margin-top: 16px;">
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <h2 class="vs-settings-card-title" style="margin-bottom: 0;">Fields (${(i.fields||[]).length})</h2>
          <button id="btn-add-field" class="vs-btn vs-btn-secondary vs-btn-sm" style="margin-bottom: 12px;">${L.plus||"+"} Add Field</button>
        </div>
        <div id="action-fields-builder" style="display: flex; flex-direction: column; gap: 6px;">
          ${(i.fields||[]).map((D,N)=>`
            <div class="vs-field-row" data-field-idx="${N}"
              data-field-name="${X(D.name||"")}"
              data-placeholder="${X(D.placeholder||"")}"
              data-default="${X(D.default_value||D.default||"")}"
              data-min="${D.min!==void 0?D.min:""}"
              data-max="${D.max!==void 0?D.max:""}"
              data-maxlength="${D.max_length||""}"
              data-minlength="${D.min_length||""}"
              data-options="${X(JSON.stringify(D.options||[]))}"
              data-description="${X(D.description||"")}"
              ${D.allowed_extensions?`data-allowed-extensions="${X(JSON.stringify(D.allowed_extensions))}"`:""}
              ${D.max_size_mb?`data-max-size-mb="${D.max_size_mb}"`:""}
              ${D.checked_default?'data-checked-default="true"':""}
              style="
              display: grid; grid-template-columns: 44px 1.5fr 100px 44px 32px 32px; gap: 6px; align-items: center;
              padding: 8px 10px; border-radius: var(--radius-md);
              border: 1px solid var(--vs-border-subtle); background: var(--vs-bg-surface);
              transition: box-shadow 0.15s ease;
            ">
              <div style="display: flex; flex-direction: column; gap: 1px;">
                <button type="button" class="field-move-up" title="Move up" style="
                  border: none; background: none; cursor: pointer; padding: 1px; color: var(--vs-text-ghost);
                  display: flex; align-items: center; justify-content: center; border-radius: 3px;
                  transition: color 0.12s, background 0.12s;
                " ${N===0?'disabled style="opacity:0.25;cursor:default;"':""}
                  onmouseenter="if(!this.disabled){this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';}"
                  onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
                </button>
                <button type="button" class="field-move-down" title="Move down" style="
                  border: none; background: none; cursor: pointer; padding: 1px; color: var(--vs-text-ghost);
                  display: flex; align-items: center; justify-content: center; border-radius: 3px;
                  transition: color 0.12s, background 0.12s;
                " ${N===(i.fields||[]).length-1?'disabled style="opacity:0.25;cursor:default;"':""}
                  onmouseenter="if(!this.disabled){this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';}"
                  onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
              </div>
              <input type="text" class="vs-input field-label" value="${h(D.label||"")}" placeholder="Label (e.g. Guest Name)" style="font-size: 13px; height: 32px; padding: 4px 10px;" />
              <select class="vs-input field-type" style="font-size: 12px; height: 32px; padding: 4px 6px;">
                ${["text","email","tel","number","date","time","select","multiselect","textarea","url","checkbox","radio","file","hidden"].map(te=>`<option value="${te}" ${D.type===te?"selected":""}>${te==="multiselect"?"multi-select":te}</option>`).join("")}
              </select>
              <label style="position: relative; display: inline-flex; align-items: center; cursor: pointer; width: 36px; height: 20px; flex-shrink: 0;" title="Required">
                <input type="checkbox" class="field-required" ${D.required?"checked":""} style="position: absolute; opacity: 0; width: 0; height: 0;" />
                <span style="
                  position: absolute; inset: 0; border-radius: 10px;
                  background: ${D.required?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"};
                  transition: background 0.2s ease;
                "></span>
                <span style="
                  position: absolute; left: ${D.required?"18px":"2px"}; top: 2px;
                  width: 16px; height: 16px; border-radius: 50%;
                  background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
                  transition: left 0.2s ease;
                "></span>
              </label>
              <button type="button" class="field-settings" title="Field settings" style="
                border: none; background: none; cursor: pointer; padding: 4px; color: var(--vs-text-ghost);
                display: flex; align-items: center; justify-content: center; border-radius: var(--radius-md);
                transition: color 0.12s, background 0.12s;
              "
                onmouseenter="this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';"
                onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              </button>
              <button type="button" class="field-delete" title="Remove field" style="
                border: none; background: none; cursor: pointer; padding: 4px; color: var(--vs-text-ghost);
                display: flex; align-items: center; justify-content: center; border-radius: var(--radius-md);
                transition: color 0.12s, background 0.12s;
              "
                onmouseenter="this.style.background='rgba(239,68,68,0.08)';this.style.color='#ef4444';"
                onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                ${L.trash}
              </button>
            </div>
          `).join("")}
        </div>
        ${(i.fields||[]).length===0?'<p class="text-sm text-vs-text-ghost" style="text-align: center; padding: 20px 0;">No fields yet. Click "Add Field" to get started.</p>':""}
        <div class="vs-settings-card-footer">
          <button id="btn-save-fields" class="vs-btn vs-btn-primary vs-btn-sm">Save Fields</button>
        </div>
      </div>

      <details id="agent-preview-section" style="margin-top: 16px;">
        <summary class="vs-settings-card" style="cursor: pointer; user-select: none; list-style: none; display: flex; align-items: center; justify-content: space-between; padding: 16px 20px;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--vs-text-ghost); flex-shrink: 0;">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/>
            </svg>
            <div>
              <h2 class="vs-settings-card-title" style="margin: 0; font-size: 14px;">Agent Preview</h2>
              <p style="margin: 2px 0 0; font-size: 12px; color: var(--vs-text-ghost);">MCP tool schema \u2014 what AI agents see when they discover this action</p>
            </div>
          </div>
          <svg class="agent-preview-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--vs-text-ghost); transition: transform 0.2s ease; flex-shrink: 0;"><polyline points="6 9 12 15 18 9"/></svg>
        </summary>
        <div class="vs-settings-card" style="margin-top: -1px; border-top-left-radius: 0; border-top-right-radius: 0;">
          ${O}
        </div>
      </details>
    `,document.querySelectorAll(".field-required").forEach(D=>{U(D.closest("label"))});let ee=document.getElementById("action-allow-duplicates");if(ee){let D=ee.closest("label"),N=D==null?void 0:D.querySelector(".vs-toggle-track"),te=D==null?void 0:D.querySelector(".vs-toggle-thumb");ee.addEventListener("change",()=>{N&&(N.style.background=ee.checked?"var(--vs-accent)":"var(--vs-border-medium, #ccc)"),te&&(te.style.left=ee.checked?"18px":"2px");let ne=document.getElementById("action-duplicate-msg-wrap");ne&&(ne.style.display=ee.checked?"none":"")})}document.querySelectorAll(".vs-icon-pick").forEach(D=>{D.addEventListener("mouseenter",()=>{var N;D.dataset.icon!==((N=document.getElementById("action-icon"))==null?void 0:N.value)&&(D.style.borderColor="var(--vs-accent)",D.style.color="var(--vs-text-secondary)")}),D.addEventListener("mouseleave",()=>{var N;D.dataset.icon!==((N=document.getElementById("action-icon"))==null?void 0:N.value)&&(D.style.borderColor="var(--vs-border)",D.style.color="var(--vs-text-ghost)")}),D.addEventListener("click",()=>{document.querySelectorAll(".vs-icon-pick").forEach(N=>{N.style.borderColor="var(--vs-border)",N.style.background="var(--vs-bg-floating)",N.style.color="var(--vs-text-ghost)"}),D.style.borderColor="var(--vs-accent)",D.style.background="var(--vs-accent-dim, rgba(200,80,40,0.08))",D.style.color="var(--vs-accent)",document.getElementById("action-icon").value=D.dataset.icon})}),($=document.getElementById("btn-save-action"))==null||$.addEventListener("click",async()=>{var Q,M,A,F,V,z,oe,Z,ae;if(on()||qn())return;let D={...i};if(D.name=((Q=document.getElementById("action-name"))==null?void 0:Q.value)||i.name,D.bar_button_label=((M=document.getElementById("action-button-label"))==null?void 0:M.value)||"",D.description=((A=document.getElementById("action-description"))==null?void 0:A.value)||"",D.icon=((F=document.getElementById("action-icon"))==null?void 0:F.value)||"circle",((V=document.getElementById("action-allow-duplicates"))==null?void 0:V.checked)??!0)(z=D.constraints)!=null&&z.uniqueness&&(D.constraints.uniqueness.enabled=!1);else{let le=(i.fields||[]).filter($e=>$e.type==="email").map($e=>$e.name),ce=le.length>0?le:["email"];D.constraints={...D.constraints||{},uniqueness:{enabled:!0,fields:ce,scope_statuses:["confirmed","pending"]}}}let te=((oe=document.getElementById("action-duplicate-msg"))==null?void 0:oe.value)||"";te?D.responses={...D.responses||{},duplicate:te}:(Z=D.responses)!=null&&Z.duplicate&&delete D.responses.duplicate;let{ok:ne,data:_e}=await Le.put(`/agentic/actions/${encodeURIComponent(e)}`,D);T(ne?"Action saved":((ae=_e==null?void 0:_e.error)==null?void 0:ae.message)||"Failed to save",ne?"success":"error"),ne&&wi(e)});async function Fe(){var M;let D=document.querySelectorAll("#action-fields-builder .vs-field-row"),N=!1;if(D.forEach(A=>{var V,z;((z=(V=A.querySelector(".field-label"))==null?void 0:V.value)==null?void 0:z.trim())||(N=!0,A.style.borderColor="var(--vs-error, #ef4444)",A.style.boxShadow="0 0 0 2px rgba(239,68,68,0.15)",setTimeout(()=>{A.style.borderColor="var(--vs-border-subtle)",A.style.boxShadow=""},2e3))}),N){T("Every field needs a label","warning");return}let te=be();if(te.length===0){T("At least one field is required","warning");return}let ne={...i,fields:te},{ok:_e,data:Q}=await Le.put(`/agentic/actions/${encodeURIComponent(e)}`,ne);T(_e?"Fields saved":((M=Q==null?void 0:Q.error)==null?void 0:M.message)||"Failed to save",_e?"success":"error"),_e&&wi(e)}(x=document.getElementById("btn-save-fields"))==null||x.addEventListener("click",Fe),(E=document.getElementById("btn-add-field"))==null||E.addEventListener("click",()=>{var ne,_e;let D=document.getElementById("action-fields-builder");if(!D)return;let N=document.createElement("div");N.className="vs-field-row",N.dataset.fieldName="",N.dataset.placeholder="",N.dataset.default="",N.dataset.min="",N.dataset.max="",N.dataset.maxlength="",N.dataset.options="",N.dataset.description="",N.style.cssText=`
        display: grid; grid-template-columns: 44px 1.5fr 100px 44px 32px 32px; gap: 6px; align-items: center;
        padding: 8px 10px; border-radius: var(--radius-md);
        border: 1px solid var(--vs-border-subtle); background: var(--vs-bg-surface);
        transition: box-shadow 0.15s ease;
      `;let te='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';N.innerHTML=`
        <div style="display: flex; flex-direction: column; gap: 1px;">
          <button type="button" class="field-move-up" title="Move up" style="border:none;background:none;cursor:pointer;padding:1px;color:var(--vs-text-ghost);display:flex;align-items:center;justify-content:center;border-radius:3px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
          </button>
          <button type="button" class="field-move-down" title="Move down" style="border:none;background:none;cursor:pointer;padding:1px;color:var(--vs-text-ghost);display:flex;align-items:center;justify-content:center;border-radius:3px;" disabled style="opacity:0.25;cursor:default;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
        <input type="text" class="vs-input field-label" value="" placeholder="Label (e.g. Guest Name)" style="font-size: 13px; height: 32px; padding: 4px 10px;" />
        <select class="vs-input field-type" style="font-size: 12px; height: 32px; padding: 4px 6px;">
          ${["text","email","tel","number","date","time","select","multiselect","textarea","url","checkbox","radio","file","hidden"].map(Q=>`<option value="${Q}">${Q==="multiselect"?"multi-select":Q}</option>`).join("")}
        </select>
        <label style="position: relative; display: inline-flex; align-items: center; cursor: pointer; width: 36px; height: 20px; flex-shrink: 0;" title="Required">
          <input type="checkbox" class="field-required" style="position: absolute; opacity: 0; width: 0; height: 0;" />
          <span style="position: absolute; inset: 0; border-radius: 10px; background: var(--vs-border-medium, #ccc); transition: background 0.2s ease;"></span>
          <span style="position: absolute; left: 2px; top: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,0.2); transition: left 0.2s ease;"></span>
        </label>
        <button type="button" class="field-settings" title="Field settings" style="border:none;background:none;cursor:pointer;padding:4px;color:var(--vs-text-ghost);display:flex;align-items:center;justify-content:center;border-radius:var(--radius-md);"
          onmouseenter="this.style.background='var(--vs-bg-raised)';this.style.color='var(--vs-text-primary)';"
          onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
          ${te}
        </button>
        <button type="button" class="field-delete" title="Remove field" style="border:none;background:none;cursor:pointer;padding:4px;color:var(--vs-text-ghost);display:flex;align-items:center;justify-content:center;border-radius:var(--radius-md);"
          onmouseenter="this.style.background='rgba(239,68,68,0.08)';this.style.color='#ef4444';"
          onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
          ${L.trash}
        </button>
      `,D.appendChild(N),(ne=N.querySelector(".field-label"))==null||ne.focus(),U((_e=N.querySelector(".field-required"))==null?void 0:_e.closest("label")),st(N),Ge(N.querySelector(".field-delete")),kt(N.querySelector(".field-settings"))}),document.querySelectorAll(".vs-field-row").forEach(st),document.querySelectorAll(".field-delete").forEach(Ge),document.querySelectorAll(".field-settings").forEach(kt),(S=document.getElementById("btn-copy-schema"))==null||S.addEventListener("click",()=>{var N;let D=((N=document.getElementById("agent-schema-json"))==null?void 0:N.textContent)||"";navigator.clipboard.writeText(D).then(()=>{T("Schema copied","success")}).catch(()=>{let te=document.createElement("textarea");te.value=D,te.style.position="fixed",te.style.opacity="0",document.body.appendChild(te),te.select(),document.execCommand("copy"),document.body.removeChild(te),T("Schema copied","success")})}),(_=document.getElementById("agent-preview-section"))==null||_.addEventListener("toggle",D=>{let N=D.target.querySelector(".agent-preview-chevron");N&&(N.style.transform=D.target.open?"rotate(180deg)":"rotate(0)")}),(q=document.getElementById("btn-toggle-active"))==null||q.addEventListener("click",async()=>{if(on()||qn())return;let D={...i,active:!l},{ok:N}=await Le.put(`/agentic/actions/${encodeURIComponent(e)}`,D);N?(T(D.active?"Action activated":"Action deactivated","success"),wi(e)):T("Failed to update status","error")}),(G=document.getElementById("btn-duplicate-action"))==null||G.addEventListener("click",async()=>{var ne;if(on()||qn()||!await Ie({title:"Duplicate Action",description:`Create a copy of "${i.name}"? The copy will start as a draft.`,confirmLabel:"Duplicate"}))return;let{ok:N,data:te}=await Le.post(`/agentic/actions/${encodeURIComponent(e)}/duplicate`,{});N&&(te!=null&&te.action)?(T(`"${te.action.name}" created`,"success"),window.location.hash=`#/actions/${te.action.id}`):T(((ne=te==null?void 0:te.error)==null?void 0:ne.message)||"Failed to duplicate","error")}),(H=document.getElementById("btn-delete-action"))==null||H.addEventListener("click",async()=>{if(on()||qn())return;if(await Ie({title:"Delete Action",description:`Delete "${i.name}"? This will permanently remove the action definition. Existing records will remain in the database but will no longer be accessible.`,confirmLabel:"Delete",danger:!0})){let{ok:N}=await Le.delete(`/agentic/actions/${encodeURIComponent(e)}`);N?(T("Action deleted","success"),window.location.hash="#/actions"):T("Failed to delete action","error")}})}await ao(e,1)}async function ao(e,t=1){var f,y,g,b,v,w,k,$;let s=document.getElementById("action-records");if(!s)return;let n=((f=document.getElementById("action-filter-status"))==null?void 0:f.value)||"all",o=((y=document.getElementById("action-filter-search"))==null?void 0:y.value)||"",a=`/agentic/actions/${encodeURIComponent(e)}/records?page=${t}&per_page=20`;n!=="all"&&(a+=`&status=${encodeURIComponent(n)}`),o&&(a+=`&search=${encodeURIComponent(o)}`);let{ok:i,data:r}=await Le.get(a);if(!i||!r){s.innerHTML='<div class="text-sm text-vs-error py-4">Failed to load records.</div>';return}let l=r.records||[],c=r.total||0,d=r.per_page||20,u=Math.ceil(c/d);s.innerHTML=`
    <div class="vs-settings-card" style="margin-top: 16px;">
      <h2 class="vs-settings-card-title">Submissions</h2>
      <div class="vs-form-filter-bar" style="margin-bottom: 12px;">
        <div class="vs-form-filter-controls">
          <select id="action-filter-status" class="vs-input vs-input-compact">
            <option value="all" ${n==="all"?"selected":""}>All statuses</option>
            <option value="pending" ${n==="pending"?"selected":""}>Pending</option>
            <option value="confirmed" ${n==="confirmed"?"selected":""}>Confirmed</option>
            <option value="completed" ${n==="completed"?"selected":""}>Completed</option>
            <option value="cancelled" ${n==="cancelled"?"selected":""}>Cancelled</option>
            <option value="no-show" ${n==="no-show"?"selected":""}>No-show</option>
          </select>
          <input type="text" id="action-filter-search" class="vs-input vs-input-compact vs-form-filter-search" placeholder="Search submissions..." value="${h(o)}" />
        </div>
        <div class="vs-form-filter-actions">
          ${window.IS_DEMO?"":`<button id="btn-purge-records" class="vs-btn vs-btn-secondary vs-btn-sm" title="Remove old submissions" ${c===0?'disabled style="opacity:0.4;pointer-events:none;"':""}>
            ${L.trash} Purge Old
          </button>`}

          <button id="btn-export-action-csv" class="vs-btn vs-btn-secondary vs-btn-sm" ${c===0?'disabled style="opacity:0.4;pointer-events:none;"':""} title="${c===0?"No submissions to export":"Download submissions as CSV"}">
            ${L.download} Export CSV
          </button>
        </div>
      </div>

      ${l.length===0?`
        <div style="text-align: center; padding: 32px 16px;">
          <div style="color: var(--vs-text-ghost); margin-bottom: 8px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <div class="text-sm" style="color: var(--vs-text-tertiary); font-weight: 500;">No records yet</div>
          <div style="font-size: 12px; color: var(--vs-text-ghost); margin-top: 4px;">Test the action or wait for your first submission.</div>
        </div>
      `:`
        <div style="overflow-x: auto;">
          <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
            <thead>
              <tr style="border-bottom: 1px solid var(--vs-border);">
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500; width: 32px;"></th>
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500;">Ref</th>
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500;">Summary</th>
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500;">Status</th>
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500;">Source</th>
                <th style="text-align: left; padding: 8px 12px; color: var(--vs-text-tertiary); font-weight: 500;">Created</th>
                <th style="width: 32px;"></th>
              </tr>
            </thead>
            <tbody>
              ${l.map(x=>{let E=typeof x.data=="string"?JSON.parse(x.data):x.data,S=Object.fromEntries(Object.entries(E||{}).filter(([J])=>!J.startsWith("_"))),_=Object.values(S).filter(J=>typeof J=="string"&&J.length>0).slice(0,2).join(" \xB7 "),q=Object.values(S).filter(J=>J&&typeof J=="object"&&J.original_name).length,G=q>0?`<span style="display: inline-flex; align-items: center; gap: 2px; color: var(--vs-text-ghost); margin-left: ${_?"6px":"0"};" title="${q} file${q>1?"s":""} attached"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>${q>1?'<span style="font-size: 10px;">'+q+"</span>":""}</span>`:"",H=_||(q>0?"":"\u2014"),Y=il[x.status]||il.pending,K=x.source==="web"?"Website":x.source==="mcp"?"MCP":x.source==="api"?"API":x.source||"Website";return`
                  <tr style="border-bottom: 1px solid var(--vs-border-dim);" data-record-id="${x.id}" class="vs-record-row">
                    <td style="padding: 8px 6px 8px 12px; width: 32px; vertical-align: middle;">
                      <button type="button" class="vs-record-toggle" data-rid="${x.id}" title="Show details" style="
                        border: none; background: none; cursor: pointer; padding: 2px; color: var(--vs-text-ghost);
                        display: flex; align-items: center; transition: transform 0.15s ease;
                      ">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                      </button>
                    </td>
                    <td style="padding: 8px 12px; font-family: var(--vs-font-mono); font-size: 12px; color: var(--vs-accent);">${h(x.confirmation_code||"\u2014")}</td>
                    <td style="padding: 8px 12px; color: var(--vs-text-secondary); max-width: 280px; overflow: hidden; white-space: nowrap;"><span style="display: inline-flex; align-items: center; max-width: 100%;"><span style="overflow: hidden; text-overflow: ellipsis;">${h(H)}</span>${G}</span></td>
                    <td style="padding: 8px 12px;">
                      <select class="vs-input vs-input-compact vs-action-status-select" data-record-id="${x.id}" style="font-size: 12px; padding: 2px 8px; min-width: auto;" ${window.IS_DEMO?'disabled title="Demo mode \u2014 read-only"':""}>
                        ${Object.entries(il).map(([J,I])=>`<option value="${J}" ${x.status===J?"selected":""}>${I.label}</option>`).join("")}
                      </select>
                    </td>
                    <td style="padding: 8px 12px; font-size: 12px; color: var(--vs-text-ghost);">${K}</td>
                    <td style="padding: 8px 12px; font-size: 12px; color: var(--vs-text-ghost);">${As(x.created_at)}</td>
                    ${window.IS_DEMO?'<td style="width: 32px;"></td>':`<td style="padding: 8px 4px; width: 32px; text-align: center;">
                      <button type="button" class="vs-record-delete" data-rid="${x.id}" title="Delete submission" style="
                        border: none; background: none; cursor: pointer; padding: 4px; color: var(--vs-text-ghost);
                        display: inline-flex; align-items: center; border-radius: var(--radius-md);
                        transition: color 0.12s, background 0.12s;
                      " onmouseenter="this.style.background='rgba(239,68,68,0.08)';this.style.color='#ef4444';" onmouseleave="this.style.background='none';this.style.color='var(--vs-text-ghost)';">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                      </button>
                    </td>`}
                  </tr>
                  <tr class="vs-record-detail" data-detail-for="${x.id}" style="display: none;">
                    <td colspan="7" style="padding: 0 12px 12px 44px; background: var(--vs-bg-recessed, var(--vs-bg-ghost));">
                      <div style="
                        display: grid; grid-template-columns: auto 1fr; gap: 4px 16px;
                        font-size: 12px; padding: 12px 0;
                      ">
                        ${Object.entries(S).map(([J,I])=>{if(I&&typeof I=="object"&&I.path&&I.original_name){let C=I.size<1024?I.size+" B":I.size<1048576?Math.round(I.size/1024)+" KB":(I.size/1048576).toFixed(1)+" MB";return`
                              <div style="color: var(--vs-text-ghost); font-weight: 500; text-transform: capitalize;">${h(J.replace(/_/g," "))}</div>
                              <div style="color: var(--vs-text-primary);">
                                <a href="${Ce("api/router.php")}?_path=/agentic/actions/${encodeURIComponent(e)}/records/${x.id}/files/${encodeURIComponent(J)}" target="_blank" style="
                                  color: var(--vs-accent); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;
                                " title="Download file">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                  ${h(I.original_name)} (${C})
                                </a>
                              </div>
                            `}return`
                            <div style="color: var(--vs-text-ghost); font-weight: 500; text-transform: capitalize;">${h(J.replace(/_/g," "))}</div>
                            <div style="color: var(--vs-text-primary); word-break: break-word; white-space: pre-wrap;">${h(String(I||"\u2014"))}</div>
                          `}).join("")}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>

        ${u>1?`
          <div class="flex items-center justify-between" style="padding: 12px 0; font-size: 13px;">
            <button class="vs-btn vs-btn-ghost vs-btn-sm" id="action-records-prev" ${t<=1?"disabled":""} data-page="${t-1}">\u2190 Previous</button>
            <span class="text-vs-text-tertiary">Page ${t} of ${u} \xB7 ${c} submission${c!==1?"s":""}</span>
            <button class="vs-btn vs-btn-ghost vs-btn-sm" id="action-records-next" ${t>=u?"disabled":""} data-page="${t+1}">Next \u2192</button>
          </div>
        `:`
          <div class="text-sm text-vs-text-ghost text-center" style="padding: 8px 0;">${c} submission${c!==1?"s":""}</div>
        `}
      `}
    </div>
  `;let p=null,m=()=>ao(e,1);(g=document.getElementById("action-filter-status"))==null||g.addEventListener("change",m),(b=document.getElementById("action-filter-search"))==null||b.addEventListener("input",()=>{clearTimeout(p),p=setTimeout(m,300)}),(v=document.getElementById("action-records-prev"))==null||v.addEventListener("click",x=>{let E=parseInt(x.currentTarget.dataset.page);E>=1&&ao(e,E)}),(w=document.getElementById("action-records-next"))==null||w.addEventListener("click",x=>{let E=parseInt(x.currentTarget.dataset.page);E<=u&&ao(e,E)}),s.querySelectorAll(".vs-record-toggle").forEach(x=>{x.addEventListener("click",()=>{let E=x.dataset.rid,S=s.querySelector(`.vs-record-detail[data-detail-for="${E}"]`);if(!S)return;let _=S.style.display!=="none";S.style.display=_?"none":"table-row",x.style.transform=_?"":"rotate(90deg)"})}),s.querySelectorAll(".vs-action-status-select").forEach(x=>{x.addEventListener("change",async E=>{var G;if(on()){x.value=((G=x.querySelector("[selected]"))==null?void 0:G.value)||"pending";return}if(qn())return;let S=E.target.dataset.recordId,_=E.target.value,{ok:q}=await Le.put(`/agentic/actions/${encodeURIComponent(e)}/records/${S}`,{status:_});T(q?"Status updated":"Failed to update",q?"success":"error")})}),(k=document.getElementById("btn-purge-records"))==null||k.addEventListener("click",async()=>{var q,G;if(on()||qn())return;let x=[{label:"Older than 3 days",days:3},{label:"Older than 1 week",days:7},{label:"Older than 2 weeks",days:14},{label:"Older than 1 month",days:30},{label:"Older than 3 months",days:90},{label:"Older than 6 months",days:180},{label:"Older than 1 year",days:365}],E=document.getElementById("vs-purge-overlay");E&&E.remove();let S=document.createElement("div");S.id="vs-purge-overlay",S.className="vs-modal-overlay",S.innerHTML=`
      <div class="vs-modal" style="max-width: 400px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">Purge Old Submissions</h2>
          <p class="vs-modal-desc">Remove submissions older than a chosen period. This cannot be undone.</p>
        </div>
        <div class="vs-modal-body">
          <select id="vs-purge-select" class="vs-input" style="width: 100%; font-size: 13px;">
            ${x.map(H=>`<option value="${H.days}">${H.label}</option>`).join("")}
          </select>
        </div>
        <div class="vs-modal-footer">
          <button id="vs-purge-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
          <button id="vs-purge-ok" class="vs-btn vs-btn-danger vs-btn-sm" type="button">Purge</button>
        </div>
      </div>
    `,document.body.appendChild(S),requestAnimationFrame(()=>S.classList.add("is-visible"));let _=()=>Be(S);Re(S,_),(q=document.getElementById("vs-purge-cancel"))==null||q.addEventListener("click",_),(G=document.getElementById("vs-purge-ok"))==null||G.addEventListener("click",async()=>{var j;let H=document.getElementById("vs-purge-select"),Y=parseInt(H==null?void 0:H.value),K=((j=H==null?void 0:H.selectedOptions[0])==null?void 0:j.textContent)||"";if(_(),await new Promise(R=>setTimeout(R,200)),!await Ie({title:"Confirm Purge",description:`This will permanently delete all records "${K.toLowerCase()}" for this action. This cannot be undone.`,confirmLabel:"Purge",danger:!0}))return;let{ok:I,data:C}=await Le.post(`/agentic/actions/${encodeURIComponent(e)}/records/purge`,{older_than_days:Y});I?(T(`${(C==null?void 0:C.purged)||0} record(s) purged`,"success"),ao(e,1)):T("Failed to purge records","error")})}),s.querySelectorAll(".vs-record-delete").forEach(x=>{x.addEventListener("click",async()=>{if(on()||qn())return;let E=x.dataset.rid;if(!await Ie({title:"Delete Submission",description:"Permanently delete this record? This cannot be undone.",confirmLabel:"Delete",danger:!0}))return;let{ok:_}=await Le.delete(`/agentic/actions/${encodeURIComponent(e)}/records/${E}`);_?(T("Submission deleted","success"),ao(e,t)):T("Failed to delete submission","error")})}),($=document.getElementById("btn-export-action-csv"))==null||$.addEventListener("click",async()=>{if(on())return;let x=document.getElementById("btn-export-action-csv"),E=x.innerHTML;x.innerHTML=`${L.loader} Exporting...`,x.disabled=!0;try{let S=await fetch(`${Ce("")}api/router.php?_path=${encodeURIComponent("/agentic/actions/"+e+"/records/export")}`,{credentials:"same-origin"});if(!S.ok)throw new Error("Export failed");let _=await S.blob(),q=URL.createObjectURL(_),G=document.createElement("a");G.href=q,G.download=`${e}_records_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(G),G.click(),G.remove(),URL.revokeObjectURL(q),T("CSV downloaded","success")}catch{T("Failed to export CSV","error")}x.innerHTML=E,x.disabled=!1})}var Xo=()=>{var e;return((e=window.demoGuard)==null?void 0:e.call(window))||!1},Zo=()=>{var e;return((e=window.viewerGuard)==null?void 0:e.call(window))||!1},is={new:{bg:"var(--vs-info-dim)",text:"var(--vs-info)",label:"New"},read:{bg:"var(--vs-accent-dim)",text:"var(--vs-accent)",label:"Read"},replied:{bg:"var(--vs-success-dim)",text:"var(--vs-success)",label:"Replied"},archived:{bg:"var(--vs-bg-raised)",text:"var(--vs-text-ghost)",label:"Archived"}};function su(){return setTimeout(()=>Nf(),0),`
    <div>
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Forms</h1>
        <p class="vs-page-subtitle">View and manage submissions from your website's forms.</p>
      </div>
      <div id="forms-list">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading forms...</div>
      </div>
    </div>
  `}async function Nf(){let e=document.getElementById("forms-list");if(!e)return;let{ok:t,data:s}=await Le.get("/forms");if(!t||!s){e.innerHTML='<div class="text-sm text-vs-error py-6">Failed to load forms.</div>';return}let n=s.forms||[];if(!n.length){e.innerHTML=`
      <div class="vs-empty-state">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/></svg>
          </div>
          <p class="vs-empty-state-title">No forms yet</p>
          <p class="vs-empty-state-desc">Form entries will appear here when forms on a published website are submitted.</p>
        </div>
      </div>
    `;return}e.innerHTML=`
    <div class="flex flex-col gap-4">
      ${n.map(o=>`
        <a href="#/forms/${encodeURIComponent(o.id)}" class="vs-form-card" data-form-id="${h(o.id)}">
          <div class="vs-form-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/><path d="M8 13h3"/><path d="M8 17h6"/></svg>
          </div>
          <div class="vs-form-card-body">
            <div class="vs-form-card-name">${h(o.name)}</div>
            ${o.description?`<div class="vs-form-card-desc">${h(o.description)}</div>`:""}
            <div class="vs-form-card-meta">
              <span>${o.fields} field${o.fields!==1?"s":""}</span>
              <span class="vs-form-card-dot">\xB7</span>
              <span>${o.total} submission${o.total!==1?"s":""}</span>
              ${o.rejected>0?`<span class="vs-form-card-dot">\xB7</span><span title="Refused by the spam protection in the last 30 days; not stored and not mailed">${o.rejected} spam blocked</span>`:""}
            </div>
          </div>
          <div class="vs-form-card-right">
            ${o.unread>0?`<span class="vs-form-unread-badge">${o.unread}</span>`:""}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="vs-form-card-chevron"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
        </a>
      `).join("")}
    </div>
  `}function nu(e){return setTimeout(()=>jf(e),0),`
    <div>
      <div id="form-detail-header">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading form...</div>
      </div>
      <div id="form-submissions">
        <div class="text-sm text-vs-text-ghost py-4 text-center">Loading submissions...</div>
      </div>
    </div>
  `}var Of={captcha_missing:"no captcha (bots, or JavaScript off)",captcha_pending:"captcha not finished",captcha_invalid:"wrong captcha",captcha_expired:"captcha expired or reused",honeypot:"honeypot filled",no_timestamp:"no form timestamp",too_fast:"sent too fast",rate_limit:"too many from one address",email_syntax:"invalid e-mail",email_mx:"e-mail domain takes no mail",email_disposable:"disposable e-mail"};function Hf(e){let t=Object.entries((e==null?void 0:e.reasons)||{});return t.length?"Refused, not stored or mailed: "+t.map(([s,n])=>`${Of[s]||s}: ${n}`).join(", "):"Refused by the spam protection; refused submissions are counted, not stored or mailed."}async function jf(e){var p,m,f;let t=document.getElementById("form-detail-header"),s=document.getElementById("form-submissions");if(!t)return;let{ok:n,data:o}=await Le.get(`/forms/${encodeURIComponent(e)}`);if(!n||!o){t.innerHTML='<div class="text-sm text-vs-error py-6">Form not found.</div>',s&&(s.innerHTML="");return}let a=o.form,i=o.stats;t.innerHTML=`
    <div class="vs-page-header" style="margin-bottom: 0;">
      <div class="flex items-center gap-2 mb-2">
        <a href="#/forms" class="text-sm text-vs-text-tertiary hover:text-vs-text-secondary transition-colors">Forms</a>
        <span class="text-sm text-vs-text-ghost">/</span>
        <span class="text-sm text-vs-text-secondary font-medium">${h(a.name||e)}</span>
      </div>
      <h1 class="vs-page-title">${h(a.name||e)}</h1>
      ${a.description?`<p class="vs-page-subtitle">${h(a.description)}</p>`:""}
    </div>

    <div class="vs-form-stats-row">
      <div class="vs-form-stat">
        <span class="vs-form-stat-value">${i.total}</span>
        <span class="vs-form-stat-label">Total</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value">${i.new||0}</span>
        <span class="vs-form-stat-label">New</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-accent)">${i.read||0}</span>
        <span class="vs-form-stat-label">Read</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-success)">${i.replied||0}</span>
        <span class="vs-form-stat-label">Replied</span>
      </div>
      <div class="vs-form-stat">
        <span class="vs-form-stat-value" style="color: var(--vs-text-ghost)">${i.archived||0}</span>
        <span class="vs-form-stat-label">Archived</span>
      </div>
      <div class="vs-form-stat" title="${h(Hf(o.rejected))}">
        <span class="vs-form-stat-value" style="color: var(--vs-text-tertiary)">${((p=o.rejected)==null?void 0:p.total)||0}</span>
        <span class="vs-form-stat-label">Spam blocked (30 days)</span>
      </div>
    </div>

    <div class="vs-form-filter-bar">
      <div class="vs-form-filter-controls">
        <select id="form-filter-status" class="vs-input vs-input-compact">
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="replied">Replied</option>
          <option value="archived">Archived</option>
        </select>
        <select id="form-filter-source" class="vs-input vs-input-compact">
          <option value="all">All sources</option>
          <option value="web">Web</option>
          <option value="mcp">MCP / Agent</option>
        </select>
        <input type="text" id="form-filter-search" class="vs-input vs-input-compact vs-form-filter-search" placeholder="Search submissions..." />
      </div>
      <div class="vs-form-filter-actions">
        <button class="vs-btn vs-btn-secondary vs-btn-sm" id="btn-upgrade-to-action" title="Convert this form into an agent action">
          ${L.zap} Upgrade to Action
        </button>
        <button class="vs-btn vs-btn-secondary vs-btn-sm" id="btn-export-csv" ${i.total===0?'disabled style="opacity:0.4;pointer-events:none;"':""} title="${i.total===0?"No submissions to export":"Download submissions as CSV"}">
          ${L.download} Export CSV
        </button>
      </div>
    </div>
  `;let r=document.getElementById("form-filter-status"),l=document.getElementById("form-filter-source"),c=document.getElementById("form-filter-search"),d=null,u=()=>ki(e,1);r==null||r.addEventListener("change",u),l==null||l.addEventListener("change",u),c==null||c.addEventListener("input",()=>{clearTimeout(d),d=setTimeout(u,300)}),(m=document.getElementById("btn-export-csv"))==null||m.addEventListener("click",async()=>{let y=document.getElementById("btn-export-csv"),g=y.innerHTML;y.innerHTML=`${L.loader} Exporting...`,y.disabled=!0;try{let b=await fetch(`${Ce("")}api/router.php?_path=${encodeURIComponent("/forms/"+e+"/submissions/export")}`,{credentials:"same-origin"});if(!b.ok)throw new Error("Export failed");let v=await b.blob(),w=URL.createObjectURL(v),k=document.createElement("a");k.href=w,k.download=`${e}_submissions_${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(k),k.click(),k.remove(),URL.revokeObjectURL(w),T("CSV downloaded","success")}catch{T("Failed to export CSV","error")}y.innerHTML=g,y.disabled=!1}),(f=document.getElementById("btn-upgrade-to-action"))==null||f.addEventListener("click",async()=>{var k,$;if(Xo()||Zo())return;if(!(await Le.get("/agentic/actions")).ok){T("Could not inspect Action settings. Try again.","error");return}let g=(a.fields||[]).length;if(!await Ie({title:"Upgrade to Agent Action",description:`This will create a new agent action with${g>0?` the ${g} field${g!==1?"s":""} from`:""} this form. It starts as a draft so you can review before going live. Your original form stays unchanged.`,confirmLabel:"Create Action"}))return;let v=document.getElementById("btn-upgrade-to-action"),w=v.innerHTML;v.innerHTML=`${L.loader} Converting...`,v.disabled=!0,v.style.opacity="0.6";try{let x={text:"text",email:"email",number:"number",select:"select",date:"date",textarea:"textarea",tel:"tel",url:"url",checkbox:"checkbox",radio:"radio",hidden:"hidden"},E=[],S=0;(a.fields||[]).forEach(K=>{let J=x[K.type];if(!J){S++;return}let I={name:K.name,label:K.label||K.name,type:J,required:K.required||!1};(J==="select"||J==="radio")&&K.options&&(I.options=K.options.map(C=>String(typeof C=="object"?C.value:C))),K.placeholder&&(I.placeholder=K.placeholder),E.push(I)}),S>0&&T(`${S} file upload field(s) skipped \u2014 actions don't support file uploads.`,"warning");let _=e.replace(/[^a-z0-9-]/gi,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),q=Date.now().toString(36).slice(-4),G={id:_+"-"+q,name:a.name||e,description:a.description||`Converted from form: ${e}`,category:"general",icon:"circle",active:!1,fields:E,responses:{success:"Thank you! Your submission has been received. Your confirmation code is {confirmation_code}."}},{ok:H,data:Y}=await Le.post("/agentic/actions",G);if(H&&(Y!=null&&Y.action))T(`"${Y.action.name}" created as agent action`,"success"),window.location.hash=`#/actions/${Y.action.id}`;else{let J=(((k=Y==null?void 0:Y.error)==null?void 0:k.code)||"")==="already_exists"?"An action based on this form already exists. Check the Actions tab.":(($=Y==null?void 0:Y.error)==null?void 0:$.message)||"Failed to create action";T(J,"error"),v.innerHTML=w,v.disabled=!1,v.style.opacity=""}}catch{T("Failed to convert form to action","error"),v.innerHTML=w,v.disabled=!1,v.style.opacity=""}}),await ki(e,1)}async function ki(e,t=1){var g,b,v;let s=document.getElementById("form-submissions");if(!s)return;let n=((g=document.getElementById("form-filter-status"))==null?void 0:g.value)||"all",o=((b=document.getElementById("form-filter-source"))==null?void 0:b.value)||"all",a=((v=document.getElementById("form-filter-search"))==null?void 0:v.value)||"",i=`/forms/${encodeURIComponent(e)}/submissions?page=${t}&per_page=20`;n!=="all"&&(i+=`&status=${encodeURIComponent(n)}`),o!=="all"&&(i+=`&source=${encodeURIComponent(o)}`),a&&(i+=`&search=${encodeURIComponent(a)}`);let{ok:r,data:l}=await Le.get(i);if(!r||!l){s.innerHTML='<div class="text-sm text-vs-error py-4">Failed to load submissions.</div>';return}let c=l.submissions||[],d=l.total||0,u=l.per_page||20,p=Math.ceil(d/u);if(!c.length){s.innerHTML=`
      <div class="vs-empty-state" style="min-height: 200px;">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
          </div>
          <p class="vs-empty-state-title">No submissions yet</p>
          <p class="vs-empty-state-desc">Form submissions will appear here once visitors start using your forms.</p>
        </div>
      </div>
    `;return}let{data:m}=await Le.get(`/forms/${encodeURIComponent(e)}`),f=m==null?void 0:m.form,y={};f!=null&&f.fields&&f.fields.forEach(w=>{y[w.name]=w.label||w.name}),s.innerHTML=`
    <div class="flex flex-col gap-4" id="submissions-list">
      ${c.map(w=>{let k=is[w.status]||is.new,$=Object.entries(w.data||{}).filter(([S])=>!S.startsWith("_")).slice(0,3).map(([S,_])=>{let q=y[S]||S,G=Array.isArray(_)?_.join(", "):String(_);return`<span class="vs-sub-field"><strong>${h(q)}:</strong> ${h(G.substring(0,80))}${G.length>80?"\u2026":""}</span>`}).join(""),x=As(w.created_at),E=w.source==="mcp";return`
          <div class="vs-submission-card" data-sub-id="${w.id}" data-form-id="${h(e)}" style="border-left-color: ${k.text};">
            <div class="vs-submission-header">
              <div class="flex items-center gap-2">
                <span class="vs-status-pill" style="background: ${k.bg}; color: ${k.text};">${k.label}</span>
                ${E?'<span class="vs-mcp-badge">MCP</span>':""}
              </div>
              <span class="vs-submission-time">${h(x)}</span>
            </div>
            <div class="vs-submission-preview">
              ${$||'<span class="text-vs-text-ghost text-xs">No data</span>'}
            </div>
            <div class="vs-submission-actions">
              <button class="vs-btn-ghost vs-btn-sm vs-sub-view-btn" data-sub-id="${w.id}" title="View details">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                View
              </button>
              <select class="vs-sub-status-select vs-input-compact" data-sub-id="${w.id}" style="font-size: 11px; height: 26px; padding: 2px 8px;" ${window.IS_DEMO?'disabled title="Demo mode \u2014 read-only"':""}>
                ${Object.entries(is).map(([S,_])=>`<option value="${S}" ${w.status===S?"selected":""}>${_.label}</option>`).join("")}
              </select>
              ${window.IS_DEMO?"":`<button class="vs-btn-ghost vs-btn-sm vs-sub-delete-btn" data-sub-id="${w.id}" title="Delete submission" style="color: var(--vs-text-ghost);">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              </button>`}
            </div>
          </div>
        `}).join("")}
    </div>

    ${p>1?`
      <div class="vs-pagination">
        ${t>1?`<button class="vs-btn vs-btn-secondary vs-btn-sm" data-page="${t-1}" data-form-id="${h(e)}">\u2190 Previous</button>`:"<span></span>"}
        <span class="text-xs text-vs-text-ghost">Page ${t} of ${p} \xB7 ${d} submission${d!==1?"s":""}</span>
        ${t<p?`<button class="vs-btn vs-btn-secondary vs-btn-sm" data-page="${t+1}" data-form-id="${h(e)}">Next \u2192</button>`:"<span></span>"}
      </div>
    `:`
      <div class="text-center py-3">
        <span class="text-xs text-vs-text-ghost">${d} submission${d!==1?"s":""}</span>
      </div>
    `}
  `,Ff(e,t)}function Ff(e,t){document.querySelectorAll(".vs-sub-view-btn").forEach(s=>{s.addEventListener("click",()=>{let n=s.dataset.subId;tu(e,n)})}),document.querySelectorAll(".vs-sub-status-select").forEach(s=>{s.addEventListener("change",async()=>{var a;if(Xo()){s.value=s.dataset.originalValue||((a=s.querySelector("[selected]"))==null?void 0:a.value)||"new";return}if(Zo())return;let n=s.dataset.subId,{ok:o}=await Le.put(`/forms/${encodeURIComponent(e)}/submissions/${n}`,{status:s.value});if(o){T("Status updated","success");let i=s.closest(".vs-submission-card"),r=is[s.value];if(i&&r){i.style.borderLeftColor=r.text;let l=i.querySelector(".vs-status-pill");l&&(l.style.background=r.bg,l.style.color=r.text,l.textContent=r.label)}}else T("Failed to update status","error")})}),document.querySelectorAll(".vs-sub-delete-btn").forEach(s=>{s.addEventListener("click",async()=>{if(Xo()||Zo())return;let n=s.dataset.subId;if(!await Ie({title:"Delete Submission",description:"This submission will be permanently deleted.",confirmLabel:"Delete",danger:!0}))return;let{ok:a}=await Le.delete(`/forms/${encodeURIComponent(e)}/submissions/${n}`);a?(T("Submission deleted","success"),ki(e,t)):T("Failed to delete submission","error")})}),document.querySelectorAll("[data-page]").forEach(s=>{s.addEventListener("click",()=>{let n=parseInt(s.dataset.page);ki(e,n)})}),document.querySelectorAll(".vs-submission-card").forEach(s=>{s.addEventListener("click",n=>{if(n.target.closest("button")||n.target.closest("select"))return;let o=s.dataset.subId;tu(e,o)})})}async function tu(e,t){var u,p,m,f;(u=document.getElementById("submission-detail-overlay"))==null||u.remove();let{ok:s,data:n}=await Le.get(`/forms/${encodeURIComponent(e)}/submissions?record_id=${encodeURIComponent(t)}&per_page=1`);if(!s||!n)return;let o=(n.submissions||[]).find(y=>String(y.id)===String(t));if(!o){T("Submission not found","error");return}let{data:a}=await Le.get(`/forms/${encodeURIComponent(e)}`),i=a==null?void 0:a.form,r={};if(i!=null&&i.fields&&i.fields.forEach(y=>{r[y.name]=y.label||y.name}),o.status==="new"&&!window.IS_DEMO){let{ok:y}=await Le.put(`/forms/${encodeURIComponent(e)}/submissions/${t}`,{status:"read"});if(y){o.status="read";let g=document.querySelector(`.vs-sub-status-select[data-sub-id="${t}"]`);g&&(g.value="read");let b=document.querySelector(`.vs-submission-card[data-sub-id="${t}"]`);if(b){b.style.borderLeftColor=is.read.text;let v=b.querySelector(".vs-status-pill");v&&(v.style.background=is.read.bg,v.style.color=is.read.text,v.textContent="Read")}}}let l=is[o.status]||is.new,c=document.createElement("div");c.id="submission-detail-overlay",c.className="vs-slide-overlay",c.innerHTML=`
    <div class="vs-slide-panel" id="submission-detail-panel">
      <div class="vs-slide-panel-header">
        <h2 class="text-md font-semibold text-vs-text-primary">Submission #${o.id}</h2>
        <button id="close-sub-detail" class="vs-btn-ghost vs-btn-icon" title="Close">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>

      <div class="vs-slide-panel-body">
        <div class="vs-sub-detail-meta">
          <div class="vs-sub-detail-row">
            <span class="vs-sub-detail-label">Status</span>
            <span class="vs-status-pill" style="background: ${l.bg}; color: ${l.text};">${l.label}</span>
          </div>
          <div class="vs-sub-detail-row">
            <span class="vs-sub-detail-label">Source</span>
            <span class="text-sm text-vs-text-primary">${o.source==="mcp"?"MCP / Agent":"Web Form"}</span>
          </div>
          <div class="vs-sub-detail-row">
            <span class="vs-sub-detail-label">Submitted</span>
            <span class="text-sm text-vs-text-primary">${new Date(o.created_at).toLocaleString()}</span>
          </div>
          ${o.ip_address?`
            <div class="vs-sub-detail-row">
              <span class="vs-sub-detail-label">IP Address</span>
              <span class="text-sm text-vs-text-tertiary font-mono">${h(o.ip_address)}</span>
            </div>
          `:""}
          ${o.referrer?`
            <div class="vs-sub-detail-row">
              <span class="vs-sub-detail-label">Referrer</span>
              <span class="text-sm text-vs-text-tertiary" style="word-break: break-all;">${h(o.referrer)}</span>
            </div>
          `:""}
        </div>

        <div class="vs-sub-detail-divider"></div>

        <h3 class="text-sm font-semibold text-vs-text-secondary mb-3">Submitted Data</h3>
        <div class="vs-sub-detail-fields">
          ${Object.entries(o.data||{}).filter(([y])=>!y.startsWith("_")).map(([y,g])=>{let b=r[y]||y,v=Array.isArray(g)?g.join(", "):String(g);return`
              <div class="vs-sub-detail-field">
                <div class="vs-sub-detail-field-label">${h(b)}</div>
                <div class="vs-sub-detail-field-value">${h(v)}</div>
              </div>
            `}).join("")}
        </div>

        <div class="vs-sub-detail-divider"></div>

        <h3 class="text-sm font-semibold text-vs-text-secondary mb-3">Internal Notes</h3>
        <textarea id="sub-detail-notes" class="vs-input" style="min-height: 80px; resize: vertical;" placeholder="${window.IS_DEMO?"Notes are read-only in demo mode.":"Add private notes about this submission..."}" ${window.IS_DEMO?"readonly":""}>${h(o.notes||"")}</textarea>
        ${window.IS_DEMO?"":'<button id="btn-save-sub-notes" class="vs-btn vs-btn-secondary vs-btn-sm" style="margin-top: 8px;">Save Notes</button>'}

        <div class="vs-sub-detail-divider"></div>

        <h3 class="text-sm font-semibold text-vs-text-secondary mb-3">Change Status</h3>
        <select id="sub-detail-status" class="vs-input" ${window.IS_DEMO?'disabled title="Demo mode \u2014 read-only"':""}>
          ${Object.entries(is).map(([y,g])=>`<option value="${y}" ${o.status===y?"selected":""}>${g.label}</option>`).join("")}
        </select>
      </div>
    </div>
  `,document.body.appendChild(c),requestAnimationFrame(()=>{requestAnimationFrame(()=>c.classList.add("is-visible"))});let d=()=>{c.classList.remove("is-visible"),setTimeout(()=>c.remove(),200)};Re(c,d),(p=document.getElementById("close-sub-detail"))==null||p.addEventListener("click",d),(m=document.getElementById("btn-save-sub-notes"))==null||m.addEventListener("click",async()=>{var b;if(Xo()||Zo())return;let y=((b=document.getElementById("sub-detail-notes"))==null?void 0:b.value)||"",{ok:g}=await Le.put(`/forms/${encodeURIComponent(e)}/submissions/${t}`,{notes:y});T(g?"Notes saved":"Failed to save notes",g?"success":"error")}),(f=document.getElementById("sub-detail-status"))==null||f.addEventListener("change",async y=>{if(Xo()){y.target.value=o.status;return}if(Zo())return;let g=y.target.value,{ok:b}=await Le.put(`/forms/${encodeURIComponent(e)}/submissions/${t}`,{status:g});if(b){T("Status updated","success");let v=document.querySelector(`.vs-sub-status-select[data-sub-id="${t}"]`);v&&(v.value=g);let w=document.querySelector(`.vs-submission-card[data-sub-id="${t}"]`),k=is[g];if(w&&k){w.style.borderLeftColor=k.text;let $=w.querySelector(".vs-status-pill");$&&($.style.background=k.bg,$.style.color=k.text,$.textContent=k.label)}}else T("Failed to update status","error")})}var zf=8e3,se={data:null,taal:null,timer:null,notesDirty:!1,checklistDirty:!1,conflict:null,selected:new Set,openRound:null,reports:{}};function iu(){return se.data=null,se.notesDirty=!1,se.checklistDirty=!1,se.conflict=null,se.selected=new Set,se.openRound=null,setTimeout(()=>ll(!0),0),`
    <div id="vs-languages">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Languages</h1>
        <p class="vs-page-subtitle">This site is translated automatically from its main language. Edit the main language as usual; the translations follow within a few minutes. Steer the translation here.</p>
      </div>
      <div id="vs-lang-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading languages\u2026</div>
      </div>
    </div>
  `}async function ll(e=!1){let t=document.getElementById("vs-lang-body");if(!t)return $i();let{ok:s,data:n,error:o}=await W.get("/talen",{silent:!0});if(!document.getElementById("vs-lang-body"))return $i();if(!s||!n)return e&&(t.innerHTML=`<div class="text-sm text-vs-error py-6">${h((o==null?void 0:o.message)||"Failed to load languages.")}</div>`),ou();if(!n.actief)return t.innerHTML=`<div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">One language</p>
      <p class="vs-empty-state-desc">This site is not translated into other languages.</p></div></div>`,$i();let a=Object.keys(n.talen||{});(!se.taal||!a.includes(se.taal))&&(se.taal=a[0]);let i=se.data;se.data=n,e||!i?ru():(lu(),Si(),ea(),du()),ou()}function ou(){$i(),se.timer=setTimeout(()=>ll(!1),zf)}function $i(){se.timer&&clearTimeout(se.timer),se.timer=null}function lt(){var e,t;return((t=(e=se.data)==null?void 0:e.talen)==null?void 0:t[se.taal])||null}function ru(){let e=document.getElementById("vs-lang-body");if(!e||!se.data)return;let t=Object.entries(se.data.talen);e.innerHTML=`
    ${t.length>1?`
      <div class="vs-lang-tabs" role="tablist" aria-label="Languages">
        ${t.map(([s,n])=>`
          <button type="button" role="tab" class="vs-lang-tab" data-taal="${h(s)}" aria-selected="${s===se.taal}">
            ${h(n.naam)} <span class="vs-lang-code">${h(s)}</span>
          </button>`).join("")}
      </div>`:""}
    <section class="vs-card vs-lang-section" id="vs-lang-status"></section>
    <div class="vs-lang-grid">
      <section class="vs-card vs-lang-section" id="vs-lang-notes"></section>
      <section class="vs-card vs-lang-section" id="vs-lang-report"></section>
    </div>
    <section class="vs-card vs-lang-section" id="vs-lang-pages"></section>
    <section class="vs-card vs-lang-section" id="vs-lang-rounds"></section>
    <details class="vs-card vs-lang-section" id="vs-lang-checklist"></details>
  `,e.querySelectorAll(".vs-lang-tab").forEach(s=>s.addEventListener("click",()=>Uf(s.dataset.taal))),lu(),Wf(),Gf(),Si(),ea(),Qf()}async function Uf(e){e!==se.taal&&(se.notesDirty&&!await Ie({title:"Unsaved notes",description:"Your changes to the notes of this language are not saved. Switch language and discard them?",confirmLabel:"Discard and switch",danger:!0})||(se.taal=e,se.notesDirty=!1,se.conflict=null,se.selected=new Set,se.openRound=null,ru()))}function bs(e,t){return`<span class="vs-badge vs-badge-${e}">${h(t)}</span>`}function rl(e){if(!e)return"";let t=new Date(e);if(Number.isNaN(t.getTime()))return"";let s=String(As(e)||"").replace(/^Just now$/,"just now");return`<time datetime="${h(e)}" title="${h(t.toLocaleString())}">${h(s)}</time>`}function lu(){var l;let e=document.getElementById("vs-lang-status"),t=lt();if(!e||!t)return;let s=t.bestanden||[],n=s.filter(c=>c.vertaald).length,o=s.filter(c=>c.wacht).length,a=Object.keys(t.fouten||{}).length,i;t.bezig?i=bs("accent","Translating\u2026"):a||t.uitkomst==="fout"?i=bs("error","Needs attention"):o?i=bs("warning","Changes waiting"):i=bs("success","Up to date");let r=(l=t.rondes)==null?void 0:l[0];e.innerHTML=`
    <div class="vs-lang-status-row">
      <div>
        <h2 class="vs-lang-h2">${h(se.data.hoofdtaal_naam)} \u2192 ${h(t.naam)} <span class="vs-lang-code">/${h(se.taal)}/</span></h2>
        <p class="vs-lang-help" style="margin: 0;">
          ${n} of ${s.length} files translated${o?`, ${o} waiting for the next round`:""}.
          ${t.bezig?`A round is running, started ${rl(t.gestart)}.`:r?`Last round ${rl(r.start)}${r.review?`, review ${h(r.review)}`:""}.`:""}
          ${se.data.modus==="studio"?"Translations are made in the draft and go live when you publish.":""}
        </p>
      </div>
      <div>${i}</div>
    </div>
    ${a?`<p class="vs-lang-help vs-lang-warn">Held back: ${Object.entries(t.fouten).map(([c,d])=>`<strong>${h(c)}</strong> (${h(Vf(d))})`).join("; ")}. The previous translation stays online. Fix the wording in the notes or report the error below; the next round tries again.</p>`:""}
  `}var au={opmaak:"Layout",weergave:"Rendering",bestand:"File"};function Vf(e){if(typeof e=="string")return e.slice(0,160);try{let t=Object.entries(e||{}).flatMap(([s,n])=>[].concat(n).map(o=>au[s]?`${au[s]}: ${o}`:String(o)));return[...new Set(t)].slice(0,3).join(", ").slice(0,240)}catch{return""}}function Wf(){let e=document.getElementById("vs-lang-notes"),t=lt();if(!e||!t)return;e.innerHTML=`
    <h2 class="vs-lang-h2">Translation notes \xB7 ${h(t.naam)}</h2>
    <p class="vs-lang-help">The translator and the reviewer follow these notes in every round: terms, tone of voice, what to leave untranslated.
      A line <code>&lt;!-- lint-error: pattern ==&gt; explanation --&gt;</code> blocks a translation that matches the pattern
      (<code>lint-warn</code> only warns). Saving starts a new round; existing text that breaks an error rule is translated again.</p>
    <div id="vs-lang-notes-conflict"></div>
    <textarea id="vs-lang-notes-text" class="vs-input vs-lang-notes" spellcheck="false" aria-label="Translation notes for ${h(t.naam)}"></textarea>
    <div class="vs-lang-actions">
      <span id="vs-lang-notes-state" class="vs-lang-help" style="margin: 0;"></span>
      <button type="button" id="vs-lang-notes-reset" class="vs-btn vs-btn-ghost vs-btn-sm" disabled>Discard changes</button>
      <button type="button" id="vs-lang-notes-save" class="vs-btn vs-btn-primary vs-btn-sm" disabled>Save notes</button>
    </div>
  `;let s=e.querySelector("#vs-lang-notes-text");s.value=t.notities||"",s.dataset.sha=t.notities_sha,s.addEventListener("input",()=>{var n;se.notesDirty=s.value!==(((n=lt())==null?void 0:n.notities)||""),Qo()}),e.querySelector("#vs-lang-notes-reset").addEventListener("click",()=>{var n,o;s.value=((n=lt())==null?void 0:n.notities)||"",s.dataset.sha=((o=lt())==null?void 0:o.notities_sha)||"",se.notesDirty=!1,se.conflict=null,Ei("notes"),Qo()}),e.querySelector("#vs-lang-notes-save").addEventListener("click",()=>dl(se.taal,s,"notes")),Qo()}function Qo(){let e=document.getElementById("vs-lang-notes-save"),t=document.getElementById("vs-lang-notes-reset"),s=document.getElementById("vs-lang-notes-state");e&&(e.disabled=!se.notesDirty),t&&(t.disabled=!se.notesDirty),s&&(s.textContent=se.notesDirty?"Unsaved changes":"")}function du(){let e=document.getElementById("vs-lang-notes-text"),t=lt();e&&t&&!se.notesDirty&&e.dataset.sha!==t.notities_sha&&(e.value=t.notities||"",e.dataset.sha=t.notities_sha);let s=document.getElementById("vs-lang-checklist-text");s&&!se.checklistDirty&&s.dataset.sha!==se.data.checklist_sha&&(s.value=se.data.checklist||"",s.dataset.sha=se.data.checklist_sha)}async function dl(e,t,s,n=!1){var c,d,u,p;let o=document.getElementById(s==="notes"?"vs-lang-notes-save":"vs-lang-checklist-save");o&&(o.disabled=!0);let a=t.dataset.sha;if(n){let m=await W.get("/talen",{silent:!0});m.ok&&((c=m.data)!=null&&c.actief)&&(se.data=m.data,a=s==="notes"?(u=(d=m.data.talen)==null?void 0:d[e])==null?void 0:u.notities_sha:m.data.checklist_sha)}let{ok:i,data:r,error:l}=await W.put("/talen/notities",{taal:e,inhoud:t.value,sha:a});if(!i){(l==null?void 0:l.code)==="content_conflict"?(se.conflict=s,Ei(s)):T((l==null?void 0:l.message)||"The notes could not be saved.","error"),o&&(o.disabled=!1);return}t.dataset.sha=r.sha,se.conflict=null,Ei(s),s==="notes"?(se.notesDirty=!1,lt()&&(lt().notities=t.value.replace(/\s*$/,"")+`
`,lt().notities_sha=r.sha),t.value=((p=lt())==null?void 0:p.notities)??t.value,Qo()):(se.checklistDirty=!1,se.data.checklist=t.value.replace(/\s*$/,"")+`
`,se.data.checklist_sha=r.sha,t.value=se.data.checklist,cl()),T(r.gewijzigd?"Saved. The next round uses the new notes.":"No changes.","success")}function Ei(e){let t=document.getElementById(e==="notes"?"vs-lang-notes-conflict":"vs-lang-checklist-conflict");if(t){if(se.conflict!==e){t.innerHTML="";return}t.innerHTML=`
    <div class="vs-lang-conflict" role="alert">
      <span>These notes changed in the meantime (a round adds hand edits, or someone else saved).</span>
      <button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-act="latest">Load latest version</button>
      <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-act="mine">Save mine anyway</button>
    </div>`,t.querySelector('[data-act="latest"]').addEventListener("click",async()=>{var n,o;await ll(!1);let s=document.getElementById(e==="notes"?"vs-lang-notes-text":"vs-lang-checklist-text");e==="notes"?(se.notesDirty=!1,s.value=((n=lt())==null?void 0:n.notities)||"",s.dataset.sha=((o=lt())==null?void 0:o.notities_sha)||"",Qo()):(se.checklistDirty=!1,s.value=se.data.checklist||"",s.dataset.sha=se.data.checklist_sha,cl()),se.conflict=null,Ei(e)}),t.querySelector('[data-act="mine"]').addEventListener("click",()=>{let s=document.getElementById(e==="notes"?"vs-lang-notes-text":"vs-lang-checklist-text");dl(e==="notes"?se.taal:"review-checklist",s,e,!0)})}}function Gf(){let e=document.getElementById("vs-lang-report"),t=lt();if(!e||!t)return;e.innerHTML=`
    <h2 class="vs-lang-h2">Report a translation error</h2>
    <p class="vs-lang-help">Seen the same mistake in the ${h(t.engels)} text? Report it once. It is added to the notes as a
      decision with a check, and every page that still has it is translated again in the next round.</p>
    <form id="vs-lang-report-form" class="vs-lang-form">
      <label><span>Wrong text</span><input class="vs-input" name="fout" maxlength="120" required placeholder="As it appears in the translation"></label>
      <label><span>Should be</span><input class="vs-input" name="goed" maxlength="200" required></label>
      <label><span>Why <span class="vs-lang-muted">(optional)</span></span><input class="vs-input" name="uitleg" maxlength="300"></label>
      <div class="vs-lang-actions"><button type="submit" class="vs-btn vs-btn-primary vs-btn-sm">Report error</button></div>
    </form>
  `;let s=e.querySelector("form");s.addEventListener("submit",async n=>{n.preventDefault();let o=s.querySelector('button[type="submit"]');o.disabled=!0;let a=Object.fromEntries(new FormData(s).entries()),{ok:i,data:r,error:l}=await W.post("/talen/fout",{taal:se.taal,...a});if(o.disabled=!1,!i){T((l==null?void 0:l.message)||"The error could not be reported.","error");return}r.al_bekend?T("This error was already reported. The next round handles it.","success"):(T("Reported. Pages that still have this error are translated again within a few minutes.","success",5e3),lt()&&(lt().notities=r.notities,lt().notities_sha=r.sha),se.notesDirty||du()),s.reset()})}function Kf(e){return e.vertaald?e.fout?bs("error","Held back"):e.wacht?bs("warning","Waiting"):e.omgebouwd?bs("accent","Edited by hand"):bs("success","Current"):bs("neutral","Not translated yet")}function Si(){var o;let e=document.getElementById("vs-lang-pages"),t=lt();if(!e||!t)return;let s=t.bestanden||[],n=se.selected;e.innerHTML=`
    <h2 class="vs-lang-h2">Pages and files</h2>
    <p class="vs-lang-help">Each file of the main language has its translation next to it. You can edit a translation yourself with
      <em>Edit</em>: a changed sentence stays as you wrote it while the original sentence stays the same, and the notes record it.
      A file whose layout you changed (<em>Edited by hand</em>) no longer follows the main language until you translate it again.</p>
    <p class="vs-lang-help">Every round checks what it translated before it goes live: the PHP, the lint rules in the notes, each page as
      it renders, and the layout in WebKit at 320, 390 and 1280 px wide. A translation that makes a page scroll sideways, overlap or cut
      off text where the main language does not is held back; the previous translation stays online. The <em>Checks</em> report of each
      round lists what was measured.</p>
    ${s.length?`
    <div class="vs-lang-table-wrap">
      <table class="vs-lang-table">
        <thead><tr>
          <th scope="col"><span class="sr-only">Select</span></th>
          <th scope="col">Page</th><th scope="col">Translation</th><th scope="col">Texts</th><th scope="col">Status</th><th scope="col"></th>
        </tr></thead>
        <tbody>
          ${s.map(a=>`
            <tr>
              <td><input type="checkbox" data-bron="${h(a.bron)}" ${n.has(a.bron)?"checked":""} aria-label="Select ${h(a.bron)}"></td>
              <td>${a.pagina!==null&&a.pagina!==void 0?`<span title="${h(a.bron)}">${h(a.pagina||"/")}</span>`:`<span class="vs-lang-muted">${h(a.bron)}</span>`}</td>
              <td><code>${h(a.doel)}</code></td>
              <td>${a.eenheden}${a.handmatig?` <span class="vs-lang-muted">(${a.handmatig} by hand)</span>`:""}</td>
              <td>${Kf(a)}</td>
              <td class="vs-lang-row-actions">
                ${a.vertaald&&/\.(php|json|js|css)$/.test(a.doel)?`<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-edit="${h(a.doel)}">Edit</button>`:""}
                ${a.vertaald&&a.pagina!==null&&a.pagina!==void 0?`<a class="vs-btn vs-btn-ghost vs-btn-sm" href="/${encodeURI(se.taal)}${encodeURI(a.pagina)}" target="_blank" rel="noopener">View</a>`:""}
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    <div class="vs-lang-actions">
      <span class="vs-lang-help" style="margin: 0;">${n.size?`${n.size} selected`:"Select files to translate them again from scratch."}</span>
      <button type="button" id="vs-lang-again" class="vs-btn vs-btn-secondary vs-btn-sm" ${n.size?"":"disabled"}>Translate again</button>
    </div>`:'<p class="vs-lang-help">The translation overview is not available yet. It appears after the next round.</p>'}
  `,e.querySelectorAll('input[type="checkbox"][data-bron]').forEach(a=>a.addEventListener("change",()=>{a.checked?se.selected.add(a.dataset.bron):se.selected.delete(a.dataset.bron),Si()})),e.querySelectorAll("[data-edit]").forEach(a=>a.addEventListener("click",()=>_n(a.dataset.edit))),(o=e.querySelector("#vs-lang-again"))==null||o.addEventListener("click",Yf)}async function Yf(){var a;let e=[...se.selected];if(!e.length)return;let t=(((a=lt())==null?void 0:a.bestanden)||[]).filter(i=>se.selected.has(i.bron)&&(i.handmatig||i.omgebouwd)).length;if(t&&!await Ie({title:"Translate again",description:`${t} of these files contain text that was edited by hand. Translating again replaces that text with a fresh translation.`,confirmLabel:"Translate again",danger:!0}))return;let s=document.getElementById("vs-lang-again");s&&(s.disabled=!0);let{ok:n,error:o}=await W.post("/talen/opnieuw",{taal:se.taal,bestanden:e});if(!n){T((o==null?void 0:o.message)||"The request could not be saved.","error"),s&&(s.disabled=!1);return}se.selected=new Set,Si(),T(`Requested. ${e.length} file${e.length===1?" is":"s are"} translated again within a few minutes.`,"success",5e3)}function ea(){let e=document.getElementById("vs-lang-rounds"),t=lt();if(!e||!t)return;let s=t.rondes||[];e.innerHTML=`
    <h2 class="vs-lang-h2">What the translator did</h2>
    <p class="vs-lang-help">Every round translates only what changed, has a separate reviewer check it and publishes it only when all checks pass.</p>
    ${s.length?`<ul class="vs-lang-rounds">
      ${s.map(n=>{let o=Object.keys(n.mislukt||{}).length+(n.niet_gepubliceerd||0),a=(n.gepubliceerd||[]).length;return`
        <li>
          <div class="vs-lang-round">
            <div>
              <div>${rl(n.start)} <span class="vs-lang-muted">\xB7 ${h(n.reden||"")}</span></div>
              <div class="vs-lang-help" style="margin: 2px 0 0;">
                ${a?`${a} file${a===1?"":"s"} updated`:n.alleen_controles?"Checks only":"No files changed"}
                ${n.tegengehouden?` \xB7 ${n.tegengehouden} text${n.tegengehouden===1?"":"s"} held back and retranslated`:""}
                ${n.handmatig?` \xB7 ${n.handmatig} hand edit${n.handmatig===1?"":"s"} kept`:""}
                ${o?` \xB7 <span class="vs-lang-warn">${o} not published</span>`:""}
              </div>
            </div>
            <div class="vs-lang-row-actions">
              ${n.review?bs(n.review==="PASS"?"success":"error",`Review ${n.review}`):""}
              ${(n.verslagen||[]).length?`<button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-round="${h(n.ronde)}" aria-expanded="${se.openRound===n.ronde}">Report</button>`:""}
            </div>
          </div>
          ${se.openRound===n.ronde?`<div class="vs-lang-report-box" id="vs-lang-round-${h(n.ronde)}">${Xf(n.ronde)}</div>`:""}
        </li>`}).join("")}
    </ul>`:'<p class="vs-lang-help">No rounds yet.</p>'}
  `,e.querySelectorAll("[data-round]").forEach(n=>n.addEventListener("click",()=>Zf(n.dataset.round))),e.querySelectorAll("[data-report-tab]").forEach(n=>n.addEventListener("click",()=>{se.reports[se.openRound].tab=n.dataset.reportTab,ea()}))}var Jf={brief:"Translator",review:"Review",controles:"Checks",wijzigingen:"Changes"};function Xf(e){var o;let t=se.reports[e];if(!t)return'<div class="vs-lang-help">Loading report\u2026</div>';if(t.error)return`<div class="vs-lang-help vs-lang-warn">${h(t.error)}</div>`;let s=Object.keys(t.verslagen||{}),n=s.includes(t.tab)?t.tab:s[0];return`
    <div class="vs-lang-tabs" role="tablist" style="margin-bottom: 8px;">
      ${s.map(a=>`<button type="button" role="tab" class="vs-lang-tab" data-report-tab="${a}" aria-selected="${a===n}">${Jf[a]||a}</button>`).join("")}
    </div>
    <pre class="vs-lang-pre">${h(((o=t.verslagen)==null?void 0:o[n])||"")}</pre>`}async function Zf(e){var t;if(se.openRound=se.openRound===e?null:e,ea(),se.openRound&&!se.reports[e]){let{ok:s,data:n,error:o}=await W.get(`/talen/ronde?naam=${encodeURIComponent(e)}`,{silent:!0});se.reports[e]=s?{verslagen:n.verslagen||{},tab:(t=n.verslagen)!=null&&t.brief?"brief":null}:{error:(o==null?void 0:o.message)||"Failed to load the report."},ea()}}function Qf(){let e=document.getElementById("vs-lang-checklist");if(!e)return;e.innerHTML=`
    <summary class="vs-lang-h2" style="cursor: pointer;">Review checklist <span class="vs-lang-muted">(all languages)</span></summary>
    <p class="vs-lang-help" style="margin-top: 8px;">What the reviewer checks in every round, for every language.</p>
    <div id="vs-lang-checklist-conflict"></div>
    <textarea id="vs-lang-checklist-text" class="vs-input vs-lang-notes" style="min-height: 220px;" spellcheck="false" aria-label="Review checklist"></textarea>
    <div class="vs-lang-actions">
      <span id="vs-lang-checklist-state" class="vs-lang-help" style="margin: 0;"></span>
      <button type="button" id="vs-lang-checklist-save" class="vs-btn vs-btn-primary vs-btn-sm" disabled>Save checklist</button>
    </div>
  `;let t=e.querySelector("#vs-lang-checklist-text");t.value=se.data.checklist||"",t.dataset.sha=se.data.checklist_sha,t.addEventListener("input",()=>{se.checklistDirty=t.value!==(se.data.checklist||""),cl()}),e.querySelector("#vs-lang-checklist-save").addEventListener("click",()=>dl("review-checklist",t,"checklist"))}function cl(){let e=document.getElementById("vs-lang-checklist-save"),t=document.getElementById("vs-lang-checklist-state");e&&(e.disabled=!se.checklistDirty),t&&(t.textContent=se.checklistDirty?"Unsaved changes":"")}var sa=200,me={data:null,rules:[],dirty:!1,filter:"",limit:sa,errorRow:null,saving:!1},an=null;function cu(e,t=""){an={from:e,to:t,status:t?301:410}}function uu(){return me.data=null,me.rules=[],me.dirty=!1,me.filter="",me.limit=sa,me.errorRow=null,setTimeout(()=>vl(),0),`
    <div id="vs-redirects">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Redirects</h1>
        <p class="vs-page-subtitle">Old addresses of this site and where visitors and search engines go instead. A saved change works at once. When a page is removed or gets another address, a redirect from the old address is added automatically.</p>
      </div>
      <div id="vs-redir-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading redirects\u2026</div>
      </div>
    </div>
  `}async function vl(){let e=document.getElementById("vs-redir-body");if(!e)return;let{ok:t,data:s,error:n}=await W.get("/redirects",{silent:!0});if(document.getElementById("vs-redir-body")){if(!t||!s){e.innerHTML=`<div class="text-sm text-vs-error py-6">${h((n==null?void 0:n.message)||"Failed to load redirects.")}</div>`;return}if(me.data=s,me.rules=(s.rules||[]).map(o=>({...o})),me.dirty=!1,an){let o=me.rules.find(a=>a.from===an.from);o?Object.assign(o,{to:an.to,status:an.status,automatic:!1}):me.rules.unshift({...an,note:"",automatic:!1,comments:[],fresh:!0}),me.filter=an.from,me.dirty=!0,an=null}eg()}}function eg(){let e=document.getElementById("vs-redir-body");if(!e||!me.data)return;let t=me.data,s=t.domain?`https://${t.domain}`:"";e.innerHTML=`
    <section class="vs-card vs-lang-section">
      <div class="vs-redir-toolbar">
        <input type="search" class="vs-input vs-input-compact vs-redir-filter" id="vs-redir-filter" placeholder="Filter addresses\u2026" value="${h(me.filter)}" aria-label="Filter redirects">
        <span class="vs-lang-help" id="vs-redir-count" style="margin: 0 auto 0 0;"></span>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-add">Add redirect</button>
        <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" id="vs-redir-save" disabled>Save</button>
      </div>
      <div id="vs-redir-message"></div>
      <div class="vs-lang-table-wrap">
        <table class="vs-lang-table vs-redir-table">
          <thead><tr><th scope="col">Old address</th><th scope="col">Type</th><th scope="col">New address</th><th scope="col">Note</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead>
          <tbody id="vs-redir-rows"></tbody>
        </table>
      </div>
      <div id="vs-redir-more"></div>
      <p class="vs-lang-help" style="margin: 12px 0 0;">
        <strong>301</strong> moved for good (search engines move the page's ranking), <strong>302</strong> temporary, <strong>410</strong> gone for good (visitors see the 404 page).
        The old address is a path such as <code>/old-page</code>; the new one a path or a full URL. Query strings are passed on.
        ${s?`Test a rule by opening the old address on <a href="${h(s)}" target="_blank" rel="noopener">${h(t.domain)}</a>.`:""}
      </p>
    </section>
    ${tg(t)}
  `,document.getElementById("vs-redir-filter").addEventListener("input",n=>{me.filter=n.target.value.trim(),me.limit=sa,io()}),document.getElementById("vs-redir-add").addEventListener("click",ng),document.getElementById("vs-redir-save").addEventListener("click",og),io()}function tg(e){let t=e.domain_aliases||[],s=e.language_addresses||[];return!t.length&&!s.length?"":`
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Also redirected</h2>
      <p class="vs-lang-help">Set up on the server, not in the list above.</p>
      ${t.length?`<p class="vs-lang-help" style="margin-bottom: 8px;"><strong>Other domains</strong> lead to ${h(e.domain||"this site")} with the same path: ${t.map(n=>`<code>${h(n)}</code>`).join(", ")}.</p>`:""}
      ${s.length?`
        <p class="vs-lang-help" style="margin-bottom: 6px;"><strong>Translated pages</strong> that got another address keep their old one (Languages):</p>
        <div class="vs-lang-table-wrap"><table class="vs-lang-table">
          <thead><tr><th scope="col">Old address</th><th scope="col">Page</th></tr></thead>
          <tbody>${s.map(n=>`<tr><td><code>${h(n.from)}</code></td><td><code>${h(n.source)}</code> <span class="vs-lang-code">(${h(n.language)})</span></td></tr>`).join("")}</tbody>
        </table></div>`:""}
    </section>`}function sg(){let e=me.filter.toLowerCase();return me.rules.map((t,s)=>({rule:t,index:s})).filter(({rule:t})=>!e||t.fresh||`${t.from} ${t.to} ${t.note}`.toLowerCase().includes(e))}function io(){var a;let e=document.getElementById("vs-redir-rows");if(!e)return;let t=sg(),s=t.slice(0,me.limit);e.innerHTML=s.length?s.map(({rule:i,index:r})=>`
    <tr data-index="${r}" class="${me.errorRow===r?"vs-redir-error-row":""}">
      <td><input class="vs-input vs-input-compact vs-redir-input" data-field="from" value="${h(i.from||"")}" placeholder="/old-page" aria-label="Old address" spellcheck="false" autocapitalize="off"></td>
      <td>
        <select class="vs-input vs-input-compact" data-field="status" aria-label="Type">
          ${[301,302,410].map(l=>`<option value="${l}" ${Number(i.status)===l?"selected":""}>${l}</option>`).join("")}
        </select>
      </td>
      <td><input class="vs-input vs-input-compact vs-redir-input" data-field="to" value="${h(i.to||"")}" placeholder="${Number(i.status)===410?"gone":"/new-page"}" aria-label="New address" spellcheck="false" autocapitalize="off" ${Number(i.status)===410?"disabled":""}></td>
      <td>
        ${i.automatic?`<span class="vs-badge vs-badge-neutral" title="${h(i.note||"")}">automatic</span> `:""}
        ${i.shadows_page?'<span class="vs-badge vs-badge-warning" title="A page exists at this address; the redirect hides it.">hides a page</span> ':""}
        <input class="vs-input vs-input-compact vs-redir-note" data-field="note" value="${h(i.automatic?"":i.note||"")}" placeholder="${i.automatic?h(i.note||""):"Note (optional)"}" aria-label="Note">
      </td>
      <td class="vs-lang-row-actions"><button type="button" class="vs-btn vs-btn-ghost vs-btn-sm" data-remove="${r}" aria-label="Remove redirect from ${h(i.from||"new row")}">Remove</button></td>
    </tr>`).join(""):`<tr><td colspan="5" class="text-sm text-vs-text-ghost" style="padding: 16px 8px;">${me.rules.length?"No redirect matches the filter.":"No redirects yet."}</td></tr>`,e.querySelectorAll("tr[data-index]").forEach(i=>{let r=me.rules[Number(i.dataset.index)];i.querySelectorAll("[data-field]").forEach(l=>{l.addEventListener("input",()=>{let c=l.dataset.field;if(c==="status"){r.status=Number(l.value);let d=i.querySelector('[data-field="to"]');d.disabled=r.status===410,d.placeholder=r.status===410?"gone":"/new-page"}else c==="note"?(r.note=l.value,r.automatic=!1):r[c]=l.value.trim();pl()})})}),e.querySelectorAll("[data-remove]").forEach(i=>i.addEventListener("click",()=>{me.rules.splice(Number(i.dataset.remove),1),me.errorRow=null,pl(),io()}));let n=document.getElementById("vs-redir-count");n&&(n.textContent=`${t.length===me.rules.length?me.rules.length:`${t.length} of ${me.rules.length}`} redirect${me.rules.length===1?"":"s"}`);let o=document.getElementById("vs-redir-more");o&&(o.innerHTML=t.length>me.limit?`<div style="text-align: center; margin-top: 10px;"><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-more-btn">Show ${Math.min(sa,t.length-me.limit)} more</button></div>`:"",(a=document.getElementById("vs-redir-more-btn"))==null||a.addEventListener("click",()=>{me.limit+=sa,io()})),ta()}function ng(){var e;me.rules.unshift({from:"",to:"",status:301,note:"",automatic:!1,comments:[],fresh:!0}),pl(),io(),(e=document.querySelector('#vs-redir-rows tr[data-index="0"] [data-field="from"]'))==null||e.focus()}function pl(){me.dirty=!0,ta()}function ta(){let e=document.getElementById("vs-redir-save");e&&(e.disabled=!me.dirty||me.saving)}function ul(e,t="error"){var n;let s=document.getElementById("vs-redir-message");s&&(s.innerHTML=e?`<div class="vs-lang-conflict" role="alert" style="${t==="error"?"background: var(--vs-error-dim); color: var(--vs-error);":""}"><span>${h(e)}</span>${t==="conflict"?'<button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-redir-reload">Reload</button>':""}</div>`:"",(n=document.getElementById("vs-redir-reload"))==null||n.addEventListener("click",()=>vl()))}async function og(){var o,a,i;if(me.saving)return;me.saving=!0,ta(),ul("");let e=me.rules.map(r=>({from:r.from,to:r.to,status:Number(r.status),comments:r.comments||[],note:r.note||""})),{ok:t,data:s,error:n}=await W.put("/redirects",{rules:e,sha:me.data.sha},{silent:!0});if(me.saving=!1,!t){if((n==null?void 0:n.code)==="conflict")ul(n.message,"conflict");else{let r=(a=(o=n==null?void 0:n.rows)==null?void 0:o[0])==null?void 0:a.row;if(Number.isInteger(r)){me.errorRow=r,me.filter="";let l=document.getElementById("vs-redir-filter");l&&(l.value=""),me.limit=Math.max(me.limit,r+1),io(),(i=document.querySelector(`#vs-redir-rows tr[data-index="${r}"] input`))==null||i.focus()}ul((n==null?void 0:n.message)||"Could not save the redirects.")}ta();return}me.data.sha=s.sha,me.dirty=!1,me.errorRow=null,me.rules.forEach(r=>{delete r.fresh}),ta(),T(`Redirects saved (${s.count}). They work at once.`,"success"),vl()}var ag=15e3,Ue={data:null,filter:"problems",lang:"all",timer:null},ig={title_ontbreekt:()=>"No title of its own",title_lang:e=>`Title is long (${e.lengte} characters; search results show about 60)`,title_kort:e=>`Title is very short (${e.lengte} characters)`,title_dubbel:e=>`Same title as ${Ci(e.ook)}`,description_ontbreekt:()=>"No meta description",description_lang:e=>`Description is long (${e.lengte} characters; search results show about 160)`,description_kort:e=>`Description is short (${e.lengte} characters)`,description_dubbel:e=>`Same description as ${Ci(e.ook)}`,h1_ontbreekt:()=>"No h1 heading",h1_meer:e=>`${e.aantal} h1 headings; use one`,alt_ontbreekt:e=>`${e.aantal} image${e.aantal===1?"":"s"} without alt text: ${Ci(e.beelden)}`,noindex_onbewust:()=>"Hidden from search engines (noindex) but the page does not ask for it",canonical_meer:e=>`${e.aantal} canonical links; use one`,canonical_ontbreekt:()=>"No canonical link",canonical_relatief:e=>`Canonical is relative (${e.href}); use the full URL`,canonical_kapot:e=>`Canonical points to ${e.naar}, which gives ${e.status}`,canonical_anders:e=>`Canonical points to another page: ${e.naar}`,variant_canonical:e=>`Variant of a page without a canonical to the page itself${e.canonical?` (${e.canonical})`:""}`,hreflang_zelf:()=>"The language links (hreflang) do not include the page itself",hreflang_xdefault:()=>"No x-default language link",hreflang_code:e=>`Unknown language code in hreflang: ${e.code}`,hreflang_kapot:e=>`Language link ${e.taal} goes to ${e.naar}, which gives ${e.status}`,hreflang_terug:e=>`The ${e.taal} version (${e.naar}) does not link back`,schema_json:e=>`Schema block ${e.blok} is not valid JSON (${e.fout})`,schema_context:e=>`Schema block ${e.blok} has no schema.org context`,schema_type:e=>`Schema block ${e.blok} has no @type`,schema_velden:e=>`${e.type} schema lacks ${Ci(e.velden)}`,deelbeeld_ontbreekt:()=>"No share image (og:image)",deelbeeld_relatief:e=>`Share image is a relative URL (${e.src})`,deelbeeld_kapot:e=>`Share image ${e.src} gives ${e.status}`,deelbeeld_geen_beeld:e=>`Share image ${e.src} is not an image`,robots_verboden:()=>"Blocked by robots.txt but meant to be found",pagina_status:e=>`The page gives ${e.status}`,sitemap_status:e=>`The sitemap${e.url?` ${e.url}`:""} gives ${e.status}`,sitemap_xml:e=>`The sitemap is not valid XML (${e.fout})`,sitemap_niet_200:e=>`In the sitemap but gives ${e.status}${e.naar?` (to ${e.naar})`:""}: ${e.url}`,sitemap_noindex:e=>`In the sitemap but noindex: ${e.url}`,sitemap_canonical:e=>`In the sitemap but its canonical is ${e.canonical}: ${e.url}`,sitemap_mist:e=>`Indexable page missing from the sitemap: ${e.url}`,robots_geen_sitemap:()=>"robots.txt does not name the sitemap",redirect_over_pagina:e=>`Redirect ${e.van} hides an existing page`,redirect_doel_kapot:e=>`Redirect ${e.van} goes to ${e.doel}, which gives ${e.status}`,redirect_keten:e=>`Redirect ${e.van} goes to ${e.doel}, which redirects again`,zc_sitemap_fouten:e=>`Google reports ${e.aantal} error${e.aantal===1?"":"s"} in ${e.sitemap}`,zc_sitemap_waarschuwingen:e=>`Google reports ${e.aantal} warning${e.aantal===1?"":"s"} in ${e.sitemap}`,zc_geen_sitemap:()=>"No sitemap submitted to Google",zc_ophalen:e=>`Google could not fetch ${e.url} (${e.staat})`,zc_geblokkeerd:e=>`Google may not index ${e.url} (${e.staat})`,zc_niet_geindexeerd:e=>`Not in Google yet: ${e.url} (${e.staat})`};function Ci(e){let t=(e||[]).map(s=>String(s));return t.length?t.slice(0,3).join(", ")+(t.length>3?` and ${t.length-3} more`:""):""}function mu(e){let t=ig[e.code];try{return t?t(e.detail||{}):e.code}catch{return e.code}}function fu(){return Ue.data=null,setTimeout(()=>gu(!0),0),`
    <div id="vs-seo">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">SEO</h1>
        <p class="vs-page-subtitle">Every page in every language is checked weekly: links, titles and descriptions, headings, alt texts, canonical and language links, the sitemap, structured data and share images, plus the figures from Google Search Console. Errors also go to the server's health page.</p>
      </div>
      <div id="vs-seo-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading the report\u2026</div>
      </div>
    </div>
  `}async function gu(e=!1){var i,r;let t=document.getElementById("vs-seo-body");if(!t)return Li();let{ok:s,data:n,error:o}=await W.get("/seo",{silent:!0});if(!document.getElementById("vs-seo-body"))return Li();if(!s||!n)return e&&(t.innerHTML=`<div class="text-sm text-vs-error py-6">${h((o==null?void 0:o.message)||"Failed to load the report.")}</div>`),ml();let a=!Ue.data||((i=Ue.data.report)==null?void 0:i.gemaakt)!==((r=n.report)==null?void 0:r.gemaakt)||Ue.data.requested!==n.requested;Ue.data=n,(e||a)&&hu(),n.requested?ml():Li()}function ml(){Li(),Ue.timer=setTimeout(()=>gu(!1),ag)}function Li(){Ue.timer&&clearTimeout(Ue.timer),Ue.timer=null}function fl(e){if(!e)return"";let t=new Date(e);return Number.isNaN(t.getTime())?"":`<time datetime="${h(e)}" title="${h(t.toLocaleString())}">${h(String(As(e)||"").replace(/^Just now$/,"just now"))}</time>`}function na(e,t){return`<span class="vs-badge vs-badge-${e}">${h(t)}</span>`}function oa(e,t){try{let s=new URL(e);return t&&s.host===t.domein?s.pathname+s.search:e}catch{return e}}function hu(){let e=document.getElementById("vs-seo-body");if(!e||!Ue.data)return;let t=Ue.data.report,s=Ue.data.requested,n=`
    <section class="vs-card vs-lang-section">
      <div class="vs-lang-status-row">
        <div>
          <h2 class="vs-lang-h2">${t?`Last check ${fl(t.gemaakt)}`:"No check yet"}</h2>
          <p class="vs-lang-help" style="margin: 0;">
            ${t?`${t.samenvatting.paginas} pages checked on ${h(t.domein)} in ${Math.round(t.duur_s)} seconds.`:"The first weekly check has not run yet."}
            ${t!=null&&t.bewust_noindex?` This site is deliberately kept out of search engines: ${h(t.bewust_noindex)}.`:""}
            ${s?" A new check was asked for and runs within a few minutes.":""}
          </p>
        </div>
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-seo-check" ${s?"disabled":""}>${s?"Checking\u2026":"Check again"}</button>
      </div>
    </section>`;if(!t){e.innerHTML=n,pu();return}let o=t.samenvatting;e.innerHTML=`
    ${n}
    <div class="vs-seo-stats">
      ${_i(o.fouten,"Errors",o.fouten?"error":"success")}
      ${_i(o.waarschuwingen,"Warnings",o.waarschuwingen?"warning":"success")}
      ${_i(o.links_kapot,"Broken links",o.links_kapot?"error":"success")}
      ${_i(o.voorstellen_404,"Missed addresses",o.voorstellen_404?"warning":"success")}
    </div>
    ${rg(t)}
    ${lg(t)}
    ${dg(t)}
    ${cg(t)}
    <section class="vs-card vs-lang-section" id="vs-seo-pages"></section>
  `,pu(),gl(),e.querySelectorAll("[data-redirect-from]").forEach(a=>a.addEventListener("click",()=>{cu(a.dataset.redirectFrom,a.dataset.redirectTo||""),window.location.hash="#/redirects"}))}function _i(e,t,s){return`<div class="vs-card vs-seo-stat"><span class="vs-seo-stat-value vs-seo-${s}">${Number(e||0)}</span><span class="vs-seo-stat-label">${h(t)}</span></div>`}function pu(){var e;(e=document.getElementById("vs-seo-check"))==null||e.addEventListener("click",async t=>{t.currentTarget.disabled=!0;let{ok:s,data:n,error:o}=await W.post("/seo/controle",{},{silent:!0});if(!s){T((o==null?void 0:o.message)||"Could not ask for a check.","error"),t.currentTarget.disabled=!1;return}T("Check requested. The report updates here within a few minutes.","success"),Ue.data.requested=n.requested,hu(),ml()})}function vu(e,t){if(!t)return"";let s=Math.round((e-t)/t*100);return` <span class="vs-seo-${s>0?"success":s<0?"error":"neutral"}">${s>0?"+":""}${s}%</span>`}function rg(e){let t=e.zoekconsole;if(!t)return"";if(t.fout)return`<section class="vs-card vs-lang-section"><h2 class="vs-lang-h2">Google Search Console</h2><p class="vs-lang-help" style="margin: 0;">${h(t.fout)}</p></section>`;let s=t.laatste_28||{},n=t.vorige_28||{},o=t.per_week||[],a=Math.max(1,...o.map(r=>r.vertoningen)),i=t.index||[];return`
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Google Search Console <span class="vs-lang-code">${h(t.property||"")}</span></h2>
      <p class="vs-lang-help">Last 28 days up to ${h(t.tot||"")}, against the 28 days before. Updated ${fl(t.gemaakt)}; Google's figures run 2\u20133 days behind.</p>
      <div class="vs-seo-gsc">
        <div><span class="vs-seo-stat-value">${Number(s.klikken||0)}</span><span class="vs-seo-stat-label">Clicks${vu(s.klikken,n.klikken)}</span></div>
        <div><span class="vs-seo-stat-value">${Number(s.vertoningen||0)}</span><span class="vs-seo-stat-label">Impressions${vu(s.vertoningen,n.vertoningen)}</span></div>
        <div><span class="vs-seo-stat-value">${s.ctr??0}%</span><span class="vs-seo-stat-label">Click rate</span></div>
        <div><span class="vs-seo-stat-value">${s.positie||"\u2013"}</span><span class="vs-seo-stat-label">Average position</span></div>
        <div><span class="vs-seo-stat-value">${t.geindexeerd??"\u2013"}/${i.length}</span><span class="vs-seo-stat-label">Sitemap pages in Google</span></div>
      </div>
      ${o.length?`
        <div class="vs-seo-weeks" role="img" aria-label="Impressions per week: ${o.map(r=>`${r.week} ${r.vertoningen}`).join(", ")}">
          ${o.map(r=>`<div class="vs-seo-week" title="Week of ${h(r.week)}: ${r.vertoningen} impressions, ${r.klikken} clicks"><span style="height: ${Math.max(2,Math.round(r.vertoningen/a*48))}px"></span></div>`).join("")}
        </div>
        <p class="vs-lang-help" style="margin: 4px 0 0;">Impressions per week, last ${o.length} weeks.</p>`:""}
      ${(t.zoekwoorden||[]).length?`
        <details class="vs-seo-details"><summary>Top searches</summary>
          <div class="vs-lang-table-wrap"><table class="vs-lang-table">
            <thead><tr><th scope="col">Search</th><th scope="col">Clicks</th><th scope="col">Impressions</th><th scope="col">Position</th></tr></thead>
            <tbody>${t.zoekwoorden.map(r=>`<tr><td>${h(r.zoekwoord)}</td><td>${r.klikken}</td><td>${r.vertoningen}</td><td>${r.positie}</td></tr>`).join("")}</tbody>
          </table></div>
        </details>`:""}
      ${(t.sitemaps||[]).length?`<p class="vs-lang-help" style="margin: 8px 0 0;">Sitemaps: ${t.sitemaps.map(r=>`<code>${h(oa(r.pad,e))}</code> ${r.aantal} pages${r.fouten?`, ${r.fouten} errors`:""}${r.wacht?", waiting for Google":""}, read ${fl(r.gelezen)||"not yet"}`).join("; ")}.</p>`:""}
      ${bu(t.problemen||[],e)}
    </section>`}function bu(e,t){return e.length?`<ul class="vs-seo-findings">${e.map(s=>`<li>${na(s.soort==="fout"?"error":s.soort==="info"?"neutral":"warning",s.soort==="fout"?"error":s.soort==="info"?"info":"warning")} ${h(hl(mu(s),t))}</li>`).join("")}</ul>`:""}function hl(e,t){return t!=null&&t.domein?e.split(`https://${t.domein}`).join(""):e}function lg(e){var s;let t=[...((s=e.sitemap)==null?void 0:s.problemen)||[],...e.redirects||[]];return t.length?`<section class="vs-card vs-lang-section"><h2 class="vs-lang-h2">Sitemap and redirects</h2>${bu(t,e)}</section>`:""}function dg(e){let t=e.links||[];if(!t.length)return"";let s={intern:"Link",beeld:"Image",anker:"Anchor",extern:"External link",bestand:"File"};return`
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Links</h2>
      <p class="vs-lang-help">Broken links and images, links to an address that redirects, and anchors (#\u2026) that do not exist on the page. External links are checked politely and twice before they count as broken.</p>
      <div class="vs-lang-table-wrap"><table class="vs-lang-table">
        <thead><tr><th scope="col"></th><th scope="col">To</th><th scope="col">Status</th><th scope="col">On</th></tr></thead>
        <tbody>${t.map(n=>`<tr>
          <td>${na(n.ernst==="fout"?"error":"warning",s[n.soort]||n.soort)}</td>
          <td><code class="vs-seo-url">${h(oa(n.naar,e))}</code>${n.eind?` <span class="vs-lang-code">\u2192 ${h(oa(n.eind,e))}</span>`:""}</td>
          <td>${h(String(n.status??(n.fout||"")))}</td>
          <td>${(n.op||[]).slice(0,4).map(o=>`<a href="${h(o)}" target="_blank" rel="noopener"><code>${h(oa(o,e))}</code></a>`).join(", ")}${(n.op||[]).length>4?` and ${n.op.length-4} more`:""}</td>
        </tr>`).join("")}</tbody>
      </table></div>
    </section>`}function cg(e){let t=e.voorstellen_404||[];return t.length?`
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">Addresses visitors could not find</h2>
      <p class="vs-lang-help">404s of the last 7 days that came from a link or a search engine (scanners and bots looking for weaknesses are left out). Add a redirect to send these visitors to the right page.</p>
      <div class="vs-lang-table-wrap"><table class="vs-lang-table">
        <thead><tr><th scope="col">Address</th><th scope="col">Times</th><th scope="col">Came from</th><th scope="col">Suggested</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
        <tbody>${t.map(s=>`<tr>
          <td><code class="vs-seo-url">${h(s.pad)}</code></td>
          <td>${s.aantal}${s.zoekmachine?' <span class="vs-lang-code">(search engine)</span>':""}</td>
          <td>${(s.verwijzers||[]).slice(0,2).map(n=>`<span class="vs-seo-url">${h(hl(n,e))}</span>`).join("<br>")||'<span class="vs-lang-muted">\u2013</span>'}</td>
          <td>${s.voorstel?`<code>${h(s.voorstel)}</code>`:'<span class="vs-lang-muted">\u2013</span>'}</td>
          <td class="vs-lang-row-actions"><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-redirect-from="${h(s.pad)}" data-redirect-to="${h(s.voorstel||"")}">Add redirect</button></td>
        </tr>`).join("")}</tbody>
      </table></div>
    </section>`:""}function gl(){var r,l,c;let e=document.getElementById("vs-seo-pages"),t=(r=Ue.data)==null?void 0:r.report;if(!e||!t)return;let s=[...new Set((t.paginas||[]).map(d=>d.taal).filter(Boolean))],n=(t.paginas||[]).filter(d=>!d.variant||(d.problemen||[]).length);Ue.lang!=="all"&&(n=n.filter(d=>d.taal===Ue.lang));let o=d=>(d.problemen||[]).filter(u=>u.soort==="fout").length,a=d=>(d.problemen||[]).filter(u=>u.soort==="waarschuwing").length,i=n.length;Ue.filter==="errors"?n=n.filter(o):Ue.filter==="problems"&&(n=n.filter(d=>o(d)||a(d))),n.sort((d,u)=>o(u)-o(d)||a(u)-a(d)||String(d.url).localeCompare(String(u.url))),e.innerHTML=`
    <div class="vs-redir-toolbar">
      <h2 class="vs-lang-h2" style="margin: 0 auto 0 0;">Pages</h2>
      ${s.length>1?`<select class="vs-input vs-input-compact" id="vs-seo-lang" aria-label="Language">
        <option value="all">All languages</option>${s.map(d=>`<option value="${h(d)}" ${Ue.lang===d?"selected":""}>${h(d)}</option>`).join("")}
      </select>`:""}
      <select class="vs-input vs-input-compact" id="vs-seo-filter" aria-label="Show">
        <option value="problems" ${Ue.filter==="problems"?"selected":""}>With findings</option>
        <option value="errors" ${Ue.filter==="errors"?"selected":""}>With errors</option>
        <option value="all" ${Ue.filter==="all"?"selected":""}>All pages (${i})</option>
      </select>
    </div>
    ${n.length?`<ul class="vs-seo-pages">${n.map(d=>`
      <li>
        <div class="vs-seo-page-head">
          <a href="${h(d.url)}" target="_blank" rel="noopener"><code class="vs-seo-url">${h(oa(d.url,t))}</code></a>
          ${d.taal&&s.length>1?`<span class="vs-lang-code">${h(d.taal)}</span>`:""}
          ${d.status!==200?na("error",String(d.status)):""}
          ${d.noindex?na("neutral","noindex"):""}
        </div>
        ${d.titel?`<div class="vs-seo-page-title">${h(d.titel)}</div>`:""}
        ${(d.problemen||[]).length?`<ul class="vs-seo-findings">${d.problemen.map(u=>`<li>${na(u.soort==="fout"?"error":"warning",u.soort==="fout"?"error":"warning")} ${h(hl(mu(u),t))}</li>`).join("")}</ul>`:'<p class="vs-lang-help" style="margin: 4px 0 0;">No findings.</p>'}
      </li>`).join("")}</ul>`:`<p class="vs-lang-help" style="margin: 0;">${Ue.filter==="all"?"No pages.":"No page has findings here."}</p>`}
  `,(l=document.getElementById("vs-seo-filter"))==null||l.addEventListener("change",d=>{Ue.filter=d.target.value,gl()}),(c=document.getElementById("vs-seo-lang"))==null||c.addEventListener("change",d=>{Ue.lang=d.target.value,gl()})}async function Ti(e,t,s,n,o,a){var p,m,f,y,g,b;if(!/^draft:\d+$/.test(t||""))return{ok:!1,error:{code:"content_conflict",message:"Load the asset list before uploading."}};if(!e.length||e.length>10)return{ok:!1,error:{code:"size_limit",message:"Choose between 1 and 10 files."}};let i=async v=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",v)),w=>w.toString(16).padStart(2,"0")).join(""),r=[];for(let v of e){if(v.size>10485760)return{ok:!1,error:{code:"size_limit",message:"Each asset must be at most 10 MiB."}};r.push({name:v.name,bytes:v.size,sha256:await i(await v.arrayBuffer())})}if(a()!==s)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Open Assets again."}};let l=Wt(`vs_asset_upload:${s}`),c=JSON.stringify(r),d;try{d=JSON.parse(o.getItem(l)||"null")}catch{}if(d&&d.fingerprint!==c)return{ok:!1,error:{code:"operation_pending",message:"Choose the same files to finish the earlier upload before starting another batch."}};d||(d={id:`assets_${crypto.randomUUID().replaceAll("-","")}`,fingerprint:c,index:0,version:t});let u=()=>{try{o.setItem(l,JSON.stringify(d))}catch{}};u();for(let v=d.index;v<e.length;v++){if(a()!==s)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Open Assets again."}};let w=await n(e[v],{request_id:`${d.id}_${v}`,base_draft_version:d.version});if(!w.ok){if(["invalid_schema","content_conflict"].includes((p=w.error)==null?void 0:p.code)&&!((m=w.data)!=null&&m.operation))try{o.removeItem(l)}catch{}return w}let k=((f=w.data)==null?void 0:f.operation)||((b=(g=(y=w.data)==null?void 0:y.uploaded)==null?void 0:g[0])==null?void 0:b.operation);if((k==null?void 0:k.status)!=="succeeded"||!/^draft:\d+$/.test(k.after_version||""))return{ok:!1,error:{code:"operation_pending",message:"The upload still needs attention. Retry the same files."}};d.index=v+1,d.version=k.after_version,u()}try{o.removeItem(l)}catch{}return{ok:!0,data:{count:e.length,draft_version:d.version}}}var bl="assets/data/auteurs.json",wu="assets/images/auteurs",ug=[96,192,400,800],ro=320,pg=/^[a-z0-9][a-z0-9-]*$/,fe={source:null,data:null,pages:[],photos:{},dirty:!1,saving:!1,error:null};function ku(){return Object.assign(fe,{source:null,data:null,photos:{},dirty:!1,saving:!1,error:null}),setTimeout(vg,0),window.__vsFlushCallbacks||(window.__vsFlushCallbacks=new Map),window.__vsFlushCallbacks.set("authors",async()=>{if(!_g())return!0;let e=await Ie({title:"Leave without saving?",description:"Your changes to the authors are not saved yet.",confirmLabel:"Leave",cancelLabel:"Stay",danger:!0});return e&&(fe.dirty=!1),e}),`
    <div id="vs-authors">
      <div class="vs-page-header" style="margin-bottom: 24px;">
        <h1 class="vs-page-title">Authors</h1>
        <p class="vs-page-subtitle">Show readers who writes your articles. A real face, a clear role and a short, factual bio make your articles more trustworthy, for readers and for search engines.</p>
      </div>
      <div id="vs-auth-body">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading authors\u2026</div>
      </div>
    </div>
  `}async function vg(){var o,a,i,r;let e=document.getElementById("vs-auth-body");if(!e)return;let[t,s]=await Promise.all([ot(bl),W.get("/pages?flat=1",{silent:!0})]);if(!document.getElementById("vs-auth-body"))return;if(!t.ok||typeof((o=t.data)==null?void 0:o.content)!="string"){e.innerHTML=`<div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">No author profiles yet</p>
      <p class="vs-empty-state-desc">${h(((a=t.error)==null?void 0:a.code)==="not_found"?"Author profiles are not set up on this site yet. Ask your web team to turn them on.":((i=t.error)==null?void 0:i.message)||"The author profiles could not be loaded.")}</p></div></div>`;return}let n;try{n=JSON.parse(t.data.content)}catch{n=null}if(!n||typeof n!="object"||Array.isArray(n)){e.innerHTML=`<div class="text-sm text-vs-error py-6">The author file (${bl}) is not valid JSON. Fix it in the code editor first.</div>`;return}Array.isArray(n.auteurs)||(n.auteurs=[]),fe.source=t.data,fe.data=n,fe.pages=(s.ok&&Array.isArray((r=s.data)==null?void 0:r.pages)?s.data.pages:[]).map(l=>{let d="/"+String(l.file_path||l.path||"").replace(/\.php$/,"").replace(/(^|\/)index$/,"$1");return d!=="/"&&d.endsWith("/")&&(d=d.slice(0,-1)||"/"),{url:d||"/",title:l.title||l.slug||d}}).filter(l=>!(B.get("multilingual")&&/^\/[a-z]{2}(?:-[a-z0-9]+)?(?:\/|$)/.test(l.url))).sort((l,c)=>l.url.localeCompare(c.url)),lo()}function ys(){var e;return((e=fe.data)==null?void 0:e.auteurs)||[]}function $u(){var s,n;let e=ys(),t=(s=fe.data)==null?void 0:s.standaard;return e.some(o=>o.id===t)?t:((n=e[0])==null?void 0:n.id)||""}function Eu(){fe.dirty=!0;let e=document.getElementById("vs-auth-save");e&&(e.disabled=fe.saving);let t=document.getElementById("vs-auth-status");t&&(t.textContent="Unsaved changes")}function lo(){let e=document.getElementById("vs-auth-body");if(!e)return;let t=ys();e.innerHTML=`
    <section class="vs-card vs-lang-section">
      <h2 class="vs-lang-h2">What makes a good author profile</h2>
      <ul class="vs-auth-tips">
        <li><strong>A real photo of you.</strong> Readers look at real people and skip stock photos. Never use a stock or AI-generated image. Face clearly visible, at least 800 pixels.</li>
        <li><strong>A short, factual bio.</strong> Two sentences: years of experience, what you do and test yourself. Facts build trust; enthusiasm alone does not.</li>
        <li><strong>An author page.</strong> Your name links to a page about you, such as your About page.</li>
      </ul>
    </section>
    <div id="vs-auth-list">
      ${t.length?t.map((s,n)=>mg(s,n)).join(""):`
        <div class="vs-empty-state"><div class="vs-empty-state-inner"><p class="vs-empty-state-title">No authors yet</p>
        <p class="vs-empty-state-desc">Add the person who writes the articles on this site.</p></div></div>`}
    </div>
    <div class="vs-auth-bar">
      <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" id="vs-auth-add">Add author</button>
      <span class="vs-lang-help" id="vs-auth-status">${fe.dirty?"Unsaved changes":""}</span>
      <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" id="vs-auth-save" ${fe.dirty&&!fe.saving?"":"disabled"}>${fe.saving?"Saving\u2026":"Save"}</button>
    </div>
  `,yg()}function mg(e,t){var u,p;let s=e.id||"",n=!!e.__new,o=fe.photos[s],a=(o==null?void 0:o.preview)||fg(e),i=o?"":gg(e),r=a?`<img src="${h(a)}" alt=""${i?` data-fallback="${h(i)}"`:""}>`:`<span>${h(hg(e.name))}</span>`,l=e.summary||"",c=fe.pages.some(m=>m.url===(e.url||"")),d=fe.pages.map(m=>`<option value="${h(m.url)}" ${m.url===e.url?"selected":""}>${h(m.title)} (${h(m.url)})</option>`).join("");return`
    <section class="vs-card vs-lang-section vs-auth-card" data-i="${t}">
      <div class="vs-auth-head">
        <div class="vs-auth-photo-col">
          <div class="vs-auth-photo">${r}</div>
          <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-act="photo">${a?"Change photo":"Add photo"}</button>
          ${o?'<span class="vs-lang-help" style="margin:0">New photo, saved with Save</span>':""}
        </div>
        <div class="vs-lang-form vs-auth-fields">
          <label>Name<input class="vs-input" data-f="name" value="${h(e.name||"")}" maxlength="120" placeholder="First and last name"></label>
          <label>Role<input class="vs-input" data-f="title" value="${h(e.title||"")}" maxlength="120" placeholder="For example: Founder and head baker"></label>
          <label>Short bio <span class="vs-lang-muted" data-count>${l.length} / ${ro}</span>
            <textarea class="vs-input vs-auth-bio" data-f="summary" rows="3" maxlength="${ro+200}" placeholder="Two sentences with facts: experience, what you do and test yourself.">${h(l)}</textarea></label>
          <label>Author page
            <select class="vs-input" data-f="url-select">
              <option value="">Choose a page\u2026</option>
              ${d}
              <option value="__other" ${e.url&&!c?"selected":""}>Other address\u2026</option>
            </select>
            <input class="vs-input" data-f="url" value="${h(e.url||"")}" placeholder="/about" ${e.url&&!c?"":"hidden"}>
          </label>
          <details class="vs-auth-more" ${(u=e.sameAs)!=null&&u.length||(p=e.knowsAbout)!=null&&p.length||e.worksFor?"open":""}>
            <summary>More (optional)</summary>
            <div class="vs-lang-form" style="margin-top:10px">
              <label>Profiles elsewhere <span class="vs-lang-muted">one https address per line, such as LinkedIn</span>
                <textarea class="vs-input" data-f="sameAs" rows="2" placeholder="https://www.linkedin.com/in/\u2026">${h((e.sameAs||[]).join(`
`))}</textarea></label>
              <label>Expertise <span class="vs-lang-muted">comma separated</span>
                <input class="vs-input" data-f="knowsAbout" value="${h((e.knowsAbout||[]).join(", "))}" placeholder="Sourdough, Pastry"></label>
              <label>Company<input class="vs-input" data-f="worksFor" value="${h(e.worksFor||"")}" maxlength="120"></label>
              ${n?`<label>ID <span class="vs-lang-muted">used in articles to pick this author; lowercase letters, digits and dashes</span>
                <input class="vs-input" data-f="id" value="${h(s)}" maxlength="40"></label>`:`<p class="vs-lang-help" style="margin:0">ID: <code>${h(s)}</code></p>`}
            </div>
          </details>
        </div>
      </div>
      <div class="vs-auth-foot">
        <label class="vs-auth-default"><input type="radio" name="vs-auth-default" data-act="default" ${$u()===s?"checked":""}> Default author for articles</label>
        <div class="vs-auth-preview" aria-label="Preview">
          <div class="vs-auth-photo vs-auth-photo-sm">${r}</div>
          <div><div>By <span class="vs-auth-link">${h(e.name||"Name")}</span></div><div class="vs-lang-muted">${h(e.title||"Role")}</div></div>
        </div>
        <button type="button" class="vs-btn vs-btn-ghost vs-btn-sm vs-lang-warn" data-act="remove">Remove</button>
      </div>
    </section>
  `}function Su(e){return Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURI(e).replace(/[?#&]/g,encodeURIComponent)}function fg(e){let t=String(e.photo||"").replace(/^\/+/,"");return t?Su(t.replace(/\.(jpe?g|png|webp)$/i,"")+"-192.webp"):""}function gg(e){let t=String(e.photo||"").replace(/^\/+/,"");return t?Su(t):""}function hg(e){return String(e||"?").split(/\s+/).filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join("")||"?"}function bg(e){return String(e||"").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").split("-").slice(0,2).join("-").slice(0,40)}function yg(){var e,t;document.querySelectorAll("#vs-authors img[data-fallback]").forEach(s=>{s.addEventListener("error",()=>{s.src!==s.dataset.fallback&&(s.src=s.dataset.fallback)},{once:!0})}),(e=document.getElementById("vs-auth-add"))==null||e.addEventListener("click",()=>{var a;let s=ys(),n="author",o=1;for(;s.some(i=>i.id===n);)n=`author-${++o}`;s.push({id:n,name:"",title:"",summary:"",url:"",__new:!0}),fe.data.standaard||(fe.data.standaard=n),fe.dirty=!0,lo(),(a=document.querySelector(`.vs-auth-card[data-i="${s.length-1}"] [data-f="name"]`))==null||a.focus()}),(t=document.getElementById("vs-auth-save"))==null||t.addEventListener("click",Cg),document.querySelectorAll(".vs-auth-card").forEach(s=>{var o,a,i;let n=ys()[Number(s.dataset.i)];n&&(s.querySelectorAll("[data-f]").forEach(r=>{r.addEventListener("input",()=>yu(n,s,r)),r.addEventListener("change",()=>yu(n,s,r))}),(o=s.querySelector('[data-act="photo"]'))==null||o.addEventListener("click",()=>xg(n)),(a=s.querySelector('[data-act="default"]'))==null||a.addEventListener("change",()=>{fe.data.standaard=n.id,Eu()}),(i=s.querySelector('[data-act="remove"]'))==null||i.addEventListener("click",async()=>{var c;if(!await Ie({title:"Remove author?",description:`${n.name||"This author"} will no longer appear on articles. Articles that name this author show the default author instead. The photo stays in Assets.`,confirmLabel:"Remove",danger:!0}))return;let l=ys();l.splice(l.indexOf(n),1),delete fe.photos[n.id],fe.data.standaard===n.id&&(fe.data.standaard=((c=l[0])==null?void 0:c.id)||""),fe.dirty=!0,lo()}))})}function yu(e,t,s){let n=s.dataset.f,o=s.value;if(n==="url-select"){let a=t.querySelector('[data-f="url"]');if(o==="__other"){a.hidden=!1,a.focus();return}a.hidden=!0,a.value=o,e.url=o}else if(n==="sameAs")e.sameAs=o.split(/\s+/).map(a=>a.trim()).filter(Boolean);else if(n==="knowsAbout")e.knowsAbout=o.split(",").map(a=>a.trim()).filter(Boolean);else if(n==="id"){let a=e.id;e.id=o.trim(),fe.data.standaard===a&&(fe.data.standaard=e.id),fe.photos[a]&&(fe.photos[e.id]=fe.photos[a],delete fe.photos[a])}else{if(e[n]=o,n==="name"&&e.__new&&!e.__idTouched){let a=bg(o);if(a&&!ys().some(i=>i!==e&&i.id===a)){fe.data.standaard===e.id&&(fe.data.standaard=a),fe.photos[e.id]&&(fe.photos[a]=fe.photos[e.id],delete fe.photos[e.id]),e.id=a;let i=t.querySelector('[data-f="id"]');i&&(i.value=a)}}if(n==="summary"){let a=t.querySelector("[data-count]");a&&(a.textContent=`${o.length} / ${ro}`,a.classList.toggle("vs-lang-warn",o.length>ro))}if(n==="name"||n==="title"){let a=t.querySelector(".vs-auth-preview");a&&(a.querySelector(".vs-auth-link").textContent=e.name||"Name",a.querySelector(".vs-lang-muted").textContent=e.title||"Role")}}n==="id"&&(e.__idTouched=!0),Eu()}function xg(e){let t=document.createElement("input");t.type="file",t.accept="image/jpeg,image/png,image/webp",t.onchange=()=>{var n;let s=(n=t.files)==null?void 0:n[0];s&&kg(e,s)},t.click()}function wg(e){return new Promise((t,s)=>{let n=URL.createObjectURL(e),o=new Image;o.onload=()=>t({img:o,url:n}),o.onerror=()=>{URL.revokeObjectURL(n),s(new Error("This file is not an image the browser can read. Use a JPG, PNG or WebP photo."))},o.src=n})}async function kg(e,t){if(t.size>25*1024*1024)return T("This photo is larger than 25 MB. Choose a smaller one.","error");let s;try{s=await wg(t)}catch(x){return T(x.message,"error")}let{img:n,url:o}=s,a=n.naturalWidth,i=n.naturalHeight,r=Math.min(a,i);if(r<400)return URL.revokeObjectURL(o),T(`This photo is too small (${a} \xD7 ${i}). Use a photo of at least 800 pixels.`,"error");let l=280,c=l/r,d={z:1,ox:0,oy:0},u=()=>c*d.z,p=()=>{let x=u();d.ox=Math.min(0,Math.max(l-a*x,d.ox)),d.oy=Math.min(0,Math.max(l-i*x,d.oy))};d.ox=l/2-.5*a*u(),d.oy=l/2-.38*i*u(),p();let m=document.createElement("div");m.className="vs-modal-overlay",m.innerHTML=`
    <div class="vs-modal" style="max-width: 420px;">
      <div class="vs-modal-header"><h3 class="vs-modal-title">Crop photo</h3></div>
      <div class="vs-modal-body">
        <p class="vs-lang-help">Drag to place your face in the middle and zoom if needed. The photo is shown as a circle on the site.</p>
        <div class="vs-auth-crop" style="width:${l}px;height:${l}px"><img src="${o}" alt="" draggable="false"><div class="vs-auth-crop-ring"></div></div>
        <label class="vs-auth-zoom">Zoom <input type="range" min="1" max="4" step="0.01" value="1"></label>
        <p class="vs-lang-help" data-q></p>
      </div>
      <div class="vs-modal-footer">
        <button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-x="cancel">Cancel</button>
        <button type="button" class="vs-btn vs-btn-primary vs-btn-sm" data-x="ok">Use photo</button>
      </div>
    </div>`,document.body.appendChild(m),requestAnimationFrame(()=>m.classList.add("is-visible"));let f=m.querySelector(".vs-auth-crop"),y=f.querySelector("img"),g=m.querySelector('input[type="range"]'),b=m.querySelector("[data-q]"),v=()=>{let x=u();y.style.width=`${a*x}px`,y.style.height=`${i*x}px`,y.style.transform=`translate(${d.ox}px, ${d.oy}px)`;let E=Math.round(l/x);b.textContent=E<800?`The crop is ${E} pixels wide; a larger photo or less zoom gives a sharper result.`:"",b.classList.toggle("vs-lang-warn",E<400)};v();let w=null;f.addEventListener("pointerdown",x=>{w={x:x.clientX,y:x.clientY,ox:d.ox,oy:d.oy},f.setPointerCapture(x.pointerId)}),f.addEventListener("pointermove",x=>{w&&(d.ox=w.ox+x.clientX-w.x,d.oy=w.oy+x.clientY-w.y,p(),v())}),f.addEventListener("pointerup",()=>{w=null}),f.addEventListener("pointercancel",()=>{w=null}),g.addEventListener("input",()=>{let x=u(),E=(l/2-d.ox)/x,S=(l/2-d.oy)/x;d.z=Number(g.value);let _=u();d.ox=l/2-E*_,d.oy=l/2-S*_,p(),v()});let k=x=>{x.key==="Escape"&&(x.preventDefault(),$())};document.addEventListener("keydown",k);let $=()=>{document.removeEventListener("keydown",k),Be(m),setTimeout(()=>URL.revokeObjectURL(o),400)};m.querySelector('[data-x="cancel"]').onclick=$,m.querySelector('[data-x="ok"]').onclick=async()=>{let x=u(),E={x:-d.ox/x,y:-d.oy/x,side:l/x};if(E.side<400)return T("Zoom out a little: the crop must be at least 400 pixels wide.","error");try{let S=await $g(n,E,e.id),_=fe.photos[e.id];_!=null&&_.preview&&URL.revokeObjectURL(_.preview),fe.photos[e.id]={files:S,preview:URL.createObjectURL(S.find(q=>q.name.endsWith(".jpg")))},$(),fe.dirty=!0,lo()}catch(S){T(S.message||"The photo could not be prepared.","error")}}}function xu(e,t,s){return new Promise(n=>e.toBlob(n,t,s))}async function $g(e,t,s){let n=Date.now().toString(36),o=`${s}-${n}`,a=[],i=l=>{let c=document.createElement("canvas");c.width=l,c.height=l;let d=c.getContext("2d");return d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high",d.fillStyle="#fff",d.fillRect(0,0,l,l),d.drawImage(e,t.x,t.y,t.side,t.side,0,0,l,l),c},r=await xu(i(800),"image/jpeg",.86);if(!r)throw new Error("The browser could not prepare the photo.");a.push(new File([r],`${o}.jpg`,{type:"image/jpeg"}));for(let l of ug){let c=await xu(i(l),"image/webp",.82);if(!c||c.type!=="image/webp")break;a.push(new File([c],`${o}-${l}.webp`,{type:"image/webp"}))}return a}function Eg(){let e=ys(),t=new Set;for(let s of e){let n=s.name||s.id||"An author";if(!pg.test(s.id||""))return`${n}: the ID may only contain lowercase letters, digits and dashes.`;if(t.has(s.id))return`Two authors have the ID \u201C${s.id}\u201D.`;if(t.add(s.id),!String(s.name||"").trim())return"Every author needs a name.";if(!String(s.title||"").trim())return`${n}: add a role.`;if(!String(s.summary||"").trim())return`${n}: add a short bio.`;if(String(s.summary).length>ro)return`${n}: keep the short bio under ${ro} characters.`;if(!String(s.url||"").trim())return`${n}: choose an author page.`;if(!/^(\/|https:\/\/)/.test(s.url))return`${n}: the author page must start with / or https://.`;for(let o of s.sameAs||[])if(!/^https:\/\/\S+$/.test(o))return`${n}: \u201C${o}\u201D is not an https address.`}return null}async function Sg(e,t,s){var i;let n=B.get("sessionToken"),o=n?{"X-VS-Token":n}:{},a=(i=B.get("user"))==null?void 0:i.id;return Ti(t,s,a,async(r,l)=>{let c=new FormData;c.append("file",r);for(let[d,u]of Object.entries(l))c.append(d,u);c.append("path",`${wu}/${r.name}`);try{return await(await fetch(Ce("api/router.php")+"?_path=%2Fassets%2Fupload",{method:"POST",body:c,credentials:"same-origin",headers:o})).json()}catch{return{ok:!1,error:{code:"network_error",message:"The upload response was lost. Press Save again to retry safely."}}}},sessionStorage,()=>{var r;return(r=B.get("user"))==null?void 0:r.id})}async function Cg(){var t,s,n;if(fe.saving)return;let e=Eg();if(e)return T(e,"error");fe.saving=!0,lo();try{let o=fe.source.draft_version;for(let l of ys()){let c=fe.photos[l.id];if(!c)continue;let d=await Sg(l.id,c.files,o);if(!d.ok)throw new Error(((t=d.error)==null?void 0:t.message)||"The photo could not be uploaded.");o=d.data.draft_version,l.photo=`/${wu}/${c.files[0].name}`,URL.revokeObjectURL(c.preview),delete fe.photos[l.id]}let a={...fe.data,standaard:$u(),auteurs:ys().map(l=>{let c={};for(let[d,u]of Object.entries(l))d.startsWith("__")||Array.isArray(u)&&!u.length||u===""&&!["name","title","summary","url"].includes(d)||(c[d]=typeof u=="string"?u.trim():u);return c})},i=JSON.stringify(a,null,4)+`
`,r=await ct({path:bl,content:i,base_draft_version:o},fe.source);if(!r.ok)throw new Error(((s=r.error)==null?void 0:s.code)==="content_conflict"?"Someone else changed the authors in the meantime. Reload this page and make your change again.":((n=r.error)==null?void 0:n.message)||"Saving failed.");fe.source={content:i,content_sha256:r.data.content_sha256,draft_version:r.data.draft_version},ys().forEach(l=>{delete l.__new,delete l.__idTouched}),fe.dirty=!1,T(B.get("multilingual")?"Authors saved. The translations follow within a few minutes.":"Authors saved.","success")}catch(o){T(o.message||"Saving failed.","error")}finally{fe.saving=!1,lo()}}function _g(){return fe.dirty&&!!document.getElementById("vs-authors")}function Ii(e,t,s=null){if(!["create","update","delete","password"].includes(e))throw new Error("Unknown team action.");if(e!=="create"&&(!(s!=null&&s.id)||!s.version))throw new Error("Open the current team member before making this change.");let o=e==="create"?"/team":`/team/${s.id}${e==="password"?"/password":""}`,a=e==="update"?"put":e==="delete"?"delete":"post",i={...t,...s?{version:s.version}:{}},{password:r,...l}=i;return{endpoint:o,method:a,body:i,options:{retainInput:!1,publicInput:l}}}async function yl(e){let t=await e("/team?limit=50");if(!t.ok)return t;let s=[...t.data.members],n=t.data.inventory_version,o=t.data.next_offset,a=1;for(;o!=null;){if(++a>200||s.length>=1e4)return{ok:!1,error:{code:"size_limit",message:"The team list exceeds the supported limit."}};let i=await e(`/team?limit=50&offset=${o}&inventory_version=${encodeURIComponent(n)}`);if(!i.ok)return i;if(i.data.inventory_version!==n||i.data.next_offset!==null&&i.data.next_offset<=o)return{ok:!1,error:{code:"content_conflict",message:"The team changed while loading. Open the list again."}};s.push(...i.data.members),o=i.data.next_offset}return{...t,data:{...t.data,members:s,next_offset:null}}}var xl=!1,aa=new Map,Bi=null,Ri=null,Jt=!1,St=null;function Lu(){return xl=!1,setTimeout(()=>{Tg(),ia()},0),`
    <div>
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 style="font-size: 20px; font-weight: 650; color: var(--vs-text-primary); letter-spacing: -0.025em; margin: 0;">Team</h1>
          <p style="font-size: 13px; color: var(--vs-text-tertiary); margin: 4px 0 0;">Manage who has access to this Studio.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="btn-show-roles" class="vs-btn vs-btn-ghost vs-btn-sm" title="View role permissions">
            ${L.shield} Roles
          </button>
          <button id="btn-add-member" class="vs-btn vs-btn-primary vs-btn-sm">
            ${L.userPlus||L.plus} Add Member
          </button>
        </div>
      </div>

      <div class="vs-team-table">
        <div class="vs-team-table-header">
          <span>Member</span>
          <span>Role</span>
          <span>Last active</span>
          <span></span>
        </div>
        <div id="team-list">
          <div style="padding: 32px 20px; text-align: center; font-size: 13px; color: var(--vs-text-ghost);">Loading team\u2026</div>
        </div>
      </div>
    </div>
  `}function Tu(){return`
    <!-- Add/Edit Member Modal -->
    <div id="team-modal" class="vs-team-modal hidden" role="dialog" aria-modal="true" aria-labelledby="team-modal-title">
      <div class="vs-team-modal-backdrop" data-team-modal-overlay></div>
      <div class="vs-team-modal-card">
        <div class="px-6 py-5 border-b border-vs-border-subtle">
          <h2 id="team-modal-title" class="text-base font-semibold text-vs-text-primary" style="letter-spacing: -0.01em;">Add Team Member</h2>
          <p class="text-xs text-vs-text-ghost mt-1">They'll be able to sign in with these credentials.</p>
        </div>
        <div class="px-6 py-5 flex flex-col gap-4">
          <input type="hidden" id="team-edit-id" value="" />
          <div>
            <label class="vs-input-label" for="team-member-name">Name</label>
            <input type="text" id="team-member-name" class="vs-input" placeholder="Jane Smith" />
          </div>
          <div>
            <label class="vs-input-label" for="team-member-email">Email</label>
            <input type="email" id="team-member-email" class="vs-input" placeholder="jane@example.com" />
          </div>
          <div>
            <label class="vs-input-label" for="team-member-role">Role</label>
            <select id="team-member-role" class="vs-input">
              <option value="editor">Editor \u2014 can edit and publish</option>
              <option value="viewer">Viewer \u2014 read-only access</option>
            </select>
          </div>
          <div id="team-password-section">
            <label class="vs-input-label" for="team-member-password">Temporary Password</label>
            <div class="flex gap-2">
              <input type="text" id="team-member-password" class="vs-input flex-1 font-mono" placeholder="At least 8 characters" />
              <button id="btn-generate-password" class="vs-btn vs-btn-ghost vs-btn-sm" title="Generate random password">
                ${L.rotateCcw}
              </button>
            </div>
            <p class="text-2xs text-vs-text-ghost mt-1.5">Share this password with the new team member. They can change it from their profile.</p>
          </div>
          <div id="team-modal-error" class="hidden text-sm text-vs-error" role="alert" tabindex="-1"></div>
          <button id="btn-team-review" class="vs-btn vs-btn-ghost vs-btn-sm" style="display:none">Discard these edits and review saved account</button>
        </div>
        <div class="px-6 py-4 border-t border-vs-border-subtle flex justify-end gap-2">
          <button id="btn-team-cancel" class="vs-btn vs-btn-ghost vs-btn-sm">Cancel</button>
          <button id="btn-team-save" class="vs-btn vs-btn-primary vs-btn-sm">Add Member</button>
        </div>
      </div>
    </div>

    <!-- Reset Password Modal -->
    <div id="team-pw-modal" class="vs-team-modal hidden" role="dialog" aria-modal="true" aria-labelledby="team-pw-title">
      <div class="vs-team-modal-backdrop" data-team-pw-overlay></div>
      <div class="vs-team-modal-card">
        <div class="px-6 py-5 border-b border-vs-border-subtle">
          <h2 id="team-pw-title" class="text-base font-semibold text-vs-text-primary" style="letter-spacing: -0.01em;">Reset Password</h2>
          <p id="team-pw-modal-subtitle" class="text-xs text-vs-text-ghost mt-1"></p>
        </div>
        <div class="px-6 py-5 flex flex-col gap-4">
          <input type="hidden" id="team-pw-user-id" value="" />
          <div>
            <label class="vs-input-label" for="team-new-password">New Password</label>
            <div class="flex gap-2">
              <input type="text" id="team-new-password" class="vs-input flex-1 font-mono" placeholder="At least 8 characters" />
              <button id="btn-pw-generate" class="vs-btn vs-btn-ghost vs-btn-sm" title="Generate random password">
                ${L.rotateCcw}
              </button>
            </div>
          </div>
          <div id="team-pw-error" class="hidden text-sm text-vs-error" role="alert" tabindex="-1"></div>
          <button id="btn-pw-review" class="vs-btn vs-btn-ghost vs-btn-sm" style="display:none">Discard this reset and review current account</button>
        </div>
        <div class="px-6 py-4 border-t border-vs-border-subtle flex justify-end gap-2">
          <button id="btn-pw-cancel" class="vs-btn vs-btn-ghost vs-btn-sm">Cancel</button>
          <button id="btn-pw-save" class="vs-btn vs-btn-primary vs-btn-sm">Reset Password</button>
        </div>
      </div>
    </div>

    <!-- Role Permissions Modal -->
    <div id="team-roles-modal" class="vs-team-modal hidden" role="dialog" aria-modal="true" aria-labelledby="team-roles-title">
      <div class="vs-team-modal-backdrop" data-team-roles-overlay></div>
      <div class="vs-team-modal-card" style="width: min(520px, calc(100vw - 2rem));">
        <div class="px-6 py-5 border-b border-vs-border-subtle">
          <h2 id="team-roles-title" class="text-base font-semibold text-vs-text-primary" style="letter-spacing: -0.01em;">Role Permissions</h2>
          <p class="text-xs text-vs-text-ghost mt-1">What each role can do in this Studio.</p>
        </div>
        <div class="px-6 py-5">
          <div class="vs-role-matrix">
            <div class="vs-role-matrix-header">
              <span class="vs-role-matrix-label"></span>
              <span class="vs-role-badge vs-role-owner">Owner</span>
              <span class="vs-role-badge vs-role-editor">Editor</span>
              <span class="vs-role-badge vs-role-viewer">Viewer</span>
            </div>
            ${[["Use AI chat",!0,!0,!1],["Edit pages & code",!0,!0,!1],["Site workspace",!0,!0,!1],["Use notes",!0,!0,!1],["View board",!0,!0,!0],["Edit board",!0,!0,!1],["Manage assets",!0,!0,!1],["Publish changes",!0,!0,!1],["View form submissions",!0,!0,!0],["Preview the site",!0,!0,!0],["Manage designs",!0,!0,!1],["Change settings",!0,!1,!1],["Manage team members",!0,!1,!1]].map(([e,t,s,n])=>`
              <div class="vs-role-matrix-row">
                <span class="vs-role-matrix-label">${e}</span>
                <span class="vs-role-matrix-cell">${t?"\u2713":"\u2014"}</span>
                <span class="vs-role-matrix-cell">${s?"\u2713":"\u2014"}</span>
                <span class="vs-role-matrix-cell">${n?"\u2713":"\u2014"}</span>
              </div>
            `).join("")}
          </div>
          <p style="font-size: 11px; color: var(--vs-text-ghost); margin: 12px 0 0; line-height: 1.45;">Notes are private \u2014 each team member has their own notes, separate from other users. Board is shared across the Studio team.</p>
        </div>
        <div class="px-6 py-4 border-t border-vs-border-subtle flex justify-end">
          <button id="btn-roles-close" class="vs-btn vs-btn-ghost vs-btn-sm">Close</button>
        </div>
      </div>
    </div>
  `}function Lg(e){let t=B.get("user"),s=e.id===(t==null?void 0:t.id),n=e.role==="owner",o=e.role==="owner"?"vs-role-owner":e.role==="editor"?"vs-role-editor":"vs-role-viewer",a=e.role==="owner"?"vs-team-avatar-owner":e.role==="editor"?"vs-team-avatar-editor":"vs-team-avatar-viewer",i=e.last_login_at?new Date(e.last_login_at).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"Never",r=n?"<div></div>":`
    <div class="vs-team-row-actions">
      <button class="vs-team-action team-edit-btn" data-id="${e.id}" title="Edit">
        ${L.pencil}
      </button>
      <button class="vs-team-action team-pw-btn" data-id="${e.id}" data-name="${X(e.name)}" title="Reset password">
        ${L.lock}
      </button>
      <button class="vs-team-action vs-team-action-danger team-delete-btn" data-id="${e.id}" data-name="${X(e.name)}" title="Remove">
        ${L.trash}
      </button>
    </div>
  `;return`
    <div class="vs-team-row">
      <div class="vs-team-row-identity">
        <div class="vs-team-avatar ${a}">
          ${h(e.name).charAt(0).toUpperCase()}
        </div>
        <div style="min-width: 0;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span style="font-size: 13px; font-weight: 550; color: var(--vs-text-primary); letter-spacing: -0.01em;">${h(e.name)}</span>
            ${s?'<span style="font-size: 10px; color: var(--vs-text-ghost);">you</span>':""}
          </div>
          <div style="font-size: 12px; color: var(--vs-text-ghost); margin-top: 1px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${h(e.email)}</div>
        </div>
      </div>
      <div>
        <span class="vs-role-badge ${o} vs-role-badge-clickable" data-role-info>${e.role}</span>
      </div>
      <div class="vs-team-row-meta">${i}</div>
      ${r}
    </div>
  `}async function ia(){let e=document.getElementById("team-list");if(!e)return;let{ok:t,data:s,error:n}=await yl(W.get);if(!t){e.innerHTML=`<div class="text-sm text-vs-error py-8 text-center">${h((n==null?void 0:n.message)||"Failed to load team members.")}</div>`;return}let o=(s==null?void 0:s.members)||[];aa=new Map(o.map(a=>[a.id,a])),o.length===0?e.innerHTML='<div class="text-sm text-vs-text-ghost py-8 text-center">No team members yet.</div>':e.innerHTML=o.map(a=>Lg(a)).join("")}function Tg(){var t,s,n,o,a,i,r,l,c,d,u;if(xl)return;xl=!0,(t=document.getElementById("btn-add-member"))==null||t.addEventListener("click",()=>{kl()}),(s=document.getElementById("btn-show-roles"))==null||s.addEventListener("click",Cu);let e=document.getElementById("team-list");e&&e.addEventListener("click",async p=>{var v;let m=p.target;if(m.closest("[data-role-info]")){Cu();return}let y=m.closest(".team-edit-btn");if(y){let w=aa.get(Number(y.dataset.id));w&&kl({...w});return}let g=m.closest(".team-delete-btn");if(g){let w=g.dataset.id,k=g.dataset.name,$=aa.get(Number(w));if(!($!=null&&$.version)||!await Ie({title:"Remove Team Member",description:`Remove ${k} from the team? They will lose access to this Studio immediately.`,confirmLabel:"Remove",danger:!0}))return;let E=Ze(`/team/${w}`,"delete"),S=Ii("delete",{},{...$,version:(E==null?void 0:E.version)||$.version}),{ok:_,error:q}=await we(S.endpoint,S.body,S.method,S.options);_?(T(`${k} has been removed.`,"success"),await ia(),(v=document.getElementById("btn-add-member"))==null||v.focus()):((q==null?void 0:q.code)==="content_conflict"&&await ia(),T((q==null?void 0:q.message)||"Failed to remove member.","error"));return}let b=m.closest(".team-pw-btn");if(b){let w=b.dataset.id,k=b.dataset.name;Iu(w,k);return}}),[["[data-team-modal-overlay]",Mi],["[data-team-pw-overlay]",Ai],["[data-team-roles-overlay]",wl]].forEach(([p,m])=>{let f=document.querySelector(p);if(!f)return;let y=null;f.addEventListener("mousedown",g=>{y=g.target}),f.addEventListener("click",g=>{g.target===f&&y===f&&m()})}),(n=document.getElementById("btn-team-cancel"))==null||n.addEventListener("click",Mi),(o=document.getElementById("btn-pw-cancel"))==null||o.addEventListener("click",Ai),(a=document.getElementById("btn-roles-close"))==null||a.addEventListener("click",wl),(i=document.getElementById("btn-generate-password"))==null||i.addEventListener("click",()=>{let p=document.getElementById("team-member-password");p&&(p.value=Po())}),(r=document.getElementById("btn-pw-generate"))==null||r.addEventListener("click",()=>{let p=document.getElementById("team-new-password");p&&(p.value=Po())}),(l=document.getElementById("btn-team-save"))==null||l.addEventListener("click",Mg),(c=document.getElementById("btn-pw-save"))==null||c.addEventListener("click",Ag),(d=document.getElementById("btn-team-review"))==null||d.addEventListener("click",()=>_u(!1)),(u=document.getElementById("btn-pw-review"))==null||u.addEventListener("click",()=>_u(!0)),document.addEventListener("keydown",Ig)}function Ig(e){let t=document.querySelector(".vs-team-modal:not(.hidden)");if(e.key==="Tab"&&t){let a=[...t.querySelectorAll('input:not([type="hidden"]), select, button, [tabindex="0"]')].filter(l=>!l.disabled&&l.getClientRects().length),i=a[0],r=a.at(-1);if(!i){e.preventDefault();return}e.shiftKey&&(document.activeElement===i||!a.includes(document.activeElement))?(e.preventDefault(),r.focus()):!e.shiftKey&&(document.activeElement===r||!a.includes(document.activeElement))&&(e.preventDefault(),i.focus());return}if(e.key!=="Escape"||Jt)return;let s=document.getElementById("team-modal"),n=document.getElementById("team-pw-modal"),o=document.getElementById("team-roles-modal");o&&!o.classList.contains("hidden")?(wl(),e.stopPropagation()):n&&!n.classList.contains("hidden")?(Ai(),e.stopPropagation()):s&&!s.classList.contains("hidden")&&(Mi(),e.stopPropagation())}function Cu(){var e,t;St=document.activeElement,(e=document.getElementById("team-roles-modal"))==null||e.classList.remove("hidden"),(t=document.querySelector("#team-roles-modal button"))==null||t.focus()}function wl(){var e;(e=document.getElementById("team-roles-modal"))==null||e.classList.add("hidden"),St!=null&&St.isConnected&&St.focus()}function kl(e=null){var l;let t=document.getElementById("team-modal"),s=document.getElementById("team-modal-title"),n=document.getElementById("btn-team-save"),o=document.getElementById("team-edit-id"),a=document.getElementById("team-password-section"),i=document.getElementById("team-modal-error");if(!t)return;St=document.activeElement;let r=Ze(e?`/team/${e.id}`:"/team",e?"put":"post");Bi=e?{...e,version:(r==null?void 0:r.version)||e.version}:null,document.getElementById("team-member-name").value=(r==null?void 0:r.name)??(e==null?void 0:e.name)??"",document.getElementById("team-member-email").value=(r==null?void 0:r.email)??(e==null?void 0:e.email)??"",document.getElementById("team-member-role").value=(r==null?void 0:r.role)??(e==null?void 0:e.role)??"editor",document.getElementById("team-member-password").value="",i.classList.add("hidden"),i.textContent="",document.getElementById("btn-team-review").style.display="none",e?(s.textContent="Edit Team Member",n.textContent="Save Changes",o.value=e.id,a.style.display="none"):(s.textContent="Add Team Member",n.textContent="Add Member",o.value="",a.style.display="",document.getElementById("team-member-password").value=r?r.password||"":Po(),r&&!r.password&&(i.textContent="An earlier request may have completed. Enter the same password to check its result.",i.classList.remove("hidden"))),t.classList.remove("hidden"),(l=document.getElementById("team-member-name"))==null||l.focus()}function Mi(){var t;if(Jt)return;(t=document.getElementById("team-modal"))==null||t.classList.add("hidden");let e=document.getElementById("team-member-password");e&&(e.value=""),Bi=null,St!=null&&St.isConnected&&St.focus()}function Iu(e,t){var r;let s=document.getElementById("team-pw-modal"),n=document.getElementById("team-pw-modal-subtitle"),o=document.getElementById("team-pw-error");if(!s)return;let a=aa.get(Number(e));if(!(a!=null&&a.version))return;St=document.activeElement;let i=Ze(`/team/${e}/password`);Ri={...a,version:(i==null?void 0:i.version)||a.version},document.getElementById("team-pw-user-id").value=e,document.getElementById("team-new-password").value=i?i.password||"":Po(),n.textContent=`Set a new password for ${t}.`,o.classList.add("hidden"),o.textContent="",document.getElementById("btn-pw-review").style.display="none",i&&!i.password&&(o.textContent="An earlier reset may have completed. Enter the same password to check its result.",o.classList.remove("hidden")),s.classList.remove("hidden"),(r=document.getElementById("team-new-password"))==null||r.focus()}function Ai(){var t;if(Jt)return;(t=document.getElementById("team-pw-modal"))==null||t.classList.add("hidden");let e=document.getElementById("team-new-password");e&&(e.value=""),Ri=null,St!=null&&St.isConnected&&St.focus()}async function _u(e){var i;if(Jt)return;let t=e?Ri:Bi;if(!t)return;let s=document.getElementById(e?"team-pw-error":"team-modal-error"),n=[...document.querySelectorAll(e?"#team-pw-modal input, #team-pw-modal button":"#team-modal input, #team-modal select, #team-modal button")];Jt=!0,n.forEach(r=>{r.disabled=!0});let o=await yl(r=>W.get(r));if(Jt=!1,n.forEach(r=>{r.disabled=!1}),!o.ok){s.textContent=((i=o.error)==null?void 0:i.message)||"Cannot read the current account.",s.focus();return}let a=o.data.members.find(r=>r.id===t.id);if(!a){s.textContent="This account has been removed. Close this window to return to the team.",s.focus();return}aa.set(a.id,a),e?Iu(a.id,a.name):kl(a),St=document.querySelector(`.team-edit-btn[data-id="${a.id}"]`)}async function Mg(){var d,u,p,m,f,y,g,b,v,w;if(Jt)return;let e=(d=document.getElementById("team-edit-id"))==null?void 0:d.value,t=(p=(u=document.getElementById("team-member-name"))==null?void 0:u.value)==null?void 0:p.trim(),s=(f=(m=document.getElementById("team-member-email"))==null?void 0:m.value)==null?void 0:f.trim(),n=(y=document.getElementById("team-member-role"))==null?void 0:y.value,o=(g=document.getElementById("team-member-password"))==null?void 0:g.value,a=document.getElementById("team-modal-error"),i=document.getElementById("btn-team-save");if(!t||t.length<2){a.textContent="Name must be at least 2 characters.",a.classList.remove("hidden");return}if(!s||!s.includes("@")){a.textContent="Please enter a valid email address.",a.classList.remove("hidden");return}if(!e&&(!o||o.length<8)){a.textContent="Password must be at least 8 characters.",a.classList.remove("hidden");return}i.disabled=!0,i.textContent=e?"Saving\u2026":"Adding\u2026",Jt=!0;let r=[...document.querySelectorAll("#team-modal input, #team-modal select, #team-modal button")];r.forEach(k=>{k.disabled=!0});let l=Ii(e?"update":"create",e?{name:t,email:s,role:n}:{name:t,email:s,role:n,password:o},Bi),c=await we(l.endpoint,l.body,l.method,l.options);Jt=!1,r.forEach(k=>{k.disabled=!1}),i.disabled=!1,i.textContent=e?"Save Changes":"Add Member",c.ok?(Mi(),T(e?"Member updated.":`${t} has been added to the team.`,"success"),await ia(),(b=document.querySelector(`.team-edit-btn[data-id="${c.data.member.id}"]`))==null||b.focus()):(a.textContent=((v=c.error)==null?void 0:v.message)||"Something went wrong.",a.classList.remove("hidden"),document.getElementById("btn-team-review").style.display=((w=c.error)==null?void 0:w.code)==="content_conflict"&&e?"":"none",a.focus())}async function Ag(){var l,c,d;if(Jt)return;let e=(l=document.getElementById("team-pw-user-id"))==null?void 0:l.value,t=(c=document.getElementById("team-new-password"))==null?void 0:c.value,s=document.getElementById("team-pw-error"),n=document.getElementById("btn-pw-save");if(!t||t.length<8){s.textContent="Password must be at least 8 characters.",s.classList.remove("hidden");return}n.disabled=!0,n.textContent="Resetting\u2026",Jt=!0;let o=[...document.querySelectorAll("#team-pw-modal input, #team-pw-modal button")];o.forEach(u=>{u.disabled=!0});let a=Ii("password",{password:t},Ri),{ok:i,error:r}=await we(a.endpoint,a.body,a.method,a.options);Jt=!1,o.forEach(u=>{u.disabled=!1}),n.disabled=!1,n.textContent="Reset Password",i?(Ai(),T("Password has been reset.","success"),await ia(),(d=document.querySelector(`.team-pw-btn[data-id="${e}"]`))==null||d.focus()):(s.textContent=(r==null?void 0:r.message)||"Failed to reset password.",s.classList.remove("hidden"),document.getElementById("btn-pw-review").style.display=(r==null?void 0:r.code)==="content_conflict"?"":"none",s.focus())}var Bg=()=>{var e;return((e=window.demoGuard)==null?void 0:e.call(window))||!1},Rg=()=>{var e;return((e=window.viewerGuard)==null?void 0:e.call(window))||!1},El=null,$l=!1;function Au(){return setTimeout(()=>ra(),0),`
    <div>
      <div class="flex items-center justify-between mb-8">
        <div class="vs-page-header" style="margin-bottom: 0;">
          <h1 class="vs-page-title">Assets</h1>
          <p class="vs-page-subtitle">Images, documents, and files for your website.</p>
        </div>
        <div class="flex items-center gap-2">
          <input type="file" id="asset-file-input" multiple class="hidden" />
          <button id="btn-upload-asset" class="vs-btn vs-btn-primary vs-btn-sm">
            Upload Files
          </button>
        </div>
      </div>

      <!-- Drop zone -->
      <div id="asset-dropzone" class="vs-dropzone mb-5">
        <div class="vs-dropzone-icon">${L.upload}</div>
        <p class="vs-dropzone-title">Drag & drop files here, or click to upload</p>
        <p class="vs-dropzone-hint">Images, documents, and fonts</p>
      </div>

      <!-- Filter tabs -->
      <div class="flex gap-1 mb-4" id="asset-filters">
        <button data-filter="all" class="vs-device-btn vs-device-btn-active">All</button>
        <button data-filter="images" class="vs-device-btn">Images</button>
        <button data-filter="code" class="vs-device-btn">Code</button>
        <button data-filter="files" class="vs-device-btn">Documents</button>
        <button data-filter="fonts" class="vs-device-btn">Fonts</button>
      </div>

      <!-- Asset grid -->
      <div id="assets-grid" class="flex flex-col gap-4">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading assets...</div>
      </div>
    </div>
  `}async function ra(e="all"){var b;let t=document.getElementById("assets-grid");if(!t)return;let s=document.getElementById("btn-upload-asset"),n=document.getElementById("asset-file-input");s&&n&&(s.onclick=()=>n.click(),n.onchange=async()=>{n.files.length!==0&&(await Mu(n.files),n.value="",ra(e))});let o=document.getElementById("asset-dropzone");o&&(o.onclick=v=>{v.target.closest("button")||n==null||n.click()},o.ondragover=v=>{v.preventDefault(),o.classList.add("is-dragover")},o.ondragleave=()=>{o.classList.remove("is-dragover")},o.ondrop=async v=>{v.preventDefault(),o.classList.remove("is-dragover"),v.dataTransfer.files.length>0&&(await Mu(v.dataTransfer.files),ra(e))});let a=document.getElementById("asset-filters");a&&a.querySelectorAll("[data-filter]").forEach(v=>{v.onclick=()=>{a.querySelectorAll("[data-filter]").forEach(w=>{w.className="vs-device-btn"}),v.className="vs-device-btn vs-device-btn-active",ra(v.dataset.filter)}});let i=e==="code",r=!i&&e!=="all"?`?category=${e}`:"",{ok:l,data:c}=await W.get(`/assets${r}`);if(El=l?c==null?void 0:c.draft_version:null,!l||!((b=c==null?void 0:c.assets)!=null&&b.length)){t.innerHTML=`
      <div class="vs-empty-state">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon"><svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
          <p class="vs-empty-state-title">No files yet</p>
          <p class="vs-empty-state-desc">Upload images, documents, or fonts by dropping them here.</p>
          <button id="btn-empty-upload" class="vs-btn vs-btn-primary vs-btn-sm">Upload Files</button>
        </div>
      </div>
    `;let v=document.getElementById("btn-empty-upload"),w=document.getElementById("btn-upload-asset");v&&w&&v.addEventListener("click",()=>w.click());return}let d=c.assets;if(i&&(d=d.filter(v=>v.category==="css"||v.category==="js"),d.length===0)){t.innerHTML=`
        <div class="vs-empty-state">
          <div class="vs-empty-state-inner">
            <div class="vs-empty-state-icon">${L.fileCode}</div>
            <p class="vs-empty-state-title">No code files</p>
            <p class="vs-empty-state-desc">CSS and JS files will appear here.</p>
          </div>
        </div>
      `;return}let u=["jpg","jpeg","png","gif","webp","svg","ico"],p=d.filter(v=>v.category==="images"&&u.includes(v.extension)),m=d.filter(v=>!u.includes(v.extension)||v.category!=="images");function f(v,w){return v==="css"?L.fileCode:v==="js"?L.fileCode:v==="json"?L.fileJson:v==="pdf"?L.filePdf:["woff2","woff","ttf","otf"].includes(v)?L.type:["mp4","webm"].includes(v)?L.film:["mp3","wav","ogg"].includes(v)?L.music:["txt","md","csv"].includes(v)?L.fileText:["doc","docx","xls","xlsx"].includes(v)?L.fileText:w==="images"?L.image:L.fileText}let y=["css","js","json","svg"],g="";p.length>0&&(g+='<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">',p.forEach((v,w)=>{var E;let k=Ir(v.size),$=v.width?`${v.width}\xD7${v.height}`:"",x=v.extension==="svg";g+=`
        <div class="vs-asset-card" data-lightbox-idx="${w}">
          <div class="vs-asset-card-thumb${x?" is-svg":""}" style="cursor:pointer">
            <img src="${v.thumbnail||v.path}" alt="${h(((E=v.meta)==null?void 0:E.alt)||v.filename)}"
              loading="lazy" />
          </div>
          <div class="vs-asset-card-info">
            <p class="vs-asset-card-name" title="${h(v.filename)}">${h(v.filename)}</p>
            <p class="vs-asset-card-meta">${$?$+" \xB7 ":""}${k}</p>
          </div>
          <div class="vs-asset-card-actions">
            <button data-copy-path="${v.path}" title="Copy web path"
              class="vs-asset-overlay-btn">${L.copy}</button>
            <button data-delete-asset="${v.path}" data-asset-hash="${v.sha256}" title="Delete"
              class="vs-asset-overlay-btn vs-asset-overlay-btn--danger">${L.x}</button>
          </div>
        </div>
      `}),g+="</div>"),m.length>0&&m.forEach(v=>{let w=Ir(v.size),k=y.includes(v.extension);g+=`
        <div class="vs-asset-row group">
          <div class="flex items-center gap-3 min-w-0">
            <span class="vs-asset-row-icon">${f(v.extension,v.category)}</span>
            <div class="min-w-0">
              <p class="text-sm font-medium text-vs-text-primary truncate">${h(v.filename)}</p>
              <p class="text-xs text-vs-text-ghost">${v.category} \xB7 ${w}</p>
            </div>
          </div>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            ${k?`
              <button data-edit-asset="${v.path}" title="Edit in code editor"
                class="vs-asset-action-btn">${L.pencil}</button>
            `:""}
            <button data-copy-path="${v.path}" title="Copy web path"
              class="vs-asset-action-btn">${L.copy}</button>
            ${v.category!=="css"&&v.category!=="js"?`
              <button data-delete-asset="${v.path}" data-asset-hash="${v.sha256}" title="Delete"
                class="vs-asset-action-btn vs-asset-action-btn--danger">${L.trash2}</button>
            `:""}
          </div>
        </div>
      `}),t.innerHTML=g,t.querySelectorAll("[data-lightbox-idx]").forEach(v=>{let w=v.querySelector(".vs-asset-card-thumb");w&&w.addEventListener("click",()=>{let k=parseInt(v.dataset.lightboxIdx,10);Pg(p,k,e)})}),t.querySelectorAll("[data-copy-path]").forEach(v=>{v.addEventListener("click",()=>{navigator.clipboard.writeText(v.dataset.copyPath).then(()=>{let w=v.innerHTML;v.innerHTML="\u2713",v.classList.add("vs-asset-action-copied"),setTimeout(()=>{v.innerHTML=w,v.classList.remove("vs-asset-action-copied")},1200)})})}),t.querySelectorAll("[data-edit-asset]").forEach(v=>{v.addEventListener("click",()=>{let k=v.dataset.editAsset.replace(/^\//,"");_n(k)})}),t.querySelectorAll("[data-delete-asset]").forEach(v=>{v.addEventListener("click",async()=>{if(!await Ie({title:"Delete Asset",description:`Delete ${v.dataset.deleteAsset}?`,confirmLabel:"Delete",danger:!0}))return;let{ok:k,error:$}=await we("/assets",{path:v.dataset.deleteAsset,expected_hash:v.dataset.assetHash,base_draft_version:c.draft_version},"delete");k?(T("Asset deleted.","success"),ra(e)):T(($==null?void 0:$.message)||"Could not delete asset.","error")})})}function Pg(e,t,s){let n=t;function o(p){if(p===0)return"0 B";let m=1024,f=["B","KB","MB","GB"],y=Math.floor(Math.log(p)/Math.log(m));return parseFloat((p/Math.pow(m,y)).toFixed(1))+" "+f[y]}let a=document.getElementById("vs-lightbox");a&&a.remove();function i(){var b,v;let p=e[n],m=p.width?`${p.width}\xD7${p.height}`:"",f=o(p.size),y=[m,f,(b=p.extension)==null?void 0:b.toUpperCase()].filter(Boolean),g=e.length>1;return`
      ${g?`
        <button class="vs-lightbox-nav vs-lightbox-nav--prev" id="lightbox-prev" title="Previous (\u2190)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <button class="vs-lightbox-nav vs-lightbox-nav--next" id="lightbox-next" title="Next (\u2192)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      `:""}

      <div class="vs-lightbox-stage">
        <div class="vs-lightbox-center">
          <div class="vs-lightbox-image-wrap${["svg","png"].includes(p.extension)?" is-transparent":""}">
            <img src="${p.preview_url||p.path}" alt="${h(((v=p.meta)==null?void 0:v.alt)||p.filename)}" />
          </div>

          <div class="vs-lightbox-info">
            <span class="vs-lightbox-filename">${h(p.filename)}</span>
            <span class="vs-lightbox-details">${y.join(" \xB7 ")}${g?` \xB7 ${n+1} / ${e.length}`:""}</span>
          </div>

          <div class="vs-lightbox-actions">
            <button class="vs-lightbox-btn" id="lightbox-copy" title="Copy web path">
              ${L.copy}<span>Copy path</span>
            </button>
          </div>
        </div>
      </div>

      <button class="vs-lightbox-close" id="lightbox-close" title="Close (Esc)">
        ${L.x}
      </button>
    `}let r=document.createElement("div");r.id="vs-lightbox",r.className="vs-lightbox",r.setAttribute("role","dialog"),r.setAttribute("aria-label","Image preview"),r.innerHTML=i(),document.body.appendChild(r),requestAnimationFrame(()=>{requestAnimationFrame(()=>r.classList.add("is-visible"))});function l(){r.classList.remove("is-visible"),setTimeout(()=>r.remove(),400),document.removeEventListener("keydown",d)}function c(p){n=p,r.innerHTML=i(),u()}function d(p){if(p.key==="Escape"){if(document.querySelector(".vs-modal-overlay.is-visible"))return;l(),p.preventDefault()}p.key==="ArrowRight"&&e.length>1&&(c((n+1)%e.length),p.preventDefault()),p.key==="ArrowLeft"&&e.length>1&&(c((n-1+e.length)%e.length),p.preventDefault())}function u(){var f,y,g;(f=r.querySelector("#lightbox-close"))==null||f.addEventListener("click",b=>{b.stopPropagation(),l()});let p=null;r.addEventListener("mousedown",b=>{p=b.target}),r.addEventListener("click",b=>{var k;let v=b.target===r||b.target.classList.contains("vs-lightbox-stage"),w=p===r||((k=p==null?void 0:p.classList)==null?void 0:k.contains("vs-lightbox-stage"));v&&w&&l()}),(y=r.querySelector("#lightbox-prev"))==null||y.addEventListener("click",b=>{b.stopPropagation(),c((n-1+e.length)%e.length)}),(g=r.querySelector("#lightbox-next"))==null||g.addEventListener("click",b=>{b.stopPropagation(),c((n+1)%e.length)});let m=r.querySelector("#lightbox-copy");m==null||m.addEventListener("click",b=>{b.stopPropagation();let v=e[n];navigator.clipboard.writeText(v.path).then(()=>{let w=m.innerHTML;m.innerHTML=`${L.check}<span>Copied!</span>`,m.style.borderColor="var(--vs-success)",m.style.color="var(--vs-success)",setTimeout(()=>{m.innerHTML=w,m.style.borderColor="",m.style.color=""},2e3),T("Path copied!","success")})})}document.addEventListener("keydown",d),u()}async function Mu(e){var o,a,i;if(Bg()||Rg()||$l)return;$l=!0;let t=window.__vsSetGlobalStatus;t&&t("saving",`Uploading ${e.length} file(s)\u2026`);let s=B.get("sessionToken"),n=s?{"X-VS-Token":s}:{};try{let r=(o=B.get("user"))==null?void 0:o.id,l=await Ti(Array.from(e),El,r,async(c,d)=>{let u=new FormData;u.append("file",c);for(let[p,m]of Object.entries(d))u.append(p,m);try{return await(await fetch(Ce("api/router.php")+"?_path=%2Fassets%2Fupload",{method:"POST",body:u,credentials:"same-origin",headers:n})).json()}catch{return{ok:!1,error:{code:"network_error",message:"The upload response was lost. Choose the same files to retry safely."}}}},sessionStorage,()=>{var c;return(c=B.get("user"))==null?void 0:c.id});if(l.ok){let c=((a=l.data)==null?void 0:a.count)||0;El=l.data.draft_version,T(`${c} file(s) uploaded.`,"success"),t&&t("saved",`\u2713 ${c} file(s) uploaded`)}else{let c=((i=l.error)==null?void 0:i.message)||"Upload failed";T(c,"error"),t&&t("error","\u2717 "+c)}}catch{T("Upload failed.","error"),t&&t("error","\u2717 Upload failed")}finally{$l=!1}}var la="vs-newdesign-save-pref",da="gallery";function Ru(){return setTimeout(()=>Dg(),0),`
    <div>
      <div class="flex items-center justify-between mb-6">
        <div class="vs-page-header" style="margin-bottom: 0;">
          <h1 class="vs-page-title">Designs</h1>
          <p class="vs-page-subtitle">Save, compare, and switch between different looks.</p>
        </div>
        <div class="flex items-center gap-2">
          <button id="btn-new-design" class="vs-btn vs-btn-ghost vs-btn-sm" title="Start fresh with a new design">
            New Design
          </button>
          <button id="btn-save-design" class="vs-btn vs-btn-primary vs-btn-sm">
            Save Design
          </button>
        </div>
      </div>

      <!-- Tab Bar -->
      <div class="vs-tab-bar" style="margin-bottom: 24px;">
        <button class="vs-tab ${da==="gallery"?"vs-tab-active":""}" data-tab="gallery">
          ${L.layoutGrid} Gallery
        </button>
        <button class="vs-tab ${da==="history"?"vs-tab-active":""}" data-tab="history">
          ${L.history} History
        </button>
      </div>

      <!-- Tab Content -->
      <div id="designs-content">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading\u2026</div>
      </div>
    </div>
  `}function Dg(){var e,t;document.querySelectorAll("[data-tab]").forEach(s=>{s.addEventListener("click",()=>{da=s.dataset.tab,document.querySelectorAll(".vs-tab").forEach(n=>n.classList.remove("vs-tab-active")),s.classList.add("vs-tab-active"),Bu()})}),(e=document.getElementById("btn-save-design"))==null||e.addEventListener("click",()=>{var s,n;(s=window.demoGuard)!=null&&s.call(window)||(n=window.viewerGuard)!=null&&n.call(window)||ca()}),(t=document.getElementById("btn-new-design"))==null||t.addEventListener("click",()=>{var s,n;(s=window.demoGuard)!=null&&s.call(window)||(n=window.viewerGuard)!=null&&n.call(window)||Cl()}),Bu()}function Bu(){da==="gallery"?Pi():Di()}async function Pi(){var a,i;let e=document.getElementById("designs-content");if(!e)return;let{ok:t,data:s}=await W.get("/designs");if(!t||!((a=s==null?void 0:s.designs)!=null&&a.length)){e.innerHTML=`
      <div class="vs-empty-state">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
          </div>
          <p class="vs-empty-state-title">No saved designs</p>
          <p class="vs-empty-state-desc">Save your current design and try different looks. Switch back anytime.</p>
          <button id="btn-empty-save" class="vs-btn vs-btn-primary vs-btn-sm">${L.save} Save Current Design</button>
        </div>
      </div>
    `,(i=document.getElementById("btn-empty-save"))==null||i.addEventListener("click",()=>{var r;(r=window.demoGuard)!=null&&r.call(window)||ca()});return}let n=s.active_id,o=s.designs;e.innerHTML=`
    <div class="vs-design-grid">
      ${o.map(r=>Ng(r,r.id===n)).join("")}
    </div>
  `,Og(e),qg(e)}function qg(e){e.querySelectorAll(".vs-design-card-preview").forEach(t=>{let s=t.querySelector("iframe");s&&requestAnimationFrame(()=>{let n=t.offsetWidth;if(n>0){let o=n/1440;s.style.transform=`scale(${o})`}})})}function Ng(e,t){let s=h(e.name||"Untitled"),n=e.description?h(e.description):"",o=e.initial_prompt?h(e.initial_prompt):"",a=n||(o.length>100?o.substring(0,100)+"\u2026":o),i=h(e.site_name||""),r=e.page_count||0,l=e.created_at?Ro(e.created_at):"",c=e._corrupted,d=i&&i!==s?`${i} \xB7 ${r} ${r===1?"page":"pages"}`:`${r} ${r===1?"page":"pages"}`,u=`${Ce("")}api/router.php?_path=%2Fdesigns%2F${encodeURIComponent(e.id)}%2Fpreview&path=index.php`,p=`${u}&embed=1`;return`
    <div class="vs-design-card${t?" vs-design-card-active":""}${c?" vs-design-card-corrupted":""}"
         data-design-id="${X(e.id)}">
      <div class="vs-design-card-preview">
        ${c?'<div class="vs-design-card-empty">Preview unavailable</div>':`
          <iframe src="${p}" tabindex="-1" loading="lazy"
                  sandbox="allow-same-origin"
                  title="Preview of ${X(e.name||"design")}"></iframe>
        `}
      </div>
      <div class="vs-design-card-info">
        <h3>${s}</h3>
        ${a?`<p class="vs-design-card-desc">${a}</p>`:""}
        <div class="vs-design-card-meta">
          <span>${d}</span>
          <span>${l}</span>
        </div>
      </div>
      <div class="vs-design-card-actions">
        ${t?'<span class="vs-design-badge-active">Active</span>':`
          <button class="vs-btn vs-btn-ghost vs-btn-xs" data-load-id="${X(e.id)}" ${c?"disabled":""}>
            ${L.rotateCcw} Load
          </button>
        `}
        <a class="vs-btn vs-btn-ghost vs-btn-xs" href="${u}" target="_blank" rel="noopener" title="Browse this design">
          ${L.eye}
        </a>
        <button class="vs-btn vs-btn-ghost vs-btn-xs" data-edit-id="${X(e.id)}"
                data-edit-name="${X(e.name||"")}"
                data-edit-desc="${X(e.description||"")}">
          ${L.pencil}
        </button>
        ${t?"":`<button class="vs-btn vs-btn-ghost vs-btn-xs" data-delete-id="${X(e.id)}" style="color: var(--vs-text-ghost);">
          ${L.trash2}
        </button>`}
      </div>
    </div>
  `}function Og(e){e.querySelectorAll("[data-load-id]").forEach(t=>{t.addEventListener("click",async()=>{var c,d,u,p;if((c=window.demoGuard)!=null&&c.call(window)||(d=window.viewerGuard)!=null&&d.call(window))return;let s=t.dataset.loadId,n=t.closest(".vs-design-card"),o=((u=n==null?void 0:n.querySelector("h3"))==null?void 0:u.textContent)||"this design",a=await zg(o);if(!a)return;if(t.innerHTML=`${L.rotateCcw} Loading\u2026`,t.disabled=!0,a.saveDesign){let m=B.get("siteName")||"Untitled",f=await we("/designs",{name:`${m}`,description:"Saved before switching designs"});if(!f.ok){T(((p=f.error)==null?void 0:p.message)||"Failed to save design.","error"),t.innerHTML=`${L.rotateCcw} Load`,t.disabled=!1;return}}let{ok:i,data:r,error:l}=await we(`/designs/${s}/load`,{skip_auto_save:!0});i?(T("Design loaded.","success"),await _l(),window.location.hash="#/chat"):(T((l==null?void 0:l.message)||"Failed to load design.","error"),t.innerHTML=`${L.rotateCcw} Load`,t.disabled=!1)})}),e.querySelectorAll("[data-edit-id]").forEach(t=>{t.addEventListener("click",()=>{var a,i;if((a=window.demoGuard)!=null&&a.call(window)||(i=window.viewerGuard)!=null&&i.call(window))return;let s=t.dataset.editId,n=t.dataset.editName,o=t.dataset.editDesc;Fg(s,n,o)})}),e.querySelectorAll("[data-delete-id]").forEach(t=>{t.addEventListener("click",async()=>{var i,r;if((i=window.demoGuard)!=null&&i.call(window)||(r=window.viewerGuard)!=null&&r.call(window))return;let s=t.dataset.deleteId;if(!await Ie({title:"Delete Design",description:"Remove this design from the gallery. Retained archive bytes stay available for history.",confirmLabel:"Delete",danger:!0}))return;t.innerHTML="Deleting\u2026",t.disabled=!0;let{ok:o,error:a}=await we(`/designs/${s}`,{},"delete");o?(T("Design deleted.","success"),Pi()):(T((a==null?void 0:a.message)||"Failed to delete design.","error"),t.innerHTML=`${L.trash2}`,t.disabled=!1)})})}async function Di(){var t;let e=document.getElementById("designs-content");e&&(e.innerHTML=`
    <div class="flex justify-end mb-4">
      <button id="btn-create-snapshot" class="vs-btn vs-btn-ghost vs-btn-sm">${L.camera} Create Snapshot</button>
    </div>
    <p class="text-sm text-vs-text-secondary mb-4">Draft snapshots restore your private work. Published snapshots change the live website only when you select that domain.</p>
    <div id="snapshot-pending-deletions"></div>
    <div id="snapshots-list"><div class="text-sm text-vs-text-ghost py-8 text-center">Loading snapshots\u2026</div></div>`,(t=document.getElementById("btn-create-snapshot"))==null||t.addEventListener("click",()=>{var s,n;(s=window.demoGuard)!=null&&s.call(window)||(n=window.viewerGuard)!=null&&n.call(window)||Vg()}),await Sl())}async function Sl(e=0,t=null){var l,c;let s=document.getElementById("snapshots-list");if(!s)return;let n=document.getElementById("snapshot-pending-deletions");if(n){let d=kd("/snapshots/","delete").filter(u=>/^\/snapshots\/(?:snapshot_[a-f0-9]{32}|legacy_[1-9][0-9]*)$/.test(u.endpoint));n.innerHTML=d.length?`<div class="vs-card mb-4"><p class="text-sm mb-2">These deletion requests still need a confirmed result.</p>${d.map(u=>`<button class="vs-btn vs-btn-secondary vs-btn-sm" data-pending-delete="${X(u.endpoint.slice(11))}">Check ${h(u.endpoint.slice(11))}</button>`).join("")}</div>`:"",n.querySelectorAll("[data-pending-delete]").forEach(u=>u.addEventListener("click",()=>Pu(u.dataset.pendingDelete)))}let o=new URLSearchParams({history:"all",limit:"25",offset:String(e)});t&&o.set("inventory_version",t);let{ok:a,data:i,error:r}=await W.get("/snapshots?"+o);if(!a){s.innerHTML=`<p class="text-sm text-vs-text-secondary py-8">${h((r==null?void 0:r.message)||"History could not be loaded.")}</p>`;return}if(!i.snapshots.length){s.innerHTML='<div class="vs-empty-state"><p class="vs-empty-state-title">No snapshots yet</p><p class="vs-empty-state-desc">Create a restore point before your next change.</p></div>';return}s.innerHTML=`<div class="vs-timeline">${i.snapshots.map((d,u)=>{let p=X(d.snapshot_id),m=d.domains.map(y=>y==="draft"?"Draft":"Published").join(" + "),f=d.bytes===null?"Size checked on inspection":Math.ceil(d.bytes/1024)+" KB";return`<div class="vs-timeline-item${u===i.snapshots.length-1?" vs-timeline-last":""}">
      <div class="vs-timeline-rail"><div class="vs-timeline-dot"></div><div class="vs-timeline-connector"></div></div>
      <div class="vs-timeline-card">
        <div class="vs-timeline-card-header"><div class="flex items-center gap-2"><span class="vs-snap-badge-gray">${m}</span><span class="vs-timeline-label">${h(d.label||"Website snapshot")}</span></div><span class="vs-timeline-ago">${Ro(d.created_at)}</span></div>
        <div class="vs-timeline-meta break-all">${h(d.snapshot_id)} \xB7 ${d.file_count} files \xB7 ${f} \xB7 Format ${d.format}${d.protected?" \xB7 Retained for history":""}</div>
        <div class="vs-timeline-actions">
          <button data-inspect-id="${p}" class="vs-btn vs-btn-ghost vs-btn-xs">${L.eye} Details</button>
          <button data-restore-id="${p}" data-domains="${X(d.domains.join(","))}" class="vs-btn vs-btn-ghost vs-btn-xs">${L.rotateCcw} Restore\u2026</button>
          ${d.protected?"":`<button data-delete-snap-id="${p}" class="vs-btn vs-btn-ghost vs-btn-xs">${L.trash2} Delete</button>`}
        </div>
      </div></div>`}).join("")}</div>
  <div class="flex items-center justify-between mt-4"><span class="text-sm text-vs-text-secondary">${e+1}\u2013${e+i.snapshots.length} of ${i.total}</span><div class="flex gap-2">${e?'<button id="snapshot-first-page" class="vs-btn vs-btn-ghost vs-btn-sm">First page</button>':""}${i.next_offset!==null?'<button id="snapshot-next-page" class="vs-btn vs-btn-secondary vs-btn-sm">Older snapshots</button>':""}</div></div>`,(l=document.getElementById("snapshot-first-page"))==null||l.addEventListener("click",()=>Sl()),(c=document.getElementById("snapshot-next-page"))==null||c.addEventListener("click",()=>Sl(i.next_offset,i.inventory_version)),Hg(s)}function Hg(e){e.querySelectorAll("[data-inspect-id]").forEach(t=>t.addEventListener("click",async()=>{let{ok:s,data:n,error:o}=await W.get(`/snapshots/${encodeURIComponent(t.dataset.inspectId)}/inspect`);if(!s){T((o==null?void 0:o.message)||"Snapshot inspection failed.","error");return}Wg(n)})),e.querySelectorAll("[data-restore-id]").forEach(t=>t.addEventListener("click",()=>{var s,n;(s=window.demoGuard)!=null&&s.call(window)||(n=window.viewerGuard)!=null&&n.call(window)||jg(t.dataset.restoreId,t.dataset.domains.split(","))})),e.querySelectorAll("[data-delete-snap-id]").forEach(t=>t.addEventListener("click",async()=>{var s,n;(s=window.demoGuard)!=null&&s.call(window)||(n=window.viewerGuard)!=null&&n.call(window)||await Pu(t.dataset.deleteSnapId)}))}async function Pu(e){var u,p,m;let t=document.activeElement,s=document.getElementById("designs-content"),n=`/snapshots/${encodeURIComponent(e)}`,o=Ze(n,"delete"),a=null;if(!o){let f=await W.get(`${n}/delete-review`);if(!f.ok||f.data.protected){T(((u=f.error)==null?void 0:u.message)||((p=f.data)==null?void 0:p.reason)||"This snapshot is retained for recovery.","error");return}a=f.data}let i=(o==null?void 0:o.version)||a.version;(m=document.getElementById("vs-snapshot-delete-overlay"))==null||m.remove();let r=document.createElement("div");r.id="vs-snapshot-delete-overlay",r.className="vs-modal-overlay",r.innerHTML=`<div class="vs-modal" role="dialog" aria-modal="true" aria-labelledby="snapshot-delete-title" style="max-width: 600px;">
    <div class="vs-modal-header"><h2 class="vs-modal-title" id="snapshot-delete-title">${o?"Continue snapshot deletion":"Delete snapshot"}</h2>
    <p class="vs-modal-desc break-all">${h(e)}. ${o?"Inspect and continue the same retained request.":"Remove this archive permanently. Current draft and published files stay unchanged."}</p></div>
    <div class="vs-modal-body"><p style="overflow-wrap: anywhere;">Reviewed version: ${h(i)}</p>
    ${a?`<p class="mt-3">${a.files.length} files \xB7 ${(a.bytes/1024).toFixed(1)} KB</p>
    <details class="mt-3"><summary>Exact archive files</summary><ul style="max-height: 220px; overflow: auto; overflow-wrap: anywhere;">${a.files.map(f=>`<li class="mt-2">${h(f.path)}<br><small>${h(f.sha256)}</small></li>`).join("")}</ul></details>`:""}
    <p class="mt-3" data-delete-status role="status" aria-live="polite"></p></div>
    <div class="vs-modal-footer"><button class="vs-btn vs-btn-secondary vs-btn-sm" data-delete-close>Close</button>
    <button class="vs-btn vs-btn-danger vs-btn-sm" data-delete-confirm>${o?"Continue deletion":"Delete archive"}</button></div></div>`,document.body.appendChild(r),requestAnimationFrame(()=>r.classList.add("is-visible"));let l=!1,c=(f=!0)=>{if(l)return;let y=!document.activeElement||document.activeElement===document.body||r.contains(document.activeElement);if(l=!0,document.removeEventListener("keydown",d),Be(r),!f||!y)return;let g=t!=null&&t.isConnected?t:null;if(!g){let b=document.getElementById("designs-content");g=[...(b==null?void 0:b.querySelectorAll("[data-delete-snap-id], [data-pending-delete]"))||[]].find(v=>v.isConnected&&(v.dataset.deleteSnapId===e||v.dataset.pendingDelete===e))||(b==null?void 0:b.querySelector("#btn-create-snapshot"))}g!=null&&g.isConnected&&g.focus()},d=f=>{var y,g;if(f.key==="Escape"&&(f.preventDefault(),c()),f.key==="Tab"){let b=[...r.querySelectorAll("button:not(:disabled),summary")];f.shiftKey&&document.activeElement===b[0]?(f.preventDefault(),(y=b.at(-1))==null||y.focus()):!f.shiftKey&&document.activeElement===b.at(-1)&&(f.preventDefault(),(g=b[0])==null||g.focus())}};document.addEventListener("keydown",d),Re(r,c),r.querySelector("[data-delete-close]").onclick=c,r.querySelector("[data-delete-close]").focus(),r.querySelector("[data-delete-confirm]").onclick=async f=>{var g,b;f.currentTarget.disabled=!0;let y=await we(n,o||{version:i},"delete");if(y.ok){let v=!l&&(!document.activeElement||document.activeElement===document.body||r.contains(document.activeElement));if(c(v),T("Snapshot deleted.","success"),document.getElementById("designs-content")===s){let w=document.activeElement;await Di(),v&&(!document.activeElement||document.activeElement===document.body||document.activeElement===w)&&((g=document.getElementById("btn-create-snapshot"))==null||g.focus())}return}r.querySelector("[data-delete-status]").textContent=((b=y.error)==null?void 0:b.message)||"Deletion needs attention. The retained operation is still available.",r.querySelector("[data-delete-confirm]").disabled=!1}}function jg(e,t){var u,p;(u=document.getElementById("vs-snapshot-restore-overlay"))==null||u.remove();let s=`/snapshots/${encodeURIComponent(e)}/apply-restore`,n=Ze(s),o=[...t,...t.length===2?["both"]:[]],a={draft:"Draft only",published:"Published website only",both:"Draft and published website"},i=document.createElement("div");i.id="vs-snapshot-restore-overlay",i.className="vs-modal-overlay",i.innerHTML=`<div class="vs-modal" style="max-width: 640px;">
    <div class="vs-modal-header"><h2 class="vs-modal-title">Restore snapshot</h2><p class="vs-modal-desc">${h(e)}</p></div>
    <div class="vs-modal-body"><label class="block text-sm text-vs-text-secondary mb-1" for="snap-restore-domain">Restore</label>
      <select id="snap-restore-domain" class="vs-input w-full" ${n?"disabled":""}>${o.map(m=>`<option value="${m}">${a[m]}</option>`).join("")}</select>
      <p class="text-sm text-vs-text-secondary mt-3">Draft only preserves the live website. Published only preserves your newer draft. A verified safety archive is retained before changes begin.</p>
      <div id="snap-restore-review" class="text-sm text-vs-text-secondary mt-3">${n?"A previous restoration request is pending. Continue that same operation to see its retained result.":"Review the affected files before restoring."}</div>
    </div><div class="vs-modal-footer"><button id="snap-restore-cancel" class="vs-btn vs-btn-secondary vs-btn-sm">Close</button><button id="snap-restore-submit" class="vs-btn vs-btn-primary vs-btn-sm">${n?"Continue restoration":"Review restoration"}</button></div></div>`,document.body.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-visible")),Re(i,()=>Be(i)),(p=document.getElementById("snap-restore-cancel"))==null||p.addEventListener("click",()=>Be(i));let r=document.getElementById("snap-restore-submit"),l=document.getElementById("snap-restore-domain"),c=document.getElementById("snap-restore-review"),d=n;n!=null&&n.domain&&l&&(l.value=n.domain),l==null||l.addEventListener("change",()=>{d=null,r.textContent="Review restoration",c.textContent="Review the affected files before restoring."}),r==null||r.addEventListener("click",async()=>{var f,y;if(r.disabled=!0,!d){let g=`review_${crypto.randomUUID().replaceAll("-","")}`,b=await W.post(`/snapshots/${encodeURIComponent(e)}/prepare-restore`,{request_id:g,domain:l.value});if(r.disabled=!1,!b.ok){c.textContent=((f=b.error)==null?void 0:f.message)||"Restoration review failed.";return}let v=b.data;d={plan_id:v.plan_id,digest:v.digest,domain:v.domain};let w=a[v.domain];c.innerHTML=`<p><strong>${w}</strong> \xB7 ${v.files.length} file changes</p><p>Safety archive: ${h(v.safety_snapshot_id)}</p><details class="mt-3"><summary>Affected files</summary><ul style="max-height: 180px; overflow: auto;">${v.files.map(k=>`<li>${h(k.domain)} \xB7 ${h(k.action)} \xB7 ${h(k.path)}</li>`).join("")}</ul></details><p class="mt-3">Excluded: ${v.excluded_domains.map(h).join(", ")}.</p>`,r.textContent=v.domain==="draft"?"Restore draft":"Restore live website";return}let m=await we(s,d);r.disabled=!1,m.ok?(Be(i),T("Snapshot restored.","success"),await _l(),Di()):(c.textContent=((y=m.error)==null?void 0:y.message)||"Restoration needs attention.",r.textContent="Check retained operation")})}function ca(){var d;let e=document.getElementById("vs-design-save-overlay");e&&e.remove();let t=B.get("siteName")||"",s=document.createElement("div");s.id="vs-design-save-overlay",s.className="vs-modal-overlay",s.innerHTML=`
    <div class="vs-modal" style="max-width: 480px;">
      <div class="vs-modal-header">
        <h2 class="vs-modal-title">${L.save} Save Design</h2>
        <p class="vs-modal-desc">Save a snapshot of your current design to the library. Find and restore saved designs in the Designs tab.</p>
      </div>
      <div class="vs-modal-body">
        <div class="flex flex-col gap-4">
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Name</label>
            <input id="design-name" type="text" class="vs-input w-full" placeholder="e.g. Dark Forest Theme" value="${X(t)}" autofocus>
          </div>
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Description <span class="text-vs-text-ghost">(optional)</span></label>
            <input id="design-desc" type="text" class="vs-input w-full" placeholder="e.g. Warm wood tones with dark greens">
          </div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button id="design-save-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
        <button id="design-save-confirm" class="vs-btn vs-btn-primary vs-btn-sm" type="button">${L.save} Save Design</button>
      </div>
    </div>
  `,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-visible"));let n=()=>Be(s),o=u=>{u.key==="Escape"&&(u.preventDefault(),n())};document.addEventListener("keydown",o);let a=new MutationObserver(()=>{document.body.contains(s)||(document.removeEventListener("keydown",o),a.disconnect())});a.observe(document.body,{childList:!0}),Re(s,n),(d=document.getElementById("design-save-cancel"))==null||d.addEventListener("click",n);let i=document.getElementById("design-name"),r=document.getElementById("design-desc"),l=document.getElementById("design-save-confirm"),c=u=>{u.key==="Enter"&&(l==null||l.click())};i==null||i.addEventListener("keydown",c),r==null||r.addEventListener("keydown",c),i==null||i.select(),l==null||l.addEventListener("click",async()=>{var y,g;let u=((y=i==null?void 0:i.value)==null?void 0:y.trim())||"",p=((g=r==null?void 0:r.value)==null?void 0:g.trim())||"";if(!u){i==null||i.focus();return}l.innerHTML="Saving\u2026",l.disabled=!0;let{ok:m,error:f}=await we("/designs",{name:u,description:p});n(),m?(T("Design saved.","success"),da="gallery",document.getElementById("designs-content")&&(document.querySelectorAll(".vs-tab").forEach(v=>{v.classList.toggle("vs-tab-active",v.dataset.tab==="gallery")}),Pi())):T((f==null?void 0:f.message)||"Failed to save design.","error")})}function Fg(e,t,s){var d;let n=document.getElementById("vs-design-edit-overlay");n&&n.remove();let o=document.createElement("div");o.id="vs-design-edit-overlay",o.className="vs-modal-overlay",o.innerHTML=`
    <div class="vs-modal" style="max-width: 480px;">
      <div class="vs-modal-header">
        <h2 class="vs-modal-title">${L.pencil} Edit Design</h2>
      </div>
      <div class="vs-modal-body">
        <div class="flex flex-col gap-4">
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Name</label>
            <input id="edit-design-name" type="text" class="vs-input w-full" value="${X(t)}" autofocus>
          </div>
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Description <span class="text-vs-text-ghost">(optional)</span></label>
            <input id="edit-design-desc" type="text" class="vs-input w-full" value="${X(s)}">
          </div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button id="edit-design-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
        <button id="edit-design-save" class="vs-btn vs-btn-primary vs-btn-sm" type="button">Save</button>
      </div>
    </div>
  `,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("is-visible"));let a=()=>Be(o);Re(o,a),(d=document.getElementById("edit-design-cancel"))==null||d.addEventListener("click",a);let i=document.getElementById("edit-design-name"),r=document.getElementById("edit-design-desc"),l=document.getElementById("edit-design-save");i==null||i.select();let c=u=>{u.key==="Enter"&&(l==null||l.click())};i==null||i.addEventListener("keydown",c),r==null||r.addEventListener("keydown",c),l==null||l.addEventListener("click",async()=>{var y,g;let u=((y=i==null?void 0:i.value)==null?void 0:y.trim())||"",p=((g=r==null?void 0:r.value)==null?void 0:g.trim())||"";if(!u){i==null||i.focus();return}l.innerHTML="Saving\u2026",l.disabled=!0;let{ok:m,error:f}=await we(`/designs/${e}`,{name:u,description:p},"put");a(),m?(T("Design updated.","success"),Pi()):T((f==null?void 0:f.message)||"Failed to update design.","error")})}function zg(e){return new Promise(t=>{var c,d;let s=document.getElementById("vs-switch-design-overlay");s&&s.remove();let n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',o=localStorage.getItem(la),a=document.createElement("div");a.id="vs-switch-design-overlay",a.className="vs-modal-overlay",a.innerHTML=`
      <div class="vs-modal" style="max-width: 480px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">Switch Design</h2>
          <p class="vs-modal-desc">Switch to "${h(e)}"?</p>
          <label class="vs-modal-option" for="vs-switch-save-cb">
            <input type="checkbox" id="vs-switch-save-cb" ${o!=="false"?"checked":""}>
            <span class="vs-modal-option-check">${n}</span>
            <span class="vs-modal-option-label">Save current design to the Designs library</span>
          </label>
        </div>
        <div class="vs-modal-footer">
          <button id="vs-switch-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
          <button id="vs-switch-ok" class="vs-btn vs-btn-primary vs-btn-sm" type="button">Switch</button>
        </div>
      </div>
    `;let i=u=>{u.key==="Escape"&&(u.preventDefault(),r(null))},r=u=>{document.removeEventListener("keydown",i),Be(a),t(u)};document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-visible"));let l=document.getElementById("vs-switch-save-cb");Re(a,()=>r(null)),(c=document.getElementById("vs-switch-cancel"))==null||c.addEventListener("click",()=>r(null)),(d=document.getElementById("vs-switch-ok"))==null||d.addEventListener("click",()=>{let u=l?l.checked:!1;localStorage.setItem(la,u?"true":"false"),r({saveDesign:u})}),document.addEventListener("keydown",i),setTimeout(()=>{var u;return(u=document.getElementById("vs-switch-ok"))==null?void 0:u.focus()},220)})}async function Cl(){var n;let e=await Ug();if(!e)return;if(e.saveDesign&&e.designName){let o=await we("/designs",{name:e.designName,description:""});if(!o.ok){T(((n=o.error)==null?void 0:n.message)||"Failed to save design.","error");return}T("Design saved.","success")}let{ok:t,error:s}=await we("/designs/new",{skip_auto_save:!0});if(t){T("Workspace cleared. Start building.","success"),await _l(),B.set("messages",[]),B.set("activeConversationId",null),B.set("conversations",[]);try{localStorage.removeItem("vs-active-conversation")}catch{}window.location.hash!=="#/chat"?Pt.navigate("chat"):Pt.refresh()}else T((s==null?void 0:s.message)||"Failed to start new design.","error")}function Ug(){return new Promise(e=>{var u,p;let t=document.getElementById("vs-new-design-overlay");t&&t.remove();let s=B.get("siteName")||"",n='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',o=document.createElement("div");o.id="vs-new-design-overlay",o.className="vs-modal-overlay",o.innerHTML=`
      <div class="vs-modal" style="max-width: 520px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">Start New Design</h2>
          <p class="vs-modal-desc">This will clear your workspace for a fresh start.</p>
          <label class="vs-modal-option" for="vs-newdesign-save-cb">
            <input type="checkbox" id="vs-newdesign-save-cb" ${localStorage.getItem(la)!=="false"?"checked":""}>
            <span class="vs-modal-option-check">${n}</span>
            <span class="vs-modal-option-label">Save current design to the Designs library</span>
          </label>
        </div>
        <div class="vs-modal-body" id="vs-newdesign-name-row" style="${localStorage.getItem(la)==="false"?"display:none":""}">
          <label class="vs-input-label">Name</label>
          <input id="vs-newdesign-name" type="text" class="vs-input w-full" placeholder="e.g. Dark Forest Theme" value="${X(s)}">
        </div>
        <div class="vs-modal-footer">
          <button id="vs-newdesign-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
          <button id="vs-newdesign-ok" class="vs-btn vs-btn-primary vs-btn-sm" type="button">Start Fresh</button>
        </div>
      </div>
    `;let a=m=>{m.key==="Escape"&&(m.preventDefault(),i(null))},i=m=>{document.removeEventListener("keydown",a),Be(o),e(m)};document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("is-visible"));let r=document.getElementById("vs-newdesign-save-cb"),l=document.getElementById("vs-newdesign-name-row"),c=document.getElementById("vs-newdesign-name"),d=()=>{r.checked?(l.style.display="",setTimeout(()=>c==null?void 0:c.focus(),80)):l.style.display="none"};r==null||r.addEventListener("change",d),c==null||c.addEventListener("keydown",m=>{var f;m.key==="Enter"&&(m.preventDefault(),(f=document.getElementById("vs-newdesign-ok"))==null||f.click())}),Re(o,()=>i(null)),(u=document.getElementById("vs-newdesign-cancel"))==null||u.addEventListener("click",()=>i(null)),(p=document.getElementById("vs-newdesign-ok"))==null||p.addEventListener("click",()=>{var y;let m=r?r.checked:!1,f=((y=c==null?void 0:c.value)==null?void 0:y.trim())||"";if(m&&!f){c==null||c.focus();return}localStorage.setItem(la,m?"true":"false"),i({saveDesign:m,designName:f})}),document.addEventListener("keydown",a),setTimeout(()=>{var m;r!=null&&r.checked&&c?c.select():(m=document.getElementById("vs-newdesign-ok"))==null||m.focus()},220)})}function Vg(){var r;let e=document.getElementById("vs-snapshot-create-overlay");e&&e.remove();let t=document.createElement("div");t.id="vs-snapshot-create-overlay",t.className="vs-modal-overlay",t.innerHTML=`
    <div class="vs-modal" style="max-width: 480px;">
      <div class="vs-modal-header">
        <h2 class="vs-modal-title">${L.camera} Create Snapshot</h2>
        <p class="vs-modal-desc">Save the selected website files and their domain metadata. Submissions, secrets, and Action definitions are excluded.</p>
      </div>
      <div class="vs-modal-body">
        <div class="flex flex-col gap-4">
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Description <span class="text-vs-text-ghost">(optional)</span></label>
            <input id="snap-desc" type="text" maxlength="200" class="vs-input w-full" placeholder="e.g. Before redesigning the header" autofocus>
          </div>
          <div><label for="snap-domain" class="block text-sm text-vs-text-secondary mb-1">Capture</label>
            <select id="snap-domain" class="vs-input w-full"><option value="draft">Private draft</option><option value="published">Published website</option><option value="both">Draft and published website</option></select>
          </div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button id="snap-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
        <button id="snap-save" class="vs-btn vs-btn-primary vs-btn-sm" type="button">${L.camera} Create Snapshot</button>
      </div>
    </div>
  `,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-visible"));let s=()=>Be(t);Re(t,s),(r=document.getElementById("snap-cancel"))==null||r.addEventListener("click",s);let n=document.getElementById("snap-desc"),o=document.getElementById("snap-save"),a=document.getElementById("snap-domain"),i=Ze("/snapshots/capture");i&&(n&&(n.value=i.label,n.disabled=!0),a&&(a.value=i.domain,a.disabled=!0),o&&(o.textContent="Continue snapshot")),n==null||n.addEventListener("keydown",l=>{l.key==="Enter"&&(o==null||o.click())}),o==null||o.addEventListener("click",async()=>{var u;let l=((u=n==null?void 0:n.value)==null?void 0:u.trim())||"";o.innerHTML="Creating\u2026",o.disabled=!0;let{ok:c,error:d}=await we("/snapshots/capture",i||{domain:(a==null?void 0:a.value)||"draft",label:l||"Manual snapshot"});s(),c?(T("Snapshot created.","success"),Di()):T((d==null?void 0:d.message)||"Failed to create snapshot.","error")})}function Wg(e){var o;let t=document.getElementById("vs-snapshot-preview-overlay");t&&t.remove();let s=document.createElement("div");s.id="vs-snapshot-preview-overlay",s.className="vs-modal-overlay";let n=[["Snapshot",e.snapshot_id],["Label",e.label||"\u2014"],["Domains",e.domains.map(a=>a==="draft"?"Draft":"Published").join(" + ")],["Format",String(e.format)],["Validation",e.validity],["Date",new Date(e.created_at).toLocaleString()],["Files",String(e.file_count)],["Size",e.bytes===null?"Not recorded":Math.ceil(e.bytes/1024)+" KB"],["Retention",e.protected?"Required by retained history":"Unprotected legacy archive"],["Excluded",e.excluded_domains.join(", ")]];s.innerHTML=`<div class="vs-modal" style="max-width: 560px;">
    <div class="vs-modal-header"><h2 class="vs-modal-title">${L.eye} Snapshot details</h2></div>
    <div class="vs-modal-body"><dl style="display: grid; grid-template-columns: auto 1fr; gap: 8px 16px; font-size: 13px;">
      ${n.map(([a,i])=>`<dt class="text-vs-text-secondary">${a}</dt><dd style="overflow-wrap: anywhere;">${h(i)}</dd>`).join("")}
    </dl>${e.diagnostics.length?`<p class="text-sm text-vs-text-secondary mt-3">${e.diagnostics.map(h).join(" ")}</p>`:""}</div>
    <div class="vs-modal-footer"><button id="snap-preview-close" class="vs-btn vs-btn-secondary vs-btn-sm">Close</button></div></div>`,document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-visible")),Re(s,()=>Be(s)),(o=document.getElementById("snap-preview-close"))==null||o.addEventListener("click",()=>Be(s))}async function _l(){var e,t;try{let s=await W.get("/pages");s.ok&&Array.isArray((e=s.data)==null?void 0:e.pages)&&B.set("pages",s.data.pages);let n=await W.get("/auth/session");n.ok&&((t=n.data)!=null&&t.site_name)&&(B.set("siteName",n.data.site_name),document.title=`Studio \u2014 ${n.data.site_name}`);let o=document.getElementById("preview-iframe");o&&(o.src=o.src)}catch(s){console.warn("[designs] Post-switch refresh failed:",s)}}function Du(e,{requestId:t=()=>crypto.randomUUID(),actor:s=()=>"",onError:n=()=>{}}={}){let o=new Map,a=new Map,i=s(),r=null,l=Promise.resolve(),c=($,x)=>`${$}/${x}`,d=$=>/^\/(notes|cards)(?:\/(\d+))?(?:\/([^?]+))?/.exec($.split("?")[0]),u=$=>({ok:!1,error:{code:"content_conflict",message:$}});function p(){return i!==s()&&(i=s(),o.clear(),a.clear(),r=null),i}function m($,x){let E=c($,x);return o.has(E)||o.set(E,{saved:null,draft:{},generation:0}),o.get(E)}function f($,x,{mutation:E=!1,fields:S={}}={}){var q,G;if(!x)return x;let _=m($,x.id);if(E){_.saved=x,_.generation++;for(let[H,Y]of Object.entries(S))_.draft[H]===Y&&delete _.draft[H];_.conflict=!1}else!Object.keys(_.draft).length&&!_.conflict&&!_.uncertain&&!_.inflight&&(_.saved=x.body_truncated&&((q=_.saved)==null?void 0:q.version)===x.version&&!_.saved.body_truncated?{...x,body:_.saved.body,body_truncated:!1}:x);return{...x,..._.draft,version:((G=_.saved)==null?void 0:G.version)??x.version}}function y($,x,E={}){if(!$.ok||!$.data)return $;let S={...$.data},_=x==="notes"?"note":"card";return S[_]&&(S[_]=f(x,S[_],E)),S[x]&&(S[x]=S[x].map(q=>f(x,q,E))),{...$,data:S}}async function g($,x){var Y,K,J;let E=p(),S=d($);if(!S)return e.get($,x);let _=S[1],q=!S[2],G=$;q&&!/[?&]limit=/.test(G)&&(G+=`${G.includes("?")?"&":"?"}limit=25`);let H=await e.get(G,x);if(p()!==E)return u("The signed-in account changed. Open this view again.");if(!H.ok)return H;if(q&&((Y=H.data)!=null&&Y[_])){let I=[...H.data[_]],C=H.data.collection_version,j=H.data.next_offset,R=1;for(;j!=null;){if(++R>200||I.length>=5e3)return u("This list is too large to load. Use a narrower search.");let P=new URLSearchParams(G.split("?")[1]||"");P.set("offset",String(j)),P.set("collection_version",C);let O=await e.get(`${$.split("?")[0]}?${P}`,x);if(p()!==E)return u("The signed-in account changed. Open this view again.");if(!O.ok)return O;if(((K=O.data)==null?void 0:K.collection_version)!==C||!Array.isArray(O.data[_])||O.data.next_offset!==null&&O.data.next_offset<=j)return u("This list changed while loading. Open it again.");I.push(...O.data[_]),j=O.data.next_offset}H={...H,data:{...H.data,[_]:I,next_offset:null}}}return $.split("?")[0]==="/cards"&&(r=((J=H.data)==null?void 0:J.board_version)??r),y(H,_)}function b($,x,E){var _;p();let S=m($,x);S.generation++;for(let[q,G]of Object.entries(E))((_=S.saved)==null?void 0:_[q])===G?delete S.draft[q]:S.draft[q]=G}async function v($,x,E={},S){let _=p(),q=d(x);if(!q)return e[$](x,E,S);let G=q[1],H=q[2]?Number(q[2]):null,Y=$==="put"&&!q[3]?E:{};H&&Object.keys(Y).length&&b(G,H,Y);let K=async()=>{var O;if(p()!==_)return u("The signed-in account changed. Open this view again.");let C=H?m(G,H):null,j=`${$}:${x}`,R=JSON.stringify(E),P=a.get(j);if(P&&P.fingerprint!==R){if(!H)return u("Retry the earlier create request before starting another.");let U=await J(P);if(!U.ok)return U;P=null}if(!P){if(H&&!((O=C.saved)!=null&&O.version))return u("Open this record before changing it.");let U={...E,request_id:t()};if(H&&(U.expected_version=C.saved.version),G==="cards"&&(q[3]==="move"||"column_name"in Y||"archived"in Y)){if(!r)return u("Open the board before changing its order.");U.expected_board_version=r}if(G==="cards"&&E.source_note_id){let ee=m("notes",E.source_note_id).saved;if(!(ee!=null&&ee.version))return u("Open this note before adding it to the board.");U.expected_source_note_version=ee.version}P={name:j,method:$,path:x,input:U,fields:Y,kind:G,id:H,fingerprint:R,who:_},a.set(j,P)}return J(P)};async function J(C){var O,U,ee,pe;let j=C.id?m(C.kind,C.id):null;j&&(j.inflight=!0);let R=await e[C.method](C.path,C.input,S);if(j&&(j.inflight=!1),p()!==C.who)return u("The signed-in account changed. Open this view again.");let P=C.id?m(C.kind,C.id):null;return R.ok?(a.delete(C.name),P&&(P.uncertain=!1),(O=R.data)!=null&&O.board_version&&(r=R.data.board_version),C.kind==="cards"&&((U=R.data)!=null&&U.deleted)&&C.id&&o.delete(c(C.kind,C.id)),y(R,C.kind,{mutation:!0,fields:C.fields})):(((ee=R.error)==null?void 0:ee.code)==="network_error"?P&&(P.uncertain=!0):(a.delete(C.name),P&&(P.uncertain=!1,P.conflict=((pe=R.error)==null?void 0:pe.code)==="content_conflict")),n(R,{kind:C.kind,id:C.id,retry:()=>v(C.method,C.path,E,S)}),R)}let I=l.then(K);return l=I.catch(()=>{}),I}function w($,x){return p(),[...o.entries()].some(([E,S])=>(!$||E.startsWith(`${$}/`))&&(!x||E===c($,x))&&(Object.keys(S.draft).length>0||S.uncertain||S.conflict||S.inflight))}async function k($,x,E){var Y;let S=p(),_=m($,x),q=_.generation;if(_.uncertain||_.inflight)return u("Retry the pending save before loading a saved version.");let G=await e.get(`/${$}/${x}`),H=(Y=G.data)==null?void 0:Y[$==="notes"?"note":"card"];return!G.ok||!H?G:await E(H)?p()!==S||_.generation!==q||_.uncertain||_.inflight?u("Your local text changed during the review. Review the saved version again."):(_.saved=H,_.draft={},_.conflict=!1,_.generation++,G):{ok:!1,cancelled:!0}}return{get:g,post:($,x,E)=>v("post",$,x,E),put:($,x,E)=>v("put",$,x,E),delete:($,x,E)=>v("delete",$,x,E),markDraft:b,hasDirty:w,reviewSaved:k,draft:($,x)=>(p(),{...m($,x).draft})}}var Se=Du(W,{actor:()=>{var e;return((e=B.get("user"))==null?void 0:e.id)??null},onError(e,{kind:t,id:s,retry:n}){var o,a,i;((o=e.error)==null?void 0:o.code)==="network_error"?fs("Save not confirmed. Your local text is kept.","Retry save",n,"warning"):((a=e.error)==null?void 0:a.code)==="content_conflict"&&s?fs("This record changed elsewhere. Your local text is kept.","Review saved",async()=>{var l;let r=await Se.reviewSaved(t,s,c=>Ie({title:"Load the saved version?",description:`This replaces your local edits. Saved title: ${c.title||"Untitled"}

${c.body.slice(0,1500)}${c.body.length>1500?"\u2026":""}`,confirmLabel:"Use saved version",cancelLabel:"Keep local text"}));r.ok?window.dispatchEvent(new CustomEvent("vs:business-record-reloaded",{detail:{kind:t,id:s,record:r.data[t==="notes"?"note":"card"]}})):r.cancelled||T(((l=r.error)==null?void 0:l.message)||"Could not load the saved version.","error")},"warning"):T(((i=e.error)==null?void 0:i.message)||"Could not save. Your local text is kept.","error")}});window.addEventListener("beforeunload",e=>{Se.hasDirty()&&(e.preventDefault(),e.returnValue="")});var va=()=>{var e;return((e=window.demoGuard)==null?void 0:e.call(window))||!1},ma=()=>{var e;return((e=window.viewerGuard)==null?void 0:e.call(window))||!1},Ve=[],De=null,Ft=null,co=null,xs="",Hs=!1,ua="",Tl="idle",uo="list",qi=!1,Ou=800,Gg=200;var Hu="vs-notes-list-width",qu=80;function Kg(){window.__vsFlushCallbacks||(window.__vsFlushCallbacks=new Map),window.__vsFlushCallbacks.set("notes",rn)}async function rn(){return clearTimeout(Ft),Ft=null,De&&Se.hasDirty("notes",De)&&await Rl(),!Se.hasDirty("notes")}function Yg(e){if(!e)return"";let t=h(e);return t=t.replace(/```(\w*)\n([\s\S]*?)```/g,(s,n,o)=>`<pre class="vs-note-code-block"><code>${o}</code></pre>`),t=t.replace(/`([^`]+)`/g,'<code class="vs-note-inline-code">$1</code>'),t=t.replace(/^### (.+)$/gm,'<h3 class="vs-note-h3">$1</h3>'),t=t.replace(/^## (.+)$/gm,'<h2 class="vs-note-h2">$1</h2>'),t=t.replace(/^# (.+)$/gm,'<h1 class="vs-note-h1">$1</h1>'),t=t.replace(/^&gt; (.+)$/gm,'<blockquote class="vs-note-blockquote">$1</blockquote>'),t=t.replace(/^---$/gm,'<hr class="vs-note-hr" />'),t=t.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>"),t=t.replace(/\*(.+?)\*/g,"<em>$1</em>"),t=t.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noopener" class="vs-note-link">$1</a>'),t=t.replace(/^- (.+)$/gm,'<li class="vs-note-li">$1</li>'),t=t.replace(/(<li class="vs-note-li">.*<\/li>\n?)+/g,'<ul class="vs-note-ul">$&</ul>'),t=t.replace(/^\d+\. (.+)$/gm,'<li class="vs-note-li-ol">$1</li>'),t=t.replace(/(<li class="vs-note-li-ol">.*<\/li>\n?)+/g,'<ol class="vs-note-ol">$&</ol>'),t=t.replace(/\n\n/g,'</p><p class="vs-note-p">'),t='<p class="vs-note-p">'+t+"</p>",t=t.replace(/<p class="vs-note-p">(<(?:h[1-3]|pre|blockquote|hr|ul|ol)[^>]*>)/g,"$1"),t=t.replace(/(<\/(?:h[1-3]|pre|blockquote|ul|ol)>)<\/p>/g,"$1"),t=t.replace(/<p class="vs-note-p"><\/p>/g,""),t}function Il(){return`
    <div class="vs-empty-state vs-empty-state--panel">
      <div class="vs-empty-state-inner">
        <div class="vs-empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        </div>
        <p class="vs-empty-state-title">Select a note</p>
      </div>
    </div>
  `}function ju(){Kg(),qi=!1,setTimeout(()=>Jg(),0);let e=parseInt(localStorage.getItem(Hu)||"320",10);return`
    <div id="vs-notes-root" class="vs-notes">
      <!-- Empty state (shown if no notes exist) -->
      <div id="vs-notes-empty" class="vs-notes-empty" style="display: none;">
        <div class="vs-empty-state vs-empty-state--inline">
          <div class="vs-empty-state-inner">
            <div class="vs-empty-state-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            </div>
            <p class="vs-empty-state-title">Your thinking starts here</p>
            <p class="vs-empty-state-desc">Write ideas, draft copy, collect thoughts \u2014 then turn them into website content.</p>
            ${window.IS_DEMO?"":'<button id="btn-notes-first" class="vs-btn vs-btn-primary vs-btn-sm">Create your first note</button>'}
          </div>
        </div>
      </div>

      <!-- Split layout (shown when notes exist) -->
      <div id="vs-notes-split" class="vs-notes-split" style="display: none;">
        <!-- List Panel -->
        <div id="vs-notes-list-panel" class="vs-notes-list-panel" style="width: ${e}px;">
          <div class="vs-notes-list-header">
            <div class="vs-notes-list-title-group">
              <h2 class="vs-notes-list-title">Notes</h2>
              <span class="vs-notes-list-subtitle">Personal &amp; private</span>
            </div>
            ${window.IS_DEMO?"":`<button id="btn-note-new" class="vs-notes-new-btn" title="New note (\u2318N)">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>`}
          </div>

          <div class="vs-notes-search-wrap">
            <svg class="vs-notes-search-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="notes-search" type="text" class="vs-notes-search" placeholder="Search notes\u2026" autocomplete="off" />
          </div>

          <div id="vs-notes-list" class="vs-notes-list">
            <div class="vs-notes-list-loading">Loading\u2026</div>
          </div>

          <!-- Resize Handle (absolutely positioned on right edge) -->
          <div id="vs-notes-resize" class="vs-notes-resize"></div>
        </div>

        <!-- Editor Panel -->
        <div id="vs-notes-editor-panel" class="vs-notes-editor-panel">
          <div id="vs-notes-editor-content" class="vs-notes-editor-content">
            ${Il()}
          </div>
        </div>
      </div>

      <!-- Mobile: Detail View (overlays list) -->
      <div id="vs-notes-mobile-detail" class="vs-notes-mobile-detail" style="display: none;"></div>
    </div>
  `}async function Jg(){qi||(qi=!0,await zu(),eh())}async function fa(e){var o,a;let t=await Se.get(`/notes/${e}`);if(!t.ok||!((o=t.data)!=null&&o.note))return T(((a=t.error)==null?void 0:a.message)||"Could not load this note.","error"),null;let s=t.data.note,n=Ve.findIndex(i=>i.id===e);return n>=0&&(Ve[n]=s),s}function Fu(e){var o;if(e.detail.kind!=="notes")return;let{id:t,record:s}=e.detail,n=Ve.findIndex(a=>a.id===t);n>=0&&(Ve[n]=s),De===t&&(clearTimeout(Ft),Ft=null,Hs=!1,uo==="detail"?Bl(s):Al(s,{restoring:!0}),(o=document.getElementById("vs-note-body"))==null||o.focus()),js()}async function zu(){let e;if(xs?e=await Se.get(`/notes/search?q=${encodeURIComponent(xs)}`):e=await Se.get("/notes"),!e.ok){T("Could not load notes.","error");return}if(Ve=e.data.notes||[],js(),Ni(),De&&!Se.hasDirty("notes",De)){let t=De,s=await fa(t);if(t!==De)return;s?window.matchMedia("(max-width: 767px)").matches?(uo="detail",Bl(s)):Al(s,{restoring:!0}):De=null}}function Ni(){let e=document.getElementById("vs-notes-empty"),t=document.getElementById("vs-notes-split");if(!e||!t)return;let s=window.matchMedia("(max-width: 767px)").matches;Ve.length===0&&!xs?(e.style.display="flex",t.style.display="none"):(e.style.display="none",t.style.display=s?"block":"flex")}function js(){let e=document.getElementById("vs-notes-list");if(!e)return;if(Ve.length===0){xs?e.innerHTML=`
        <div class="vs-notes-no-results">No notes matching "${h(xs)}"</div>
      `:e.innerHTML="";return}let t=Ve.filter(o=>o.pinned==1),s=Ve.filter(o=>o.pinned!=1),n="";t.length>0&&!xs&&(n+='<div class="vs-notes-section-label">Pinned</div>',n+=t.map(o=>Nu(o)).join(""),s.length>0&&(n+='<div class="vs-notes-section-label vs-notes-section-label--rest">Notes</div>')),n+=s.map(o=>Nu(o)).join(""),e.innerHTML=n,e.querySelectorAll("[data-note-id]").forEach(o=>{o.addEventListener("click",()=>{let a=parseInt(o.dataset.noteId,10);Oi(a)}),o.addEventListener("contextmenu",a=>{a.preventDefault(),Qg(a,parseInt(o.dataset.noteId,10))})})}function Nu(e){let t=e.id===De,s=e.pinned==1,n=e.title||"Untitled",o=Xg(e.body),a=Ro(e.updated_at);return`
    <div class="vs-note-item ${t?"vs-note-item--active":""}"
         data-note-id="${e.id}" tabindex="0" role="button">
      <div class="vs-note-item-top">
        ${s?'<span class="vs-note-pin" title="Pinned">\u{1F4CC}</span>':""}
        <span class="vs-note-item-title">${h(n)}</span>
      </div>
      ${o?`<div class="vs-note-item-preview">${Zg(h(o))}</div>`:""}
      <div class="vs-note-item-time">${a}</div>
    </div>
  `}function Xg(e){if(!e)return"";let t=e.replace(/^#{1,3} /gm,"").replace(/\*\*(.+?)\*\*/g,"$1").replace(/\*(.+?)\*/g,"$1").replace(/`([^`]+)`/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/^[-*] /gm,"").replace(/^\d+\. /gm,"").replace(/^> /gm,"").replace(/\n/g," ").trim();return t.length>qu?t.substring(0,qu).trim()+"\u2026":t}function Zg(e){if(!xs)return e;let t=xs.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return e.replace(new RegExp(`(${t})`,"gi"),"<mark>$1</mark>")}async function Oi(e){if(e===De||await rn()===!1)return;let t=await fa(e);if(!t)return;De=e,Hs=!1,Tl="idle",document.querySelectorAll(".vs-note-item").forEach(n=>{n.classList.toggle("vs-note-item--active",parseInt(n.dataset.noteId,10)===e)}),window.matchMedia("(max-width: 767px)").matches?(uo="detail",Bl(t)):Al(t)}async function Ml(){var n;if(await rn()===!1)return;let e=De;if(De=null,Hs=!1,Tl="idle",js(),window.matchMedia("(max-width: 767px)").matches&&uo==="detail"){uo="list";let o=document.getElementById("vs-notes-mobile-detail");o&&(o.style.display="none")}else{let o=document.getElementById("vs-notes-editor-content");o&&(o.innerHTML=Il())}(n=document.querySelector(`.vs-note-item[data-note-id="${e}"]`)||document.getElementById("btn-note-new"))==null||n.focus()}function Al(e,t={}){let s=document.getElementById("vs-notes-editor-content");if(!s)return;let n=e.pinned==1;s.innerHTML=`
    <div class="vs-note-editor">
      <!-- Toolbar -->
      <div class="vs-note-toolbar">
        <div class="vs-note-toolbar-left">
          ${window.IS_DEMO?'<span class="vs-note-save-status vs-note-save-status--readonly">Read-only</span>':""}
        </div>
        <div class="vs-note-toolbar-right">
          ${window.IS_DEMO?"":`<button id="btn-note-pin" class="vs-note-toolbar-btn ${n?"vs-note-toolbar-btn--active":""}"
                  title="${n?"Unpin":"Pin"}" aria-label="${n?"Unpin note":"Pin note"}">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${n?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>
          </button>`}
          <button id="btn-note-preview" class="vs-note-toolbar-btn"
                  title="Preview Markdown (\u2318\u21E7P)" aria-label="Preview Markdown">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button id="btn-note-send-chat" class="vs-note-toolbar-btn"
                  title="Send to Chat (\u2318\u21E7C)" aria-label="Send to Chat">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
          ${window.IS_DEMO?"":`<button id="btn-note-board" class="vs-note-toolbar-btn"
                  title="Add to Board" aria-label="Add to Board">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
          </button>`}
          ${window.IS_DEMO?"":`<button id="btn-note-delete" class="vs-note-toolbar-btn vs-note-toolbar-btn--danger"
                  title="Delete note (\u2318\u232B)" aria-label="Delete note">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>`}
        </div>
      </div>

      <!-- Editor Body -->
      <div class="vs-note-editor-body">
        <input id="vs-note-title" class="vs-note-title-input" type="text" aria-label="Note title"
               value="${h(e.title)}" placeholder="Untitled"
               autocomplete="off" spellcheck="true" ${window.IS_DEMO?"readonly":""} />
        <div id="vs-note-body-wrap" class="vs-note-body-wrap">
          <textarea id="vs-note-body" class="vs-note-body-textarea" aria-label="Note body"
                    placeholder="${window.IS_DEMO?"Read-only in demo mode.":"Start writing\u2026"}" spellcheck="true" ${window.IS_DEMO?"readonly":""}>${h(e.body)}</textarea>
        </div>
      </div>
    </div>
  `,Uu(e);let o=document.getElementById("vs-note-body");o&&(pa(o),t.restoring||setTimeout(()=>{De!==e.id||!o.isConnected||(o.focus(),o.setSelectionRange(o.value.length,o.value.length))},50))}function Bl(e){let t=document.getElementById("vs-notes-mobile-detail");if(!t)return;let s=e.pinned==1;t.style.display="flex",t.innerHTML=`
    <div class="vs-note-mobile-header">
      <button id="btn-note-back" class="vs-note-mobile-back" aria-label="Back to notes">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        Notes
      </button>
      <div class="vs-note-mobile-actions">
        ${window.IS_DEMO?'<span class="vs-note-save-status vs-note-save-status--readonly">Read-only</span>':""}
        ${window.IS_DEMO?"":`<button id="btn-note-pin" class="vs-note-toolbar-btn ${s?"vs-note-toolbar-btn--active":""}" aria-label="${s?"Unpin note":"Pin note"}">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${s?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>
        </button>`}
        ${window.IS_DEMO?"":`<button id="btn-note-delete" class="vs-note-toolbar-btn vs-note-toolbar-btn--danger" aria-label="Delete note">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
        </button>`}
      </div>
    </div>
    <div class="vs-note-editor-body">
      <input id="vs-note-title" class="vs-note-title-input" type="text" aria-label="Note title"
             value="${h(e.title)}" placeholder="Untitled"
             autocomplete="off" spellcheck="true" ${window.IS_DEMO?"readonly":""} />
      <div id="vs-note-body-wrap" class="vs-note-body-wrap">
        <textarea id="vs-note-body" class="vs-note-body-textarea" aria-label="Note body"
                  placeholder="${window.IS_DEMO?"Read-only in demo mode.":"Start writing\u2026"}" spellcheck="true" ${window.IS_DEMO?"readonly":""}>${h(e.body)}</textarea>
      </div>
    </div>
  `,Uu(e);let n=document.getElementById("btn-note-back");n==null||n.addEventListener("click",Ml);let o=document.getElementById("vs-note-body");o&&(pa(o),setTimeout(()=>{De===e.id&&uo==="detail"&&o.isConnected&&o.focus()},50))}function Uu(e){let t=document.getElementById("vs-note-title"),s=document.getElementById("vs-note-body"),n=()=>{window.IS_DEMO||Se.markDraft("notes",e.id,po()),Ft&&clearTimeout(Ft),Ft=setTimeout(()=>Rl(),Ou)};t==null||t.addEventListener("input",n),s==null||s.addEventListener("input",()=>{pa(s),n()});let o=document.getElementById("btn-note-pin");o==null||o.addEventListener("click",async()=>{if(va()||ma())return;let c=e.pinned==1,{ok:d,data:u}=await Se.put(`/notes/${e.id}`,{pinned:c?0:1});if(d&&u.note){e.pinned=u.note.pinned;let p=Ve.findIndex(f=>f.id===e.id);p>=0&&(Ve[p]={...Ve[p],...u.note}),o.classList.toggle("vs-note-toolbar-btn--active",u.note.pinned==1),o.setAttribute("aria-label",u.note.pinned==1?"Unpin note":"Pin note"),o.setAttribute("title",u.note.pinned==1?"Unpin":"Pin");let m=o.querySelector("svg");m&&m.setAttribute("fill",u.note.pinned==1?"currentColor":"none"),js(),u.pin_limit&&T(u.pin_limit_message||"You can pin up to 5 notes.","info")}});let a=document.getElementById("btn-note-preview");a==null||a.addEventListener("click",Vu);let i=document.getElementById("btn-note-send-chat");i==null||i.addEventListener("click",()=>Dl());let r=document.getElementById("btn-note-board");r==null||r.addEventListener("click",()=>Wu(e));let l=document.getElementById("btn-note-delete");l==null||l.addEventListener("click",()=>Pl(e.id))}async function Rl(){if(!De||window.IS_DEMO)return!0;let e=De;if(!document.getElementById("vs-note-title"))return!1;let{title:t,body:s}=po(),{ok:n,data:o}=await Se.put(`/notes/${e}`,{title:t,body:s});if(n&&(o!=null&&o.note)){let a=Ve.findIndex(i=>i.id===e);a>=0&&(Ve[a]={...Ve[a],...o.note}),js()}return n}async function Ll(){if(va()||ma()||await rn()===!1)return;let{ok:e,data:t}=await Se.post("/notes",{title:"",body:""});e&&(t!=null&&t.note)&&(Ve.unshift(t.note),js(),Ni(),Oi(t.note.id))}async function Pl(e){if(va()||ma()||await rn()===!1)return;let{ok:t}=await Se.delete(`/notes/${e}`);if(!t){T("Could not delete note.","error");return}if(Ve=Ve.filter(n=>n.id!==e),De===e){De=null,Hs=!1,Tl="idle";let n=document.getElementById("vs-notes-editor-content");n&&(n.innerHTML=Il())}js(),Ni(),fs("Note deleted","Undo",async()=>{var o;let n=await Se.post(`/notes/${e}/restore`);n.ok&&((o=n.data)!=null&&o.note)&&(Ve.unshift(n.data.note),js(),Ni(),Oi(n.data.note.id),T("Note restored.","success"))},"info");let s=document.getElementById("vs-notes-mobile-detail");s&&(s.style.display="none")}function Vu(){let e=document.getElementById("vs-note-body-wrap"),t=document.getElementById("btn-note-preview");if(e)if(Hs){Hs=!1,e.innerHTML=`<textarea id="vs-note-body" class="vs-note-body-textarea" aria-label="Note body"
                    placeholder="Start writing\u2026" spellcheck="true">${h(ua)}</textarea>`;let s=document.getElementById("vs-note-body");s&&(pa(s),s.addEventListener("input",()=>{pa(s),window.IS_DEMO||Se.markDraft("notes",De,po()),Ft&&clearTimeout(Ft),Ft=setTimeout(()=>Rl(),Ou)}),s.focus()),t==null||t.classList.remove("vs-note-toolbar-btn--active")}else{let s=document.getElementById("vs-note-body");if(!s)return;ua=s.value,Hs=!0;let n=Yg(ua);e.innerHTML=`<div id="vs-note-preview" class="vs-note-preview">${n}</div>`,t==null||t.classList.add("vs-note-toolbar-btn--active")}}function po(){let e=document.getElementById("vs-note-title"),t=document.getElementById("vs-note-body");return{title:(e==null?void 0:e.value)??"",body:Hs?ua:(t==null?void 0:t.value)??""}}async function Dl(e){if(await rn()===!1)return;let t,s;if(e){if(e=await fa(e.id),!e)return;t=e.title||"",s=e.body||""}else({title:t,body:s}=po());let o=`Here is my note "${t||"Untitled"}":

${s}

`;window.location.hash="#/chat",setTimeout(()=>{let a=document.getElementById("prompt-input");a&&(a.value=o,a.focus(),a.style.height="auto",a.style.height=a.scrollHeight+"px")},150)}async function Wu(e){if(va()||ma()||await rn()===!1)return;let t,s,n;if(e){if(e=await fa(e.id),!e)return;t=e.title||"",s=e.body||"",n=e.id}else({title:t,body:s}=po()),n=De;let{ok:o,error:a}=await Se.post("/cards",{title:t||"Untitled",body:s,column_name:"todo",source_note_id:n});o?T("Card added to Board.","success"):T((a==null?void 0:a.message)||"Failed to add card.","error")}function Qg(e,t){var i;(i=document.getElementById("vs-note-ctx"))==null||i.remove();let s=Ve.find(r=>r.id===t);if(!s)return;let n=s.pinned==1,o=document.createElement("div");o.id="vs-note-ctx",o.className="vs-note-context-menu",o.style.left=`${e.clientX}px`,o.style.top=`${e.clientY}px`,o.innerHTML=`
    ${window.IS_DEMO?"":`<button data-action="pin" class="vs-note-ctx-item">
      ${n?"Unpin":"Pin"}
    </button>`}
    <button data-action="send" class="vs-note-ctx-item">
      Send to Chat
    </button>
    <button data-action="use" class="vs-note-ctx-item">
      Use as Prompt
    </button>
    ${window.IS_DEMO?"":`<button data-action="board" class="vs-note-ctx-item">
      Add to Board
    </button>`}
    ${window.IS_DEMO?"":`<div class="vs-note-ctx-divider"></div>
    <button data-action="delete" class="vs-note-ctx-item vs-note-ctx-item--danger">
      Delete
    </button>`}
  `,document.body.appendChild(o),requestAnimationFrame(()=>{let r=o.getBoundingClientRect();r.right>window.innerWidth&&(o.style.left=`${window.innerWidth-r.width-8}px`),r.bottom>window.innerHeight&&(o.style.top=`${window.innerHeight-r.height-8}px`)}),o.addEventListener("click",async r=>{var c;let l=(c=r.target.closest("[data-action]"))==null?void 0:c.dataset.action;if(l)switch(o.remove(),l){case"pin":{if(va()||ma())return;let d=n?0:1,{ok:u,data:p}=await Se.put(`/notes/${t}`,{pinned:d});if(u&&p.note){let m=Ve.findIndex(f=>f.id===t);m>=0&&(Ve[m]={...Ve[m],...p.note}),js(),p.pin_limit&&T(p.pin_limit_message||"You can pin up to 5 notes.","info")}break}case"send":{Dl(t!==De?s:void 0);break}case"use":{if(await rn()===!1)return;let d=t===De?null:await fa(t);if(t!==De&&!d)return;let u=t===De?po().body:d.body||"";window.location.hash="#/chat",setTimeout(()=>{let p=document.getElementById("prompt-input");p&&(p.value=u,p.focus(),p.style.height="auto",p.style.height=p.scrollHeight+"px")},150);break}case"delete":Pl(t);break;case"board":Wu(s);break}});let a=r=>{o.contains(r.target)||(o.remove(),document.removeEventListener("click",a))};setTimeout(()=>document.addEventListener("click",a),0)}function eh(){window.addEventListener("vs:business-record-reloaded",Fu);let e=document.getElementById("btn-note-new");e==null||e.addEventListener("click",Ll);let t=document.getElementById("btn-notes-first");t==null||t.addEventListener("click",Ll);let s=document.getElementById("notes-search");s==null||s.addEventListener("input",()=>{co&&clearTimeout(co),co=setTimeout(()=>{xs=s.value.trim(),zu()},Gg)});let n=document.getElementById("vs-notes-list-panel");n==null||n.addEventListener("click",o=>{o.target.closest(".vs-note-item")||o.target.closest("button")||o.target.closest("input")||o.target.closest(".vs-notes-section-label")||De&&Ml()}),document.addEventListener("keydown",Gu),th()}function Gu(e){var n,o,a;if(B.get("route")!=="notes")return;let s=navigator.platform.toUpperCase().includes("MAC")?e.metaKey:e.ctrlKey;if(s&&e.key==="n"){e.preventDefault(),Ll();return}if(s&&e.key==="Backspace"&&De){e.preventDefault(),Pl(De);return}if(s&&e.shiftKey&&e.key==="p"){e.preventDefault(),De&&Vu();return}if(s&&e.shiftKey&&(e.key==="c"||e.key==="C")){e.preventDefault();let i=Ve.find(r=>r.id===De);i&&Dl(i);return}if(e.key==="Escape"){if(document.querySelector(".vs-modal-overlay.is-visible"))return;De&&(e.preventDefault(),Ml());return}if((e.key==="ArrowUp"||e.key==="ArrowDown")&&!e.metaKey&&!e.ctrlKey){let i=(n=document.activeElement)==null?void 0:n.closest(".vs-note-item");if(!i)return;e.preventDefault();let r=[...document.querySelectorAll(".vs-note-item")],l=r.indexOf(i),c=e.key==="ArrowDown"?Math.min(l+1,r.length-1):Math.max(l-1,0);(o=r[c])==null||o.focus()}if(e.key==="Enter"){let i=(a=document.activeElement)==null?void 0:a.closest(".vs-note-item");i&&(e.preventDefault(),Oi(parseInt(i.dataset.noteId,10)))}}function th(){let e=document.getElementById("vs-notes-resize"),t=document.getElementById("vs-notes-list-panel");if(!e||!t)return;let s,n;e.addEventListener("mousedown",o=>{o.preventDefault(),s=o.clientX,n=t.offsetWidth;let a=r=>{let l=Math.max(200,Math.min(500,n+r.clientX-s));t.style.width=`${l}px`},i=()=>{document.removeEventListener("mousemove",a),document.removeEventListener("mouseup",i),localStorage.setItem(Hu,String(t.offsetWidth))};document.addEventListener("mousemove",a),document.addEventListener("mouseup",i)})}function pa(e){if(!e)return;e.style.height="auto";let t=window.innerHeight-200;e.style.height=Math.min(t,e.scrollHeight)+"px"}function Ku(){var e,t;window.removeEventListener("vs:business-record-reloaded",Fu),document.removeEventListener("keydown",Gu),Ft&&(clearTimeout(Ft),Ft=null),co&&(clearTimeout(co),co=null),xs="",Hs=!1,ua="",qi=!1,(e=window.__vsFlushCallbacks)==null||e.delete("notes"),(t=document.getElementById("vs-note-ctx"))==null||t.remove()}function Hi(e,{initialFocus:t,returnFocus:s=document.activeElement,onEscape:n}={}){let o=!0,a=m=>m&&!m.disabled&&!m.closest('[hidden], [inert], [aria-hidden="true"]')&&m.getClientRects().length>0&&getComputedStyle(m).visibility!=="hidden",i=()=>[...e.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")].filter(m=>m.tabIndex>=0&&a(m)),r=()=>{let f=[...document.querySelectorAll('[role="dialog"], .vs-modal-overlay.is-visible')].filter(a).at(-1);return!f||f===e||f.contains(e)||e.contains(f)},l=()=>{let m=typeof t=="function"?t():t;(a(m)?m:i()[0]||e).focus()},c=m=>{if(!(!o||!r())){if(m.key==="Escape"&&n)m.preventDefault(),m.stopImmediatePropagation(),n();else if(m.key==="Tab"){let f=i(),y=f[0]||e,g=f.at(-1)||e;(!e.contains(document.activeElement)||document.activeElement===e||(m.shiftKey?document.activeElement===y:document.activeElement===g))&&(m.preventDefault(),(m.shiftKey?g:y).focus())}}},d=m=>{o&&r()&&!e.contains(m.target)&&l()},u=({restoreFocus:m=!0}={})=>{if(!o)return;o=!1,document.removeEventListener("keydown",c,!0),document.removeEventListener("focusin",d,!0),p.disconnect();let f=typeof s=="function"?s():s;m&&(f!=null&&f.isConnected)&&f.focus()},p=new MutationObserver(()=>{e.isConnected||u({restoreFocus:!1})});return p.observe(document.body,{childList:!0,subtree:!0}),document.addEventListener("keydown",c,!0),document.addEventListener("focusin",d,!0),l(),u}var ji=!1,Fs=null,We=null,vo=null,ga=null,ht=null,ya=[{id:"todo",label:"To Do",dotColor:"var(--vs-text-ghost)"},{id:"in_progress",label:"In Progress",dotColor:"var(--vs-accent)"},{id:"done",label:"Done",dotColor:"var(--vs-success)"}];function mo(){var t;let e=(t=B.get("user"))==null?void 0:t.role;return e==="owner"||e==="editor"}function ql(){return ji=!1,We=null,setTimeout(()=>{rh(),Mt()},0),`
    <div class="vs-board" id="board-root">
      <div class="vs-board-header">
        <h1 class="vs-board-title">Board</h1>
        ${mo()?`
          <button id="btn-board-add" class="vs-btn vs-btn-primary vs-btn-sm">
            New Card
          </button>
        `:""}
      </div>
      <div class="vs-board-columns" id="board-columns">
        ${ya.map(t=>`
          <div class="vs-board-column" data-column="${t.id}" id="col-${t.id}">
            <div class="vs-board-column-header">
              <span class="vs-board-column-label">${t.label}</span>
              <span class="vs-board-column-count" data-count="${t.id}">0</span>
            </div>
            <div class="vs-board-column-cards" data-col-cards="${t.id}">
              <div class="vs-board-loading">Loading\u2026</div>
            </div>
          </div>
        `).join("")}
      </div>
      <div id="board-archived-link" class="vs-board-archived-link hidden"></div>
    </div>
  `}async function Mt(){var o;let{ok:e,data:t}=await Se.get("/cards");if(!e){T("Failed to load board.","error");return}let s=(t==null?void 0:t.cards)||[];if(We&&s.some(a=>a.id===We)){let a=We,i=await Se.get(`/cards/${a}`);if(i.ok&&a===We)s[s.findIndex(r=>r.id===a)]=i.data.card;else if(!i.ok){T("Could not refresh the open card. Your local text is kept.","error");return}}B.set("cards",s),B.set("cardsLoaded",!0),sh(s);let n=await Se.get("/cards/archived");if(n.ok){let a=((o=n.data)==null?void 0:o.cards)||[];ih(a.length)}}function sh(e){let t=mo();for(let s of ya){let n=e.filter(i=>i.column_name===s.id),o=document.querySelector(`[data-col-cards="${s.id}"]`),a=document.querySelector(`[data-count="${s.id}"]`);if(a&&(a.textContent=n.length),!!o){if(n.length===0){s.id==="todo"&&e.length===0?o.innerHTML=t?`<div class="vs-board-empty">
              <p style="font-size: 13px; color: var(--vs-text-ghost); margin: 0 0 12px;">Your board is empty</p>
              <p style="font-size: 12px; color: var(--vs-text-ghost); margin: 0 0 16px;">Add your first task or promote a note from the Notes section.</p>
              <button class="vs-btn vs-btn-ghost vs-btn-sm board-empty-add">Add a card</button>
            </div>`:`<div class="vs-board-empty">
              <p style="font-size: 13px; color: var(--vs-text-ghost); margin: 0;">No tasks on the board yet.</p>
            </div>`:t?o.innerHTML='<div class="vs-board-drop-zone">Drop a card here</div>':o.innerHTML="";continue}if(o.innerHTML=n.map(i=>i.id===We?Xu(i,s,t):nh(i,s,t)).join(""),We){let i=o.querySelector(`[data-card-id="${We}"].vs-board-card-expanded`);i&&t&&Zu(i,We)}}}}function nh(e,t,s){let n=e.body?`<div class="vs-board-card-body">${h(e.body.substring(0,200))}</div>`:"",o=e.linked_page?`<div class="vs-board-card-footer"><span class="vs-board-card-link" data-page="${X(e.linked_page)}"><span class="vs-board-card-link-icon">${L.link}</span>${h(np(e.linked_page))}</span></div>`:"";return`
    <div class="vs-board-card ${s?"vs-board-card-draggable":""}"
         data-card-id="${e.id}"
         data-column="${e.column_name}"
         ${s?'draggable="true"':""}>
      <div class="vs-board-card-title">
        <span class="vs-status-dot" style="background: ${t.dotColor};"></span>
        <span class="vs-board-card-title-text">${h(e.title||"Untitled")}</span>
        ${s?`
          <button class="vs-board-card-menu-btn" data-card-menu="${e.id}" title="Card actions">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
          </button>
        `:""}
      </div>
      ${n}
      ${o}
    </div>
  `}function Xu(e,t,s){let n=B.get("pages")||[];return s?`
    <div class="vs-board-card vs-board-card-expanded vs-board-card-editing"
         data-card-id="${e.id}" data-column="${e.column_name}">
      <div class="vs-board-card-expand-header">
        <input type="text"
               class="vs-board-inline-title"
               data-field="title"
               data-card-id="${e.id}"
               value="${X(e.title)}"
               placeholder="Card title" />
        <button class="vs-board-card-close-btn" data-card-close="${e.id}" title="Close (Esc)">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <textarea class="vs-board-inline-body"
                data-field="body"
                data-card-id="${e.id}"
                rows="3"
                placeholder="Add details\u2026">${h(e.body||"")}</textarea>
      <div class="vs-board-inline-row">
        <label class="vs-board-inline-label" for="board-column-${e.id}">Column</label>
        <select id="board-column-${e.id}" class="vs-board-inline-select" data-field="column" data-card-id="${e.id}">
          ${ya.map(o=>`<option value="${o.id}" ${o.id===e.column_name?"selected":""}>${o.label}</option>`).join("")}
        </select>
      </div>
      <div class="vs-board-inline-row">
        <label class="vs-board-inline-label" for="board-page-${e.id}">Linked page</label>
        <select id="board-page-${e.id}" class="vs-board-inline-select" data-field="linked_page" data-card-id="${e.id}">
          <option value="">None</option>
          ${n.map(o=>`<option value="${X(o.slug)}" ${o.slug===e.linked_page?"selected":""}>${h(o.title||o.slug)}</option>`).join("")}
        </select>
      </div>
      <div class="vs-board-card-expand-footer">
        <div class="vs-board-card-actions">
          <button class="vs-btn vs-btn-ghost vs-btn-xs" data-card-archive="${e.id}" title="Archive this card">
            ${L.archive}
            Archive
          </button>
          <button class="vs-btn vs-btn-danger vs-btn-xs" data-card-delete="${e.id}" title="Permanently delete">
            ${L.trash}
            Delete
          </button>
        </div>
        <div class="vs-board-card-meta">
          Created ${ba(e.created_at)}${e.updated_at!==e.created_at?` \xB7 Updated ${ba(e.updated_at)}`:""}
        </div>
      </div>
    </div>
  `:`
      <div class="vs-board-card vs-board-card-expanded"
           data-card-id="${e.id}" data-column="${e.column_name}">
        <div class="vs-board-card-expand-header">
          <div class="vs-board-card-title">
            <span class="vs-status-dot" style="background: ${t.dotColor};"></span>
            <span class="vs-board-card-title-text">${h(e.title||"Untitled")}</span>
          </div>
          <button class="vs-board-card-close-btn" data-card-close="${e.id}" title="Close">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        ${e.body?`<div class="vs-board-card-body-full">${h(e.body)}</div>`:'<div class="vs-board-card-body-empty">No description.</div>'}
        ${e.linked_page?`
          <div class="vs-board-card-footer">
            <span class="vs-board-card-link" data-page="${X(e.linked_page)}"><span class="vs-board-card-link-icon">${L.link}</span>${h(np(e.linked_page))}</span>
          </div>
        `:""}
        <div class="vs-board-card-meta">
          Created ${ba(e.created_at)}${e.updated_at!==e.created_at?` \xB7 Updated ${ba(e.updated_at)}`:""}
        </div>
      </div>
    `}function Zu(e,t){let s=e.querySelector('[data-field="title"]'),n=e.querySelector('[data-field="body"]'),o=e.querySelector('[data-field="column"]'),a=e.querySelector('[data-field="linked_page"]');s==null||s.addEventListener("input",()=>{Yu(t,{title:s.value.trim()})}),n==null||n.addEventListener("input",()=>{Ju(n),Yu(t,{body:n.value})}),o==null||o.addEventListener("change",async()=>{if(window.IS_DEMO){return}let i=o.value;if(await ws()===!1)return;let{ok:r}=await Se.put(`/cards/${t}/move`,{column_name:i,position:0});r?(We=null,await Mt()):void 0}),a==null||a.addEventListener("change",async()=>{if(window.IS_DEMO){return}let{ok:i}=await Se.put(`/cards/${t}`,{linked_page:a.value||null});}),n&&Ju(n)}function Yu(e,t){window.IS_DEMO||Se.markDraft("cards",e,t),ht&&ht.cardId===e?Object.assign(ht.fields,t):ht={cardId:e,fields:{...t}},clearTimeout(vo),vo=setTimeout(()=>ws(),600)}async function ws(){if(clearTimeout(vo),vo=null,ga&&await ga,!ht)return!Se.hasDirty("cards");let{cardId:e,fields:t}=ht;if(ht=null,window.IS_DEMO)return!0;let s=Se.put(`/cards/${e}`,t).then(n=>{if(!n.ok){let o=(ht==null?void 0:ht.cardId)===e?ht.fields:{};ht={cardId:e,fields:{...t,...o}}}return n.ok,n});return ga=s,await s,ga===s&&(ga=null),!Se.hasDirty("cards")}function Ju(e){e.style.height="auto",e.style.height=Math.max(60,e.scrollHeight)+"px"}async function oh(e){if(We&&We!==e&&await Fi()===!1)return;let{ok:t,data:s}=await Se.get(`/cards/${e}`);if(!t||!(s!=null&&s.card)){T("Card not found.","error");return}We=e;let n=s.card,o=ya.find(c=>c.id===n.column_name)||ya[0],a=mo(),i=document.querySelector(`[data-card-id="${e}"]`);if(!i)return;let r=Xu(n,o,a);i.outerHTML=r;let l=document.querySelector(`[data-card-id="${e}"]`);l&&a&&(Zu(l,e),setTimeout(()=>{var c;return(c=l.querySelector(".vs-board-inline-title"))==null?void 0:c.focus()},50)),l==null||l.scrollIntoView({behavior:"smooth",block:"nearest"})}async function Fi(){return We?await ws()===!1?!1:(We=null,await Mt(),!0):!0}async function Qu(e){var s;if(e.detail.kind!=="cards")return;let{id:t}=e.detail;(ht==null?void 0:ht.cardId)===t&&(clearTimeout(vo),vo=null,ht=null),await Mt(),(s=document.querySelector(`[data-card-id="${t}"] [data-field="body"]`))==null||s.focus()}function ah(e,t){ha();let s=document.createElement("div");s.className="vs-board-card-dropdown",s.id="vs-board-card-dropdown",s.innerHTML=`
    <button class="vs-board-card-dropdown-item" data-action="archive" data-id="${e}">
      ${L.archive}
      Archive
    </button>
    <div class="vs-board-card-dropdown-divider"></div>
    <button class="vs-board-card-dropdown-item vs-board-card-dropdown-danger" data-action="delete" data-id="${e}">
      ${L.trash}
      Delete
    </button>
  `;let n=t.getBoundingClientRect();s.style.position="fixed",s.style.top=`${n.bottom+4}px`,s.style.right=`${window.innerWidth-n.right}px`,s.style.zIndex="1000",document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-visible"));let o=i=>{!s.contains(i.target)&&i.target!==t&&(ha(),document.removeEventListener("click",o))};setTimeout(()=>document.addEventListener("click",o),10);let a=i=>{i.key==="Escape"&&(ha(),document.removeEventListener("keydown",a))};document.addEventListener("keydown",a),s.addEventListener("click",async i=>{let r=i.target.closest("[data-action]");if(!r)return;let l=r.dataset.action,c=parseInt(r.dataset.id,10);if(ha(),l==="archive"){if(window.IS_DEMO){T("Demo mode \u2014 this action is disabled.","warning");return}if(await ws()===!1)return;let{ok:d}=await Se.post(`/cards/${c}/archive`);d&&(We===c&&(We=null),fs("Card archived.","Undo",async()=>{await Se.post(`/cards/${c}/restore`),await Mt()}),await Mt())}else if(l==="delete"){if(window.IS_DEMO){T("Demo mode \u2014 this action is disabled.","warning");return}if(!await Ie({title:"Delete Card",description:"Permanently delete this card? This cannot be undone.",confirmLabel:"Delete",danger:!0})||await ws()===!1)return;let{ok:u}=await Se.delete(`/cards/${c}`);u&&(We===c&&(We=null),T("Card deleted.","success"),await Mt())}})}function ha(){let e=document.getElementById("vs-board-card-dropdown");e&&e.remove()}function ih(e){let t=document.getElementById("board-archived-link");if(t){if(e===0){t.classList.add("hidden");return}t.classList.remove("hidden"),t.innerHTML=`<button class="vs-board-show-archived">${L.archive||""} Archived (${e})</button>`}}function rh(){var s,n;if(ji)return;ji=!0,window.addEventListener("vs:business-record-reloaded",Qu);let e=mo();(s=document.getElementById("btn-board-add"))==null||s.addEventListener("click",sp);let t=document.getElementById("board-columns");t&&(t.addEventListener("click",lh),e&&ph(t)),(n=document.getElementById("board-archived-link"))==null||n.addEventListener("click",o=>{o.target.closest(".vs-board-show-archived")&&vh()}),document.addEventListener("keydown",ep),document.addEventListener("mousedown",tp),uh(),window.__vsFlushCallbacks||(window.__vsFlushCallbacks=new Map),window.__vsFlushCallbacks.set("board",()=>ws())}function lh(e){let t=e.target;if(t.closest(".board-empty-add")){sp();return}let s=t.closest("[data-card-menu]");if(s){e.stopPropagation();let l=parseInt(s.dataset.cardMenu,10);ah(l,s);return}if(t.closest("[data-card-close]")){e.stopPropagation(),Fi();return}let o=t.closest("[data-card-archive]");if(o){e.stopPropagation(),dh(parseInt(o.dataset.cardArchive,10));return}let a=t.closest("[data-card-delete]");if(a){e.stopPropagation(),ch(parseInt(a.dataset.cardDelete,10));return}let i=t.closest(".vs-board-card-link");if(i){e.stopPropagation();let l=i.dataset.page;l&&mh(l);return}if(t.closest("input, textarea, select, button"))return;let r=t.closest(".vs-board-card");if(r&&!r.classList.contains("vs-board-card-expanded")){let l=parseInt(r.dataset.cardId,10);oh(l);return}}function ep(e){if(e.key==="Escape"&&We){if(document.querySelector(".vs-modal-overlay"))return;e.preventDefault(),Fi()}}function tp(e){if(!We)return;let t=e.target,s=document.querySelector(".vs-board-card-expanded");s&&s.contains(t)||t.closest(".vs-modal-overlay")||t.closest(".vs-board-card-dropdown")||Fi()}async function dh(e){if(window.IS_DEMO){T("Demo mode \u2014 this action is disabled.","warning");return}if(await ws()===!1)return;let{ok:t}=await Se.post(`/cards/${e}/archive`);t&&(We=null,fs("Card archived.","Undo",async()=>{await Se.post(`/cards/${e}/restore`),await Mt()}),await Mt())}async function ch(e){if(window.IS_DEMO){T("Demo mode \u2014 this action is disabled.","warning");return}if(!await Ie({title:"Delete Card",description:"Permanently delete this card? This cannot be undone.",confirmLabel:"Delete",danger:!0})||await ws()===!1)return;let{ok:s}=await Se.delete(`/cards/${e}`);s&&(We=null,T("Card deleted.","success"),await Mt())}function sp(){var i,r,l;let e=document.getElementById("vs-board-create-overlay");e&&e.remove();let t=B.get("pages")||[],s=document.createElement("div");s.id="vs-board-create-overlay",s.className="vs-modal-overlay",s.innerHTML=`
    <div class="vs-modal" role="dialog" aria-modal="true" aria-labelledby="card-new-heading" tabindex="-1" style="max-width: 440px;">
      <div class="vs-modal-header">
        <h2 class="vs-modal-title" id="card-new-heading">New Card</h2>
      </div>
      <div class="vs-modal-body">
        <div class="flex flex-col gap-4">
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1" for="card-new-title">Title</label>
            <input type="text" id="card-new-title" class="vs-input w-full" placeholder="What needs doing?" autofocus />
          </div>
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1" for="card-new-column">Column</label>
            <select id="card-new-column" class="vs-input w-full">
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1" for="card-new-page">Link a page <span class="text-vs-text-ghost">(optional)</span></label>
            <select id="card-new-page" class="vs-input w-full">
              <option value="">None</option>
              ${t.map(c=>`<option value="${X(c.slug)}">${h(c.title||c.slug)}</option>`).join("")}
            </select>
          </div>
          <div id="card-create-error" class="hidden text-sm" role="alert" style="color: var(--vs-error);"></div>
        </div>
      </div>
      <div class="vs-modal-footer">
        <button id="btn-card-cancel" class="vs-btn vs-btn-secondary vs-btn-sm">Cancel</button>
        <button id="btn-card-create" class="vs-btn vs-btn-primary vs-btn-sm">Create</button>
      </div>
    </div>
  `,document.body.appendChild(s);let n=!1;requestAnimationFrame(()=>{n||s.classList.add("is-visible")});let o=()=>{n||(n=!0,a(),s.inert=!0,s.setAttribute("aria-hidden","true"),Be(s))},a=Hi(s.querySelector(".vs-modal"),{initialFocus:()=>s.querySelector("#card-new-title"),returnFocus:()=>document.getElementById("btn-board-add"),onEscape:o});Re(s,o),(i=document.getElementById("btn-card-cancel"))==null||i.addEventListener("click",o),(r=document.getElementById("card-new-title"))==null||r.addEventListener("keydown",c=>{var d;c.key==="Enter"&&((d=document.getElementById("btn-card-create"))==null||d.click())}),(l=document.getElementById("btn-card-create"))==null||l.addEventListener("click",async()=>{var g,b,v,w;let c=(b=(g=document.getElementById("card-new-title"))==null?void 0:g.value)==null?void 0:b.trim(),d=(v=document.getElementById("card-new-column"))==null?void 0:v.value,u=((w=document.getElementById("card-new-page"))==null?void 0:w.value)||null,p=document.getElementById("card-create-error"),m=document.getElementById("btn-card-create");if(!c){p&&(p.textContent="Please enter a card title.",p.classList.remove("hidden"));return}if(m.disabled=!0,m.textContent="Creating\u2026",window.IS_DEMO){o(),T("Demo mode \u2014 this action is disabled.","warning");return}let{ok:f,error:y}=await Se.post("/cards",{title:c,column_name:d,linked_page:u});f?(o(),T("Card created.","success"),await Mt()):(m.disabled=!1,m.textContent="Create",p&&(p.textContent=(y==null?void 0:y.message)||"Failed to create card.",p.classList.remove("hidden")))})}async function uh(){if((B.get("pages")||[]).length>0)return;let{ok:t,data:s}=await Se.get("/pages");t&&Array.isArray(s==null?void 0:s.pages)&&B.set("pages",s.pages)}function ph(e){e.addEventListener("dragstart",t=>{let s=t.target.closest(".vs-board-card");!s||s.classList.contains("vs-board-card-expanded")||(Fs={cardId:parseInt(s.dataset.cardId,10),sourceColumn:s.dataset.column},s.classList.add("vs-board-card-dragging"),t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",s.dataset.cardId))}),e.addEventListener("dragend",t=>{let s=t.target.closest(".vs-board-card");s&&s.classList.remove("vs-board-card-dragging"),Fs=null,e.querySelectorAll(".vs-board-drop-indicator").forEach(n=>n.remove())}),e.addEventListener("dragover",t=>{t.preventDefault(),t.dataTransfer.dropEffect="move";let s=t.target.closest("[data-col-cards]");if(!s)return;e.querySelectorAll(".vs-board-drop-indicator").forEach(r=>r.remove());let n=[...s.querySelectorAll(".vs-board-card:not(.vs-board-card-dragging)")],o=t.clientY,a=null;for(let r of n){let l=r.getBoundingClientRect();if(o<l.top+l.height/2){a=r;break}}let i=document.createElement("div");i.className="vs-board-drop-indicator",a?s.insertBefore(i,a):s.appendChild(i)}),e.addEventListener("drop",async t=>{if(t.preventDefault(),!Fs)return;let s=t.target.closest("[data-col-cards]");if(!s)return;let n=s.dataset.colCards,a=(B.get("cards")||[]).filter(p=>p.column_name===n&&p.id!==Fs.cardId).sort((p,m)=>p.position-m.position),i=[...s.querySelectorAll(".vs-board-card:not(.vs-board-card-dragging)")].map(p=>({id:parseInt(p.dataset.cardId,10),rect:p.getBoundingClientRect()})),r=t.clientY,l=i.length;for(let p=0;p<i.length;p++)if(r<i[p].rect.top+i[p].rect.height/2){l=p;break}let c;if(a.length===0||l===0?c=0:l>=a.length?c=a[a.length-1].position+1e3:c=Math.floor((a[l-1].position+a[l].position)/2),e.querySelectorAll(".vs-board-drop-indicator").forEach(p=>p.remove()),window.IS_DEMO){await Mt(),Fs=null;return}let d=Fs.cardId;if(await ws()===!1){Fs=null;return}let{ok:u}=await Se.put(`/cards/${d}/move`,{column_name:n,position:c});u?await Mt():T("Failed to move card.","error"),Fs=null})}async function vh(){var r;let{ok:e,data:t}=await Se.get("/cards/archived");if(!e){T("Failed to load archived cards.","error");return}let s=(t==null?void 0:t.cards)||[],n=mo(),o=document.getElementById("vs-board-archived-overlay");o&&o.remove();let a=document.createElement("div");a.id="vs-board-archived-overlay",a.className="vs-modal-overlay",a.innerHTML=`
    <div class="vs-modal" style="max-width: 520px;">
      <div class="vs-modal-header">
        <h2 class="vs-modal-title">Archived Cards</h2>
      </div>
      <div class="vs-modal-body" style="max-height: 60vh; overflow-y: auto;">
        ${s.length===0?'<p style="font-size: 13px; color: var(--vs-text-ghost);">No archived cards.</p>':s.map(l=>`
            <div class="vs-board-archived-item" data-card-id="${l.id}">
              <div style="flex: 1; min-width: 0;">
                <div style="font-size: 13px; font-weight: 550; color: var(--vs-text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${h(l.title||"Untitled")}</div>
                <div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 2px;">Archived ${ba(l.updated_at)}</div>
              </div>
              ${n?`
                <div class="flex gap-2">
                  <button class="vs-btn vs-btn-ghost vs-btn-xs archived-restore-btn" data-id="${l.id}">Restore</button>
                  <button class="vs-btn vs-btn-ghost vs-btn-xs archived-delete-btn" data-id="${l.id}" style="color: var(--vs-error);">Delete</button>
                </div>
              `:""}
            </div>
          `).join("")}
      </div>
      <div class="vs-modal-footer">
        <button id="btn-archived-close" class="vs-btn vs-btn-secondary vs-btn-sm">Close</button>
      </div>
    </div>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-visible"));let i=()=>Be(a);if(Re(a,i),(r=document.getElementById("btn-archived-close"))==null||r.addEventListener("click",i),n){let l=a.querySelector(".vs-modal");l==null||l.addEventListener("click",async c=>{let d=c.target.closest(".archived-restore-btn");if(d){let p=d.dataset.id,{ok:m}=await Se.post(`/cards/${p}/restore`);m&&(T("Card restored.","success"),i(),await Mt());return}let u=c.target.closest(".archived-delete-btn");if(u){let p=u.dataset.id;if(!await Ie({title:"Delete Permanently",description:"This card will be permanently deleted. This cannot be undone.",confirmLabel:"Delete",danger:!0}))return;let{ok:f}=await Se.delete(`/cards/${p}`);f&&(T("Card deleted.","success"),i(),await Mt())}})}}function mh(e){if(mo())B.set("activePageScope",e),window.location.hash="#/chat";else{let s=window.location.origin,n=e==="index"?"/":`/${e}`;window.open(`${s}${n}`,"_blank")}}function ba(e){return e?new Date(e).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):""}function np(e){if(!e)return"";if(e==="index"||e==="index.php")return"Home";let s=(B.get("pages")||[]).find(a=>a.slug===e);return s!=null&&s.title?s.title:e.replace(/\.(php|html)$/i,"").split("/").pop().split("-").filter(Boolean).map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join(" ")||e}async function op(){if(await ws()===!1)return!1;Fs=null,We=null,ht=null,ji=!1,ha(),document.removeEventListener("keydown",ep),document.removeEventListener("mousedown",tp),window.removeEventListener("vs:business-record-reloaded",Qu),window.__vsFlushCallbacks&&window.__vsFlushCallbacks.delete("board")}function xa(e=[],t=[]){var s,n,o,a;try{let i=JSON.parse(sessionStorage.getItem("vs-editor-state")||"null");if(i){let r=l=>{var c;return((c=e.find(d=>d.oldFilePath===l))==null?void 0:c.newFilePath)||l};i.openTabs=[...new Set((i.openTabs||[]).map(r).filter(l=>!t.includes(l)))],i.activeTab=r(i.activeTab),i.openTabs.includes(i.activeTab)||(i.activeTab=i.openTabs[0]||null),sessionStorage.setItem("vs-editor-state",JSON.stringify(i))}}catch{}for(let i of e)(n=(s=window.__vsEditorPage)==null?void 0:s.reconcileMove)==null||n.call(s,i.oldFilePath,i.newFilePath);for(let i of t)(a=(o=window.__vsEditorPage)==null?void 0:o.reconcileDelete)==null||a.call(o,i)}async function ap(e,{read:t=o=>W.get(o,{silent:!0}),pause:s=()=>new Promise(o=>setTimeout(o,1e3)),attempts:n=15}={}){var a;let o={};for(let i=0;i<n;i++){let r=await t("/site-control/plans/"+encodeURIComponent(e));if(r.ok&&r.data){if(o=r.data,["applied","failed","ready","unknown"].includes(o.status))return o}else if(["forbidden","not_found","unauthorized"].includes((a=r.error)==null?void 0:a.code))break;i+1<n&&await s()}return{...o,status:"unknown"}}var wa="vs-sc-pending-mutation";function Nn(){try{let e=JSON.parse(sessionStorage.getItem(wa)||"null");return e&&/^[a-f0-9]{32}$/.test(e.id)?e:null}catch{return null}}function fh(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("")}function gh(e){if(typeof e=="string")try{e=JSON.parse(e)}catch{return null}return(e==null?void 0:e.ok)===!0?{ok:!0,data:e.data||e}:(e==null?void 0:e.ok)===!1?{ok:!1,error:e.error||{message:"The mutation failed."}}:null}async function ip(e,t,s={}){if(Nn())return Nl(s);let n={id:(s.createId||fh)(),kind:"shared",route:e,body:t};try{sessionStorage.setItem(wa,JSON.stringify(n))}catch{return{ok:!1,error:{code:"recovery_unavailable",message:"Your browser could not save the recovery identifier. Enable session storage, then try again."}}}return rp(n,s)}async function rp(e,t={}){var n,o,a,i;let s=await(t.operation||we)(e.route,e.body);return s.ok||["invalid_schema","invalid_path","content_conflict","idempotency_conflict","permission_denied","review_expired"].includes((n=s.error)==null?void 0:n.code)||["succeeded","failed_restored","expired","cancelled"].includes((a=(o=s.data)==null?void 0:o.operation)==null?void 0:a.status)?(sessionStorage.removeItem(wa),s):{...s,ok:!1,error:{...s.error,outcome_unknown:!0,message:((i=s.error)==null?void 0:i.message)||"This operation is still retained. Retry to read or continue the same request."}}}async function Nl({read:e=o=>W.get(o,{silent:!0}),pause:t=()=>new Promise(o=>setTimeout(o,1e3)),attempts:s=15,operation:n=we}={}){var r,l,c;let o=Nn();if(!o)return{ok:!1,error:{code:"no_pending_mutation",message:"No Site mutation needs recovery."}};if(o.kind==="shared")return rp(o,{operation:n});let a={};for(let d=0;d<s;d++){let u=await e("/site-control/mutations/"+o.id);if(u.ok&&u.data&&(a=u.data,["complete","applied","failed"].includes(a.status))){let p=gh(a.response)||{ok:!1,error:{code:"mutation_failed",message:"The mutation failed. Review the restoration details before continuing."}};return p.ok||(p.error={...p.error,restored:p.error.restored??a.restored??null,snapshotId:p.error.snapshotId||a.snapshotId||null}),(r=p.error)!=null&&r.recovery_resolved&&p.error.recovery_note&&(p.error.message=p.error.recovery_note),sessionStorage.removeItem(wa),(c=(l=globalThis.window)==null?void 0:l.__vsSetGlobalStatus)==null||c.call(l,p.ok?"saved":"error"),p}d+1<s&&await t()}let i={...o,snapshotId:a.snapshotId||o.snapshotId||null};try{sessionStorage.setItem(wa,JSON.stringify(i))}catch{}return{ok:!1,error:{code:"mutation_unconfirmed",message:"The server has not confirmed this change. Check the result before editing or retrying.",outcome_unknown:!0,mutation_id:o.id,snapshotId:i.snapshotId,restored:null}}}var hh=[{selector:".vs-site-tree-select[data-select-page]",attribute:"data-select-page"},{selector:".vs-site-card-body[data-select-page]",attribute:"data-select-page"},{selector:".vs-impact-item[data-node-id]",attribute:"data-node-id"},{selector:".vs-impact-ref-item[data-node-id]",attribute:"data-node-id"}];function lp(e,t){if(!t||!e.contains(t))return null;for(let s of hh){if(!t.matches(s.selector))continue;let n=t.getAttribute(s.attribute),o=[...e.querySelectorAll(s.selector)].filter(a=>a.getAttribute(s.attribute)===n);return{...s,value:n,index:o.indexOf(t)}}return null}function dp(e,t){var n;if(!t)return;(n=[...e.querySelectorAll(t.selector)].filter(o=>o.getAttribute(t.attribute)===t.value)[t.index])==null||n.focus({preventScroll:!0})}var ue=null;function cp(e){ue=e}var ve=null;function ks(e){ve=e}var up=null;function zs(e){up=e}var ln="";function Hl(e){ln=e}var Us=null;function dn(e){Us=e}var ka=null;function zi(e){ka=e}var jl=!1;function pp(e){jl=e}var rs=null;function cn(e){rs=e}var bh=null;function un(e){bh=e}var pn="";function Vs(e){pn=e}var Fl=!1;function Ui(e){Fl=e}var et="idle";function qe(e){et=e}var vn=null;function Ct(e){vn=e}var pt=null;function Xt(e){pt=e}var yh=null;function vp(e){yh=e}var On=!1;function mp(e){On=e}var At;function zl(e){At=e}var $s=null;function $a(e){$s=e}var Ea=!1;function fp(e){Ea=e}var ls=null;function gp(e){ls=e}var zt=null;function hp(e){zt=e}var bp=!1;function yp(e){bp=e}var fo=null;function Ul(e){fo=e}var Vi=!1;function xp(e){Vi=e}var Wi=!1;function wp(e){Wi=e}var Gi=!1;function Ki(e){Gi=e}function ds(){On=!1,At=void 0,$s=null,Ea=!1,ls=null,zt=null,bp=!1,fo=null,Vi=!1,Wi=!1,Gi=!1}var mn=!1;function kp(e){mn=e}var Yi="";function $p(e){Yi=e}var Ws="idle";function Ji(e){Ws=e}var Hn=null;function Vl(e){Hn=e}var Sa=null;function Ep(e){Sa=e}function Es(){mn=!1,Yi="",Ws="idle",Hn=null,Sa=null}var fn=!1;function Sp(e){fn=e}var _t="idle";function cs(e){_t=e}var jn=null;function Wl(e){jn=e}var Ca=null;function Cp(e){Ca=e}function us(){fn=!1,_t="idle",jn=null,Ca=null}var Ol="vs-site-selected-node";function go(e){try{e?sessionStorage.setItem(Ol,e):sessionStorage.removeItem(Ol)}catch{}}function _p(){try{return sessionStorage.getItem(Ol)||null}catch{return null}}var Bt=new Set,Lp="vs-site-card-prefs",xh={"direct-includes":"open","transitive-includes":"closed","links-to":"closed","linked-from":"open","blast-radius":"closed"};function wh(){try{let e=sessionStorage.getItem(Lp);if(e)return new Map(Object.entries(JSON.parse(e)))}catch{}return new Map}var Xi=wh();function Tp(){try{sessionStorage.setItem(Lp,JSON.stringify(Object.fromEntries(Xi)))}catch{}}function Gl(e){let t=Xi.get(e);return t?t==="closed":(xh[e]||"closed")==="closed"}var bt=new Map,Ip="vs-site-sidebar-widths",Mp="vs-site-section-state",kh=["partial","route","asset","token"],Ap=[{key:"page",label:"Pages",icon:"fileText"},{key:"partial",label:"Partials",icon:"fileCode"},{key:"route",label:"Routes",icon:"globe"},{key:"asset",label:"Assets",icon:"image"},{key:"token",label:"Tokens",icon:"palette"}];function $h(){try{let e=sessionStorage.getItem(Mp);if(e)return new Set(JSON.parse(e))}catch{}return new Set(kh)}function Bp(){try{sessionStorage.setItem(Mp,JSON.stringify([...gn]))}catch{}}var gn=$h();function Rp(){try{return JSON.parse(sessionStorage.getItem(Ip))||{}}catch{return{}}}function Kl(e,t){let s=Rp();s[e]=t;try{sessionStorage.setItem(Ip,JSON.stringify(s))}catch{}}function Yl(e){let t=Rp();return t[e]?` style="width: ${t[e]}px;"`:""}function Pp(e){let t=new Map,s=e.edges||[];for(let a of e.nodes||[])t.set(a.id,a);let n=new Map,o=new Map;for(let a of s)n.has(a.source)||n.set(a.source,[]),n.get(a.source).push(a),o.has(a.target)||o.set(a.target,[]),o.get(a.target).push(a);return{nodes:t,edges:s,summary:e.summary||{},warnings:e.warnings||[],builtAt:e.built_at||null,buildTimeMs:e.build_time_ms||0,edgesBySource:n,edgesByTarget:o}}function hn(){var o,a,i,r,l,c,d;if(!ue)return[];let e=[];for(let[,u]of ue.nodes)u.type==="page"&&e.push(u);let t=new Map;for(let u of e)t.set(u.id,{id:u.id,label:u.label||u.id.replace("page:",""),slug:((o=u.meta)==null?void 0:o.slug)||"",level:((a=u.meta)==null?void 0:a.level)||1,childCount:((i=u.meta)==null?void 0:i.childCount)||0,parentPageId:((r=u.meta)==null?void 0:r.parentPageId)||null,hierarchySource:((l=u.meta)==null?void 0:l.hierarchySource)||null,isHomepage:((c=u.meta)==null?void 0:c.isHomepage)||!1,navOrder:((d=u.meta)==null?void 0:d.navOrder)||0,children:[]});let s=[];for(let[,u]of t)u.parentPageId&&t.has(u.parentPageId)?t.get(u.parentPageId).children.push(u):s.push(u);let n=(u,p)=>u.isHomepage!==p.isHomepage?u.isHomepage?-1:1:u.navOrder!==p.navOrder?u.navOrder-p.navOrder:u.label.localeCompare(p.label);s.sort(n);for(let[,u]of t)u.children.length>0&&u.children.sort(n);return s}function Fn(e){let s=(ue.edgesByTarget.get(e)||[]).find(n=>n.type==="serves");return s?s.source:null}function Ut(e){let t=ue.nodes.get(e);return t?t.label||t.id:e}function Zt(e){let t=ue.nodes.get(e);return t?t.type:"unknown"}function Zi(){return ve?up:null}function Dp(e){return`
    <div class="vs-sc-left-inner">
      <div class="vs-sc-filter">
        <input type="text" id="vs-sc-search" class="vs-input vs-input-sm"
               placeholder="Filter\u2026" autocomplete="off" value="${h(ln)}" />
      </div>
      <div class="vs-sc-left-scroll" id="vs-sc-left-scroll">
        ${Eh(e)}
        ${Sh()}
      </div>
    </div>
  `}function Eh(e){let t=gn.has("page-tree"),s=0;if(ue)for(let[,n]of ue.nodes)n.type==="page"&&s++;return`
    <div class="vs-sc-nav-section ${t?"is-collapsed":""}">
      <button class="vs-sc-nav-section-header" data-nav-section="page-tree">
        <span class="vs-sc-nav-section-chevron">${L.chevronDown}</span>
        <span class="vs-sc-nav-section-label">Pages</span>
        <span class="vs-sc-nav-section-count">${s}</span>
      </button>
      <div class="vs-sc-nav-section-body">
        ${qp(e,0)}
      </div>
    </div>
  `}function qp(e,t){if(!e||e.length===0)return"";let s=ln.toLowerCase(),n="",o=2;for(let a of e){if(s&&!ho(a,s))continue;let i=Zi()===a.id,r=Bt.has(a.id),l=a.children.length>0,c=Math.min(t,o),d=t>o,u=c*20;n+=`
      <div class="vs-site-tree-group ${l&&r?"is-collapsed":""}"
           data-tree-group="${h(a.id)}">
        <div class="vs-site-tree-item ${i?"is-selected":""}"
             style="padding-left: ${12+u}px"
             data-page-id="${h(a.id)}">
          ${l?`
            <button class="vs-site-tree-toggle"
                    data-toggle-page="${h(a.id)}"
                    aria-label="${r?"Expand":"Collapse"} ${h(a.label)}"
                    aria-expanded="${!r}">
              ${L.chevronDown}
            </button>
          `:'<span class="vs-site-tree-toggle-spacer"></span>'}
          <button type="button" class="vs-site-tree-select"
                  data-select-page="${h(a.id)}"
                  aria-label="Inspect ${h(a.label)}"
                  aria-pressed="${ve===a.id}">
            ${a.isHomepage?'<span class="vs-site-tree-star">\u2605</span>':""}
            <span class="vs-site-tree-label">${h(a.label)}</span>
            ${a.hierarchySource==="inferred"?'<span class="vs-site-tree-inferred" title="Inferred from URL structure \u2014 not explicitly authored">\u2071</span>':""}
            ${d?'<span class="vs-site-tree-overdepth" title="Deeper than 3 levels, shown at Level 3">\u207A</span>':""}
            ${l?`<span class="vs-site-tree-badge">${a.childCount}</span>`:""}
          </button>
        </div>
        ${l?`
          <div class="vs-site-tree-children">
            ${qp(a.children,t+1)}
          </div>
        `:""}
      </div>
    `}return n}function Sh(){if(!ue)return"";let e=ln.toLowerCase(),t=new Map,s=Ap.filter(o=>o.key!=="page");for(let o of s)t.set(o.key,[]);for(let[,o]of ue.nodes){let a=t.get(o.type);a&&a.push(o)}let n="";for(let o of s){let a=t.get(o.key)||[],i=e?a.filter(c=>{let d=(c.label||"").toLowerCase(),u=c.id.toLowerCase();return d.includes(e)||u.includes(e)}):a;i.sort((c,d)=>(c.label||c.id).localeCompare(d.label||d.id));let r=gn.has(o.key),l=e?`${i.length}/${a.length}`:`${a.length}`;n+=`
      <div class="vs-sc-nav-section ${r?"is-collapsed":""}">
        <button class="vs-sc-nav-section-header" data-nav-section="${o.key}">
          <span class="vs-sc-nav-section-chevron">${L.chevronDown}</span>
          <span class="vs-sc-nav-section-label">${o.label}</span>
          <span class="vs-sc-nav-section-count">${l}</span>
        </button>
        <div class="vs-sc-nav-section-body">
          ${i.length===0?'<div class="vs-sc-nav-item-empty">No matches</div>':i.map(c=>_h(c,o)).join("")}
        </div>
      </div>
    `}return n}function Ch(e){let t=(e.split(".").pop()||"").toLowerCase();return{css:"paintbrush",scss:"paintbrush",less:"paintbrush",js:"fileCode",ts:"fileCode",mjs:"fileCode",json:"fileJson",jpg:"image",jpeg:"image",png:"image",gif:"image",webp:"image",avif:"image",ico:"image",svg:"penTool",mp4:"film",webm:"film",mov:"film",mp3:"music",wav:"music",ogg:"music",woff:"type",woff2:"type",ttf:"type",otf:"type",eot:"type",pdf:"filePdf"}[t]||"image"}function _h(e,t){var c,d,u;let s=ve===e.id,n=h(e.label||e.id),o=((c=e.meta)==null?void 0:c.isShared)===!0,a=((d=e.meta)==null?void 0:d.isHomepage)===!0,i="";a&&(i+='<span class="vs-impact-badge vs-impact-badge-star">\u2605</span>'),o&&(i+='<span class="vs-impact-badge vs-impact-badge-shared">shared</span>');let r="";if(t.key==="token"&&((u=e.meta)!=null&&u.value)){let p=e.meta.value;/^(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\()/.test(p)&&(r=`<span class="vs-impact-swatch" style="background:${h(p)}"></span>`)}let l=t.icon;return t.key==="asset"?l=Ch(e.id):t.key==="partial"&&(l="puzzle"),`
    <button type="button" class="vs-impact-item ${s?"is-selected":""}" data-node-id="${h(e.id)}"
            aria-label="Inspect ${h(e.type)} ${n}" aria-pressed="${s}">
      <span class="vs-impact-item-icon">${L[l]||L[t.icon]||""}</span>
      <span class="vs-impact-item-label">${n}</span>
      ${r}
      ${i}
    </button>
  `}function ho(e,t){return e.label.toLowerCase().includes(t)||e.slug.toLowerCase().includes(t)?!0:e.children.some(s=>ho(s,t))}function Np(e){var a,i;if(!ve||ve!==e)return"";let t=(a=ue)==null?void 0:a.nodes.get(e),s=((i=t==null?void 0:t.meta)==null?void 0:i.isHomepage)||!1,n=s?'<button class="vs-sc-action-drop-item vs-sc-action-danger is-disabled" disabled title="The homepage cannot be deleted">Delete</button>':'<button class="vs-sc-action-drop-item vs-sc-action-danger" data-action="delete">Delete</button>',o=s?'<button class="vs-sc-action-drop-item is-disabled" disabled title="The homepage cannot be moved">Move</button>':'<button class="vs-sc-action-drop-item" data-action="reorder">Move</button>';return`
    <div class="vs-sc-action-bar" data-for-node="${h(e)}">
      <button class="vs-sc-action vs-sc-action-primary" data-action="rename" title="Rename this page"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg> Rename</button>
      <div class="vs-sc-action-overflow">
        <button class="vs-sc-action" data-action="overflow" title="More actions">\u22EF More</button>
        <div class="vs-sc-action-dropdown">
          <button class="vs-sc-action-drop-item" data-action="open-in-editor">Open in Editor</button>
          <button class="vs-sc-action-drop-item" data-action="open-in-chat">Open in Chat</button>
          <div class="vs-sc-action-drop-divider"></div>
          <button class="vs-sc-action-drop-item" data-action="change-url">Change URL</button>
          ${o}
          ${n}
        </div>
      </div>
    </div>
  `}function bo(e){let t=document.getElementById("vs-site-diagram");if(!t||!e||e.length===0)return;let s=t.querySelector(".vs-sc-connectors");s&&s.remove();let n=[],o=$=>{for(let x of $)if(x.children.length>0&&!Bt.has(x.id)){for(let E of x.children)n.push({parentId:x.id,childId:E.id});o(x.children)}},a=ln.toLowerCase(),i=$=>{if(!a)return $;let x=[];for(let E of $)if(ho(E,a)){let S=i(E.children);x.push({...E,children:S})}return x},r=i(e),l=r.find($=>$.isHomepage),c=r.filter($=>!$.isHomepage);if(l)for(let $ of c)n.push({parentId:l.id,childId:$.id});if(o(r),n.length===0)return;let d=t.getBoundingClientRect(),u=t.scrollLeft,p=t.scrollTop,m=[];for(let{parentId:$,childId:x}of n){let E=t.querySelector(`.vs-site-card[data-page-id="${CSS.escape($)}"]`),S=t.querySelector(`.vs-site-card[data-page-id="${CSS.escape(x)}"]`);if(!E||!S)continue;let _=E.getBoundingClientRect(),q=S.getBoundingClientRect(),G=_.left-d.left+u+_.width/2,H=_.top-d.top+p+_.height,Y=q.left-d.left+u+q.width/2,K=q.top-d.top+p,J=H+(K-H)/2,I=`M ${G} ${H} V ${J} H ${Y} V ${K}`,C=ve&&($===ve||x===ve);m.push({d:I,isActive:C})}if(m.length===0)return;let f=t.scrollWidth,y=t.scrollHeight,g=document.createElementNS("http://www.w3.org/2000/svg","svg");g.setAttribute("class","vs-sc-connectors"),g.setAttribute("width",f),g.setAttribute("height",y),g.setAttribute("viewBox",`0 0 ${f} ${y}`),g.setAttribute("aria-hidden","true");let b=document.createElementNS("http://www.w3.org/2000/svg","g");b.setAttribute("class","vs-sc-hierarchy-rails");let v=m.filter($=>!$.isActive),w=m.filter($=>$.isActive);for(let{d:$}of v){let x=document.createElementNS("http://www.w3.org/2000/svg","path");x.setAttribute("d",$),b.appendChild(x)}for(let{d:$}of w){let x=document.createElementNS("http://www.w3.org/2000/svg","path");x.setAttribute("d",$),x.classList.add("active"),b.appendChild(x)}g.appendChild(b);let k=document.createElementNS("http://www.w3.org/2000/svg","g");k.setAttribute("class","vs-sc-impact-overlays"),g.appendChild(k),t.appendChild(g)}function Op(e){if(!e||e.length===0)return'<div class="vs-site-diagram-empty">No pages found</div>';let t=ln.toLowerCase(),s=d=>{if(!t)return d;let u=[];for(let p of d)if(ho(p,t)){let m=s(p.children);u.push({...p,children:m})}return u},n=d=>{let u=[];for(let p of d.children)u.push(p),p.children.length>0&&!Bt.has(p.id)&&u.push(...o(p));return u},o=d=>{let u=[];for(let p of d.children)u.push(p),p.children.length>0&&!Bt.has(p.id)&&u.push(...o(p));return u},a=s(e),i=a.find(d=>d.isHomepage),r=a.filter(d=>!d.isHomepage),l=d=>{if(d.children.length===0||Bt.has(d.id))return"";let u=t?d.children.filter(m=>ho(m,t)):d.children;if(u.length===0)return"";let p=`<div class="vs-site-tier-group" data-parent-id="${h(d.id)}">`;p+=`<div class="vs-site-tier-group-label"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>${h(d.label)}</div>`,p+='<div class="vs-site-tier-group-cards">';for(let m of u)if(p+=Qi(m),m.children.length>0&&!Bt.has(m.id)){let f=n(m),y=t?f.filter(g=>g.label.toLowerCase().includes(t)||g.slug.toLowerCase().includes(t)):f;if(y.length>0){p+='<div class="vs-site-tier-l3-inline">';for(let g of y)p+=Qi(g);p+="</div>"}}return p+="</div></div>",p},c='<div class="vs-site-tiers">';if(i&&(c+=`
      <div class="vs-site-tier vs-site-tier-home">
        ${Qi(i)}
      </div>
    `),r.length>0||i&&i.children.length>0&&!Bt.has(i.id)){if(c+='<div class="vs-site-tier vs-site-tier-l1">',i&&i.children.length>0&&!Bt.has(i.id)){let d=l(i);d&&(c+=`<div class="vs-site-tier-column">${d}</div>`)}for(let d of r)c+='<div class="vs-site-tier-column">',c+=Qi(d),c+=l(d),c+="</div>";c+="</div>"}return c+="</div>",c}function Qi(e){let t=Zi()===e.id,s=e.hierarchySource==="inferred",n=Fn(e.id),o="";if(n){let i=ue.nodes.get(n);i&&(o=i.label||i.id.replace("route:",""))}else e.isHomepage?o="/ \xB7 Homepage":e.slug&&(o="/"+e.slug);return`
    <div class="${["vs-site-card",e.isHomepage?"is-homepage":"",t?"is-selected":"",s?"is-inferred":""].filter(Boolean).join(" ")}"
         data-page-id="${h(e.id)}"
         title="${h(o||e.label)}">
      <button type="button" class="vs-site-card-body"
              data-select-page="${h(e.id)}"
              aria-label="Inspect ${h(e.label)}${o?", "+h(o):""}"
              aria-pressed="${ve===e.id}">
        <span class="vs-site-card-title">
          ${e.isHomepage?'<span class="vs-site-card-star">\u2605</span>':""}
          <span class="vs-site-card-label">${h(e.label)}</span>
        </span>
        ${o?`<span class="vs-site-card-route">${h(o)}</span>`:""}
      </button>
      ${e.childCount>0?`<span class="vs-site-card-count">${e.childCount}</span>`:""}
      ${Np(e.id)}
    </div>
  `}var Te="idle";function tt(e){Te=e,tr()}function Un(){return["running","applying","recovering"].includes(Te)}var zn="";function er(e){zn=e,tr()}var bn=[];function Gs(e){bn.push(e)}function Xl(){bn=[]}var Ne=null;function Qt(e){Ne=e,tr()}var Ye=null;function yt(e){Ye=e,tr()}var Jl="vs-sc-reviewed-plan";function tr(){try{if(!(Ne!=null&&Ne.plan_id)){sessionStorage.removeItem(Jl);return}sessionStorage.setItem(Jl,JSON.stringify({state:Te,plan:Ne,result:Ye,prompt:zn}))}catch{}}var Hp;try{let e=JSON.parse(sessionStorage.getItem(Jl)||"null");(Hp=e==null?void 0:e.plan)!=null&&Hp.plan_id&&(Ne=e.plan,Ye=e.result||null,zn=e.prompt||"",Te=["applying","recovering"].includes(e.state)?"recovering":e.state)}catch{}var jp="vs-sc-console-height",Fp="vs-sc-console-collapsed";function Lh(){try{let e=sessionStorage.getItem(jp);return e?parseInt(e,10):null}catch{return null}}function zp(e){try{sessionStorage.setItem(jp,String(e))}catch{}}function Zl(){try{return sessionStorage.getItem(Fp)==="1"}catch{return!1}}function Up(e){try{sessionStorage.setItem(Fp,e?"1":"0")}catch{}}function Vp(){let e=Zl(),t=Lh();return`
    <div class="vs-sc-console ${e?"is-collapsed":""}"
         id="vs-sc-console"
         style="height: ${e?36:t||220}px;">
      <div class="vs-sc-console-resize" id="vs-sc-console-resize">
        <div class="vs-sc-console-resize-grip"></div>
      </div>
      <div class="vs-sc-console-header" id="vs-sc-console-header">
        <button class="vs-sc-console-toggle" id="vs-sc-console-toggle"
                title="${e?"Expand console":"Collapse console"}">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="${e?"6 9 12 15 18 9":"18 15 12 9 6 15"}"/>
          </svg>
        </button>
        <span class="vs-sc-console-title">Orchestration</span>
        ${Te!=="idle"?`
          <span class="vs-sc-console-status is-${Te}">
            ${Mh(Te)}
          </span>
        `:""}
        ${bn.length>0?`
          <button class="vs-sc-console-clear" id="vs-sc-console-clear" title="Clear log" ${Un()?"disabled":""}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        `:""}
      </div>
      ${e?"":`
        <div class="vs-sc-console-body">
          <div class="vs-sc-console-log" id="vs-sc-console-log">
            ${Th()}
          </div>
          <div class="vs-sc-console-composer" id="vs-sc-console-composer">
            ${Ih()}
          </div>
        </div>
      `}
    </div>
  `}function Th(){return bn.length===0?`
      <div class="vs-sc-console-empty">
        <span class="vs-sc-console-empty-text">
          Describe a change. Review the affected files and edits before applying them to preview.
        </span>
      </div>
    `:bn.map(e=>{if(e.phase){let n=Rh(e.phase),o=Ph(e.status),a=e.file?`<span class="vs-sc-log-file">${h(e.file)}</span> `:"",i=e.ms!=null?`<span class="vs-sc-log-meta">${e.ms}ms</span>`:e.bytes!=null?`<span class="vs-sc-log-meta">${e.bytes}b</span>`:"";return`
        <div class="vs-sc-log-entry vs-sc-log-phase ${o}">
          <span class="vs-sc-log-icon">${n}</span>
          <span class="vs-sc-log-phase-name">${e.phase}</span>
          ${a}<span class="vs-sc-log-text">${h(e.message||"")}</span>
          ${i}
        </div>
      `}let t=Bh(e.type),s=Ah(e.type);return`
      <div class="vs-sc-log-entry ${t}">
        <span class="vs-sc-log-icon">${s}</span>
        <span class="vs-sc-log-text">${h(e.message)}</span>
      </div>
    `}).join("")}function Ih(){let e=Un();return`
    <div class="vs-sc-composer-wrap">
      <textarea
        id="vs-sc-composer-input"
        class="vs-sc-composer-input"
        placeholder="${h(e?"Orchestrating\u2026":"Describe a change across your site\u2026")}"
        autocomplete="off"
        spellcheck="false"
        rows="1"
        ${e?"disabled":""}
      >${h(zn)}</textarea>
      <div class="vs-sc-composer-actions">
        <span class="vs-sc-composer-hint">
          ${e?"":"<kbd>Enter</kbd> to run \xB7 <kbd>Shift+Enter</kbd> for newline"}
        </span>
        <button
          id="vs-sc-composer-submit"
          class="vs-sc-composer-submit"
          title="Run"
          ${e||!zn.trim()?"disabled":""}
        >
          ${e?'<span class="vs-sc-command-spinner"></span>':'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>'}
        </button>
      </div>
    </div>
  `}function Mh(e){switch(e){case"running":return"Analyzing\u2026";case"plan":return"Plan Ready";case"plan_failed":return"Plan Failed";case"applying":return"Applying\u2026";case"recovering":return"Checking result\u2026";case"applied":return"Applied";case"apply_failed":return"Apply Failed";case"complete":return"Done";default:return""}}function Ah(e){switch(e){case"running":return"\u25CF";case"done":return"\u2713";case"error":return"\u2717";case"skipped":return"\u2298";case"info":return"\u2192";case"plan":return"\u25C6";default:return"\xB7"}}function Bh(e){switch(e){case"running":return"is-running";case"done":return"is-done";case"error":return"is-error";case"skipped":return"is-skipped";case"plan":return"is-plan";default:return""}}function Rh(e){return{start:"\u25B6",snapshot:"\u25CE",read:"\u2193",anchor:"\u2693",patch:"\u270E",lint:"\u2318",verify:"\u2714",reject:"\u2298",rollback:"\u21BA",done:"\u2713",failed:"\u2717",abort:"\u2298"}[e]||"\xB7"}function Ph(e){return{ok:"is-ok",failed:"is-failed",error:"is-failed",skip:"is-skip",refused:"is-refused",start:"is-info",partial:"is-warning"}[e]||""}function Gp(){if(Te!=="idle")return`
      <div class="vs-sc-right-inner">
        <div class="vs-sc-right-header">
          <span class="vs-sc-right-title">Review</span>
          <span class="vs-sc-right-mode-badge is-${Te}">
            ${Te==="running"?"Analyzing":Te==="plan"?"Plan Ready":Te==="plan_failed"?"Plan Failed":Te==="applying"?"Applying":Te==="recovering"?"Checking result":Te==="applied"?"Applied":Te==="apply_failed"?"Apply Failed":Te==="complete"?"Complete":Te}
          </span>
        </div>
        <div class="vs-sc-right-body" id="vs-sc-right-body">
          ${Wp()}
          ${Dh()}
        </div>
      </div>
    `;let t=ve&&ue&&ue.nodes.get(ve),s=t?ue.nodes.get(ve):null;return`
    <div class="vs-sc-right-inner ${t?"":"vs-sc-idle"}">
      <div class="vs-sc-right-header">
        ${t?`
          <span class="vs-sc-right-title">${h(s.label||ve)}</span>
          <button class="vs-impact-close-btn" data-action="close-inspect" title="Close" aria-label="Close inspect panel">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        `:`
          <span class="vs-sc-right-title vs-sc-right-title-idle">Site Control</span>
        `}
      </div>
      <div class="vs-sc-right-body" id="vs-sc-right-body">
        ${Wp()}
        ${t?Ql():qh()}
      </div>
    </div>
  `}function Wp(){var t;let e=((t=ue)==null?void 0:t.warnings)||[];return e.length?`<div class="vs-sc-review-section">
    <h4 class="vs-sc-review-heading">References need review</h4>
    <p class="vs-sc-review-plan-summary">Counts cover indexed references. Dynamic PHP links and includes, or relative links in shared partials, may require manual review.</p>
    ${e.slice(0,10).map(s=>`<p class="vs-sc-review-plan-summary">${h(s.file||"")}${s.line?":"+h(String(s.line)):""}: ${h(s.message||s.reason||"Reference could not be resolved.")}</p>`).join("")}
    ${e.length>10?`<p class="vs-sc-review-plan-summary">${e.length-10} more items require review.</p>`:""}
  </div>`:""}function Dh(){var e,t,s,n,o,a,i,r,l,c,d,u,p,m,f,y,g,b,v,w,k;if(Te==="plan"&&Ne){let $=Ne.files||[],x=Ne.affected_pages||[],E=Ne.skipped||[],S=Ne.intent||null,_=Ne.edits||[],q=Ne.risk_level||"medium",G=Ne.plan_summary||"",H=_.filter(I=>I.anchored!==!1),Y=_.filter(I=>I.anchored===!1),K=H.length>0,J=K&&_.every(I=>I.anchored===!0)&&!!Ne.plan_id;return`
      <div class="vs-sc-orch-review">
        ${S?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Intent</h4>
            <div class="vs-sc-review-intent">
              <span class="vs-impact-type-badge vs-impact-type-${S.category||"content"}">${h(S.category||"content")}</span>
              <span class="vs-sc-review-scope">${h(S.scope||"site-wide")}</span>
            </div>
            <p class="vs-sc-review-summary">${h(S.summary||"")}</p>
            ${S.keywords&&S.keywords.length>0?`
              <div class="vs-sc-review-keywords">
                ${S.keywords.map(I=>`<span class="vs-sc-review-keyword">${h(I)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `:""}
        ${K?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">
              Edit Plan
              <span class="vs-sc-review-count">${H.length}</span>
              <span class="vs-sc-review-risk is-${q}">${q}</span>
            </h4>
            ${G?`<p class="vs-sc-review-plan-summary">${h(G)}</p>`:""}
            ${H.map((I,C)=>`
              <div class="vs-sc-review-edit">
                <div class="vs-sc-review-edit-header">
                  <span class="vs-sc-review-edit-num">${C+1}</span>
                  <span class="vs-sc-review-edit-strategy">${h(I.strategy||"edit")}</span>
                  <button type="button" class="vs-sc-review-file-path" data-orch-open-file="${h(I.file||"")}" title="Open in Editor">${h(I.file||"")}</button>
                </div>
                <p class="vs-sc-review-edit-desc">${h(I.description||"")}</p>
                ${I.before_snippet||I.after_snippet?`
                  <div class="vs-sc-review-diff">
                    ${I.before_snippet?`<div class="vs-sc-review-diff-before"><span class="vs-sc-diff-label">\u2212</span><code>${h(I.before_snippet)}</code></div>`:""}
                    ${I.after_snippet?`<div class="vs-sc-review-diff-after"><span class="vs-sc-diff-label">+</span><code>${h(I.after_snippet)}</code></div>`:""}
                  </div>
                `:""}
                ${I.verification?`<p class="vs-sc-review-edit-verify">Check after apply: ${h(I.verification)}</p>`:""}
              </div>
            `).join("")}
          </div>
        `:`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Candidate Files <span class="vs-sc-review-count">${$.length}</span></h4>
            ${$.length===0?'<p class="vs-sc-review-empty">No files affected</p>':$.map(I=>`
                <div class="vs-sc-review-file">
                  <div class="vs-sc-review-file-header">
                    <span class="vs-impact-type-badge vs-impact-type-${I.type||"page"}">${h(I.type||"file")}</span>
                    <span class="vs-sc-review-file-path">${h(I.path)}</span>
                  </div>
                  ${I.reason?`<span class="vs-sc-review-file-reason">${h(I.reason)}</span>`:""}
                </div>
              `).join("")}
          </div>
        `}
        ${Y.length>0?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Unverified Edits <span class="vs-sc-review-count">${Y.length}</span></h4>
            <p class="vs-sc-review-plan-summary">The whole plan is blocked until every edit can be verified. Describe the change again to build a new plan.</p>
            ${Y.map(I=>`
              <div class="vs-sc-review-issue">
                <span class="vs-sc-review-file-path">${h(I.file||"")}</span>
                <span class="vs-sc-review-skip-reason">${h(I.anchor_issue||"Not anchored to source")}</span>
              </div>
            `).join("")}
          </div>
        `:""}
        ${x.length>0?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Affected Pages <span class="vs-sc-review-count">${x.length}</span></h4>
            <div class="vs-sc-review-pages">
              ${x.map(I=>`
                <div class="vs-sc-review-page">
                  <span class="vs-sc-review-page-label">${h(I.label)}</span>
                  ${I.slug?`<span class="vs-sc-review-page-slug">${h(I.slug)}</span>`:""}
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
        ${E.length>0?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Skipped</h4>
            ${E.map(I=>`
              <div class="vs-sc-review-skip">
                <span class="vs-sc-review-file-path">${h(I.path)}</span>
                <span class="vs-sc-review-skip-reason">${h(I.reason)}</span>
              </div>
            `).join("")}
          </div>
        `:""}
        <div class="vs-sc-review-actions">
          <p class="vs-sc-review-plan-summary">Apply updates preview files. Publish is a separate step. Shared assets, including styles, can also affect the published site.</p>
          ${J?'<button class="vs-sc-review-approve" id="vs-sc-orch-apply">Approve &amp; Apply</button>':""}
          <button class="vs-sc-review-cancel" id="vs-sc-orch-dismiss">Dismiss</button>
        </div>
      </div>
    `}if(Te==="plan_failed"){let $=((e=Ne)==null?void 0:e.files)||[],x=((t=Ne)==null?void 0:t.affected_pages)||[],E=((s=Ne)==null?void 0:s.edits)||[],S=((n=Ye)==null?void 0:n.summary)||((o=Ne)==null?void 0:o.plan_summary)||"",_=E.filter(q=>!q.anchored);return`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-section">
          <h4 class="vs-sc-review-heading">Plan Not Ready</h4>
          <p class="vs-sc-review-plan-summary">${h(S||"The edit plan could not be verified against the source files.")}</p>
          ${_.length>0?`
            <div class="vs-sc-review-issues">
              ${_.map(q=>`
                <div class="vs-sc-review-issue">
                  <span class="vs-sc-review-file-path">${h(q.file||"")}</span>
                  <span class="vs-sc-review-skip-reason">${h(q.anchor_issue||"before_snippet not found in source")}</span>
                </div>
              `).join("")}
            </div>
          `:""}
        </div>
        <div class="vs-sc-review-section">
          <h4 class="vs-sc-review-heading">Discovered Files <span class="vs-sc-review-count">${$.length}</span></h4>
          ${$.map(q=>`
            <div class="vs-sc-review-file">
              <div class="vs-sc-review-file-header">
                <span class="vs-impact-type-badge vs-impact-type-${q.type||"page"}">${h(q.type||"file")}</span>
                <span class="vs-sc-review-file-path">${h(q.path)}</span>
              </div>
            </div>
          `).join("")}
        </div>
        ${x.length>0?`
          <div class="vs-sc-review-section">
            <h4 class="vs-sc-review-heading">Affected Pages <span class="vs-sc-review-count">${x.length}</span></h4>
            <div class="vs-sc-review-pages">
              ${x.map(q=>`
                <div class="vs-sc-review-page">
                  <span class="vs-sc-review-page-label">${h(q.label)}</span>
                  ${q.slug?`<span class="vs-sc-review-page-slug">${h(q.slug)}</span>`:""}
                </div>
              `).join("")}
            </div>
          </div>
        `:""}
        <div class="vs-sc-review-actions">
          <button class="vs-sc-review-cancel" id="vs-sc-orch-dismiss">Dismiss</button>
        </div>
      </div>
    `}if(Te==="applying"||Te==="recovering")return`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-waiting">
          <div class="vs-sc-command-spinner"></div>
          <p class="vs-sc-review-waiting-text">${Te==="recovering"?"Checking the server result\u2026":"Applying edits\u2026"}</p>
          <p class="vs-sc-review-waiting-hint">${Te==="recovering"?"The request may still be running. This check does not apply the plan again.":"Each file is read, anchored, patched, and verified."}</p>
        </div>
      </div>
    `;if(Te==="applied"){let $=(a=Ye)==null?void 0:a.filesChanged,x=((i=Ye)==null?void 0:i.verification)||[],E=(r=Ye)==null?void 0:r.duration_ms,S=x.length>0,_=0,q=0;x.forEach(H=>{H.checks.forEach(Y=>{_++,Y.passed&&q++})});let G=x.map(H=>{let Y=H.checks.map(K=>{let J=K.passed?"\u2714":"\u2717";return`<div class="vs-sc-verify-check ${K.passed?"is-passed":"is-failed"}">
          <span class="vs-sc-verify-icon">${J}</span>
          <span class="vs-sc-verify-name">${h(K.check)}</span>
          <span class="vs-sc-verify-detail">${h(K.detail)}</span>
        </div>`}).join("");return`<div class="vs-sc-verify-file">
        <div class="vs-sc-verify-file-name">${h(H.file)}</div>
        ${Y}
      </div>`}).join("");return`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-section">
          <h4 class="vs-sc-review-heading">${S?"Verification Report":"Site Result"}</h4>
          <p class="vs-sc-review-plan-summary">Preview updated. Publish pages separately. Shared assets may already affect the published site.</p>
          ${(l=Ye)!=null&&l.summary?`<p class="vs-sc-review-plan-summary">${h(Ye.summary)}</p>`:""}
          <div class="vs-sc-verify-summary">
            ${Number.isFinite($)?`<span class="vs-sc-verify-stat">${$} file(s) patched</span>`:""}
            ${S?`<span class="vs-sc-verify-stat">${q}/${_} checks passed</span>`:""}
            ${E?`<span class="vs-sc-verify-stat">${E}ms</span>`:""}
          </div>
          ${G}
        </div>
        <div class="vs-sc-review-actions">
          <button class="vs-sc-review-cancel" id="vs-sc-orch-dismiss">Done</button>
        </div>
      </div>
    `}if(Te==="apply_failed"){let $=((c=Ye)==null?void 0:c.summary)||"Patch execution failed.",x=(d=Ye)==null?void 0:d.rollback_clean,E=((u=Ye)==null?void 0:u.recovery_resolved)===!0,S=x!==!0&&x!==!1,_=((p=Ye)==null?void 0:p.remaining_changed_files)||((m=Ye)==null?void 0:m.changed_files)||[],q=(f=Ye)==null?void 0:f.recovery_snapshot_id,G=((y=Ye)==null?void 0:y.verification)||[],H=(g=Ye)==null?void 0:g.duration_ms,Y=E?`Recovery completed from snapshot #${h(String(Ye.recovery_resolved_by_snapshot))}. The original change was not retried.`:x===!0?"The attempted changes were restored and verified.":x===!1?"Some changes remain. Review the files below before continuing.":"The result is unconfirmed. Files may have changed. Check the server result before retrying or editing these files.",K=E||x===!0?"is-clean":"is-dirty",J=G.map(I=>{let C=I.checks.map(j=>{let R=j.passed?"\u2714":"\u2717";return`<div class="vs-sc-verify-check ${j.passed?"is-passed":"is-failed"}">
          <span class="vs-sc-verify-icon">${R}</span>
          <span class="vs-sc-verify-name">${h(j.check)}</span>
          <span class="vs-sc-verify-detail">${h(j.detail)}</span>
        </div>`}).join("");return`<div class="vs-sc-verify-file">
        <div class="vs-sc-verify-file-name">${h(I.file)}</div>
        ${C}
      </div>`}).join("");return`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-section">
          <h4 class="vs-sc-review-heading">${S?"Apply Result Unconfirmed":"Apply Failed"}</h4>
          <p class="vs-sc-review-plan-summary">${h($)}</p>
          <div class="vs-sc-verify-rollback ${K}">
            <span class="vs-sc-verify-icon">${E||x===!0?"\u21BA":"\u26A0"}</span>
            ${Y}
          </div>
          ${_.length?`<p class="vs-sc-review-plan-summary">${E?"Files reported by the failed attempt":"Files requiring review"}: ${_.map(I=>h(I)).join(", ")}</p>`:""}
          ${q&&!E?`<p class="vs-sc-review-plan-summary">Snapshots are in Designs \u2192 History. Restore snapshot #${h(String(q))} if recovery is needed. Snapshot restore replaces preview files and shared assets.</p>`:""}
          ${H?`<p class="vs-sc-verify-timing">${H}ms elapsed</p>`:""}
          ${J}
        </div>
        <div class="vs-sc-review-actions">
          ${((b=Ne)!=null&&b.plan_id||(v=Ye)!=null&&v.mutation_id)&&S?'<button class="vs-sc-review-approve" id="vs-sc-orch-check">Check result</button>':""}
          ${(w=Ye)!=null&&w.mutation_id&&S?"":'<button class="vs-sc-review-cancel" id="vs-sc-orch-dismiss">Dismiss</button>'}
        </div>
      </div>
    `}return Te==="running"?`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-waiting">
          <div class="vs-sc-command-spinner"></div>
          <p class="vs-sc-review-waiting-text">Discovering affected files\u2026</p>
          <p class="vs-sc-review-waiting-hint">The results will appear here once analysis is complete.</p>
        </div>
      </div>
    `:Te==="complete"?`
      <div class="vs-sc-orch-review">
        <div class="vs-sc-review-section">
          <h4 class="vs-sc-review-heading">Results</h4>
          <p class="vs-sc-review-summary">${h(((k=Ye)==null?void 0:k.summary)||"No edits were proposed.")}</p>
        </div>
        <div class="vs-sc-review-actions">
          <button class="vs-sc-review-cancel" id="vs-sc-orch-dismiss">Done</button>
        </div>
      </div>
    `:'<div class="vs-sc-orch-review"><p class="vs-sc-review-empty">No active orchestration.</p></div>'}function qh(){return ue?`
    <div class="vs-sc-summary-empty">
      <div class="vs-empty-state vs-empty-state--panel">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">
            ${L.box}
          </div>
          <p class="vs-empty-state-title">Select a page</p>
        </div>
      </div>
    </div>
  `:yo()}function yo(){return`
    <div class="vs-sc-summary-empty">
      <div class="vs-empty-state vs-empty-state--panel">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">
            ${L.box}
          </div>
          <p class="vs-empty-state-title">Select a page</p>
        </div>
      </div>
    </div>
  `}function Ql(){var r,l;if(fn)return Jh();if(mn)return Yh();if(On)return Vh();if(rs)return Oh();let e=(r=ue)==null?void 0:r.nodes.get(ve);if(!e)return yo();let t="";if(e.type==="page"){let c=Fn(e.id);if(c){let d=ue.nodes.get(c);t=d?d.label||c:""}}else e.type==="route"?t=e.label||e.id:t=e.id;let s="";(l=e.meta)!=null&&l.isShared&&(s+='<span class="vs-impact-header-badge vs-impact-header-shared">Shared</span>');let n=bt.get(e.id);n!=null&&n.is_global&&(s+='<span class="vs-impact-header-badge vs-impact-header-global">Global</span>');let o=[];zh(e,o),Uh(e.id,o);let a=o.filter(c=>!c.collapsed).map(c=>c.html),i=o.filter(c=>c.collapsed).map(c=>c.html);return`
    <div class="vs-impact-detail-content">
      <div class="vs-impact-detail-header">
        ${t?`<p class="vs-impact-detail-subtitle">${h(t)}</p>`:""}
        ${s?`<div class="vs-impact-detail-badges">${s}</div>`:""}
      </div>
      ${a.join("")}
      ${i.join("")}
    </div>
  `}function Kp(e,t){var a;if(yn())return;let s=(a=ue)==null?void 0:a.nodes.get(e);if(!s)return;Es(),ds(),us(),Te!=="idle"&&(tt("idle"),yt(null),Qt(null));let n=e;if(s.type==="page"&&(n=Fn(e),!n)||s.type!=="page"&&s.type!=="route")return;cn(n),un(e),Vs(""),Ui(!0),qe("idle"),Ct(null),Xt(null);let o=ue.edgesByTarget.get(n)||[];for(let i of o)if(i.type==="links_to"){let r=ue.nodes.get(i.source);(r==null?void 0:r.type)==="partial"&&!bt.has(i.source)&&Nh(i.source,t)}}function Ks(){yn()||(cn(null),un(null),Vs(""),qe("idle"),Ct(null),Xt(null))}function Yp(e){var s;if(yn())return;let t=(s=ue)==null?void 0:s.nodes.get(e);!t||t.type!=="page"||(Es(),Ks(),us(),Te!=="idle"&&(tt("idle"),yt(null),Qt(null)),ds(),mp(!0),Ki(!0),qe("idle"),Ct(null),Xt(null))}function La(){yn()||(ds(),qe("idle"),Ct(null),Xt(null))}function Jp(e){var s;if(yn())return;let t=(s=ue)==null?void 0:s.nodes.get(e);!t||t.type!=="page"||(Ks(),ds(),us(),Te!=="idle"&&(tt("idle"),yt(null),Qt(null)),Es(),kp(!0),$p(t.label||""))}function xo(){yn()||Es()}function Xp(e){var s,n;if(yn())return;let t=(s=ue)==null?void 0:s.nodes.get(e);!t||t.type!=="page"||(n=t.meta)!=null&&n.isHomepage||(Ks(),ds(),Es(),Te!=="idle"&&(tt("idle"),yt(null),Qt(null)),us(),Sp(!0))}function sr(){yn()||us()}function yn(){return Un()||et==="applying"||Ws==="applying"||_t==="applying"}function nr(e){if(!e||typeof e!="object")return"";let t=e.recovery_resolved?`Recovery completed from snapshot #${h(String(e.recovery_resolved_by_snapshot))}. The original change was not retried.`:e.restored===!0?"The attempted changes were restored and verified.":e.restored===!1?"Restoration is incomplete. Review your files before continuing.":e.code==="network_error"?"The result is unconfirmed. Reload Site and inspect your files before retrying.":"",s=e.snapshotId&&!e.recovery_resolved?` Snapshots are in Designs \u2192 History. Recovery snapshot: #${h(String(e.snapshotId))}. Snapshot restore replaces preview files and shared assets.`:"";return t||s?`<p class="vs-sc-form-result-detail">${t}${s}</p>`:""}async function Nh(e,t){if(bt.has(e))return;let{ok:s,data:n}=await W.get("/site-graph/blast-radius?node="+encodeURIComponent(e));s&&n&&!bt.has(e)&&(bt.set(e,n),t&&t())}function Oh(){var u;let e=(u=ue)==null?void 0:u.nodes.get(rs);if(!e)return Ks(),ve?Ql():yo();let t=e.label||e.id,s=t==="/"||e.id==="route:/";if(et==="success"&&pt)return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Change URL</h3>
        <div class="vs-sc-form-result is-success">
          <div class="vs-sc-form-result-icon">${L.check}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">URL updated</p>
            <p class="vs-sc-form-result-detail">${h(pt.oldPath)} \u2192 ${h(pt.newPath)}</p>
            ${pt.referenceCount>0?`<p class="vs-sc-form-result-detail">${pt.referenceCount} reference${pt.referenceCount!==1?"s":""} updated across ${(pt.updatedFiles||[]).length} file${(pt.updatedFiles||[]).length!==1?"s":""}</p>`:""}
            ${pt.snapshotId?'<p class="vs-sc-form-result-detail">Safety snapshot created</p>':""}
          </div>
        </div>
      </div>
    `;if(et==="error"&&vn)return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Change URL</h3>
        <div class="vs-sc-form-result is-error">
          <div class="vs-sc-form-result-icon">${L.alertTriangle||"\u26A0"}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">Rename failed</p>
            <p class="vs-sc-form-result-detail">${h(vn.message||"Unknown error")}</p>
            ${nr(vn)}
          </div>
        </div>
        <div class="vs-sc-form-actions">
          <button class="vs-sc-form-cancel" data-action="close-proposal">Dismiss</button>
        </div>
      </div>
    `;if(et==="applying")return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Change URL</h3>
        <div class="vs-sc-form-loading">
          <div class="vs-sc-move-loading-spinner"></div>
          <span>Applying\u2026</span>
        </div>
      </div>
    `;let n=ed(pn,t),a=(ue.edgesByTarget.get(rs)||[]).filter(p=>p.type==="links_to"),i=new Set(a.map(p=>p.source)),r="";s?r=`
      <div class="vs-sc-form-actions">
        <div class="vs-sc-form-hint">Homepage URL cannot be renamed.</div>
      </div>
    `:et==="armed"?r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn is-armed" data-action="apply-proposal-confirm">
          Confirm
        </button>
      </div>
    `:n.valid?r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn" data-action="apply-proposal-arm">Apply</button>
        <button class="vs-sc-form-cancel" data-action="close-proposal">Cancel</button>
      </div>
    `:r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-cancel" data-action="close-proposal">Cancel</button>
      </div>
    `;let l=et==="armed"?"disabled":"",c="";n.message&&(c=`<div class="vs-sc-form-hint ${n.valid?"is-valid":"is-error"}">${h(n.message)}</div>`);let d="";if(!s&&a.length>0){let p=a.length,m=i.size;d=`
      <div class="vs-sc-delete-section">
        <div class="vs-sc-delete-section-header">
          <span class="vs-sc-form-label" title="Links to this URL in other files will be automatically updated">References updated</span>
          <span class="vs-sc-delete-section-count">${p} across ${m} file${m!==1?"s":""}</span>
        </div>
        ${Hh(a,n)}
      </div>
    `}else!s&&a.length===0&&pn&&(d='<div class="vs-sc-form-hint">No references to update.</div>');return`
    <div class="vs-sc-form">
      <h3 class="vs-sc-form-section">Change URL</h3>
      <p class="vs-sc-form-context">Current path: <strong>${h(t)}</strong></p>
      <div class="vs-sc-form-field">
        <label class="vs-sc-form-label" for="vs-proposal-url">New URL path</label>
        <input
          type="text"
          id="vs-proposal-url"
          class="vs-sc-form-input"
          placeholder="${h(t)}"
          autocomplete="off"
          spellcheck="false"
          value="${h(pn)}"
          ${l}
        />
        ${c}
      </div>
      ${d}
      ${r}
    </div>
  `}function ed(e,t){if(!e||!e.trim())return{valid:!1,cleanPath:"",message:""};let s=e.trim();s.startsWith("/")&&(s=s.slice(1)),s.endsWith("/")&&(s=s.slice(0,-1)),s.endsWith(".php")&&(s=s.slice(0,-4));let n=s.split("/").map(c=>c.trim().toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/-+/g,"-").replace(/^-+|-+$/g,"")),o=n.join("/");if(!o||n.some(c=>!c))return{valid:!1,cleanPath:"/",message:"Path cannot be empty after normalization"};let a="/"+o,r=s.toLowerCase()!==o?` (normalized from "${s}")`:"",l=t.replace(/\/$/,"")||"/";if(a.slice(0,a.lastIndexOf("/"))!==l.slice(0,l.lastIndexOf("/")))return{valid:!1,cleanPath:a,message:"Keep the current parent path. Use Move to change the parent, then Change URL to rename the page."};if(a===l)return{valid:!1,cleanPath:a,message:"New path is the same as the current path"};if(ue){for(let[,c]of ue.nodes)if(c.type==="route"&&c.id!==rs){let d=(c.label||c.id).replace(/\/$/,"")||"/";if(a===d)return{valid:!1,cleanPath:a,message:`Path conflicts with existing route: ${d}`}}}return{valid:!0,cleanPath:a,message:`\u2713 ${a}${r}`}}function Hh(e,t){let s=new Map;for(let o of e)s.has(o.source)||s.set(o.source,[]),s.get(o.source).push(o);let n='<div class="vs-proposal-groups">';for(let[o,a]of s)n+=jh(o,a,t);return n+="</div>",n}function jh(e,t,s){var l;let n=ue.nodes.get(e);if(!n)return"";let o=n.type.charAt(0).toUpperCase()+n.type.slice(1),a=t.length,i="";if(n.type==="partial"){let c=((l=n.meta)==null?void 0:l.includeCount)??0;i=`Used by ${c} file${c!==1?"s":""}`;let d=bt.get(e);d&&(i+=` \xB7 Affects ${d.affected_count} page${d.affected_count!==1?"s":""}`)}let r=[...t].sort((c,d)=>{var u,p;return(((u=c.meta)==null?void 0:u.lineNumber)||0)-(((p=d.meta)==null?void 0:p.lineNumber)||0)});return`<div class="vs-proposal-group">
    <div class="vs-proposal-group-header">
      <span class="vs-impact-type-badge vs-impact-type-${n.type}">${o}</span>
      <span class="vs-proposal-group-label" data-navigate-node="${h(e)}">${h(n.label||n.id)}</span>
      <span class="vs-proposal-group-count">${a} ref${a!==1?"s":""}</span>
    </div>
    ${i?`<div class="vs-proposal-group-meta">${i}</div>`:""}
    <div class="vs-proposal-group-refs">
      ${r.map(c=>Fh(c,s)).join("")}
    </div>
  </div>`}function Fh(e,t){var i,r,l;let s=(i=e.meta)!=null&&i.lineNumber?`L${e.meta.lineNumber}`:"",n=((r=e.meta)==null?void 0:r.href)||"",o=((l=e.meta)==null?void 0:l.context)||"body",a="";if(t.valid){let c=n.replace(/[?#].*/,""),d=c!=="/"&&c.endsWith("/"),u=n.match(/[?#].*/),p=u?u[0]:"",m=t.cleanPath;d&&!m.endsWith("/")&&(m+="/"),m+=p,a=`<span class="vs-proposal-ref-arrow">\u2192 ${h(m)}</span>`}return`<div class="vs-proposal-ref">
    <span class="vs-proposal-ref-line">${s}</span>
    <span class="vs-proposal-ref-href">${h(n)}</span>
    <span class="vs-proposal-ref-context">${o}</span>
    ${a}
  </div>`}function zh(e,t){let s=ue.edgesBySource.get(e.id)||[],n=ue.edgesByTarget.get(e.id)||[],o=t.length;switch(e.type){case"page":{let a=s.filter(c=>c.type==="includes");a.length>0&&t.push(ps("Direct Includes",a.map(c=>({nodeId:c.target,label:Ut(c.target),type:Zt(c.target)}))));let i=[];for(let c of a){let d=ue.edgesBySource.get(c.target)||[];for(let u of d)u.type==="includes"&&i.push({nodeId:u.target,label:Ut(u.target),type:Zt(u.target),via:Ut(c.target)})}i.length>0&&t.push(ps("Transitive Includes",i));let r=s.filter(c=>c.type==="links_to");r.length>0&&t.push(ps("Links To",r.map(c=>{var d,u;return{nodeId:c.target,label:Ut(c.target),type:Zt(c.target),meta:(d=c.meta)!=null&&d.href?`\u2192 ${c.meta.href}`:null,context:((u=c.meta)==null?void 0:u.context)||null}})));let l=Fn(e.id);if(l){let d=(ue.edgesByTarget.get(l)||[]).filter(u=>u.type==="links_to");d.length>0&&t.push(ps("Linked From",d.map(u=>{var p,m,f;return{nodeId:u.source,label:Ut(u.source),type:Zt(u.source),sourcePath:u.source.replace(/^[^:]+:/,""),lineNumber:((p=u.meta)==null?void 0:p.lineNumber)||null,meta:(m=u.meta)!=null&&m.href?`\u2192 ${u.meta.href}`:null,context:((f=u.meta)==null?void 0:f.context)||null}})))}break}case"partial":{let a=n.filter(l=>l.type==="includes");a.length>0&&t.push(ps("Included By",a.map(l=>({nodeId:l.source,label:Ut(l.source),type:Zt(l.source)}))));let i=s.filter(l=>l.type==="includes");i.length>0&&t.push(ps("Includes",i.map(l=>({nodeId:l.target,label:Ut(l.target),type:Zt(l.target)}))));let r=s.filter(l=>l.type==="links_to");r.length>0&&t.push(ps("Links To",r.map(l=>{var c,d;return{nodeId:l.target,label:Ut(l.target),type:Zt(l.target),meta:(c=l.meta)!=null&&c.href?`\u2192 ${l.meta.href}`:null,context:((d=l.meta)==null?void 0:d.context)||null}})));break}case"route":{let a=s.filter(r=>r.type==="serves");a.length>0&&t.push(ps("Serves",a.map(r=>({nodeId:r.target,label:Ut(r.target),type:Zt(r.target)}))));let i=n.filter(r=>r.type==="links_to");i.length>0&&t.push(ps("Linked From",i.map(r=>{var l,c,d;return{nodeId:r.source,label:Ut(r.source),type:Zt(r.source),sourcePath:r.source.replace(/^[^:]+:/,""),lineNumber:((l=r.meta)==null?void 0:l.lineNumber)||null,meta:(c=r.meta)!=null&&c.href?`\u2192 ${r.meta.href}`:null,context:((d=r.meta)==null?void 0:d.context)||null}})));break}case"token":{let a=n.filter(i=>i.type==="consumes_token");a.length>0&&t.push(ps("Consumed By",a.map(i=>({nodeId:i.source,label:Ut(i.source),type:Zt(i.source)}))));break}case"asset":{let a=s.filter(i=>i.type==="consumes_token");a.length>0&&t.push(ps("Consumes Tokens",a.map(i=>({nodeId:i.target,label:Ut(i.target),type:Zt(i.target)}))));break}}t.length===o&&t.push({collapsed:!1,html:'<p class="vs-impact-no-relations">No relationships found.</p>'})}function ps(e,t){let s=e.toLowerCase().replace(/\s+/g,"-"),n=Gl(s),a=`
    <div class="vs-impact-card${n?" is-collapsed":""}">
      <button class="vs-impact-card-header" data-card-toggle="${s}">
        <span class="vs-impact-card-chevron">${L.chevronDown}</span>
        <span class="vs-impact-card-title">${h(e)}</span>
        <span class="vs-impact-card-count">${t.length}</span>
      </button>
      <div class="vs-impact-card-list">
        ${t.map(i=>{let r=`vs-impact-ref-type-${i.type}`;return`
            <button class="vs-impact-ref-item" data-node-id="${h(i.nodeId)}">
              <span class="vs-impact-ref-type ${r}">${i.type}</span>
              <span class="vs-impact-ref-label">${h(i.label)}</span>
              ${i.sourcePath?`<span class="vs-impact-ref-source">${h(i.sourcePath)}${i.lineNumber?":"+h(String(i.lineNumber)):""}</span>`:""}
              ${i.via?`<span class="vs-impact-transitive-via">(via ${h(i.via)})</span>`:""}
              ${i.meta?`<span class="vs-impact-ref-meta">${h(i.meta)}</span>`:""}
            </button>
            ${i.context?`<div class="vs-impact-ref-context">${h(i.context)}</div>`:""}
          `}).join("")}
      </div>
    </div>
  `;return{collapsed:n,html:a}}function Uh(e,t){let s="blast-radius";if(ka===e){t.push({collapsed:!1,html:`
      <div class="vs-impact-card vs-impact-blast-card">
        <button class="vs-impact-card-header" data-card-toggle="${s}">
          <span class="vs-impact-card-chevron">${L.chevronDown}</span>
          <span class="vs-impact-card-title">Blast Radius</span>
        </button>
        <div class="vs-impact-blast-loading">
          <div class="vs-site-spinner" style="width:16px;height:16px"></div>
          <span>Computing\u2026</span>
        </div>
      </div>
    `});return}let n=bt.get(e);if(!n)return;let{affected_pages:o=[],affected_count:a=0,total_pages:i=0,is_global:r=!1}=n,l=Gl(s),c=l?" is-collapsed":"";t.push({collapsed:l,html:`
    <div class="vs-impact-card vs-impact-blast-card${c}">
      <button class="vs-impact-card-header" data-card-toggle="${s}">
        <span class="vs-impact-card-chevron">${L.chevronDown}</span>
        <span class="vs-impact-card-title">Blast Radius</span>
        <span class="vs-impact-card-count">${a} / ${i}</span>
        ${r?'<span class="vs-impact-blast-global">GLOBAL</span>':""}
      </button>
      <div class="vs-impact-card-list">
        ${o.map(d=>`
          <button class="vs-impact-ref-item" data-node-id="${h(d.id)}">
            <span class="vs-impact-ref-type vs-impact-ref-type-page">page</span>
            <span class="vs-impact-ref-label">${h(d.label||d.id)}</span>
          </button>
        `).join("")}
      </div>
    </div>
  `})}function Vh(){var l;let e=(l=ue)==null?void 0:l.nodes.get(ve);if(!e)return La(),ve?Ql():yo();let t=h(e.label||e.id);if(Gi)return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Move</h3>
        <div class="vs-sc-form-loading">
          <div class="vs-sc-move-loading-spinner"></div>
          <span>Loading navigation\u2026</span>
        </div>
      </div>
    `;if(et==="success"&&pt){let c=!!pt.movedPages,d=c?"Page moved":"Navigation updated",u="";if(c){let p=pt.totalPagesMoved||1,m=pt.totalAffectedReferences||0,f=[];f.push(`Moved ${p} page${p!==1?"s":""}`),m>0&&f.push(`updated ${m} reference${m!==1?"s":""}`),u=f.join(", ")}else u=h(pt.message||"Page order has been changed.");return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Move</h3>
        <div class="vs-sc-form-result is-success">
          <div class="vs-sc-form-result-icon">${L.check}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">${d}</p>
            <p class="vs-sc-form-result-detail">${u}</p>
            ${pt.normalized?'<p class="vs-sc-form-result-detail">Navigation was standardized</p>':""}
            ${pt.snapshotId?'<p class="vs-sc-form-result-detail">Safety snapshot created</p>':""}
          </div>
        </div>
      </div>
    `}if(Wi)return _a(t,"The homepage is always first and cannot be reordered.");if(fo==="nav_missing")return _a(t,"No navigation file found.");if(fo==="unsupported_layout")return _a(t,"This navigation layout doesn't support reordering yet.");if(fo==="nav_parse_error")return _a(t,"The navigation file has a problem and can't be read right now.");if(!Vi)return _a(t,"This page isn't in the navigation yet.");let s=Gh(e),n=Wh(e),o=Ea?'<div class="vs-sc-form-hint">Navigation will be standardized first. Current links and order are preserved.</div>':"",a="";et==="error"&&vn&&(a=`
      <div class="vs-sc-form-result is-error">
        <div class="vs-sc-form-result-icon">${L.alertTriangle||"\u26A0"}</div>
        <div class="vs-sc-form-result-text">
          <p class="vs-sc-form-result-title">Move failed</p>
          <p class="vs-sc-form-result-detail">${h(vn.message||"Unknown error")}</p>
          ${nr(vn)}
        </div>
      </div>
    `);let i=Kh(),r="";return et==="applying"?r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn is-loading" disabled>
          <span class="vs-sc-move-loading-spinner"></span>
          Applying\u2026
        </button>
      </div>
    `:et==="armed"?r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn is-armed" data-action="apply-move-confirm">
          Confirm
        </button>
      </div>
    `:i?i&&(r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn" disabled>Apply</button>
        <button class="vs-sc-form-cancel" data-action="close-move-proposal">Cancel</button>
      </div>
    `):r=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn" data-action="apply-move-arm">${Ea?"Standardize & move":"Apply"}</button>
        <button class="vs-sc-form-cancel" data-action="close-move-proposal">Cancel</button>
      </div>
    `,`
    <div class="vs-sc-form">
      <h3 class="vs-sc-form-section">Move</h3>
      ${n}
      ${s}
      ${o}
      ${a}
      ${r}
    </div>
  `}function _a(e,t){return`
    <div class="vs-sc-form">
      <h3 class="vs-sc-form-section">Move</h3>
      <p class="vs-sc-form-context">${h(t)}</p>
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-cancel" data-action="close-move-proposal">Dismiss</button>
      </div>
    </div>
  `}function Wh(e){var o,a;if(!zt||zt.length===0)return"";let t=(o=e.meta)!=null&&o.isHomepage?"/":"/"+(((a=e.meta)==null?void 0:a.slug)||""),n=`
    <button class="vs-move-parent-option ${At===null?"is-selected":""}"
            data-action="select-move-parent" data-parent-href="__root__">
      Root
    </button>
  `;for(let i of zt){if(i.href===t)continue;let r=At===i.href;n+=`
      <button class="vs-move-parent-option ${r?"is-selected":""}"
              data-action="select-move-parent" data-parent-href="${h(i.href)}">
        ${h(i.label)}
      </button>
    `}return`
    <div class="vs-sc-form-field">
      <label class="vs-sc-form-label">Parent page</label>
      <div class="vs-move-parent-chooser">
        ${n}
      </div>
    </div>
  `}function Gh(e){var d,u,p,m,f;if(At===void 0||!zt)return"";let t=(d=e.meta)!=null&&d.isHomepage?"/":"/"+(((u=e.meta)==null?void 0:u.slug)||""),s=e.label||((p=e.meta)==null?void 0:p.slug)||"",n=[];if(At===null)n=zt.filter(y=>y.href!==t);else for(let y of zt)if(y.href===At){n=(y.children||[]).filter(g=>g.href!==t);break}if(n.length===0)return`
      <div class="vs-sc-form-field">
        <label class="vs-sc-form-label">Position</label>
        <div class="vs-move-position-strip">
          <div class="vs-move-strip-pill is-self">${h(s)}</div>
        </div>
        <div class="vs-sc-form-hint">Only page at this level</div>
      </div>
    `;let o=$s??n.length,a=[...n];a.splice(o,0,{href:t,label:s,isSelf:!0});let i=o>0,r=o<n.length,l=a.map(y=>y.isSelf?`<div class="vs-move-strip-pill is-self">${h(y.label)}</div>`:`<div class="vs-move-strip-pill">${h(y.label)}</div>`).join(""),c="";if(o===0)c="First in navigation";else if(o>=n.length)c="Last in navigation";else{let y=((m=n[o-1])==null?void 0:m.label)||"",g=((f=n[o])==null?void 0:f.label)||"";c=`After ${y}, before ${g}`}return`
    <div class="vs-sc-form-field">
      <label class="vs-sc-form-label">Position</label>
      <div class="vs-move-reorder-controls">
        <button class="vs-move-arrow-btn ${i?"":"is-disabled"}"
                ${i?`data-action="select-move-position" data-position="${o-1}"`:"disabled"}
                aria-label="Move left">
          \u2190
        </button>
        <div class="vs-move-position-strip">
          ${l}
        </div>
        <button class="vs-move-arrow-btn ${r?"":"is-disabled"}"
                ${r?`data-action="select-move-position" data-position="${o+1}"`:"disabled"}
                aria-label="Move right">
          \u2192
        </button>
      </div>
      <div class="vs-sc-form-hint">${h(c)}</div>
    </div>
  `}function Kh(){return!ls||At===void 0||$s===null?!1:At===ls.parentHref&&$s===ls.index}function Yh(){var n;let e=(n=ue)==null?void 0:n.nodes.get(ve);if(!e)return yo();let t=h(e.label||""),s=h(Yi);if(Ws==="success"&&Sa){let o=Sa,a=o.navLabelUpdated?'<p class="vs-sc-form-result-detail">Nav label updated</p>':"";return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Rename</h3>
        <div class="vs-sc-form-result is-success">
          <div class="vs-sc-form-result-icon">${L.check}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">Page renamed</p>
            <p class="vs-sc-form-result-detail">"${h(o.oldTitle)}" \u2192 "${h(o.newTitle)}"</p>
            ${a}
          </div>
        </div>
      </div>
    `}return Ws==="error"&&Hn?`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Rename</h3>
        <div class="vs-sc-form-result is-error">
          <div class="vs-sc-form-result-icon">${L.alertTriangle||"\u26A0"}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">Rename failed</p>
            <p class="vs-sc-form-result-detail">${h(Hn.message||Hn)}</p>
            ${nr(Hn)}
          </div>
        </div>
        <div class="vs-sc-form-actions">
          <button class="vs-sc-form-cancel" data-action="close-rename">Dismiss</button>
        </div>
      </div>
    `:Ws==="applying"?`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Rename</h3>
        <div class="vs-sc-form-loading">
          <div class="vs-sc-move-loading-spinner"></div>
          <span>Renaming\u2026</span>
        </div>
      </div>
    `:`
    <div class="vs-sc-form">
      <h3 class="vs-sc-form-section">Rename</h3>
      <p class="vs-sc-form-context">Current title: <strong>${s}</strong></p>
      <div class="vs-sc-form-field">
        <label class="vs-sc-form-label" for="vs-sc-rename-input">New title</label>
        <input
          type="text"
          id="vs-sc-rename-input"
          class="vs-sc-form-input"
          value="${t}"
          autocomplete="off"
          spellcheck="false"
        />
        <div class="vs-sc-form-hint" id="vs-sc-rename-hint"></div>
      </div>
      <div class="vs-sc-form-actions">
        <button
          class="vs-sc-form-btn"
          id="vs-sc-rename-submit"
          data-action="rename-submit"
          disabled
        >Rename</button>
        <button class="vs-sc-form-cancel" data-action="close-rename">Cancel</button>
      </div>
    </div>
  `}function Jh(){var d,u;let e=(d=ue)==null?void 0:d.nodes.get(ve);if(!e)return yo();let t=h(e.label||""),s=e.id.replace("page:","");if(_t==="success"&&Ca){let p=Ca;return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Delete</h3>
        <div class="vs-sc-form-result is-success">
          <div class="vs-sc-form-result-icon">${L.check}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">"${h(((u=p.deletedPage)==null?void 0:u.title)||"")}" has been removed</p>
            ${p.navEntryRemoved?'<p class="vs-sc-form-result-detail">Nav entry removed</p>':""}
            ${p.navChildrenPromoted>0?`<p class="vs-sc-form-result-detail">${p.navChildrenPromoted} child nav ${p.navChildrenPromoted===1?"entry":"entries"} promoted</p>`:""}
            ${p.referencesCleanedUp>0?`<p class="vs-sc-form-result-detail">${p.referencesCleanedUp} ${p.referencesCleanedUp===1?"file":"files"} cleaned up</p>`:""}
            ${p.totalAffectedReferences>0&&!p.referencesCleanedUp?`<p class="vs-sc-form-result-detail">${p.totalAffectedReferences} ${p.totalAffectedReferences===1?"reference":"references"} may need review</p>`:""}
            ${p.snapshotId?'<p class="vs-sc-form-result-detail">Safety snapshot created</p>':""}
          </div>
        </div>
      </div>
    `}if(_t==="error"&&jn)return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Delete</h3>
        <div class="vs-sc-form-result is-error">
          <div class="vs-sc-form-result-icon">${L.alertTriangle||"\u26A0"}</div>
          <div class="vs-sc-form-result-text">
            <p class="vs-sc-form-result-title">Delete failed</p>
            <p class="vs-sc-form-result-detail">${h(jn.message||jn)}</p>
            ${nr(jn)}
          </div>
        </div>
        <div class="vs-sc-form-actions">
          <button class="vs-sc-form-cancel" data-action="close-delete">Dismiss</button>
        </div>
      </div>
    `;if(_t==="applying")return`
      <div class="vs-sc-form">
        <h3 class="vs-sc-form-section">Delete</h3>
        <div class="vs-sc-form-loading">
          <div class="vs-sc-move-loading-spinner"></div>
          <span>Deleting page\u2026</span>
        </div>
      </div>
    `;let n=Fn(ve),o=[];if(n){let p=ue.edgesByTarget.get(n)||[],m=new Map;for(let f of p)if(f.type==="links_to"){let y=ue.nodes.get(f.source);if(y){let g=m.get(f.source)||{id:f.source,label:y.label||f.source,type:y.type,count:0};g.count++,m.set(f.source,g)}}o=Array.from(m.values())}let a=o.reduce((p,m)=>p+m.count,0),i="";_t==="armed"?i=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn vs-sc-form-btn-danger is-armed" data-action="delete-confirm">
          Confirm
        </button>
      </div>
    `:i=`
      <div class="vs-sc-form-actions">
        <button class="vs-sc-form-btn vs-sc-form-btn-danger" data-action="delete-arm">
          Delete this page
        </button>
        <button class="vs-sc-form-cancel" data-action="close-delete">Cancel</button>
      </div>
      <p class="vs-sc-delete-warning">VoxelSite saves a safety snapshot before deleting. Recover it in Designs \u2192 History. Chat Undo does not restore this deletion.</p>
    `;let l=[{label:`Page file: ${h(s)}`,icon:L.fileText},{label:"Database entry",icon:L.database}].map(p=>`
    <li class="vs-sc-delete-checklist-item">
      <span class="vs-sc-delete-checklist-icon">${p.icon}</span>
      <span>${p.label}</span>
    </li>
  `).join(""),c="";if(o.length>0){let p=o.filter(y=>y.type!=="partial"),m=o.filter(y=>y.type==="partial"),f="";if(p.length>0){let y=p.map(g=>`<span class="vs-sc-delete-ref-chip">${h(g.label)}</span>`).join("");f+=`
        <div class="vs-sc-delete-ref-group">
          <span class="vs-sc-delete-ref-group-action" title="Links to this page will have their href set to # \u2014 the element and its styling are preserved">Unlinked</span>
          <div class="vs-sc-delete-ref-chips">${y}</div>
        </div>
      `}if(m.length>0){let y=m.map(g=>`<span class="vs-sc-delete-ref-chip">${h(g.label)}</span>`).join("");f+=`
        <div class="vs-sc-delete-ref-group">
          <span class="vs-sc-delete-ref-group-action" title="Navigation and footer entries linking to this page will be fully removed">Removed</span>
          <div class="vs-sc-delete-ref-chips">${y}</div>
        </div>
      `}c=`
      <div class="vs-sc-delete-section">
        <div class="vs-sc-delete-section-header">
          <span class="vs-sc-form-label" title="Links to this page in other files will be automatically cleaned up during deletion">References cleaned</span>
          <span class="vs-sc-delete-section-count">${a}</span>
        </div>
        ${f}
      </div>
    `}return`
    <div class="vs-sc-form">
      <h3 class="vs-sc-form-section">Delete</h3>
      <p class="vs-sc-form-context">${h(s)}</p>
      <div class="vs-sc-delete-section">
        <span class="vs-sc-form-label">Will be removed</span>
        <ul class="vs-sc-delete-checklist">
          ${l}
        </ul>
      </div>
      ${c}
      ${i}
    </div>
  `}var or=null,ar=!1;function ev(){return setTimeout(async()=>{var e;if(Nn()){await nv();return}await Ra(),Te==="recovering"&&((e=Ne)!=null&&e.plan_id)&&ir(Ne.plan_id)},0),`
    <div id="vs-site-root" style="height: 100%;">
      <div class="vs-site-loading">
        <div class="vs-site-spinner"></div>
        <span>Building site structure\u2026</span>
      </div>
    </div>
  `}var td=null;function wo(e){td=e.draft_version||null,cp(Pp(e))}async function Ra(){var o;let e=document.getElementById("vs-site-root");if(!e)return;let{ok:t,data:s}=await W.get("/site-graph");if(!t||!s){if(Te!=="idle"){ar=!0,Gs({type:"error",message:"Could not refresh site structure. Reload Site before another change.",time:Date.now()}),re();return}e.innerHTML=`
      <div class="vs-empty-state">
        <div class="vs-empty-state-inner">
          <div class="vs-empty-state-icon">${L.globe}</div>
          <p class="vs-empty-state-title">Could not load site graph</p>
          <p class="vs-empty-state-desc">Check that your site has pages in the preview directory.</p>
          <button id="vs-site-retry" class="vs-btn vs-btn-primary vs-btn-sm">Retry</button>
        </div>
      </div>
    `,(o=document.getElementById("vs-site-retry"))==null||o.addEventListener("click",()=>Ra());return}wo(s),ar=!1,Hl(""),bt.clear(),zi(null),cn(null),un(null),Vs(""),dn(hn());let n=_p();n&&ue.nodes.has(n)?(ks(n),n.startsWith("page:")&&zs(n),ko(n)):(ks(null),zs(null),go(null)),tv(e)}function tv(e){e.innerHTML=`
    <div class="vs-site-workspace vs-sc-three-panel">
      <div class="vs-sc-left" id="vs-sc-left"${Yl("left")}>
        ${Dp(Us)}
        <div class="vs-editor-resize" data-resize-panel="vs-sc-left"></div>
      </div>
      <div class="vs-sc-canvas" id="vs-sc-canvas">
        <div class="vs-sc-canvas-diagram">
          <div class="vs-site-diagram" id="vs-site-diagram">
            ${ue?Op(Us):'<div class="vs-site-diagram-empty">Site structure is not available yet</div>'}
          </div>
          <div class="vs-sc-status-bar" id="vs-sc-status-bar">
            ${Xh()}
          </div>
        </div>
        ${Vp()}
      </div>
      <div class="vs-sc-right" id="vs-sc-right"${Yl("right")}>
        <div class="vs-editor-resize" data-resize-panel="vs-sc-right" data-resize-side="left"></div>
        ${Gp()}
      </div>
    </div>
  `,ib(e),requestAnimationFrame(()=>requestAnimationFrame(()=>bo(Us)))}function Xh(){var d;if(!ue)return"";let e=0,t=0,s=0;for(let[,u]of ue.nodes)u.type==="page"?e++:u.type==="partial"?t++:u.type==="route"&&s++;let n=[`${e} page${e!==1?"s":""}`,`${t} partial${t!==1?"s":""}`,`${s} route${s!==1?"s":""}`],o=0;for(let[,u]of ue.nodes)u.type==="page"&&((ue.edgesByTarget.get(u.id)||[]).some(m=>m.type==="serves")||o++);let a=ue.summary.warnings||((d=ue.warnings)==null?void 0:d.length)||0,i=o===0&&!ar&&a===0,r=i?"vs-sc-status-healthy":"vs-sc-status-warning",l=ar?"Structure refresh failed":a?`${a} item${a===1?"":"s"} need review`:i?"Routes indexed":`${o} unlinked`,c="";if(!ve&&ue.builtAt){let u=Math.round((Date.now()-new Date(ue.builtAt).getTime())/1e3);c=u<60?`Graph built ${u}s ago`:`Graph built ${Math.round(u/60)}m ago`}else!ve&&ue.buildTimeMs&&(c=`Built in ${ue.buildTimeMs}ms`);return`
    <span class="vs-sc-status-stat vs-sc-status-counts">
      ${n.map(u=>`<span>${u}</span>`).join("")}
    </span>
    <span class="vs-sc-status-stat">
      <span class="vs-sc-status-dot ${r}"></span>
      <span class="${r}">${l}</span>
    </span>
    ${c?`<span class="vs-sc-status-stat">${c}</span>`:""}
  `}function Ta(e){xt()||(rs&&(cn(null),un(null),Vs(""),qe("idle"),Ct(null),Xt(null)),On&&(ds(),qe("idle"),Ct(null),Xt(null)),mn&&xo(),fn&&sr(),ks(e),go(e),e&&e.startsWith("page:")&&zs(e),e&&ko(e),re())}function Ia(){xt()||(cn(null),un(null),Vs(""),qe("idle"),Ct(null),Xt(null),On&&ds(),mn&&Es(),fn&&us(),ks(null),go(null),re())}async function ko(e){if(bt.has(e))return;zi(e),re();let{ok:t,data:s}=await W.get("/site-graph/blast-radius?node="+encodeURIComponent(e));ka===e&&(zi(null),t&&s&&bt.set(e,s),re())}async function Zh(){var i,r;if(xt()||(i=window.demoGuard)!=null&&i.call(window)||!rs||!pn)return;let e=(r=ue)==null?void 0:r.nodes.get(rs),t=(e==null?void 0:e.label)||(e==null?void 0:e.id)||"",s=ed(pn,t);if(!s.valid){qe("idle"),re();return}qe("applying"),Ct(null),re();let{ok:n,data:o,error:a}=await Ba("/site-control/url-rename",{routeId:rs,newPath:s.cleanPath});if(n&&o){qe("success"),Xt(o),vp(o.suggestedPrompt||null),o.newPageId&&(ks(o.newPageId),zs(o.newPageId));let l=await W.get("/site-graph");if(l.ok&&l.data&&(wo(l.data),bt.clear(),dn(hn())),o.newPageId&&ko(o.newPageId),o.oldPath&&o.newPath){let c=o.oldPath.replace(/^\//,"")+".php",d=o.newPath.replace(/^\//,"")+".php";xa([{oldFilePath:c,newFilePath:d}])}re(),setTimeout(()=>{Ks(),re()},1500)}else qe("error"),Ct(a||{message:"An unknown error occurred."}),re()}async function Qh(e){if(xt())return;Yp(e),re();let{ok:t,data:s}=await W.get("/site-control/nav-preflight?pageId="+encodeURIComponent(e));if(Ki(!1),!t||!s){Ul("nav_parse_error"),re();return}Ul(s.navStatus||null),xp(s.isInNav||!1),wp(s.isHomepage||!1),gp(s.currentPosition||null),hp(s.navTree||null),yp(s.hasHomeEntry||!1),fp(s.navStatus==="needs_normalization"),s.currentPosition&&(zl(s.currentPosition.parentHref??null),$a(s.currentPosition.index??0)),re()}async function eb(){var s,n,o,a;if(xt()||(s=window.demoGuard)!=null&&s.call(window)||!ve||$s===null)return;let e=((n=ls)==null?void 0:n.parentHref)??null,t=At!==e;if(qe("applying"),Ct(null),re(),t){let i=At?At.replace(/^\//,""):"",{ok:r,data:l,error:c}=await Ba("/site-control/structural-move",{pageId:ve,targetParent:i,targetIndex:$s});if(r&&l){qe("success"),Xt(l),((o=l.movedPages)==null?void 0:o.length)>0&&xa(l.movedPages);let d=await W.get("/site-graph");d.ok&&d.data&&(wo(d.data),bt.clear(),dn(hn()));let u=ve;((a=l.movedPages)==null?void 0:a.length)>0&&(u="page:"+l.movedPages[0].newFilePath,ks(u),zs(u),ko(u)),re(),setTimeout(()=>{La(),re()},1500)}else qe("error"),Ct(c||{message:"An unknown error occurred."}),re()}else{let i={pageId:ve,targetParentHref:At,targetIndex:$s},{ok:r,data:l,error:c}=await Ba("/site-control/nav-reorder",i);if(r&&l){qe("success"),Xt(l);let d=ve;ks(d),zs(d);let u=await W.get("/site-graph");u.ok&&u.data&&(wo(u.data),bt.clear(),dn(hn())),ko(d),re(),setTimeout(()=>{La(),re()},1500)}else qe("error"),Ct(c||{message:"An unknown error occurred."}),re()}}async function Zp(e){var a;if(xt()||(a=window.demoGuard)!=null&&a.call(window)||!ve||!e)return;Ji("applying"),Vl(null),re();let t={pageId:ve,newTitle:e},{ok:s,data:n,error:o}=await Ba("/site-control/page-rename",t);if(s&&n){Ji("success"),Ep(n);let i=ve;ks(i),zs(i);let r=await W.get("/site-graph");r.ok&&r.data&&(wo(r.data),bt.clear(),dn(hn())),ko(i),re(),setTimeout(()=>{xo(),re()},1500)}else Ji("error"),Vl(o||{message:"An unknown error occurred."}),re()}async function tb(){var n;if(xt()||(n=window.demoGuard)!=null&&n.call(window)||!ve)return;cs("applying"),Wl(null),re();let{ok:e,data:t,error:s}=await Ba("/site-control/page-delete",{pageId:ve});e&&t?(cs("success"),Cp(t),re(),setTimeout(async()=>{var i;let o=(i=t.deletedPage)==null?void 0:i.filePath;o&&xa([],[o]),ks(null),zs(null);let a=await W.get("/site-graph");a.ok&&a.data&&(wo(a.data),bt.clear(),dn(hn())),us(),re()},1800)):(cs("error"),Wl(s||{message:"An unknown error occurred."}),re())}function sb(e){var a,i;let t=document.querySelector(`.vs-site-tree-group[data-tree-group="${e}"]`);Bt.has(e)?(Bt.delete(e),t&&t.classList.remove("is-collapsed")):(Bt.add(e),t&&t.classList.add("is-collapsed"));let s=t==null?void 0:t.querySelector(".vs-site-tree-toggle"),n=!Bt.has(e);s==null||s.setAttribute("aria-expanded",String(n));let o=((i=(a=ue)==null?void 0:a.nodes.get(e))==null?void 0:i.label)||e;s==null||s.setAttribute("aria-label",`${n?"Collapse":"Expand"} ${o}`)}function re(){var c,d,u;let e=document.getElementById("vs-site-root");if(!e)return;let t=lp(e,document.activeElement),s=((c=document.activeElement)==null?void 0:c.id)==="vs-proposal-url",n=s?document.activeElement.selectionStart:null,o=((d=document.activeElement)==null?void 0:d.id)==="vs-sc-rename-input",a=o?document.activeElement.value:null,i=o?document.activeElement.selectionStart:null,r=((u=document.activeElement)==null?void 0:u.id)==="vs-sc-search",l=r?document.activeElement.selectionStart:null;if(tv(e),dp(e,t),s){let p=document.getElementById("vs-proposal-url");p&&(p.focus(),n!==null&&p.setSelectionRange(n,n))}if(o){let p=document.getElementById("vs-sc-rename-input");p&&(p.value=a,p.focus(),i!==null&&p.setSelectionRange(i,i))}if(r){let p=document.getElementById("vs-sc-search");p&&(p.focus(),l!==null&&p.setSelectionRange(l,l))}}async function Qp(e){var t;if(!(xt()||(t=window.demoGuard)!=null&&t.call(window))){Ks(),ds(),Es(),us(),tt("running"),er(e),Xl(),yt(null),Qt(null),re(),setTimeout(()=>{var s;return(s=document.getElementById("vs-sc-composer-input"))==null?void 0:s.focus()},0);try{await ms("/site-control/orchestrate",{prompt:e},{requireTerminal:!0,onStatus(s){Gs({type:"info",message:s.message||"Processing\u2026",time:Date.now()}),ov()},onDone(s){if(Te==="running"){Gs({type:"done",message:s.summary||s.message||"Done.",time:Date.now()});let n=s.discovery||null,o=s.intent||null,a=s.plan||null,i=n&&Array.isArray(n.candidates)&&n.candidates.length>0,r=a&&Array.isArray(a.edits)?a.edits:[],l=(a==null?void 0:a.plan_id)||s.plan_id,c=r.length>0&&r.every(d=>d.anchored===!0)&&!!l;i?(Qt({plan_id:l,intent:o,files:n.candidates.map(d=>({type:d.type||"file",path:d.file||d.node_id,label:d.label||"",reason:d.reason||""})),affected_pages:(n.affected_pages||[]).map(d=>({label:d.label||"",slug:d.slug||""})),skipped:(n.skipped||[]).map(d=>({path:d.path||"",reason:d.reason||""})),edits:r,risk_level:(a==null?void 0:a.risk_level)||"medium",plan_summary:(a==null?void 0:a.summary)||"",anchored_count:(a==null?void 0:a.anchored_count)||0,unanchored_count:(a==null?void 0:a.unanchored_count)||0}),c?tt("plan"):tt("plan_failed")):tt("complete"),yt({filesChanged:s.filesChanged||0,summary:s.summary||s.message||"Orchestration complete."}),re()}},onError(s){tt("plan_failed"),yt({filesChanged:0,summary:s.message||"Orchestration failed."}),Gs({type:"error",message:s.message||"Error during orchestration.",time:Date.now()}),re()}})}catch{tt("plan_failed"),yt({filesChanged:0,summary:"Connection error."}),Gs({type:"error",message:"Connection lost during orchestration.",time:Date.now()}),re()}}}async function nb(){var t,s,n;if(xt()||(t=window.demoGuard)!=null&&t.call(window)||!((s=Ne)!=null&&s.plan_id)||!((n=Ne.edits)!=null&&n.length)||!Ne.edits.every(o=>o.anchored===!0))return;let e=Ne.plan_id;tt("applying"),re();try{await ms("/site-control/apply",{plan_id:e},{requireTerminal:!0,onStatus(o){Gs({phase:o.phase||"status",status:o.status||"ok",file:o.file||"",message:o.message||"",bytes:o.bytes||null,ms:o.ms||null,time:Date.now()}),ov()},onDone(o){sd(o,!0)},onError(o){typeof o.rollback_clean=="boolean"?sd(o,!1):ir(e,o.outcome_unknown?null:o)}})}catch{Gs({phase:"failed",status:"error",message:"Connection lost during apply.",time:Date.now()}),ir(e)}}function xt(){return!!Nn()||Un()||et==="applying"||Ws==="applying"||_t==="applying"}async function Ba(e,t){var n;if(!td)return{ok:!1,error:{code:"content_conflict",message:"Reload the site graph before changing it."}};let s=await ip(e,{...t,base_draft_version:td});return(n=s.error)!=null&&n.outcome_unknown&&sv(s.error),s}function sv(e){Qt(null),yt({summary:e.message,rollback_clean:typeof e.restored=="boolean"?e.restored:null,recovery_snapshot_id:e.snapshotId||null,mutation_id:e.mutation_id||null,outcome_unknown:e.outcome_unknown===!0,changed_files:e.changed_files||e.changedFiles||[],verification:[]}),tt("apply_failed"),re()}var Ma=null;function nv(){return Ma||(Nn()?(Qt(null),tt("recovering"),re(),Ma=(async()=>{var s,n,o;let t=await Nl();if((s=t.error)!=null&&s.outcome_unknown||(cn(null),un(null),Vs(""),qe("idle"),ds(),Es(),us()),t.ok){let a=t.data||{},i=a.movedPages||[];a.oldPath&&a.newPath&&(i=[{oldFilePath:a.oldPath.replace(/^\//,"")+".php",newFilePath:a.newPath.replace(/^\//,"")+".php"}]);let r=(n=a.deletedPage)!=null&&n.filePath?[a.deletedPage.filePath]:[];xa(i,r),i.length&&go("page:"+i[0].newFilePath),r.length&&go(null),yt({summary:a.message||"The Site change completed. The result was recovered from the server.",filesChanged:((o=a.updatedFiles)==null?void 0:o.length)??null,verification:[]}),tt("applied"),B.set("previewDirty",!0),re()}else sv(t.error||{message:"The mutation result could not be read."});await Ra()})().finally(()=>{Ma=null}),Ma):Promise.resolve())}function sd(e,t){yt({...e,filesChanged:e.filesChanged??e.files_changed??0,summary:e.recovery_resolved&&e.recovery_note||e.message||e.error||e.summary||(t?"Changes applied.":"Patch execution failed."),rollback_clean:typeof e.rollback_clean=="boolean"?e.rollback_clean:null,verification:e.verification||[],changed_files:e.changed_files||[],recovery_snapshot_id:e.recovery_snapshot_id||null}),tt(t?"applied":"apply_failed"),B.set("previewDirty",!0),re(),Ra()}var Aa=null;function ir(e,t=null){return Aa||(tt("recovering"),re(),Aa=(async()=>{var n,o;let s=await ap(e);if(s.status==="applied"||s.status==="failed"){sd(s.result||{},s.status==="applied");return}if(s.status==="ready"){tt(t?"plan_failed":"plan");let a=(t==null?void 0:t.message)||"The apply request did not start. Review and apply the same plan when ready.";yt({summary:a}),Gs({type:t?"error":"info",message:a,time:Date.now()}),re();return}tt("apply_failed"),yt({summary:(t==null?void 0:t.message)||"The server has not confirmed the apply result. Check again before retrying.",rollback_clean:null,outcome_unknown:!0,recovery_snapshot_id:s.recovery_snapshot_id||((n=s.result)==null?void 0:n.recovery_snapshot_id)||null,changed_files:[...new Set((((o=Ne)==null?void 0:o.edits)||[]).map(a=>a.file))]}),re(),Ra()})().finally(()=>{Aa=null}),Aa)}var ob={start:"\u25B6",snapshot:"\u25CE",read:"\u2193",anchor:"\u2693",patch:"\u270E",lint:"\u2318",verify:"\u2714",reject:"\u2298",rollback:"\u21BA",done:"\u2713",failed:"\u2717",abort:"\u2298"},ab={ok:"is-ok",failed:"is-failed",error:"is-failed",skip:"is-skip",refused:"is-refused",start:"is-info",partial:"is-warning"};function ov(){let e=document.getElementById("vs-sc-console-log");if(!e)return;let t=bn.map(s=>{if(s.phase){let a=ob[s.phase]||"\xB7",i=ab[s.status]||"",r=s.file?`<span class="vs-sc-log-file">${s.file.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</span> `:"",l=s.ms!=null?`<span class="vs-sc-log-meta">${s.ms}ms</span>`:s.bytes!=null?`<span class="vs-sc-log-meta">${s.bytes}b</span>`:"",c=(s.message||"").replace(/&/g,"&amp;").replace(/</g,"&lt;");return`<div class="vs-sc-log-entry vs-sc-log-phase ${i}">
        <span class="vs-sc-log-icon">${a}</span>
        <span class="vs-sc-log-phase-name">${s.phase}</span>
        ${r}<span class="vs-sc-log-text">${c}</span>
        ${l}
      </div>`}let n=s.type==="running"?"is-running":s.type==="done"?"is-done":s.type==="error"?"is-error":s.type==="skipped"?"is-skipped":s.type==="plan"?"is-plan":"",o=s.type==="running"?"\u2192":s.type==="done"?"\u2713":s.type==="error"?"\u2717":s.type==="skipped"?"\u2298":s.type==="plan"?"\u25C6":s.type==="info"?"\u2192":"\xB7";return`<div class="vs-sc-log-entry ${n}">
      <span class="vs-sc-log-icon">${o}</span>
      <span class="vs-sc-log-text">${s.message.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</span>
    </div>`}).join("");e.innerHTML=t,e.scrollTop=e.scrollHeight}function ib(e){var y;xt()&&e.querySelectorAll('.vs-sc-action-bar button, #vs-sc-console-clear, #vs-sc-composer-submit, #vs-sc-composer-input, [data-action^="close-"]').forEach(g=>{g.disabled=!0});let t=e.querySelector("#vs-sc-search");if(t){let g;t.addEventListener("input",()=>{clearTimeout(g),g=setTimeout(()=>{var b;Hl(t.value.trim()),dn(hn()),re(),(b=document.getElementById("vs-sc-search"))==null||b.focus()},150)})}e.querySelectorAll(".vs-sc-nav-section-header[data-nav-section]").forEach(g=>{g.addEventListener("click",()=>{let b=g.dataset.navSection,v=g.closest(".vs-sc-nav-section");v&&(gn.has(b)?(gn.delete(b),v.classList.remove("is-collapsed")):(gn.add(b),v.classList.add("is-collapsed")),Bp())})}),e.querySelectorAll(".vs-site-tree-item[data-page-id]").forEach(g=>{g.addEventListener("click",b=>{let v=b.target.closest("button, input, textarea, select, a");if(v&&!v.matches("[data-select-page]"))return;let w=g.dataset.pageId;w&&Ta(w)})}),e.querySelectorAll(".vs-site-tree-toggle[data-toggle-page]").forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.dataset.togglePage;v&&sb(v)})}),e.querySelectorAll(".vs-impact-item[data-node-id]").forEach(g=>{g.addEventListener("click",()=>{let b=g.dataset.nodeId;b&&Ta(b)})}),e.querySelectorAll(".vs-site-card[data-page-id]").forEach(g=>{g.addEventListener("click",b=>{let v=b.target.closest("button, input, textarea, select, a");if(v&&!v.matches("[data-select-page]"))return;let w=g.dataset.pageId;w&&Ta(w)})});let s=e.querySelector("#vs-site-diagram");s&&s.addEventListener("click",g=>{if(g.target===s||g.target.classList.contains("vs-site-tiers")){if(et==="armed"){qe("idle"),re();return}if(_t==="armed"){cs("idle"),re();return}Ia()}}),e.querySelectorAll('[data-action="close-inspect"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),Ia()})}),e.querySelectorAll(".vs-impact-ref-item[data-node-id]").forEach(g=>{g.addEventListener("click",()=>{let b=g.dataset.nodeId;b&&Ta(b)})}),e.querySelectorAll("[data-card-toggle]").forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.dataset.cardToggle;if(!v)return;let w=g.closest(".vs-impact-card"),k=w==null?void 0:w.classList.contains("is-collapsed");Xi.set(v,k?"open":"closed"),Tp(),re()})}),e.querySelectorAll('[data-action="overflow"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.closest(".vs-sc-action-overflow");if(!v)return;if(v.classList.toggle("is-open")){let k=x=>{v.contains(x.target)||(v.classList.remove("is-open"),document.removeEventListener("click",k,!0))},$=x=>{x.key==="Escape"&&(x.stopPropagation(),x.preventDefault(),v.classList.remove("is-open"),document.removeEventListener("keydown",$,!0),document.removeEventListener("click",k,!0))};setTimeout(()=>{document.addEventListener("click",k,!0),document.addEventListener("keydown",$,!0)},0)}})}),e.querySelectorAll(".vs-sc-action-bar [data-action]").forEach(g=>{let b=g.dataset.action;["change-url","move","reorder","rename","delete","overflow","open-in-editor","open-in-chat"].includes(b)||g.addEventListener("click",v=>{v.stopPropagation();let w=g.closest(".vs-sc-action-bar"),k=(w==null?void 0:w.dataset.forNode)||ve;console.log("Action stub:",b,k)})}),e.querySelectorAll('[data-action="open-in-editor"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.closest(".vs-sc-action-bar"),w=(v==null?void 0:v.dataset.forNode)||ve;if(!w)return;let k=w.startsWith("page:")?w.slice(5):w;window.__vsEditorPendingFile=k,window.location.hash="#/editor"})}),e.querySelectorAll('[data-action="open-in-chat"]').forEach(g=>{g.addEventListener("click",b=>{var x,E;b.stopPropagation();let v=g.closest(".vs-sc-action-bar"),w=(v==null?void 0:v.dataset.forNode)||ve;if(!w)return;let k=(x=ue)==null?void 0:x.nodes.get(w),$=((E=k==null?void 0:k.meta)==null?void 0:E.slug)||w.replace(/^page:/,"").replace(/\.php$/,"");B.set("activePageScope",$),window.location.hash="#/chat"})});let n=e.querySelector("#vs-sc-composer-input"),o=e.querySelector("#vs-sc-composer-submit");if(n){let g=()=>{n.style.height="auto",n.style.height=Math.min(n.scrollHeight,120)+"px"};n.addEventListener("input",()=>{er(n.value),g(),o&&(o.disabled=!n.value.trim()||xt())}),n.addEventListener("keydown",b=>{b.key==="Enter"&&!b.shiftKey&&(n.value.trim()&&!xt()?(b.preventDefault(),Qp(n.value.trim())):b.preventDefault())})}o&&o.addEventListener("click",g=>{g.stopPropagation();let b=zn.trim();b&&!xt()&&Qp(b)});let a=e.querySelector("#vs-sc-console-toggle");a&&a.addEventListener("click",()=>{let g=Zl();Up(!g),re()});let i=e.querySelector("#vs-sc-console-clear");i&&i.addEventListener("click",()=>{xt()||(Xl(),tt("idle"),yt(null),Qt(null),er(""),re())});let r=e.querySelector("#vs-sc-console-resize"),l=e.querySelector("#vs-sc-console");r&&l&&r.addEventListener("mousedown",g=>{g.preventDefault();let b=g.clientY,v=l.offsetHeight,w=$=>{let x=b-$.clientY,E=Math.min(500,Math.max(120,v+x));l.style.height=E+"px"},k=()=>{document.removeEventListener("mousemove",w),document.removeEventListener("mouseup",k),zp(l.offsetHeight),requestAnimationFrame(()=>bo(Us))};document.addEventListener("mousemove",w),document.addEventListener("mouseup",k)});let c=e.querySelector("#vs-sc-orch-dismiss");c&&c.addEventListener("click",()=>{xt()||(tt("idle"),yt(null),Qt(null),re())}),(y=e.querySelector("#vs-sc-orch-check"))==null||y.addEventListener("click",()=>{var g;Nn()&&!Un()?nv():(g=Ne)!=null&&g.plan_id&&!xt()&&ir(Ne.plan_id)}),e.querySelectorAll("[data-orch-open-file]").forEach(g=>{g.addEventListener("click",()=>{xt()||(window.__vsEditorPendingFile=g.dataset.orchOpenFile,window.location.hash="#/editor")})});let d=e.querySelector("#vs-sc-orch-apply");d&&d.addEventListener("click",()=>{nb()}),e.querySelectorAll('[data-action="rename"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),ve&&(Jp(ve),re(),setTimeout(()=>{let v=document.getElementById("vs-sc-rename-input");v&&(v.focus(),v.select())},50))})}),e.querySelectorAll('[data-action="close-rename"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),xo(),re()})});let u=e.querySelector("#vs-sc-rename-input");if(u){let g=()=>{var x;let b=u.value.trim(),v=document.getElementById("vs-sc-rename-submit"),w=document.getElementById("vs-sc-rename-hint"),k=(x=ue)==null?void 0:x.nodes.get(ve),$=(k==null?void 0:k.label)||"";b?b===$?(v&&(v.disabled=!0),w&&(w.textContent="Same as current title",w.className="vs-sc-form-hint is-neutral")):(v&&(v.disabled=!1),w&&(w.textContent="",w.className="vs-sc-form-hint")):(v&&(v.disabled=!0),w&&(w.textContent="Title cannot be empty",w.className="vs-sc-form-hint is-error"))};u.addEventListener("input",g),u.addEventListener("keydown",b=>{if(b.key==="Enter"){b.preventDefault();let v=document.getElementById("vs-sc-rename-submit");v&&!v.disabled&&Zp(u.value.trim())}b.key==="Escape"&&(b.stopPropagation(),xo(),re())}),g()}e.querySelectorAll('[data-action="rename-submit"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=document.getElementById("vs-sc-rename-input");v&&Zp(v.value.trim())})}),e.querySelectorAll('[data-action="delete"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),ve&&(Xp(ve),re())})}),e.querySelectorAll('[data-action="close-delete"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),sr(),re()})}),e.querySelectorAll('[data-action="delete-arm"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),cs("armed"),re(),clearTimeout(window._vsArmTimer),window._vsArmTimer=setTimeout(()=>{_t==="armed"&&(cs("idle"),re())},3e3)})}),e.querySelectorAll('[data-action="delete-confirm"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),tb()})}),e.querySelectorAll('[data-action="change-url"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),ve&&(Kp(ve,re),re())})}),e.querySelectorAll('[data-action="close-proposal"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),Ks(),re()})}),e.querySelectorAll('[data-action="apply-proposal-arm"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),qe("armed"),Ct(null),re(),clearTimeout(window._vsArmTimer),window._vsArmTimer=setTimeout(()=>{et==="armed"&&(qe("idle"),re())},3e3)})}),e.querySelectorAll('[data-action="apply-proposal-confirm"]').forEach(g=>{g.addEventListener("click",async b=>{b.stopPropagation(),await Zh()})}),e.querySelectorAll("[data-navigate-node]").forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.dataset.navigateNode;v&&Ta(v)})}),e.querySelectorAll('[data-action="reorder"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation();let v=g.closest(".vs-sc-action-bar"),w=(v==null?void 0:v.dataset.forNode)||ve;w&&Qh(w)})}),e.querySelectorAll('[data-action="close-move-proposal"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),La(),re()})}),e.querySelectorAll('[data-action="select-move-parent"]').forEach(g=>{g.addEventListener("click",b=>{var k,$,x;b.stopPropagation();let v=g.dataset.parentHref,w=v==="__root__"?null:v;if(zl(w),ls&&w===(ls.parentHref??null))$a(ls.index??0);else{let E=(k=ue)==null?void 0:k.nodes.get(ve),S=($=E==null?void 0:E.meta)!=null&&$.isHomepage?"/":"/"+(((x=E==null?void 0:E.meta)==null?void 0:x.slug)||""),_=0;if(zt){if(w===null)_=zt.filter(q=>q.href!==S).length;else for(let q of zt)if(q.href===w){_=(q.children||[]).filter(G=>G.href!==S).length;break}}$a(_)}qe("idle"),re()})}),e.querySelectorAll('[data-action="select-move-position"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),$a(parseInt(g.dataset.position,10)),qe("idle"),re()})}),e.querySelectorAll('[data-action="apply-move-arm"]').forEach(g=>{g.addEventListener("click",b=>{b.stopPropagation(),qe("armed"),Ct(null),re(),clearTimeout(window._vsArmTimer),window._vsArmTimer=setTimeout(()=>{et==="armed"&&(qe("idle"),re())},3e3)})}),e.querySelectorAll('[data-action="apply-move-confirm"]').forEach(g=>{g.addEventListener("click",async b=>{b.stopPropagation(),await eb()})});let p=e.querySelector("#vs-proposal-url");if(p){let g=null;p.addEventListener("input",()=>{clearTimeout(g),g=setTimeout(()=>{Vs(p.value),re()},200)}),p.addEventListener("keydown",b=>{if(b.key==="Enter"&&b.preventDefault(),b.key==="Escape"){if(b.preventDefault(),b.stopPropagation(),et==="armed"){qe("idle"),re();return}Ks(),re()}}),Fl&&(Ui(!1),setTimeout(()=>p.focus(),0))}let m=e.querySelector("#vs-sc-right-body");m&&m.addEventListener("click",g=>{if(!(g.target.closest("button")||g.target.closest("a")||g.target.closest("input"))){if(g.target.closest(".vs-proposal-panel")||g.target.closest(".vs-sc-form")){et==="armed"&&(qe("idle"),re()),_t==="armed"&&(cs("idle"),re());return}if(!g.target.closest(".vs-impact-detail-content")&&!g.target.closest(".vs-sc-summary")){if(et==="armed"){qe("idle"),re();return}if(_t==="armed"){cs("idle"),re();return}Ia()}}});let f=e.querySelector("#vs-sc-left-scroll");f&&f.addEventListener("click",g=>{if(g.target===f){if(et==="armed"){qe("idle"),re();return}if(_t==="armed"){cs("idle"),re();return}Ia()}}),jl||(pp(!0),document.addEventListener("keydown",g=>{var b,v,w;if(g.key==="Escape"){if(et==="armed"){qe("idle"),re();return}if(_t==="armed"){cs("idle"),re();return}if(fn&&((b=document.activeElement)==null?void 0:b.tagName)!=="INPUT"){sr(),re();return}if(mn&&((v=document.activeElement)==null?void 0:v.tagName)!=="INPUT"){xo(),re();return}ve&&((w=document.activeElement)==null?void 0:w.tagName)!=="INPUT"&&Ia()}})),or&&window.removeEventListener("resize",or);{let g;or=()=>{clearTimeout(g),g=setTimeout(()=>{requestAnimationFrame(()=>bo(Us))},150)},window.addEventListener("resize",or)}e.querySelectorAll(".vs-editor-resize[data-resize-panel]").forEach(g=>{let b=g.dataset.resizePanel,v=document.getElementById(b);if(!v)return;let w=g.dataset.resizeSide==="left";g.addEventListener("mousedown",k=>{if(k.preventDefault(),g.classList.add("is-dragging"),w){let $=E=>{let S=v.parentElement.getBoundingClientRect(),_=Math.min(400,Math.max(240,S.right-E.clientX));v.style.width=_+"px"},x=()=>{g.classList.remove("is-dragging"),document.removeEventListener("mousemove",$),document.removeEventListener("mouseup",x),Kl("right",v.offsetWidth),requestAnimationFrame(()=>bo(Us))};document.addEventListener("mousemove",$),document.addEventListener("mouseup",x)}else{let $=v.getBoundingClientRect(),x=S=>{let _=Math.min(360,Math.max(180,S.clientX-$.left));v.style.width=_+"px"},E=()=>{g.classList.remove("is-dragging"),document.removeEventListener("mousemove",x),document.removeEventListener("mouseup",E),Kl("left",v.offsetWidth),requestAnimationFrame(()=>bo(Us))};document.addEventListener("mousemove",x),document.addEventListener("mouseup",E)}})})}var je=null,iv=null,vt=null,es=null,vs=null,wt=null,av=!1,rb=80;var lb=60,Pa=5,Da=6;function db(e){return e.replace(/\(([⌘⇧⌥⌃\w+↵←→↑↓⌫]+)\)/g,(t,s)=>`<kbd class="vs-tooltip-kbd">${cb(s)}</kbd>`)}function cb(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ub(){if(je)return;let e=document.createElement("div");e.className="vs-tooltip",e.setAttribute("role","tooltip");let t=document.createElement("span");t.className="vs-tooltip-content";let s=document.createElement("span");s.className="vs-tooltip-arrow",e.appendChild(t),e.appendChild(s),document.body.appendChild(e),je=e,iv=s}function pb(e){if(!je)return;let t=e.getBoundingClientRect(),s=je.getBoundingClientRect(),n,o="above",a=t.top,i=window.innerHeight-t.bottom;a>=s.height+Pa+Da?n=t.top-s.height-Pa:i>=s.height+Pa+Da?(n=t.bottom+Pa,o="below"):a>=i?n=Da:(n=t.bottom+Pa,o="below");let r=t.left+t.width/2,l=r-s.width/2;l=Math.max(Da,Math.min(l,window.innerWidth-Da-s.width));let c=r-l,d=Math.max(8,Math.min(s.width-8,c));je.style.top=`${n}px`,je.style.left=`${l}px`,iv.style.left=`${d}px`,je.classList.remove("vs-tooltip--above","vs-tooltip--below"),je.classList.add(`vs-tooltip--${o}`)}function vb(e){let t=e.getAttribute("data-tooltip")||e.getAttribute("title");!t||!t.trim()||(e.hasAttribute("title")&&(e.setAttribute("data-tooltip",e.getAttribute("title")),e.removeAttribute("title")),vs&&(clearTimeout(vs),vs=null),vt=e,es=null,ub(),je.querySelector(".vs-tooltip-content").innerHTML=db(t.trim()),je.classList.remove("vs-tooltip--visible","vs-tooltip--hiding"),je.style.display="flex",je.style.opacity="0",requestAnimationFrame(()=>{vt===e&&(pb(e),je.classList.add("vs-tooltip--visible"),je.style.opacity="")}))}function rv(){je&&(vt&&(nd(vt),vt=null),je.classList.remove("vs-tooltip--visible"),je.classList.add("vs-tooltip--hiding"),vs=setTimeout(()=>{je&&(je.style.display="none",je.classList.remove("vs-tooltip--hiding")),vs=null},lb))}function rr(){wt&&(clearTimeout(wt),wt=null),es=null,vt&&(nd(vt),vt=null),vs&&(clearTimeout(vs),vs=null),je&&(je.style.display="none",je.classList.remove("vs-tooltip--visible","vs-tooltip--hiding"))}function nd(e){if(!e)return;let t=e.getAttribute("data-tooltip");t&&!e.hasAttribute("title")&&(e.setAttribute("title",t),e.removeAttribute("data-tooltip"))}function lv(e){for(;e&&e!==document.body;){if(e.nodeType!==Node.ELEMENT_NODE){e=e.parentElement;continue}if(e.hasAttribute("data-tooltip-skip"))return null;if(e.hasAttribute("title")||e.hasAttribute("data-tooltip"))return e;e=e.parentElement}return null}function mb(e){if(e.buttons!==0)return;let t=lv(e.target);if(!t){wt&&(clearTimeout(wt),wt=null),es=null,vt&&rv();return}t!==vt&&t!==es&&(wt&&(clearTimeout(wt),wt=null),vt&&(nd(vt),vt=null,vs&&(clearTimeout(vs),vs=null),je&&(je.style.display="none",je.classList.remove("vs-tooltip--visible","vs-tooltip--hiding"))),es=t,wt=setTimeout(()=>{wt=null,es===t&&vb(t)},rb))}function fb(e){let t=lv(e.target);if(t)if(t===vt){let s=e.relatedTarget;if(s&&t.contains(s))return;wt&&(clearTimeout(wt),wt=null),es=null,rv()}else t===es&&(wt&&(clearTimeout(wt),wt=null),es=null)}function gb(){(vt||es)&&rr()}function hb(){(vt||es)&&rr()}function bb(){(vt||es)&&rr()}function dv(){av||(av=!0,document.addEventListener("mouseover",mb,{passive:!0}),document.addEventListener("mouseout",fb,{passive:!0}),document.addEventListener("scroll",gb,{passive:!0,capture:!0}),document.addEventListener("keydown",hb,{passive:!0}),document.addEventListener("mousedown",bb,{passive:!0}),window.addEventListener("resize",()=>{vt&&rr()},{passive:!0}))}var yb=/^(release_[a-f0-9]{32}|legacy:[a-f0-9]{64})$/,cv=(e,t)=>Wt(`vs_export:${e}:${t}`);function od(e,t,s){try{return JSON.parse(s.getItem(cv(t,e))||"null")}catch{return null}}async function uv(e,t,s,n,o,a){var m;if(!["php","html"].includes(e)||!yb.test(t||""))return{ok:!1,error:{code:"content_conflict",message:"Open Download again to review the published version."}};let i=cv(s,e),r=od(e,s,o)||{operation_id:`export_${crypto.randomUUID().replaceAll("-","")}`,version:t,format:e};if(a()!==s)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Open Download again."}};try{o.setItem(i,JSON.stringify(r))}catch{}let l=await n(r);if(!l.ok){let f;try{f=(await l.json()).error}catch{}if(["content_conflict","export_expired","invalid_schema"].includes(f==null?void 0:f.code))try{o.removeItem(i)}catch{}return{ok:!1,error:f||{code:"download_failed",message:"Download failed. Retry to retrieve the same archive."}}}let c=await l.blob(),d=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await c.arrayBuffer())),f=>f.toString(16).padStart(2,"0")).join("");if(l.headers.get("X-Content-SHA256")!==d||l.headers.get("X-VoxelSite-Export-Version")!==r.version)return{ok:!1,error:{code:"download_incomplete",message:"The download could not be verified. Retry to retrieve the same archive."}};if(a()!==s)return{ok:!1,error:{code:"permission_denied",message:"The signed-in account changed. Open Download again."}};let p=((m=(l.headers.get("Content-Disposition")||"").match(/filename="?([^";]+)"?/i))==null?void 0:m[1])||`site-${e}.zip`;try{o.removeItem(i)}catch{}return{ok:!0,data:{blob:c,filename:p,version:r.version}}}var kv=ev,Eo=[{id:"create",label:"Create",defaultRoute:"chat",routes:[{route:"chat",label:"Chat",roles:["owner","editor"]},{route:"site-map",label:"Site",roles:["owner","editor"]},{route:"editor",label:"Editor",roles:["owner","editor"]}]},{id:"studio",label:"Studio",defaultRoute:"notes",routes:[{route:"notes",label:"Notes",roles:["owner","editor"]},{route:"board",label:"Board"}]},{id:"manage",label:"Manage",defaultRoute:"forms",routes:[{route:"assets",label:"Assets"},{route:"forms",label:"Forms"},{route:"seo",label:"SEO"},{route:"redirects",label:"Redirects",roles:["owner","editor"]},{route:"languages",label:"Languages",roles:["owner","editor"],multilingual:!0},{route:"authors",label:"Authors",roles:["owner","editor"],authors:!0},{route:"actions",label:"Actions"},{route:"designs",label:"Designs",roles:["owner","editor"]}]}];function vr(e,t){return(!e.roles||e.roles.includes(t))&&(!e.multilingual||B.get("multilingual")===!0)&&(!e.authors||B.get("authors")===!0)}var $v="vs-nav-group-last-",lr=(()=>{let e={};for(let t of Eo)for(let s of t.routes)e[s.route]=t.id;return e})();function za(e){if(lr[e])return lr[e];let t=e.split("/")[0];return lr[t]?lr[t]:null}function xb(e){var a;let t=(a=B.get("user"))==null?void 0:a.role,s=e.routes.filter(i=>vr(i,t));if(s.length===0)return e.defaultRoute;let n=localStorage.getItem($v+e.id);return n&&s.find(r=>r.route===n)?n:s.find(i=>i.route===e.defaultRoute)?e.defaultRoute:s[0].route}function wb(e){let t=za(e);if(t){let s=e.split("/")[0];localStorage.setItem($v+t,s)}}var Z2=Eo.flatMap(e=>e.routes),ld=["chat","editor"],kb="vs-first-run-guide-dismissed",Ev="vs-onboarding-draft-v1",Sv="vs-prompt-recents-v1",Cv="vs-prompt-pins-v1",$b=8,Eb=5,pv=5,Sb=5*1024*1024,dd=["image/jpeg","image/png","image/gif","image/webp"],wn=[],Ss=null,pd=document.documentElement.dataset.demo==="true",Cb=document.documentElement.dataset.demoHideBanner==="true",Js=pd&&!Cb,_v=window.matchMedia("(max-width: 767px)");function mr(){return _v.matches}var Lv={chat:"messageCircle",editor:"pencil",notes:"fileText",board:"layoutGrid",assets:"image",forms:"inbox",languages:"languages",seo:"seo",redirects:"redirects",authors:"user",actions:"zap",designs:"palette","site-map":"globe"};function _b(){var a;let e=B.get("route"),t=(a=B.get("user"))==null?void 0:a.role,s=za(e),n=s?Eo.find(i=>i.id===s):null;if(!n)return[{route:"more",label:"More",icon:"ellipsis"}];let o=Iv(n,t).slice(0,Tv).map(i=>({route:i.route,label:i.label,icon:Lv[i.route]||"layoutGrid"}));return o.push({route:"more",label:"More",icon:"ellipsis"}),o}var Tv=4;function Iv(e,t){return e.routes.filter(s=>vr(s,t)&&!md.includes(s.route))}function Mv(){var s;let e=(s=B.get("user"))==null?void 0:s.role,t=Eo.find(n=>n.id===za(B.get("route")));return t?Iv(t,e).slice(Tv):[]}function vd(){var t;return((t=B.get("user"))==null?void 0:t.role)==="viewer"?"board":"chat"}var md=["chat","editor","site-map"];function ts(){return pd?(T("Demo mode \u2014 this action is disabled.","warning"),!0):!1}function Av(){let e=B.get("user");return e&&e.role!=="viewer"}function br(){return Av()?!1:(T("You have read-only access.","warning"),!0)}function Lb(){let e=B.get("user");return e&&e.role==="owner"}window.IS_DEMO=pd;window.demoGuard=ts;window.canWrite=Av;window.viewerGuard=br;window.isOwner=Lb;var Bv=document.getElementById("app");async function Rv(){var s,n;Ed(),mc(),dv(),window.marked&&window.marked.use({renderer:{html(o){return h(typeof o=="string"?o:o.text)}}});let e=await W.get("/auth/session");if(!e.ok||!((s=e.data)!=null&&s.user)){wv();return}B.batch(()=>{B.set("user",e.data.user),B.set("sessionToken",e.data.token),B.set("siteName",e.data.site_name||""),B.set("aiConfigured",e.data.ai_configured===!0),B.set("multilingual",e.data.multilingual===!0),B.set("authors",e.data.authors===!0)});let t=e.data.site_name;if(t&&(document.title=`Studio \u2014 ${t}`),window.addEventListener("beforeunload",o=>{var a;(a=window.__hasUnsavedEditorChanges)!=null&&a.call(window)&&(o.preventDefault(),o.returnValue="")}),Pt.beforeEach(async(o,a)=>{var i;for(let r of(window.__vsFlushCallbacks||new Map).values())if(await r()===!1)return!1;return a.startsWith("editor")&&!o.startsWith("editor")&&(i=window.__hasUnsavedEditorChanges)!=null&&i.call(window)?await Yc():(a.startsWith("notes")&&!o.startsWith("notes")&&Ku(),a.startsWith("board")&&!o.startsWith("board")&&op(),!0)}).on("chat",()=>Je()).on("editor",()=>Je()).on("pages",()=>Je()).on("pages/:slug",()=>Je()).on("assets",()=>Je()).on("forms",()=>Je()).on("forms/:formId",()=>Je()).on("languages",()=>Je()).on("seo",()=>Je()).on("redirects",()=>Je()).on("authors",()=>Je()).on("notes",()=>Je()).on("board",()=>Je()).on("actions",()=>Je()).on("actions/:actionId",()=>Je()).on("designs",()=>Je()).on("site-map",()=>Je()).on("settings",()=>Je()).on("team",()=>Je()).on("profile",()=>Je()).onNotFound(()=>Pt.navigate(vd())),B.on("user",o=>{o||wv()}),fd(),_v.addEventListener("change",()=>{Je()}),mr()){let a=(window.location.hash||"").replace(/^#\/?/,"");if(!a||md.includes(a)){let i=((n=B.get("user"))==null?void 0:n.role)==="viewer"?"board":"assets";window.location.hash=`#/${i}`}}Pt.start(),zb()}async function fd(){try{let{ok:e,data:t}=await W.get("/pages");if(e&&Array.isArray(t==null?void 0:t.pages)){B.set("pages",t.pages),Wv();let s=document.getElementById("chat-messages");(s==null?void 0:s.querySelector(".vs-empty-state"))&&(s.innerHTML=Gn(),Wn())}}catch{}}function Je(){var l;let e=B.get("route"),t=ld.includes(e);wb(e),Wo()&&oo(),e!=="editor"&&window.__vsEditorPage&&(window.__vsEditorPage.dispose(),window.__vsEditorPage=null);let s=mr()&&md.includes(e),o=((l=B.get("user"))==null?void 0:l.role)==="viewer",a;s?a=Mb(e):e==="editor"?a=o?qa():Hd():e==="notes"?a=o?qa():`<div class="h-full overflow-hidden">${ju()}</div>`:e==="board"?a=`<div class="h-full overflow-hidden">${ql()}</div>`:e==="site-map"?a=o?qa():kv():t?a=o?qa():Ib():a=qa();let i=e==="chat"&&!mr(),r=i?"bottom-[32px]":"bottom-0";Bv.innerHTML=`
    ${Tb()}
    <div class="fixed top-[48px] ${r} left-0 right-0 overflow-hidden">
      ${a}
    </div>
    ${i?Ub():""}
    ${Vb()}
    ${Wb()}
    ${Kb()}
    ${Tu()}
    ${ey()}
  `,oy(),Gb(),Dv(),e==="editor"&&!s&&!o&&jd()}function Tb(){let e=B.get("route"),t=B.get("user"),s=B.get("theme"),n=t==null?void 0:t.role,o=za(e),a=Eo.filter(l=>l.routes.some(c=>vr(c,n))).map(l=>{let c=l.id===o,d=xb(l);return`
        <button class="vs-nav-group ${c?"vs-nav-group-active":""}"
                data-group="${l.id}"
                data-target="${d}">${l.label}</button>
      `}).join(""),i=o?Eo.find(l=>l.id===o):null,r=i?i.routes.filter(l=>vr(l,n)).map(l=>{let c=e===l.route||e.startsWith(l.route+"/");return`
            <a href="#/${l.route}"
               class="vs-nav-item ${c?"vs-nav-item-active":""}">
              ${l.label}${l.badge?`<span class="vs-nav-badge-beta">${h(l.badge)}</span>`:""}
            </a>
          `}).join(""):"";return`
    <header class="vs-topbar">
      <div class="vs-topbar-inner">
        <!-- Left: Logo + Group links (architecture) -->
        <div class="vs-topbar-left">
          <a href="#/${vd()}" class="vs-logo" title="${h(B.get("siteName")||"VoxelSite")}">
            <span class="vs-logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path class="voxel-top" style="opacity:1" fill="currentColor" d="M12 3L20 7.5L12 12L4 7.5Z"/>
                <path class="voxel-left" style="opacity:0.7" fill="currentColor" d="M4 7.5L12 12L12 21L4 16.5Z"/>
                <path class="voxel-right" style="opacity:0.4" fill="currentColor" d="M20 7.5L12 12L12 21L20 16.5Z"/>
              </svg>
            </span>
          </a>
          <nav class="vs-nav-groups" aria-label="Workspace">${a}</nav>
          ${Js?`
            <span class="vs-demo-badge" title="Read-only preview \u2014 install your own copy to get started.">
              ${L.eye} Demo
            </span>
          `:""}
          <span id="vs-global-status" class="vs-global-status">
            <span class="vs-global-status-dot"></span>
            <span class="vs-global-status-text"></span>
          </span>
        </div>

        <!-- Center: Route tabs (contextual mode) -->
        <div class="vs-topbar-center">
          ${r?`<nav class="vs-nav-routes" aria-label="Section navigation"><div class="vs-nav-pill"></div>${r}</nav>`:""}
        </div>

        <!-- Right: Search hint + Theme + User -->
        <div class="vs-topbar-right flex items-center gap-1.5">
          <button id="btn-command-palette"
            class="vs-btn-ghost vs-btn-sm hidden sm:flex items-center gap-2"
            title="Prompt library">
            <span class="text-vs-text-ghost">Prompts...</span>
            <span class="vs-kbd">\u2318K</span>
          </button>

          <button id="btn-theme-toggle"
            class="vs-btn-ghost vs-btn-icon"
            title="${s==="dark"?"Switch to light":"Switch to dark"}">
            ${s==="dark"?L.sun:L.moon}
          </button>

          <div class="relative" id="user-menu-container">
            <button id="btn-user-menu"
              class="vs-btn vs-btn-ghost vs-btn-sm vs-user-btn">
              ${L.user}
              <span class="hidden sm:inline">${h((t==null?void 0:t.name)||"Admin")}</span>
            </button>
            <div id="user-dropdown" class="hidden vs-dropdown right-0 top-full mt-1">
              ${n!=="owner"?`
                <div style="padding: 8px 12px 4px;">
                  <span style="display: inline-block; font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; padding: 2px 8px; border-radius: 999px; background: var(--vs-bg-inset); color: var(--vs-text-tertiary); border: 1px solid var(--vs-border-subtle);">${n==="editor"?"Editor":"Viewer"}</span>
                </div>
              `:""}
              <a href="#/profile" id="btn-edit-profile" class="vs-dropdown-item">
                ${L.pencil} Edit Profile
              </a>
              ${n==="owner"?`
                <a href="#/team" id="btn-team-nav" class="vs-dropdown-item">
                  ${L.users} Team Members
                </a>
              `:""}
              ${n==="owner"?`
                <a href="#/settings" id="btn-settings-nav" class="vs-dropdown-item">
                  ${L.settings} Settings
                </a>
              `:""}
              <div style="border-top: 1px solid var(--vs-border-subtle); margin: 4px 0;"></div>
              <button id="btn-logout" class="vs-dropdown-item">
                ${L.logOut} Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  `}function Ib(){let e=B.get("sidebarWidth"),t=B.get("activeConversationId"),s=B.get("activePageScope"),n=Pv(s),o=(()=>{if(s){let a=s;return a.endsWith(".php")||a.endsWith(".html")?a:a+".php"}return window.__vsCurrentPreviewPath||"index.php"})();return window.__vsCurrentPreviewPath=o,`
    <div class="flex h-full">
      <!-- Conversation Panel -->
      <div id="conversation-panel" class="h-full border-r border-vs-border-subtle bg-vs-bg-base flex flex-col relative"
           style="width: ${e}px; min-width: 360px; max-width: 580px;">

        <!-- Resize Handle -->
        <div id="resize-handle" class="vs-resize-handle"></div>

        <!-- Context Bar -->
        <div class="vs-panel-header">
          <div class="flex items-center gap-2">
            <button id="btn-scope-selector"
              class="vs-btn vs-btn-ghost vs-btn-sm" style="gap: 4px;">
              ${L.fileText}
              <span id="scope-label" class="text-vs-text-secondary">${h(n)}</span>
              ${L.chevronDown}
            </button>
          </div>
          <div class="flex items-center gap-1">
            <button id="btn-new-chat"
              class="vs-btn vs-btn-ghost vs-btn-icon"
              title="New conversation">
              ${L.newChat}
            </button>
            <button id="btn-toggle-history"
              class="vs-btn vs-btn-ghost vs-btn-icon"
              title="Conversation history">
              ${L.history}
            </button>
          </div>
        </div>

        <!-- Conversation History Panel (hidden by default) -->
        <div id="conversation-history-panel" class="hidden border-b border-vs-border-subtle bg-vs-bg-surface overflow-y-auto shrink-0" style="max-height: 280px;">
          <div id="conversation-list" class="py-1">
            <div class="px-4 py-3 text-xs text-vs-text-ghost text-center">Loading...</div>
          </div>
        </div>

        <div id="external-activity" aria-live="polite" class="shrink-0">${qv()}</div>

        <!-- Chat Messages Area -->
        <div id="chat-messages" class="flex-1 overflow-y-auto px-5 py-6">
          ${Gn()}
        </div>

        <!-- Prompt Bar -->
        <div class="vs-prompt-area">
          <div class="vs-prompt-container">
            <input type="file" id="image-file-input" accept="image/jpeg,image/png,image/gif,image/webp" multiple class="hidden" />
            <div id="image-attachments" class="vs-image-attachments" hidden></div>
            <div id="website-ref-chip" class="vs-website-ref-chip" hidden>
              ${L.globe}
              <span id="website-ref-chip-label">Website reference</span>
              <button id="btn-remove-website-ref" class="vs-chip-remove" title="Remove reference"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
            </div>
            <textarea id="prompt-input"
              class="vs-prompt-input vs-textarea"
              placeholder="Describe what you want to build..."
              rows="3"
              style="max-height: 200px;"></textarea>
            <div class="vs-prompt-toolbar">
              <div class="flex items-center gap-0.5">
                <button id="btn-attach-image"
                  class="vs-prompt-attach-btn"
                  title="Attach images">
                  ${L.image}
                </button>
                <button id="btn-attach-website"
                  class="vs-prompt-attach-btn"
                  title="Use website as reference">
                  ${L.globe}
                </button>
                ${window.SpeechRecognition||window.webkitSpeechRecognition?`
                <button id="btn-voice-input"
                  class="vs-prompt-attach-btn"
                  title="Voice input">
                  ${L.mic}
                </button>`:""}
              </div>
              <button id="btn-send"
                class="vs-prompt-send"
                title="Send (\u2318+Enter)">
                ${L.send}
              </button>
            </div>
            <div id="website-ref-sheet" class="vs-website-ref-sheet" hidden>
              <label class="vs-input-label">Reference URL</label>
              <input type="url" id="website-ref-url"
                class="vs-input"
                placeholder="https://example.com"
                autocomplete="off" />
              <div id="website-ref-restyle-options" hidden>
                <label class="vs-input-label" style="margin-top: 12px;">Current site content</label>
                <select id="website-ref-mode" class="vs-input">
                  <option value="keep" selected>Keep current content</option>
                  <option value="adapt">Adapt content to fit the new design</option>
                </select>
              </div>
              <p id="website-ref-helper" class="vs-website-ref-disclaimer">
                Uses an existing website as design reference.
              </p>
              <div class="flex gap-2" style="margin-top: 12px;">
                <button id="btn-website-ref-cancel" class="vs-btn vs-btn-ghost vs-btn-sm">Cancel</button>
                <button id="btn-website-ref-confirm" class="vs-btn vs-btn-primary vs-btn-sm" style="flex: 1;">Attach</button>
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between mt-2 px-1">
            <span class="vs-prompt-hint text-2xs text-vs-text-ghost">\u2318+Enter to send \xB7 drop images to attach</span>
          </div>
        </div>
      </div>

      <!-- Preview Panel -->
      <div class="vs-preview-panel-wrapper flex-1 h-full bg-vs-bg-well flex flex-col">
        <!-- Preview Toolbar (aligned with chat header) -->
        <div class="vs-panel-header vs-preview-toolbar">
          <div class="vs-device-toggle">
            <button class="vs-device-btn vs-device-btn-active" data-device="desktop" title="Desktop">${L.monitor}</button>
            <button class="vs-device-btn" data-device="tablet" title="Tablet">${L.tabletSmartphone}</button>
            <button class="vs-device-btn" data-device="mobile" title="Mobile">${L.smartphone}</button>
          </div>
          <div class="flex items-center gap-1">
            <button id="btn-visual-editor" class="vs-btn vs-btn-ghost vs-btn-xs" title="Enter visual editor (V)">
              ${L.pencil} Edit
            </button>
            <div class="vs-topbar-divider"></div>
            <button id="btn-refresh-preview" class="vs-btn vs-btn-ghost vs-btn-xs" title="Refresh Preview">
              ${L.rotateCcw} Refresh
            </button>
            <button id="btn-save-design" class="vs-btn vs-btn-ghost vs-btn-xs" title="Save to Designs" disabled>
              ${L.save} Save
            </button>
            <div class="vs-topbar-divider"></div>
            <button id="btn-external-preview" class="vs-btn vs-btn-ghost vs-btn-icon" title="Open in new tab">
              ${L.externalLink}
            </button>
          </div>
        </div>

        <!-- Preview Iframe -->
        <div id="preview-frame-container" class="vs-preview-frame" style="margin: 16px 20px 20px 20px;">
          <iframe id="preview-iframe" class="w-full h-full border-0" src="${Ce("api/router.php")}?_path=%2Fpreview&path=${encodeURIComponent(o)}"
            sandbox="allow-scripts allow-same-origin"
            data-voxelsite-preview
            title="Website preview"
            data-tooltip-skip></iframe>
        </div>
      </div>
    </div>
  `}function Mb(e){let t={editor:{name:"Code Editor",desc:"The code editor needs a wider screen for the file tree, editor pane, and preview."},chat:{name:"AI Chat",desc:"The AI conversation and live preview work side-by-side. That needs a wider screen."},"site-map":{name:"Site Control",desc:"The site graph and inspector panels need a wider screen to display properly."}},s=t[e]||t.chat,n=s.name,o=s.desc;return`
    <div class="h-full overflow-y-auto">
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 70vh; text-align: center; padding: 40px 24px;">
        <div style="width: 64px; height: 64px; border-radius: 18px; background: var(--vs-bg-inset); border: 1px solid var(--vs-border-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 24px; color: var(--vs-text-ghost);">
          ${L.monitor}
        </div>
        <h1 style="font-size: 18px; font-weight: 600; color: var(--vs-text-primary); letter-spacing: -0.02em; margin: 0 0 10px;">${n}</h1>
        <p style="font-size: 13px; color: var(--vs-text-tertiary); margin: 0 0 6px; max-width: 280px; line-height: 1.6;">${o}</p>
        <p style="font-size: 13px; color: var(--vs-text-tertiary); margin: 0; max-width: 280px; line-height: 1.6;">Open Studio on a desktop or tablet to use this feature.</p>
      </div>
    </div>
  `}function qa(){let e=B.get("route"),t=B.get("routeParams"),s="1100px";return(e==="settings"||e==="profile")&&(s="680px"),e==="forms/:formId"&&(s="800px"),e==="actions/:actionId"&&(s="900px"),`
    <div class="h-full overflow-y-auto">
      <div class="mx-auto px-6 py-8" style="max-width: ${s};">
        ${Ab(e,t)}
      </div>
    </div>
  `}function Ab(e,t){let s=B.get("user"),n=s==null?void 0:s.role;switch(e){case"assets":return Au();case"forms":return su();case"forms/:formId":return nu(t.formId);case"languages":return(n==="owner"||n==="editor")&&B.get("multilingual")===!0?iu():xn();case"seo":return fu();case"redirects":return n==="owner"||n==="editor"?uu():xn();case"authors":return(n==="owner"||n==="editor")&&B.get("authors")===!0?ku():xn();case"actions":return Zc();case"actions/:actionId":return eu(t.actionId);case"designs":return n==="owner"||n==="editor"?Ru():xn();case"site-map":return n==="owner"||n==="editor"?kv():xn();case"notes":return xn();case"board":return ql();case"settings":return n==="owner"?Kc():xn();case"team":return n==="owner"?Lu():xn();case"profile":return Db();default:return Bb("Not Found","This page doesn't exist.")}}function xn(){let e=vd();return`
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 50vh; text-align: center; padding: 40px 24px;">
      <div style="width: 56px; height: 56px; border-radius: 16px; background: var(--vs-bg-inset); border: 1px solid var(--vs-border-subtle); display: flex; align-items: center; justify-content: center; margin-bottom: 24px; color: var(--vs-text-ghost);">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
      </div>
      <h1 style="font-size: 18px; font-weight: 600; color: var(--vs-text-primary); letter-spacing: -0.02em; margin: 0 0 8px;">Access Denied</h1>
      <p style="font-size: 13px; color: var(--vs-text-tertiary); margin: 0 0 24px; max-width: 260px; line-height: 1.5;">You don't have permission to view this page.</p>
      <a href="#/${e}" style="font-size: 12px; font-weight: 500; color: var(--vs-accent); text-decoration: none; transition: opacity 0.15s;"
         onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">${e==="board"?"\u2190 Back to Board":"\u2190 Back to Chat"}</a>
    </div>
  `}function Bb(e,t){return`
    <div class="vs-empty-state" style="min-height: 300px;">
      <div class="vs-empty-state-inner">
        <div class="vs-empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24">
            <path style="opacity:1" fill="currentColor" d="M12 3L20 7.5L12 12L4 7.5Z"/>
            <path style="opacity:0.7" fill="currentColor" d="M4 7.5L12 12L12 21L4 16.5Z"/>
            <path style="opacity:0.4" fill="currentColor" d="M20 7.5L12 12L12 21L20 16.5Z"/>
          </svg>
        </div>
        <p class="vs-empty-state-title">${e}</p>
        <p class="vs-empty-state-desc" style="margin-bottom: 0;">${t}</p>
      </div>
    </div>
  `}function Rb(e){let t={index:"home",home:"home",about:"users","about-us":"users",team:"users",contact:"mail","contact-us":"mail",services:"briefcase",work:"briefcase",portfolio:"briefcase",projects:"briefcase",blog:"book",news:"book",articles:"book",posts:"book",shop:"shoppingBag",store:"shoppingBag",products:"shoppingBag",pricing:"shoppingBag",faq:"globe",help:"globe",support:"globe"},s=(e||"").toLowerCase().replace(/[^a-z0-9-]/g,"");return L[t[s]||"layoutGrid"]||L.layoutGrid}var ad=null,vv=null,mv=null;function Pb(){requestAnimationFrame(()=>{var c,d;let e=document.querySelector(".vs-nav-routes"),t=e==null?void 0:e.querySelector(".vs-nav-pill"),s=e==null?void 0:e.querySelector(".vs-nav-item-active");if(!e||!t||!s)return;let n=((d=(c=document.querySelector(".vs-nav-group-active"))==null?void 0:c.dataset)==null?void 0:d.group)||"",o=e.getBoundingClientRect(),a=s.getBoundingClientRect(),i=a.left-o.left,r=a.width;ad===null||!(mv===n)?(t.style.transition="none",t.style.transform=`translateX(${i}px)`,t.style.width=`${r}px`,t.offsetHeight,t.style.transition=""):(t.style.transition="none",t.style.transform=`translateX(${ad}px)`,t.style.width=`${vv}px`,t.offsetHeight,t.style.transition="",t.style.transform=`translateX(${i}px)`,t.style.width=`${r}px`),ad=i,vv=r,mv=n})}function fv(e){Pt.navigate("chat"),setTimeout(()=>{let t=document.getElementById("prompt-input");t&&(t.value=e,t.focus(),t.style.height="auto",t.style.height=t.scrollHeight+"px")},150)}function Db(){let e=B.get("user")||{};return setTimeout(()=>qb(),0),`
    <div>
      <div class="vs-page-header">
        <h1 class="vs-page-title">Edit Profile</h1>
        <p class="vs-page-subtitle">Update your account details.</p>
      </div>

      <!-- Card: Profile -->
      <div class="vs-settings-card">
        <h2 class="vs-settings-card-title">Personal Info</h2>
        <p class="vs-settings-card-subtitle">Your name and email address.</p>
        <div class="flex flex-col gap-4">
          <div>
            <label class="vs-input-label" for="profile-name">Name</label>
            <input type="text" id="profile-name" class="vs-input" value="${h(e.name||"")}" placeholder="Your name" />
          </div>
          <div>
            <label class="vs-input-label" for="profile-email">Email</label>
            <input type="email" id="profile-email" class="vs-input" value="${h(e.email||"")}" placeholder="you@example.com" />
          </div>
        </div>
        <div class="vs-settings-card-footer">
          <span id="profile-info-feedback" class="text-sm"></span>
          <button id="btn-save-profile" class="vs-btn vs-btn-primary vs-btn-sm">
            Save Profile
          </button>
        </div>
      </div>

      <!-- Card: Password -->
      <div class="vs-settings-card">
        <h2 class="vs-settings-card-title">Change Password</h2>
        <p class="vs-settings-card-subtitle">Use a strong password with at least 8 characters.</p>
        <div class="flex flex-col gap-4">
          <div>
            <label class="vs-input-label" for="profile-current-pw">Current Password</label>
            <input type="password" id="profile-current-pw" class="vs-input" placeholder="Enter current password" autocomplete="current-password" />
          </div>
          <div>
            <label class="vs-input-label" for="profile-new-pw">New Password</label>
            <input type="password" id="profile-new-pw" class="vs-input" placeholder="Enter new password" autocomplete="new-password" />
          </div>
          <div>
            <label class="vs-input-label" for="profile-confirm-pw">Confirm New Password</label>
            <input type="password" id="profile-confirm-pw" class="vs-input" placeholder="Confirm new password" autocomplete="new-password" />
          </div>
        </div>
        <div class="vs-settings-card-footer">
          <span id="profile-pw-feedback" class="text-sm"></span>
          <button id="btn-save-password" class="vs-btn vs-btn-primary vs-btn-sm">
            Update Password
          </button>
        </div>
      </div>
    </div>
  `}function qb(){let e=document.getElementById("btn-save-profile"),t=document.getElementById("profile-info-feedback");e&&e.addEventListener("click",async()=>{var c,d,u,p;let o=(d=(c=document.getElementById("profile-name"))==null?void 0:c.value)==null?void 0:d.trim(),a=(p=(u=document.getElementById("profile-email"))==null?void 0:u.value)==null?void 0:p.trim();if(!o||o.length<2){t&&(t.textContent="Name must be at least 2 characters.",t.className="text-sm text-vs-error");return}e.disabled=!0,e.textContent="Saving...";let{ok:i,error:r,data:l}=await W.put("/auth/profile",{name:o,email:a});e.disabled=!1,e.textContent="Save Profile",i&&(l!=null&&l.user)?(B.set("user",l.user),t&&(t.textContent="Profile updated.",t.className="text-sm text-vs-success"),setTimeout(()=>Je(),800)):t&&(t.textContent=(r==null?void 0:r.message)||"Failed to update profile.",t.className="text-sm text-vs-error")});let s=document.getElementById("btn-save-password"),n=document.getElementById("profile-pw-feedback");s&&s.addEventListener("click",async()=>{var c,d,u;let o=((c=document.getElementById("profile-current-pw"))==null?void 0:c.value)||"",a=((d=document.getElementById("profile-new-pw"))==null?void 0:d.value)||"",i=((u=document.getElementById("profile-confirm-pw"))==null?void 0:u.value)||"";if(!o){n&&(n.textContent="Current password is required.",n.className="text-sm text-vs-error");return}if(a.length<8){n&&(n.textContent="New password must be at least 8 characters.",n.className="text-sm text-vs-error");return}if(a!==i){n&&(n.textContent="Passwords do not match.",n.className="text-sm text-vs-error");return}s.disabled=!0,s.textContent="Updating...";let{ok:r,error:l}=await W.put("/auth/password",{current_password:o,new_password:a});s.disabled=!1,s.textContent="Update Password",r?(document.getElementById("profile-current-pw").value="",document.getElementById("profile-new-pw").value="",document.getElementById("profile-confirm-pw").value="",n&&(n.textContent="Password updated.",n.className="text-sm text-vs-success")):n&&(n.textContent=(l==null?void 0:l.message)||"Failed to update password.",n.className="text-sm text-vs-error")})}function Nb(){let e=document.getElementById("conversation-history-panel");if(!e)return;e.classList.contains("hidden")?(e.classList.remove("hidden"),Ob()):e.classList.add("hidden")}async function Ob(){let e=document.getElementById("conversation-list");if(!e)return;e.innerHTML='<div class="px-4 py-3 text-xs text-vs-text-ghost text-center">Loading...</div>';let{ok:t,data:s,error:n}=await W.get("/ai/conversations");if(!t||!(s!=null&&s.conversations)){e.innerHTML=`<div class="px-4 py-3 text-xs text-vs-text-ghost text-center">${h((n==null?void 0:n.message)||"Could not load conversations.")}</div>`;return}let o=s.conversations,a=B.get("activeConversationId");if(o.length===0){e.innerHTML='<div class="px-4 py-3 text-xs text-vs-text-ghost text-center">No conversations yet. Start chatting!</div>';return}e.innerHTML=o.map(i=>{let r=i.id===a,l=i.title||"Untitled conversation",c=i.updated_at?new Date(i.updated_at).toLocaleDateString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";return`
      <button class="vs-conv-item w-full text-left ${r?"vs-conv-item-active":""}"
              data-conversation-id="${h(i.id)}">
        <span class="mt-0.5 shrink-0 ${r?"text-vs-accent":"text-vs-text-ghost"}">${L.messageCircle}</span>
        <div class="min-w-0 flex-1">
          <div class="text-vs-text-primary truncate ${r?"font-medium":""}" style="font-size: var(--text-sm);">${h(l)}</div>
          <div class="vs-conv-time mt-0.5">${c}</div>
        </div>
        ${r?'<span class="mt-1 w-1.5 h-1.5 rounded-full bg-vs-accent shrink-0"></span>':""}
      </button>
    `}).join(""),e.querySelectorAll("[data-conversation-id]").forEach(i=>{i.addEventListener("click",()=>{let r=i.dataset.conversationId;Ha(r);let l=document.getElementById("conversation-history-panel");l&&l.classList.add("hidden")})})}async function Ha(e){let t=document.getElementById("chat-messages");if(!t)return;t.innerHTML='<div class="flex items-center justify-center h-full text-sm text-vs-text-ghost">Loading conversation...</div>';let{ok:s,data:n,error:o}=await W.get(`/ai/conversations/${e}`);if(!s||!(n!=null&&n.conversation)){B.set("activeConversationId",null),gr(null);try{localStorage.removeItem("vs-active-conversation")}catch{}t.innerHTML=Gn(),Wn();return}let a=n.conversation,i=a.prompts||[];B.set("activeConversationId",e),gr(a.page_scope||null);try{localStorage.setItem("vs-active-conversation",e)}catch{}if(i.length===0){t.innerHTML=Gn(),Wn();return}let r="",l=!1;for(let c of i){let{text:d,images:u,webRefUrl:p}=dy(c.user_prompt),m=u.length>0?`<div class="vs-msg-user-images">${u.map(y=>`<img src="${y}" class="vs-msg-user-image" />`).join("")}</div>`:"",f=p?`<div class="vs-msg-user-webref"><a href="${X(p)}" target="_blank" rel="noopener" title="${X(p)}">${L.globe} <span>${h(Do(p))}</span></a></div>`:"";if(r+=`
      <div class="mb-5">
        <div class="text-xs text-vs-text-ghost mb-1 font-medium">You</div>
        ${m}
        ${f}
        ${d?`<div class="text-sm text-vs-text-primary leading-relaxed">${h(d)}</div>`:""}
      </div>
    `,c.ai_message||c.ai_response||c.files_modified){let y="",g=typeof c.ai_message=="string"&&c.ai_message.trim()!==""?c.ai_message:c.ai_response;g&&(y=pr(g));let b="";if(c.files_modified)try{let k=JSON.parse(c.files_modified);if(Array.isArray(k)&&k.length>0){let $=k.map(E=>{let S=typeof E=="string"?E:E.path||E,_=typeof E=="object"&&E.action==="delete";return`<div class="vs-file-badge ${_?"vs-file-badge-deleted":"vs-file-badge-created"}">
                <span class="vs-file-badge-icon">${_?'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="12" y2="8"/></svg>':'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 8 6.5 11.5 13 5"/></svg>'}</span>
                <span>${h(String(S))}</span>
              </div>`}).join(""),x=k.length;b=`
              <div class="vs-files-section vs-files-done" style="animation: none;">
                <div class="vs-files-header">
                  <svg class="vs-files-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5H3.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V6L9 1.5Z"/><path d="M9 1.5V6h4.5"/></svg>
                  <span>Files updated</span>
                  <span class="vs-files-count">${x} file${x!==1?"s":""}</span>
                </div>
                <div class="vs-files-list">${$}</div>
              </div>`}}catch{}let v="";if(c.evaluation_issues)try{let k=JSON.parse(c.evaluation_issues);if(Array.isArray(k)&&k.length>0){let $=H=>H==="error"?"#ef4444":H==="warning"?"#d97706":"#6b7280",x=H=>H==="error"?"rgba(239,68,68,0.1)":H==="warning"?"rgba(217,119,6,0.1)":"rgba(107,114,128,0.1)",E={error:0,warning:0,info:0};k.forEach(H=>{E[H.severity]=(E[H.severity]||0)+1});let S=[];E.error&&S.push(`${E.error} error${E.error>1?"s":""}`),E.warning&&S.push(`${E.warning} warning${E.warning>1?"s":""}`),E.info&&S.push(`${E.info} suggestion${E.info>1?"s":""}`);let _=E.error>0?"error":E.warning>0?"warning":"info",q=_==="error"?"rgba(239,68,68,0.15)":_==="warning"?"rgba(217,119,6,0.15)":"var(--vs-border-subtle)",G=k.map(H=>`
              <div style="padding: 8px 12px; border-bottom: 1px solid var(--vs-border-subtle);">
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
                  <span style="font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; padding: 1px 5px; border-radius: 3px; color: ${$(H.severity)}; background: ${x(H.severity)};">${h(H.severity)}</span>
                  <span style="font-size: 11px; color: var(--vs-text-ghost);">${h(H.category||"")}</span>
                  ${H.file?`<span style="font-size: 11px; color: var(--vs-text-ghost); margin-left: auto; font-family: 'SF Mono', monospace; opacity: 0.7;">${h(H.file)}${H.line?":"+H.line:""}</span>`:""}
                </div>
                <div style="font-size: 12px; color: var(--vs-text-secondary); line-height: 1.4;">${h(H.description||"")}</div>
                ${H.suggested_fix?`<div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 6px; line-height: 1.3;">\u{1F4A1} ${h(H.suggested_fix)}</div>`:""}
              </div>
            `).join("");v=`
              <details class="vs-eval-details" style="margin-top: 8px; border: 1px solid ${q}; border-radius: var(--radius-md, 8px); overflow: hidden; background: var(--vs-bg-surface, var(--vs-bg-floating));">
                <summary style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; cursor: pointer; user-select: none; font-size: 12px; color: var(--vs-text-secondary); list-style: none;">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${$(_)}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
                    <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                  </svg>
                  <span>Expert Review \xB7 ${S.join(", ")}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: auto; opacity: 0.4; flex-shrink: 0;"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div style="border-top: 1px solid var(--vs-border-subtle);">
                  <div style="padding: 6px 12px; font-size: 10px; color: var(--vs-text-ghost); border-bottom: 1px solid var(--vs-border-subtle); line-height: 1.4;">These are heuristic suggestions \u2014 verify before applying.</div>
                  ${G}
                </div>
              </details>`}}catch{}let w=c.status==="error"?'<div class="mt-2 px-3 py-2 bg-vs-error-dim text-vs-error text-sm rounded-lg">This response encountered an error.</div>':"";r+=`
        <div class="mb-5">
          <div class="text-xs text-vs-text-ghost mb-1 font-medium">VoxelSite</div>
          <div class="vs-msg-ai-bubble">${y}</div>
          ${b}
          ${v}
          ${w}
        </div>
      `}else if(c.status==="streaming"&&!c.interrupted){l=!0;let y=c.id,g=c.status_message||"Generation in progress...";r+=`
        <div class="mb-5">
          <div class="text-xs text-vs-text-ghost mb-1 font-medium">VoxelSite</div>
          <div class="text-sm text-vs-text-tertiary leading-relaxed flex items-center gap-2">
            <svg class="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            ${h(g)}
            <button onclick="window.__vsCancelStreamingPrompt && window.__vsCancelStreamingPrompt(${y})"
              class="vs-btn vs-btn-ghost vs-btn-xs" style="margin-left: 4px; color: var(--vs-text-tertiary);">Stop</button>
          </div>
        </div>
      `}else c.status==="partial"?r+=`
        <div class="mb-5">
          <div class="text-xs text-vs-text-ghost mb-1 font-medium">VoxelSite</div>
          <div class="mt-1 px-3 py-2 text-sm rounded-lg" style="background: var(--vs-warning-dim, rgba(234,179,8,0.1)); color: var(--vs-warning, #eab308);">
            Generation was interrupted. Some files may be missing \u2014 send a follow-up prompt to complete the site.
          </div>
        </div>
      `:c.status==="error"&&(r+=`
        <div class="mb-5">
          <div class="text-xs text-vs-text-ghost mb-1 font-medium">VoxelSite</div>
          <div class="mt-1 px-3 py-2 bg-vs-error-dim text-vs-error text-sm rounded-lg">This response encountered an error.</div>
        </div>
      `);c.interrupted&&(r+=`
      <div class="mb-5 p-3 text-sm rounded-lg bg-vs-warning-dim text-vs-warning">
        Generation stopped before it finished. Repair the saved styles, or dismiss this interrupted request.
        <div class="flex gap-2 mt-2">
          <button class="vs-btn vs-btn-ghost vs-btn-xs" data-interrupted-action="repair" data-prompt-id="${c.id}">Repair styles</button>
          <button class="vs-btn vs-btn-ghost vs-btn-xs" data-interrupted-action="cancel" data-prompt-id="${c.id}">Dismiss</button>
        </div>
      </div>`)}t.innerHTML=r,t.querySelectorAll("[data-interrupted-action]").forEach(c=>c.addEventListener("click",async()=>{var f;let d=a.prompts.find(y=>String(y.id)===c.dataset.promptId);if(!d)return;let u=c.dataset.interruptedAction==="repair"?"/ai/repair-generation":"/ai/cancel-interrupted",p=Ze(u)||{prompt_id:d.id,version:d.version,draft_version:a.draft_version};c.disabled=!0;let m=await we(u,p);m.ok?(c.dataset.interruptedAction==="repair"&&kn(),Ha(e)):(T(((f=m.error)==null?void 0:f.message)||"The interrupted request still needs attention.","error"),c.disabled=!1)})),t.scrollTop=t.scrollHeight,window.__vsResumedToastByConversation||(window.__vsResumedToastByConversation={}),l&&!window.__vsResumedToastByConversation[e]&&(T("Resumed generation. Continuing from where you left off.","warning",4200),window.__vsResumedToastByConversation[e]=!0),l||delete window.__vsResumedToastByConversation[e],window.__vsCancelStreamingPrompt=async function(c){try{await W.post("/ai/cancel-generation",{prompt_id:c})}catch{}window.__vsResumedToastByConversation||(window.__vsResumedToastByConversation={}),window.__vsResumedToastByConversation[e]="__cancelled__",Ha(e)},l&&B.get("activeConversationId")===e&&!B.get("aiStreaming")?(window.__vsPollingCount||(window.__vsPollingCount={}),window.__vsPollingCount[e]=(window.__vsPollingCount[e]||0)+1,window.__vsPollingCount[e]<=60?setTimeout(()=>{B.get("activeConversationId")===e&&!B.get("aiStreaming")&&Ha(e)},2500):delete window.__vsPollingCount[e]):window.__vsPollingCount&&delete window.__vsPollingCount[e]}function Hb(){B.set("activeConversationId",null),gr(null);try{localStorage.removeItem("vs-active-conversation")}catch{}let e=document.getElementById("chat-messages");e&&(e.innerHTML=Gn(),Wn());let t=document.getElementById("conversation-history-panel");t&&t.classList.add("hidden");let s=document.getElementById("prompt-input");s&&s.focus()}function Pv(e){if(!e)return"Pages";let t=e.replace(/\.(php|html)$/i,"");if(t==="index")return"Home Page";let s=t.split("/");t=s[s.length-1];let n=t.split("-").filter(Boolean).map(o=>o.charAt(0).toUpperCase()+o.slice(1));return n.length?n.join(" "):t}function fr(){let e=document.getElementById("scope-label");if(!e)return;let t=window.__vsCurrentPreviewPath||null;e.textContent=Pv(t)}function gr(e){B.set("activePageScope",e||null),fr(),Wo()&&oo()}async function jb(){let e=document.getElementById("vs-pages-modal-overlay");e&&e.remove();let t=document.createElement("div");t.id="vs-pages-modal-overlay",t.className="vs-modal-overlay",t.innerHTML=`
    <div class="vs-modal" style="max-width: 560px; max-height: 80vh; display: flex; flex-direction: column;">
      <div class="vs-modal-header" style="flex-shrink: 0;">
        <h2 class="vs-modal-title">Your Pages</h2>
        <p class="vs-modal-desc">All pages on your website. Files scanned from the preview directory.</p>
      </div>
      <div style="height: 6px;"></div>
      <div id="vs-pages-modal-body" style="overflow-y: auto; flex: 1; padding: 0 24px 20px; min-height: 0;">
        <div class="text-sm text-vs-text-ghost py-8 text-center">Loading pages...</div>
      </div>
      <div class="vs-modal-footer" style="flex-shrink: 0;">
        <button id="vs-pages-modal-close" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Close</button>
      </div>
    </div>
  `,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-visible"));let s=()=>Be(t);t.querySelector("#vs-pages-modal-close").addEventListener("click",s),Re(t,s),t.addEventListener("keydown",d=>{d.key==="Escape"&&s()});let n=t.querySelector("#vs-pages-modal-body"),{ok:o,data:a,error:i}=await W.get("/pages?flat=1");if(!o||!Array.isArray(a==null?void 0:a.pages)){n.innerHTML=`
      <div class="text-sm text-vs-error py-6 text-center">
        ${h((i==null?void 0:i.message)||"Could not load pages.")}
      </div>
    `;return}let r=a.pages;if(!r.length){n.innerHTML=`
      <div class="text-center py-8">
        <div class="text-vs-text-ghost mb-2" style="opacity: 0.5;">${L.fileText.replace('width="14"','width="32"').replace('height="14"','height="32"')}</div>
        <p class="text-sm font-medium text-vs-text-secondary mb-1">No pages yet</p>
        <p class="text-xs text-vs-text-ghost">Go to Chat and describe the website you want to create.</p>
      </div>
    `;return}let l='<div style="display: flex; flex-direction: column; gap: 2px;">';r.forEach(d=>{let u=!!Number(d.is_homepage),p=d.title||d.slug||d.path,m=d.path||d.slug+".php",f="/"+m.replace(/\.php$/,"").replace(/^index$/,""),y=f==="/"?"/":f,g=Rb(d.slug),v=(window.__vsCurrentPreviewPath||"index.php")===m,w=d.size?(d.size/1024).toFixed(1)+" KB":"";l+=`
      <div class="vs-pages-modal-item ${v?"is-active":""}" data-slug="${h(d.slug)}" data-path="${h(m)}" data-title="${h(p)}" data-url="${h(y)}">
        <div style="display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1;">
          <span style="color: var(--vs-text-ghost); flex-shrink: 0;">${g}</span>
          <div style="min-width: 0; flex: 1;">
            <div style="font-size: 13px; font-weight: 550; color: var(--vs-text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              ${h(p)}${u?' <span style="font-size:10px; font-weight:600; color:var(--vs-accent); border: 1px solid var(--vs-accent); border-radius: 4px; padding: 0 4px; margin-left: 6px; vertical-align: middle;">HOME</span>':""}
            </div>
            <div style="font-size: 11px; color: var(--vs-text-ghost); font-family: var(--vs-font-mono); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              ${h(m)}${w?" \xB7 "+w:""}
            </div>
          </div>
        </div>
        <div class="vs-pages-modal-actions" style="display: flex; align-items: center; gap: 2px; flex-shrink: 0;">
          <button class="vs-btn vs-btn-ghost vs-btn-icon vs-pages-action" data-action="edit" title="Edit in Chat" style="width:28px;height:28px;">
            ${L.messageCircle}
          </button>
          <button class="vs-btn vs-btn-ghost vs-btn-icon vs-pages-action" data-action="preview" title="Open in Preview" style="width:28px;height:28px;">
            ${L.eye}
          </button>
          ${u?"":`
          <button class="vs-btn vs-btn-ghost vs-btn-icon vs-pages-action" data-action="delete" title="Delete in Chat" style="width:28px;height:28px;color:var(--vs-error);">
            ${L.trash2}
          </button>
          `}
        </div>
      </div>
    `}),l+="</div>",n.innerHTML=l;let c=t.querySelector(".vs-modal-desc");c&&(c.textContent=`${r.length} page${r.length!==1?"s":""} found on your website.`),n.querySelectorAll(".vs-pages-action").forEach(d=>{d.addEventListener("click",u=>{u.stopPropagation();let p=d.closest(".vs-pages-modal-item"),m=p.dataset.slug,f=p.dataset.path,y=p.dataset.title,g=p.dataset.url,b=d.dataset.action;if(b==="edit")gr(m),s(),fv(`Edit the "${y}" page (${g}): `);else if(b==="preview"){let v=document.getElementById("preview-iframe");v?(Wo()&&oo(),v.src=Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(f)+"&t="+Date.now(),window.__vsCurrentPreviewPath=f,fr(),s(),T(`Preview: ${y}`,"success")):window.open(Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(f),"_blank")}else if(b==="delete"){s();let v=`Delete the "${y}" page (${g}). Remove it completely: delete the file, remove it from the navigation in nav.php, remove it from the footer, and update any internal links on other pages that point to it.`;fv(v)}})}),n.querySelectorAll(".vs-pages-modal-item").forEach(d=>{d.addEventListener("click",u=>{if(u.target.closest(".vs-pages-action"))return;let p=d.dataset.path,m=d.dataset.title,f=document.getElementById("preview-iframe");f?(f.src=Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(p)+"&t="+Date.now(),window.__vsCurrentPreviewPath=p,fr(),s(),T(`Preview: ${m}`,"success")):window.open(Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(p),"_blank")})})}function Wn(){var e;document.querySelectorAll("[data-connect-ai-tool]").forEach(t=>t.addEventListener("click",()=>{window.__vsSettingsSection="settings-mcp"})),document.querySelectorAll("[data-quick-prompt]").forEach(t=>{t.addEventListener("click",()=>{let s=document.getElementById("prompt-input");s&&(s.value=t.dataset.quickPrompt,s.dataset.actionType=t.dataset.actionType||"free_prompt",s.focus(),s.setSelectionRange(0,s.value.length),s.dispatchEvent(new Event("input",{bubbles:!0})))})}),(e=document.getElementById("chat-new-design"))==null||e.addEventListener("click",()=>{ts()||br()||Cl()})}function Fb(){var s;let e=((s=B.get("user"))==null?void 0:s.role)==="owner";return`<div class="vs-empty-state">
    <h2 class="vs-empty-title">${(B.get("pages")||[]).length>0?"Your draft is ready to work on":"Connect your AI tool"}</h2>
    <p class="vs-empty-description">Have the conversation in your AI tool. Review its website changes here in Studio.</p>
    <div class="flex flex-wrap items-center justify-center gap-3">
      ${e?'<a href="#/settings" data-connect-ai-tool class="vs-btn vs-btn-primary vs-btn-sm">Connect your AI tool</a>':'<p class="text-sm text-vs-text-secondary">Ask the owner to connect your AI tool.</p>'}
      <a href="#/editor" class="vs-btn vs-btn-secondary vs-btn-sm">Open editor</a>
    </div>
    <p class="text-xs text-vs-text-tertiary mt-6">Built-in AI is not configured.${e?' <a href="#/settings" class="underline">Configure it in Settings</a> whenever you want.':" The owner can configure it in Settings."}</p>
  </div>`}function Dv(){var o;let e=No(B);["prompt-input","btn-send","btn-attach-image","btn-attach-website","btn-voice-input"].forEach(a=>{let i=document.getElementById(a);i&&(i.disabled=!e||a==="btn-send"&&B.get("aiStreaming"),e?i.removeAttribute("aria-describedby"):i.setAttribute("aria-describedby","built-in-ai-status"))});let t=document.getElementById("prompt-input");t&&(t.placeholder=e?"Describe what you want to build...":"Built-in AI is not configured");let s=document.querySelector(".vs-prompt-hint");s&&(s.hidden=!e);let n=document.getElementById("built-in-ai-status");!n&&t&&(n=document.createElement("p"),n.id="built-in-ai-status",n.className="text-xs text-vs-text-tertiary px-3 pb-2",(o=t.closest(".vs-prompt-container"))==null||o.appendChild(n)),n&&(n.hidden=e,n.textContent="Use your connected AI tool, or configure built-in AI in Settings.")}window.builtInAiAvailable=()=>No(B);window.builtInAiGuard=()=>No(B)?!1:(T("Built-in AI is not configured. Use your connected tool or open Settings.","info"),!0);B.on("aiConfigured",()=>{Dv();let e=document.getElementById("chat-messages");e!=null&&e.querySelector(".vs-empty-state")&&(e.innerHTML=Gn(),Wn())});function qv(){let e=B.get("lastExternalRevision");if(!e)return"";let t=Array.isArray(e.affected_files)?e.affected_files:[];return`<details class="px-5 py-3 border-b border-vs-border-subtle text-xs text-vs-text-secondary">
    <summary class="cursor-pointer">Draft updated by ${h(e.source||"Connected AI tool")}</summary>
    <p class="mt-2 break-words">${h(e.description||"Saved website changes.")}</p>
    ${t.length?`<ul class="mt-2 pl-4 list-disc">${t.map(s=>`<li class="break-words">${h(s)}</li>`).join("")}</ul>`:""}
    <p class="text-vs-text-tertiary mt-2">${h(e.created_at||"")}</p>
  </details>`}function gv(e){B.set("lastExternalRevision",e.last_external_revision||null);let t=document.getElementById("external-activity");t&&(t.innerHTML=qv())}function zb(){window.__vsExternalActivityTimer&&clearInterval(window.__vsExternalActivityTimer);let e=Od({read:()=>W.get("/settings/mcp/activity"),visible:()=>!document.hidden&&!!B.get("user"),busy:()=>!!B.get("aiStreaming"),initial:gv,changed:async t=>{var i,r,l,c,d,u,p;let s=(i=B.get("lastExternalRevision"))==null?void 0:i.id;gv(t);let n=await((l=(r=window.__vsEditorPage)==null?void 0:r.reconcileExternalDraft)==null?void 0:l.call(r,t)),o=await((d=(c=window.__vsCodeEditorModal)==null?void 0:c.reconcileExternalDraft)==null?void 0:d.call(c,t));if((u=n==null?void 0:n.failed)!=null&&u.length||(p=o==null?void 0:o.failed)!=null&&p.length)throw new Error("Draft files could not be refreshed.");di()||kn(),await Promise.all([fd(),So(),Cs({silent:!0})]);let a=t.last_external_revision;a&&a.id!==s&&T(`Draft updated by ${a.source||"Connected AI tool"}.`,"info")}});e.refresh(),window.__vsExternalActivityTimer=setInterval(()=>e.refresh(),15e3)}function Gn(){if(!No(B))return Fb();let e=B.get("pages")||[],t=e.length>0,s=new Set(e.map(v=>v.slug)),n=[{label:"Quiet gallery",prompt:"Build my website so it feels like walking into a quiet gallery: lots of air, few words, one image at a time, nothing competing for attention. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Neighborhood cafe",prompt:"Build my website so it feels like a busy neighborhood cafe at nine in the morning: warm, close-up, a little imperfect, full of specific details. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Magazine spread",prompt:"Design my website like an editorial magazine spread: strong headline typography, a clear grid, generous margins, photography that gets room to breathe. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Well-run office",prompt:"Build my website so it feels like a well-run professional office: calm, precise, trustworthy, no decoration for its own sake. The kind of site a lawyer or an accountant would be proud of. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Workshop, not showroom",prompt:"Build my website so it feels like a working craft workshop rather than a showroom: honest materials, dark and warm, close-ups of the work, plain confident language. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Loud and joyful",prompt:"Build my website loud and joyful: big type, two strong colors, an energetic rhythm, a sense of humor in the copy. Confident, not corporate. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Boutique hotel",prompt:"Build my website so it feels like arriving at a small boutique hotel: unhurried, refined, warm and muted, elegant typography, a few beautiful photographs. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Product launch",prompt:"Build my website like a focused product launch page: one clear promise at the top, proof and details below, a single obvious action, dark and sharp. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Farm stand",prompt:"Build my website so it feels like a farm stand on a Saturday morning: earthy colors, natural textures, friendly hand-made character, straightforward information. Decide the pages and sections from my site name and tagline.",type:"create_site"},{label:"Record sleeve",prompt:"Design my website with the character of a classic record sleeve: bold retro typography, a limited palette, one strong image, nostalgia without looking dated. Decide the pages and sections from my site name and tagline.",type:"create_site"}],o=[{label:"Create a Contact page",prompt:"Create a compelling Contact page with the business address, phone number, email, and operating hours presented in an elegant layout. Add a warm, inviting introductory paragraph. Include a map embed placeholder and clear call-to-action. Do NOT include a contact form \u2014 keep it focused on direct contact information.",type:"create_page"},{label:"Create an About page",prompt:"Create an engaging About page that tells the company story with warmth and authenticity. Include a mission statement section, a brief history or origin story, core values displayed in an attractive grid, and a team section placeholder. Use compelling copy that builds trust and connection.",type:"create_page"},{label:"Create a Services page",prompt:'Create a professional Services page with a hero section introducing the offerings. Display 4-6 services in an attractive card grid, each with an icon, title, short description, and CTA. Include a "Why Choose Us" section with key differentiators and a final call-to-action section.',type:"create_page"},{label:"Create a Portfolio page",prompt:"Create a visually stunning Portfolio or Work page with a filterable project gallery. Display projects as image cards with titles and categories. Include a hero section introducing the work, and a CTA at the bottom encouraging visitors to get in touch about their own project.",type:"create_page"},{label:"Create a Pricing page",prompt:"Create a clear, conversion-focused Pricing page with 3 pricing tiers displayed as elegant cards. Include a popular/recommended tier highlight, feature comparison list, and clear CTAs. Add a FAQ section below the pricing cards addressing common questions about billing and plans.",type:"create_page"},{label:"Create a Blog page",prompt:'Create a Blog or News index page with an attractive grid layout for articles. Include a featured post at the top with larger imagery, followed by a 2-3 column grid of recent posts. Each post card should show an image placeholder, title, date, excerpt, and a "Read more" link.',type:"create_page"},{label:"Create a FAQ page",prompt:"Create a helpful FAQ page with an accordion-style layout. Include 8-10 common questions organized by category. Add a hero section with a search-themed headline, and a CTA at the bottom for visitors whose questions weren't answered. Use smooth expand/collapse animations.",type:"create_page"},{label:"Create a Testimonials page",prompt:"Create a dedicated Testimonials page showcasing customer reviews. Display testimonials in an attractive card layout with star ratings, customer names, and company/role. Include a hero section and a CTA encouraging visitors to become the next success story.",type:"create_page"},...s.has("contact")?[]:[]].filter(v=>{let w=v.label.replace(/^Create (a |an )?/i,"").replace(/ page$/i,"").toLowerCase().replace(/\s+/g,"-");return!s.has(w)}),a=[{label:"Add a hero section",prompt:"Add a compelling hero section to the homepage with a bold headline, supporting subtext, a primary CTA button, and a background that matches the site's design language. Make it attention-grabbing and conversion-focused.",type:"enhance"},{label:"Add a call-to-action section",prompt:"Add a strong call-to-action section to the homepage, positioned before the footer. Use a contrasting background color, a compelling headline, brief supporting text, and a prominent button. Make it impossible to scroll past without noticing.",type:"enhance"},{label:"Add a testimonial section",prompt:"Add a testimonial section to the homepage displaying 3 customer quotes in an attractive card layout. Include star ratings, customer names with roles, and styled quotation marks. Make it feel genuine and trustworthy.",type:"enhance"},{label:"Add a features section",prompt:"Add a features or benefits section to the homepage with 4-6 items displayed in a grid. Each feature should have an icon, title, and short description. Use the site's existing design language and color palette.",type:"enhance"},{label:"Add a team section",prompt:"Add a team section to the about page (or homepage if no about page exists) showing 3-4 team members in a card grid. Include image placeholders, names, roles, and short bios. Style it to match the existing design.",type:"enhance"},{label:"Add a statistics section",prompt:'Add an impressive statistics/numbers section to the homepage with 3-4 large animated counters. Include metrics like "10+ Years Experience", "500+ Clients Served", "50+ Projects Completed". Use bold typography and the accent color.',type:"enhance"},{label:"Add a newsletter signup",prompt:`Add a newsletter signup section with an email input field and subscribe button. Include a compelling headline like "Stay in the loop" and a brief privacy note. Style it as an attractive banner that fits the site's design.`,type:"enhance"},{label:"Add a client logos bar",prompt:'Add a trusted-by/client logos section to the homepage. Create 5-6 placeholder logo areas in a horizontal row with subtle grayscale styling. Include a small heading like "Trusted by" or "Our Partners". Keep it minimal and professional.',type:"enhance"}],i=[{label:"Rewrite all page copy",prompt:"Review and rewrite all text content across the website to be more engaging, professional, and conversion-focused. Improve headlines to be more compelling, tighten body copy, and ensure consistent tone of voice throughout. Keep the existing structure and design intact.",type:"enhance"},{label:"Add engaging microcopy",prompt:'Enhance the website with thoughtful microcopy throughout \u2014 improve button labels to be action-oriented (e.g., "Get Started" instead of "Submit"), add helpful placeholder text in forms, and add subtle contextual helper text. Make every word earn its place.',type:"enhance"},{label:"Improve page headings",prompt:'Review and improve all page headings and subheadings across the website. Make them more compelling, benefit-focused, and emotionally engaging. Replace generic headlines like "Our Services" with specific value propositions like "Solutions That Drive Growth".',type:"enhance"},{label:"Add detailed service descriptions",prompt:"Expand the services section with detailed, persuasive descriptions for each service. Include the problem each service solves, key benefits, and a subtle CTA. Write in a tone that demonstrates expertise while remaining accessible.",type:"enhance"}],r=[{label:"Add a contact form",prompt:"Add a well-designed contact form with fields for name, email, phone (optional), and message. Include validation styling, a clear submit button, and a brief privacy statement. Place it prominently on the contact page or add a new contact section.",type:"enhance"},{label:"Add social proof elements",prompt:'Add social proof elements across the website \u2014 star ratings near CTAs, a "trusted by X+ customers" badge in the hero, review snippets in strategic locations, and certification or award logos. Make visitors feel confident choosing this business.',type:"enhance"},{label:"Improve navigation flow",prompt:"Review and optimize the website navigation for better user flow. Ensure the nav menu is clear and logically ordered, add breadcrumbs where helpful, improve mobile navigation, and ensure every page has clear next-step CTAs. Make it effortless to find information.",type:"enhance"},{label:"Add a sticky header CTA",prompt:'Add a subtle, persistent call-to-action button in the header/navigation that stays visible while scrolling. Use the accent color and action-oriented text like "Get a Quote" or "Book Now". Make it noticeable but not intrusive.',type:"enhance"}],l=[{label:"Add a process/how-it-works",prompt:'Add a "How It Works" section to the homepage with 3-4 numbered steps explaining the process of working together. Use icons, clear titles, and brief descriptions. Include connecting lines or arrows between steps for visual flow.',type:"enhance"},{label:"Add a guarantee section",prompt:"Add a trust-building guarantee or promise section with an appropriate icon (shield, checkmark), a bold guarantee statement, and supporting details. Position it near a CTA to reduce purchase anxiety. Style it to stand out without being gaudy.",type:"enhance"},{label:"Add an awards section",prompt:"Add a professional awards, certifications, or credentials section. Display 3-5 achievement badges or logos in a clean horizontal layout with a subtle heading. This builds authority and trust with visitors.",type:"enhance"},{label:"Add a comparison table",prompt:'Add a "Why Choose Us" comparison table showing how this business compares to alternatives. Use checkmarks and X marks, highlight the business column, and include 5-7 comparison points. Make the choice feel obvious.',type:"enhance"}],c=[{label:"Make the design more vibrant",prompt:"Enhance the website's visual energy \u2014 increase color saturation, add subtle gradient accents, brighten CTA buttons, and introduce hover animations on interactive elements. Keep the same layout and structure, but make everything feel more alive and dynamic.",type:"enhance"},{label:"Make the design more premium",prompt:"Elevate the website's perceived quality \u2014 refine typography with better font sizing and spacing, add subtle shadows and depth, use more refined color transitions, and polish all micro-interactions. Make every detail feel intentional and high-end.",type:"enhance"},{label:"Improve mobile responsiveness",prompt:"Review and enhance the mobile experience across all pages. Ensure text is readable without zooming, tap targets are appropriately sized, images scale correctly, navigation is thumb-friendly, and spacing works on small screens. Test at 375px width.",type:"enhance"},{label:"Add hover animations",prompt:"Add polished hover animations throughout the website \u2014 subtle lift effects on cards, smooth color transitions on buttons, image zoom on gallery items, and underline animations on links. Keep animations under 300ms and use appropriate easing functions. Subtle is key.",type:"enhance"},{label:"Refine the color palette",prompt:"Analyze and refine the current color palette for better harmony and contrast. Ensure sufficient contrast ratios for accessibility, unify accent usage, add complementary shades for depth, and ensure colors work well together across all sections.",type:"enhance"},{label:"Improve typography",prompt:"Refine the typography across all pages \u2014 establish clear heading hierarchy, improve line heights and letter spacing, choose more distinctive font pairings, and ensure consistent sizing. Make the type system feel professional and intentional.",type:"enhance"},{label:"Add smooth scroll effects",prompt:"Add subtle scroll-triggered animations throughout the website \u2014 fade-in-up effects for content sections, staggered reveals for card grids, and parallax-lite effects on hero backgrounds. Keep animations tasteful and performant. Use CSS transitions and Intersection Observer.",type:"enhance"},{label:"Add a dark mode toggle",prompt:"Add a dark/light mode toggle to the website header. Implement a full dark color scheme with appropriate backgrounds, text colors, and adjusted shadows. Save the user's preference in localStorage. Ensure all sections look great in both modes.",type:"enhance"}],d=[{label:"Switch to a dark theme",prompt:"Transform the entire website to a sophisticated dark theme. Use deep backgrounds (#0a0a0a to #1a1a1a range), light text, adjusted image treatments, and refined shadows that work on dark surfaces. Keep the same structure and content but make everything feel cinematic and premium.",type:"enhance"},{label:"Switch to a light theme",prompt:"Transform the entire website to a clean, bright light theme. Use white and light gray backgrounds, dark text, airy whitespace, and subtle shadows. Keep the same structure and content but make everything feel fresh, open, and approachable.",type:"enhance"},{label:"Redesign with glassmorphism",prompt:"Redesign the website using glassmorphism design language \u2014 frosted glass cards, translucent overlays, soft blurred backgrounds, and subtle border highlights. Keep the existing content and layout structure but give every element the glass treatment.",type:"enhance"},{label:"Make it more minimalist",prompt:"Simplify the website's design \u2014 increase whitespace, reduce decorative elements, use a more restrained color palette (2-3 colors max), and strip away anything that doesn't serve a purpose. Less is more. Keep all content but let it breathe.",type:"enhance"}],u,p,m;if(!t)p="What are we building?",m="Describe your website and watch it appear in the preview. Every detail is a conversation away.",u=id(n).slice(0,6);else{p="What\u2019s next?",m="Your site is live in preview. Pick a suggestion or describe any change you want.";let v=[...o,...o,...a,...i,...r,...l,...c,...d];u=id(v).slice(0,6);let w=new Set;if(u=u.filter(k=>w.has(k.label)?!1:(w.add(k.label),!0)),u.length<6){let k=id(v).filter($=>!w.has($.label));for(let $ of k){if(u.length>=6)break;u.push($),w.add($.label)}}}let f=u.map(v=>`<button data-quick-prompt="${h(v.prompt).replace(/"/g,"&quot;")}" data-action-type="${v.type}"
      class="vs-style-card">${h(v.label)}</button>`).join(`
        `),y=B.get("user"),b=t&&((y==null?void 0:y.role)==="owner"||(y==null?void 0:y.role)==="editor")?`
      <div class="vs-animate-in vs-stagger-5" style="margin-top: 16px; text-align: center;">
        <button id="chat-new-design" class="vs-btn vs-btn-ghost vs-btn-xs" style="color: var(--vs-text-ghost);">
          ${L.filePlus} Start a new design from scratch
        </button>
      </div>
  `:"";return`
    <div class="vs-empty-state">
      <div class="vs-empty-icon vs-animate-in vs-stagger-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path class="voxel-top" style="opacity:1" fill="currentColor" d="M12 3L20 7.5L12 12L4 7.5Z"/>
          <path class="voxel-left" style="opacity:0.7" fill="currentColor" d="M4 7.5L12 12L12 21L4 16.5Z"/>
          <path class="voxel-right" style="opacity:0.4" fill="currentColor" d="M20 7.5L12 12L12 21L20 16.5Z"/>
        </svg>
      </div>
      <h2 class="vs-empty-title vs-animate-in vs-stagger-2">${p}</h2>
      <p class="vs-empty-description vs-animate-in vs-stagger-3">
        ${m}
      </p>
      <div class="vs-style-grid vs-animate-in vs-stagger-4">
        ${f}
      </div>
      ${b}
    </div>
  `}function id(e){let t=[...e];for(let s=t.length-1;s>0;s--){let n=Math.floor(Math.random()*(s+1));[t[s],t[n]]=[t[n],t[s]]}return t}function Ub(){return`
    <footer class="vs-statusbar">
      <div class="flex items-center gap-3">
        <button id="btn-undo-status" class="vs-btn vs-btn-ghost vs-btn-xs" title="Undo (\u2318Z)">
          ${L.undo} Undo
        </button>
        <button id="btn-redo-status" class="vs-btn vs-btn-ghost vs-btn-xs" title="Redo (\u2318\u21E7Z)">
          ${L.redo} Redo
        </button>
        <button id="btn-preview-site" class="vs-btn vs-btn-ghost vs-btn-xs">
          ${L.externalLink} Preview
        </button>
        <button id="btn-snapshot" class="vs-btn vs-btn-ghost vs-btn-xs">
          ${L.camera} Snapshot
        </button>
      </div>
      <div class="flex items-center gap-2">
        <button id="btn-download" class="vs-btn vs-btn-ghost vs-btn-xs" title="Download your website">
          ${L.download} Download
        </button>
        <span id="publish-state-label" class="text-2xs text-vs-text-ghost">Checking changes...</span>
        <div class="vs-publish-split">
          <button id="btn-publish"
            class="vs-btn vs-btn-primary vs-btn-xs vs-publish-main">
            ${L.publish} Publish
          </button>
          <button id="btn-publish-menu"
            class="vs-btn vs-btn-primary vs-btn-xs vs-publish-chevron"
            title="More publish options">
            ${L.chevronUp}
          </button>
        </div>
      </div>
    </footer>
  `}function Vb(){let e=B.get("route");return`
    <nav class="vs-mobile-nav" aria-label="Mobile navigation">
      ${_b().map(n=>{if(n.route==="more")return`
        <button class="vs-mobile-nav-item ${!za(e)||Mv().some(i=>e===i.route||e.startsWith(i.route+"/"))?"vs-mobile-nav-item-active":""}" id="btn-mobile-more" aria-label="More" aria-haspopup="dialog" aria-controls="mobile-more-sheet" aria-expanded="false">
          ${L[n.icon]||L.layoutGrid}
          <span>${n.label}</span>
        </button>
      `;let o=e===n.route||e.startsWith(n.route+"/");return`
      <a href="#/${n.route}"
         class="vs-mobile-nav-item ${o?"vs-mobile-nav-item-active":""}"
         aria-label="${n.label}">
        ${L[n.icon]||L.layoutGrid}
        <span>${n.label}</span>
      </a>
    `}).join("")}
    </nav>
  `}function Wb(){let e=B.get("user"),t=e==null?void 0:e.role,s=B.get("theme"),n=Mv().map(o=>`
      <a href="#/${o.route}" class="vs-mobile-more-item" data-mobile-more-nav>
        ${L[Lv[o.route]]||L.layoutGrid} ${o.label}
      </a>
    `).join("");return n&&(n+='<div class="vs-mobile-more-divider"></div>'),t==="owner"&&(n+=`
      <a href="#/settings" class="vs-mobile-more-item" data-mobile-more-nav>
        ${L.settings} Settings
      </a>
    `),n+=`
    <a href="#/profile" class="vs-mobile-more-item" data-mobile-more-nav>
      ${L.pencil} Edit Profile
    </a>
  `,t==="owner"&&(n+=`
      <a href="#/team" class="vs-mobile-more-item" data-mobile-more-nav>
        ${L.users} Team Members
      </a>
    `),(t==="owner"||t==="editor")&&(n+=`
      <button id="btn-mobile-prompts" class="vs-mobile-more-item">
        ${L.zap} Prompts
      </button>
    `),n+=`
    <div class="vs-mobile-more-divider"></div>
    <button id="btn-mobile-theme" class="vs-mobile-more-item">
      ${s==="dark"?L.sun:L.moon}
      ${s==="dark"?"Light mode":"Dark mode"}
    </button>
    <div class="vs-mobile-more-divider"></div>
    <button id="btn-mobile-publish" class="vs-mobile-more-item" style="color: var(--vs-accent-text); font-weight: 600;">
      ${L.publish} Publish
    </button>
    <div class="vs-mobile-more-divider"></div>
    <button id="btn-mobile-logout" class="vs-mobile-more-item" style="color: var(--vs-error);">
      ${L.logOut} Sign Out
    </button>
  `,`
    <div id="mobile-more-sheet" class="vs-mobile-more-sheet" aria-hidden="true" inert>
      <div class="vs-mobile-more-backdrop" id="mobile-more-backdrop"></div>
      <div class="vs-mobile-more-content" role="dialog" aria-modal="true" aria-labelledby="mobile-more-title" tabindex="-1">
        <div class="vs-mobile-more-header">
          <span id="mobile-more-title" class="vs-mobile-more-title">${h((e==null?void 0:e.name)||"Menu")}</span>
          <button id="btn-mobile-more-close" class="vs-mobile-more-close" aria-label="Close menu">${L.x}</button>
        </div>
        ${n}
      </div>
    </div>
  `}function Gb(){if(!mr())return;let e=document.getElementById("btn-mobile-more"),t=document.getElementById("mobile-more-sheet"),s=document.getElementById("mobile-more-backdrop"),n=document.getElementById("btn-mobile-more-close"),o;function a(){!t||o||(t.inert=!1,t.removeAttribute("aria-hidden"),t.classList.add("vs-sheet-open"),e==null||e.setAttribute("aria-expanded","true"),o=Hi(t.querySelector(".vs-mobile-more-content"),{initialFocus:n,returnFocus:e,onEscape:i}))}function i(){o==null||o(),o=null,e==null||e.setAttribute("aria-expanded","false"),t&&(t.inert=!0,t.setAttribute("aria-hidden","true")),t==null||t.classList.remove("vs-sheet-open")}e&&e.addEventListener("click",a),s&&s.addEventListener("click",i),n&&n.addEventListener("click",i),document.querySelectorAll("[data-mobile-more-nav]").forEach(u=>{u.addEventListener("click",i)});let r=document.getElementById("btn-mobile-prompts");r&&r.addEventListener("click",()=>{i(),cd()});let l=document.getElementById("btn-mobile-theme");l&&l.addEventListener("click",()=>{var u;Za(),i(),Je(),(u=document.getElementById("btn-mobile-more"))==null||u.focus()});let c=document.getElementById("btn-mobile-publish");c&&c.addEventListener("click",()=>{var u;i(),!ts()&&((u=document.getElementById("btn-publish"))==null||u.click())});let d=document.getElementById("btn-mobile-logout");d&&d.addEventListener("click",async()=>{i(),await W.post("/auth/logout"),window.location.href=Ce()})}function Kb(){return`
    <div id="command-palette" class="hidden fixed inset-0 z-[120]">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" data-command-overlay></div>
      <div class="absolute left-1/2 top-[12vh] w-[min(680px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-vs-border-subtle bg-vs-bg-surface shadow-2xl overflow-hidden">
        <div class="px-3 py-3">
          <input id="command-palette-input" type="text" autocomplete="off"
            class="w-full text-sm text-vs-text-primary placeholder:text-vs-text-ghost focus:outline-none"
            style="background: var(--vs-bg-inset); border: 1px solid var(--vs-border-subtle); border-radius: 10px; padding: 10px 14px; transition: border-color 0.15s;"
            onfocus="this.style.borderColor='var(--vs-accent)'"
            onblur="this.style.borderColor='var(--vs-border-subtle)'"
            placeholder="Search prompts...">
        </div>
        <div id="command-palette-results" class="max-h-[56vh] overflow-y-auto p-2">
          <div class="px-3 py-2 text-xs text-vs-text-ghost">No matching prompts.</div>
        </div>
        <div class="px-4 py-2 border-t border-vs-border-subtle text-[11px] text-vs-text-ghost flex items-center justify-between">
          <span>\u2191 \u2193 move</span>
          <span>Enter insert</span>
          <span>\u2318P pin</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  `}function Nv(){let e=(t,s,n,o,a)=>({id:t,title:s,meta:n,group:n,shortcut:"",keywords:o,prompt:a,run:()=>Fv(a)});return[e("gs-build-site","Build a complete website","Getting Started","create site business launch","Create a complete high-conversion website for my business with Home, About, Services, and Contact pages. Write all content based on my business info."),e("gs-redesign","Redesign the entire site","Getting Started","redesign restyle brand refresh","Redesign the entire website with a premium modern visual style. Update colors, typography, spacing, and section rhythm across all pages."),e("gs-write-content","Write all page content","Getting Started","content copy text write","Write compelling, professional content for every page on the site. Use my business info and target audience to guide the tone."),e("pg-add","Add a new page","Pages","page add new create","Add a new page called [Page Name] and include it in the navigation."),e("pg-about","Create About page","Pages","about us story team","Create a compelling About page with our story, mission, values, and a team section."),e("pg-services","Create Services page","Pages","services offerings","Create a Services page showcasing the services we offer with cards, icons, descriptions, and CTAs."),e("pg-pricing","Create Pricing page","Pages","pricing plans cost","Create a Pricing page with [number] tiers, a comparison table, feature lists, and a FAQ section."),e("pg-portfolio","Create Portfolio page","Pages","portfolio work projects gallery","Create a Portfolio page with a filterable grid showing our best projects with images and descriptions."),e("pg-blog","Create Blog listing page","Pages","blog articles posts news","Create a Blog page with card-based article listing, categories, dates, and a sidebar."),e("pg-faq","Create FAQ page","Pages","faq questions answers","Create a FAQ page with accordion-style questions organized by category. Include at least 10 questions."),e("pg-testimonials","Create Testimonials page","Pages","testimonials reviews proof","Create a Testimonials page with customer reviews in card layout with names, roles, and star ratings."),e("pg-careers","Create Careers page","Pages","careers jobs hiring","Create a Careers page with open positions, company culture section, and benefits overview."),e("pg-events","Create Events page","Pages","events calendar schedule","Create an Events page listing upcoming events with dates, locations, and registration links."),e("pg-gallery","Create Photo Gallery page","Pages","gallery photos lightbox","Create a Photo Gallery page with a responsive image grid and lightbox effect."),e("pg-404","Create custom 404 page","Pages","404 not found error","Create a custom 404 error page with a friendly message and links back to key pages."),e("pg-landing","Create landing page","Pages","landing campaign conversion","Create a high-conversion landing page for [product/campaign] with hero, benefits, social proof, and CTA."),e("pg-privacy","Create Privacy Policy","Pages","privacy policy legal gdpr","Create a Privacy Policy page covering data collection, cookies, and user rights."),e("pg-terms","Create Terms of Service","Pages","terms service legal","Create a Terms of Service page covering usage terms, disclaimers, and liability."),e("pg-rename","Rename a page","Pages","rename page title slug","Rename the [old page name] page to [new page name] and update all navigation links."),e("pg-delete","Delete a page","Pages","delete remove page","Delete the [page name] page and remove it from the navigation."),e("nav-update","Update navigation menu","Navigation & Layout","nav menu links order","Update the navigation menu to include these links in this order: [Home, About, Services, Contact]."),e("nav-dropdown","Add dropdown to navigation","Navigation & Layout","dropdown submenu nested","Add a dropdown menu under [Menu Item] with sub-links: [Sub-link 1, Sub-link 2, Sub-link 3]."),e("nav-cta","Add CTA button to nav","Navigation & Layout","cta button nav header",'Add a prominent CTA button to the navigation that says "[Button Text]" and links to [page].'),e("nav-sticky","Make header sticky","Navigation & Layout","sticky fixed header","Make the header navigation sticky so it stays visible when scrolling."),e("nav-topbar","Add announcement bar","Navigation & Layout","announcement bar banner",'Add a slim announcement bar above the navigation: "[Your announcement text]".'),e("ft-update","Update the footer","Navigation & Layout","footer links columns","Update the footer with columns for Quick Links, Services, Contact Info, and Social Media."),e("ft-newsletter","Add newsletter to footer","Navigation & Layout","newsletter subscribe footer","Add a newsletter email signup form to the footer."),e("blk-hero","Add hero section","Content Blocks","hero banner headline","Add a hero section to [page name] with a bold headline, supporting text, and a CTA button."),e("blk-cta","Add call-to-action section","Content Blocks","cta call action","Add a CTA section to [page name] with headline, description, and button linking to [destination]."),e("blk-team","Add team section","Content Blocks","team members staff","Add a team section with photo cards for each member showing name, role, and bio."),e("blk-features","Add features grid","Content Blocks","features benefits cards icons","Add a features section with [number] cards using icons, headings, and descriptions."),e("blk-stats","Add statistics section","Content Blocks","stats numbers counter","Add a stats section showing: [years in business], [happy clients], [projects completed]."),e("blk-testimonials","Add testimonials section","Content Blocks","testimonials reviews quotes","Add a testimonials section with customer review cards including quotes and names."),e("blk-logos","Add client/partner logos","Content Blocks","logos clients partners trust","Add a trusted-by logo strip showing our client or partner logos."),e("blk-timeline","Add timeline section","Content Blocks","timeline history milestones","Add a visual timeline section showing our company milestones."),e("blk-process","Add how-it-works section","Content Blocks","process steps how works",'Add a "How It Works" section with [number] numbered steps explaining our process.'),e("blk-map","Add map section","Content Blocks","map location embed","Add an embedded map section showing our location at [address]."),e("blk-video","Add video section","Content Blocks","video youtube embed","Add a video section to [page name] with embedded video from [URL]."),e("blk-accordion","Add accordion/FAQ section","Content Blocks","accordion faq expand collapse","Add an accordion FAQ section to [page name] with questions: [Q1, Q2, Q3]."),e("blk-banner","Add promotional banner","Content Blocks","banner promo offer","Add a promotional banner highlighting: [your offer or promotion]."),e("blk-comparison","Add comparison table","Content Blocks","comparison table versus","Add a comparison table comparing [Plan A] vs [Plan B] vs [Plan C]."),e("ds-colors","Change brand colors","Design & Styling","colors palette brand","Change the brand colors to [primary] and [accent]. Update all buttons, headings, and accents."),e("ds-fonts","Change fonts","Design & Styling","fonts typography","Change fonts to [heading font] for headings and [body font] for body text."),e("ds-dark","Add dark mode style","Design & Styling","dark mode night","Redesign with a dark mode aesthetic \u2014 dark backgrounds, light text, accent colors."),e("ds-light","Make design light and clean","Design & Styling","light clean minimal","Make the design lighter and cleaner with whitespace, subtle shadows, minimal aesthetic."),e("ds-bold","Make design bold and vibrant","Design & Styling","bold vibrant colorful","Make the design more bold with stronger colors, larger headings, more visual impact."),e("ds-spacing","Improve section spacing","Design & Styling","spacing rhythm padding","Improve vertical rhythm and spacing between sections. Add more breathing room."),e("ds-buttons","Restyle all buttons","Design & Styling","buttons style rounded","Restyle all buttons to have [rounded/pill/square] corners with [hover effect]."),e("ds-animations","Add scroll animations","Design & Styling","animations scroll fade reveal","Add subtle scroll-reveal animations so content fades in as the user scrolls."),e("fm-contact","Add contact form","Forms","contact form email","Add a contact form with Name, Email, Phone, Subject, and Message fields with validation."),e("fm-booking","Add booking form","Forms","booking appointment","Add a booking form with Name, Email, Phone, Preferred Date, Time, and Notes."),e("fm-quote","Add quote request form","Forms","quote estimate request",'Add a "Get a Quote" form with Name, Email, Service Needed, Budget, and Details.'),e("fm-newsletter","Add newsletter signup","Forms","newsletter subscribe",'Add a newsletter signup form with email field and "Subscribe" button.'),e("fm-feedback","Add feedback form","Forms","feedback survey","Add a feedback form with Name, Email, Rating (1-5), and Comments."),e("fm-application","Add job application form","Forms","application job career","Add a job application form with Name, Email, Position, Experience, and message."),e("fm-rsvp","Add RSVP form","Forms","rsvp event register","Add an RSVP form for [event name] with Name, Email, Number of Guests, and Dietary needs."),e("fm-edit","Edit existing form","Forms","edit form update","Update the [form name] form: [describe your changes]."),e("seo-meta","Optimize page meta tags","SEO & Discovery","seo meta title description","Optimize meta title and description for every page. Make them compelling and keyword-rich."),e("seo-headings","Fix heading hierarchy","SEO & Discovery","headings h1 h2 hierarchy","Ensure every page has one H1 with properly nested H2 and H3 headings."),e("seo-alt","Add image alt text","SEO & Discovery","alt text images accessibility","Add descriptive alt text to all images for SEO and accessibility."),e("seo-schema","Improve schema markup","SEO & Discovery","schema structured data","Improve schema.org structured data to include LocalBusiness, BreadcrumbList, and FAQPage."),e("img-hero","Change hero image","Images & Media","hero image background","Replace the hero image on [page name] with [describe the image]."),e("img-gallery","Add image gallery","Images & Media","gallery photos grid","Add an image gallery to [page name] with [number] images in a responsive grid."),e("img-favicon","Update favicon","Images & Media","favicon icon tab","Update the website favicon to match our brand."),e("img-logo","Update logo","Images & Media","logo brand header","Update the website logo. [Describe your logo or instructions]."),e("mem-phone","Set phone number","Business Memory","phone number telephone","Our phone number is [insert phone number]."),e("mem-email","Set email address","Business Memory","email contact address","Our email address is [insert email address]."),e("mem-address","Set business address","Business Memory","address location office","Our business address is [insert full address]."),e("mem-hours","Set business hours","Business Memory","hours opening times","Our business hours are: [Mon-Fri: 9am-5pm, Sat: 10am-2pm, Sun: Closed]."),e("mem-name","Set business name","Business Memory","business name company","Our business name is [insert business name]."),e("mem-tagline","Set tagline/slogan","Business Memory","tagline slogan motto",'Our tagline is: "[insert tagline]".'),e("mem-about","Set business description","Business Memory","about description","We are a [type of business] that [what you do]. We serve [audience] and specialize in [specialties]."),e("mem-founded","Set founding year","Business Memory","founded year established","Our company was founded in [year]."),e("mem-team","Add team member info","Business Memory","team member person","[Name] is our [role/title]. [Short bio]."),e("mem-service","Add a service we offer","Business Memory","service offering product","We offer [service name]: [description, pricing]."),e("mem-usp","Set unique selling points","Business Memory","usp unique value differentiator","Our key differentiators are: [1. ..., 2. ..., 3. ...]."),e("soc-twitter","Set Twitter/X profile","Social & Contact","twitter x social","Our Twitter/X is [x.com/handle]."),e("soc-facebook","Set Facebook page","Social & Contact","facebook social","Our Facebook page is [facebook.com/page]."),e("soc-instagram","Set Instagram profile","Social & Contact","instagram social","Our Instagram is [instagram.com/handle]."),e("soc-linkedin","Set LinkedIn page","Social & Contact","linkedin professional","Our LinkedIn is [linkedin.com/company/name]."),e("soc-youtube","Set YouTube channel","Social & Contact","youtube video channel","Our YouTube channel is [youtube.com/@channel]."),e("soc-tiktok","Set TikTok profile","Social & Contact","tiktok social video","Our TikTok is [tiktok.com/@handle]."),e("soc-whatsapp","Set WhatsApp number","Social & Contact","whatsapp chat message","Our WhatsApp number is [insert number]."),e("soc-add-links","Add social links to site","Social & Contact","social links footer icons","Add social media icon links to the footer for all our profiles."),e("cta-buy","Add buy/order button","E-Commerce & CTA","buy order purchase",'Add a prominent "Order Now" button that links to [URL].'),e("cta-phone","Add click-to-call button","E-Commerce & CTA","phone call click",'Add a "Call Us" button that opens a phone call.'),e("cta-whatsapp","Add WhatsApp chat button","E-Commerce & CTA","whatsapp floating","Add a floating WhatsApp chat button in the bottom-right corner."),e("cta-trial","Add free trial CTA","E-Commerce & CTA","free trial signup",'Add a "Start Free Trial" section with headline, benefits, and signup button.'),e("cta-download","Add download CTA","E-Commerce & CTA","download pdf brochure","Add a download section for our [brochure/resource] with description and button."),e("mt-copyright","Update copyright year","Maintenance","copyright year footer","Update the copyright year in the footer to the current year."),e("mt-fix-links","Fix broken links","Maintenance","broken links fix","Check all links and fix any broken or dead links."),e("mt-update","Update page content","Maintenance","update change text",'On the [page name] page, change "[old text]" to "[new text]".'),e("mt-remove","Remove a section","Maintenance","remove delete section","Remove the [section name] section from the [page name] page."),e("mt-reorder","Reorder page sections","Maintenance","reorder move arrange","On [page name], reorder sections to: [Section 1, Section 2, Section 3]."),e("adv-cookie","Add cookie consent banner","Advanced","cookie consent gdpr","Add a GDPR-compliant cookie consent banner with Accept and Decline options."),e("adv-analytics","Add analytics tracking","Advanced","analytics google tracking","Add Google Analytics with measurement ID: [G-XXXXXXX]."),e("adv-custom-css","Add custom CSS","Advanced","custom css style","Add this custom CSS: [paste your CSS]."),e("adv-custom-js","Add custom JavaScript","Advanced","custom javascript code","Add this JavaScript snippet: [paste your code]."),e("adv-accessibility","Improve accessibility","Advanced","accessibility a11y wcag","Improve accessibility: add ARIA labels, ensure contrast ratios, make elements keyboard-navigable.")]}function Ov(e){try{let t=localStorage.getItem(e);if(!t)return[];let s=JSON.parse(t);return Array.isArray(s)?s:[]}catch{return[]}}function Hv(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function yr(){return Ov(Cv)}function gd(){return Ov(Sv)}function jv(e){let t=yr(),s=t.includes(e)?t.filter(o=>o!==e):[...t,e];Hv(Cv,s);let n=window.__vsCommandPalette||{query:"",activeIndex:0};ja(n.query||"",n.activeIndex||0)}function Yb(e){let t=gd().filter(n=>n!==e),s=[e,...t].slice(0,8);Hv(Sv,s)}function Fv(e){if(B.get("route")!=="chat"){Pt.navigate("chat"),setTimeout(()=>Fv(e),80);return}let t=document.getElementById("prompt-input");t&&(t.value=e,t.focus(),t.setSelectionRange(0,t.value.length),t.dispatchEvent(new Event("input",{bubbles:!0})))}function zv(e,t="free_prompt",s=!1){if(B.get("route")!=="chat"){Pt.navigate("chat"),setTimeout(()=>zv(e,t,s),80);return}let n=document.getElementById("prompt-input");n&&(n.value=e,n.dataset.actionType=t,s?hr():(n.focus(),n.setSelectionRange(0,n.value.length),n.dispatchEvent(new Event("input",{bubbles:!0}))))}function Na(){let e=document.getElementById("command-palette");return!!e&&!e.classList.contains("hidden")}function cd(e=""){let t=document.getElementById("command-palette"),s=document.getElementById("command-palette-input");!t||!s||(t.classList.remove("hidden"),s.value=e,s.focus(),s.select(),ja(e,0))}function Oa(){let e=document.getElementById("command-palette");e&&e.classList.add("hidden")}function Jb(e,t){let s=0,n=0,o=0;for(let a=0;a<t.length&&s<e.length;a++)t[a]===e[s]?(n+=a,o+=1,n-=Math.min(6,o),s+=1):o=0;return s<e.length?null:n}function Xb(e,t){let s=(e||"").trim().toLowerCase();if(!s)return 0;let n=`${t.title} ${t.meta} ${t.group} ${t.keywords}`.toLowerCase();if(n.startsWith(s))return 1;let o=n.indexOf(s);if(o>=0)return 20+o;let a=Jb(s,n);return a===null?null:70+a}function Zb(e){let t=(e||"").trim().toLowerCase(),s=Nv(),n=yr(),o=gd();return s.map(a=>{let i=Xb(t,a);if(i===null)return null;let r=n.includes(a.id)?-12:0,l=o.includes(a.id)?-8:0;return{...a,__score:i+r+l}}).filter(Boolean).sort((a,i)=>a.__score-i.__score||a.title.localeCompare(i.title))}function Qb(e){let t=Nv(),s=Object.fromEntries(t.map(u=>[u.id,u])),n=(e||"").trim(),o=[];if(n!==""){let u=Zb(e).slice(0,18);return u.length>0&&o.push({title:"Results",commands:u}),o}let a=gd(),i=yr(),r=new Set,l=a.map(u=>s[u]).filter(Boolean);l.length>0&&(o.push({title:"Recent",commands:l}),l.forEach(u=>r.add(u.id)));let c=i.map(u=>s[u]).filter(u=>u&&!r.has(u.id));return c.length>0&&(o.push({title:"Pinned",commands:c}),c.forEach(u=>r.add(u.id))),["Getting Started","Pages","Navigation & Layout","Content Blocks","Design & Styling","Forms","SEO & Discovery","Images & Media","Business Memory","Social & Contact","E-Commerce & CTA","Maintenance","Advanced"].forEach(u=>{let p=t.filter(m=>m.group===u&&!r.has(m.id));p.length>0&&(o.push({title:u,commands:p}),p.forEach(m=>r.add(m.id)))}),o}function ja(e,t=0){let s=document.getElementById("command-palette-results");if(!s)return;let n=Qb(e),o=n.flatMap(c=>c.commands),a=Math.max(0,Math.min(t,Math.max(0,o.length-1))),i=yr();if(window.__vsCommandPalette={commands:o,activeIndex:a,query:e},!o.length){s.innerHTML='<div class="px-3 py-2 text-xs text-vs-text-ghost">No matching prompts.</div>';return}let r="",l=0;n.forEach(c=>{r+=`<div class="px-2 pt-2 pb-1 text-[11px] uppercase tracking-[0.08em] text-vs-text-ghost">${h(c.title)}</div>`,c.commands.forEach(d=>{let u=l===a,p=i.includes(d.id);r+=`
        <div class="flex items-center gap-1 px-1 py-0.5">
          <button type="button"
            data-command-index="${l}"
            class="vs-cmd-item ${u?"vs-cmd-item-active":""}">
            <div class="min-w-0">
              <div class="vs-cmd-item-title">${h(d.title)}</div>
              <div class="vs-cmd-item-desc">${h(d.prompt?d.prompt.substring(0,80)+(d.prompt.length>80?"\u2026":""):d.meta)}</div>
            </div>
          </button>
          <button type="button"
            data-command-pin="${h(d.id)}"
            class="vs-cmd-pin ${p?"vs-cmd-pin-active":""}"
            title="${p?"Unpin":"Pin"}">
            ${p?"\u2605":"\u2606"}
          </button>
        </div>
      `,l+=1})}),s.innerHTML=r,s.querySelectorAll("[data-command-index]").forEach(c=>{c.addEventListener("click",()=>{let d=parseInt(c.dataset.commandIndex||"0",10);Uv(d)})}),s.querySelectorAll("[data-command-pin]").forEach(c=>{c.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation();let u=c.dataset.commandPin;u&&jv(u)})})}function Uv(e=null){let t=window.__vsCommandPalette||{commands:[],activeIndex:0},s=e===null?t.activeIndex:e,n=t.commands[s];n&&(Yb(n.id),Oa(),Promise.resolve(n.run()).catch(()=>{}))}function ey(){return`
    <div id="onboarding-modal" class="hidden fixed inset-0 z-[130]">
      <div class="absolute inset-0 bg-black/45 backdrop-blur-[2px]" data-onboarding-overlay></div>
      <div class="absolute left-1/2 top-[8vh] w-[min(760px,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-vs-border-subtle bg-vs-bg-surface shadow-2xl overflow-hidden">
        <div class="px-5 py-4 border-b border-vs-border-subtle flex items-center justify-between">
          <div>
            <h2 class="text-sm font-semibold text-vs-text-secondary">Guided Website Setup</h2>
            <p id="onboarding-step-label" class="text-xs text-vs-text-ghost mt-0.5">Step 1 of 3</p>
          </div>
          <button id="btn-close-onboarding" class="vs-btn vs-btn-ghost vs-btn-xs">Close</button>
        </div>
        <div class="px-5 pt-3">
          <div id="onboarding-step-indicator" class="grid grid-cols-3 gap-2"></div>
        </div>
        <div id="onboarding-step-body" class="px-5 py-4 max-h-[54vh] overflow-y-auto"></div>
        <div class="px-5 py-4 border-t border-vs-border-subtle flex items-center justify-between">
          <button id="btn-onboarding-prev" class="vs-btn vs-btn-ghost vs-btn-sm">Back</button>
          <div class="flex items-center gap-2">
            <button id="btn-onboarding-next" class="vs-btn vs-btn-secondary vs-btn-sm">Next</button>
            <button id="btn-onboarding-generate" class="vs-btn vs-btn-primary vs-btn-sm hidden">Build Website</button>
          </div>
        </div>
      </div>
    </div>
  `}function dr(){return{business_name:"",business_type:"",offer:"",audience:"",style:"modern-minimal",tone:"confident",pages:["home","about","services","contact"],content_mode:"ai"}}function Vn(){try{let e=localStorage.getItem(Ev);if(!e)return dr();let t=JSON.parse(e);return{...dr(),...t&&typeof t=="object"?t:{},pages:Array.isArray(t==null?void 0:t.pages)?t.pages:dr().pages}}catch{return dr()}}function Vv(e){try{localStorage.setItem(Ev,JSON.stringify(e))}catch{}}function ur(){let e=document.getElementById("onboarding-modal");e&&e.classList.add("hidden")}function hv(){let e=window.__vsOnboarding||{step:1,draft:Vn()},t=Math.max(1,Math.min(3,e.step||1)),s=e.draft||Vn(),n=document.getElementById("onboarding-step-indicator"),o=document.getElementById("onboarding-step-label"),a=document.getElementById("onboarding-step-body"),i=document.getElementById("btn-onboarding-prev"),r=document.getElementById("btn-onboarding-next"),l=document.getElementById("btn-onboarding-generate");if(!n||!o||!a||!i||!r||!l)return;let c=["Business Basics","Audience & Style","Pages & Content"];if(o.textContent=`Step ${t} of 3 \xB7 ${c[t-1]}`,n.innerHTML=c.map((d,u)=>{let p=u+1===t,m=u+1<t;return`
      <div class="rounded-lg border px-3 py-2 text-xs ${p?"border-vs-accent text-vs-text-secondary bg-vs-bg-inset":m?"border-vs-border-subtle text-vs-text-secondary":"border-vs-border-subtle text-vs-text-ghost"}">
        <div class="font-medium">${u+1}. ${h(d)}</div>
      </div>
    `}).join(""),t===1)a.innerHTML=`
      <div class="flex flex-col gap-4">
        <div>
          <label class="block text-sm text-vs-text-secondary mb-1">Business Name</label>
          <input id="onboard-business-name" type="text" class="vs-input w-full" value="${h(s.business_name)}" placeholder="e.g. Harbor & Pine Studio">
        </div>
        <div>
          <label class="block text-sm text-vs-text-secondary mb-1">Business Type</label>
          <input id="onboard-business-type" type="text" class="vs-input w-full" value="${h(s.business_type)}" placeholder="e.g. interior design studio">
        </div>
        <div>
          <label class="block text-sm text-vs-text-secondary mb-1">Core Offer</label>
          <textarea id="onboard-offer" class="vs-textarea w-full" rows="4" placeholder="What do you sell or provide?">${h(s.offer)}</textarea>
        </div>
      </div>
    `;else if(t===2)a.innerHTML=`
      <div class="flex flex-col gap-4">
        <div>
          <label class="block text-sm text-vs-text-secondary mb-1">Target Audience</label>
          <textarea id="onboard-audience" class="vs-textarea w-full" rows="3" placeholder="Who should this website attract?">${h(s.audience)}</textarea>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Visual Style</label>
            <select id="onboard-style" class="vs-input w-full">
              <option value="modern-minimal" ${s.style==="modern-minimal"?"selected":""}>Modern Minimal</option>
              <option value="bold-vibrant" ${s.style==="bold-vibrant"?"selected":""}>Bold Vibrant</option>
              <option value="elegant-classic" ${s.style==="elegant-classic"?"selected":""}>Elegant Classic</option>
              <option value="playful-creative" ${s.style==="playful-creative"?"selected":""}>Playful Creative</option>
              <option value="dark-premium" ${s.style==="dark-premium"?"selected":""}>Dark Premium</option>
            </select>
          </div>
          <div>
            <label class="block text-sm text-vs-text-secondary mb-1">Copy Tone</label>
            <select id="onboard-tone" class="vs-input w-full">
              <option value="confident" ${s.tone==="confident"?"selected":""}>Confident</option>
              <option value="friendly" ${s.tone==="friendly"?"selected":""}>Friendly</option>
              <option value="luxury" ${s.tone==="luxury"?"selected":""}>Luxury</option>
              <option value="playful" ${s.tone==="playful"?"selected":""}>Playful</option>
            </select>
          </div>
        </div>
      </div>
    `;else{let d=[{key:"home",label:"Home"},{key:"about",label:"About"},{key:"services",label:"Services"},{key:"portfolio",label:"Portfolio"},{key:"pricing",label:"Pricing"},{key:"blog",label:"Blog"},{key:"contact",label:"Contact"}];a.innerHTML=`
      <div class="flex flex-col gap-4">
        <div>
          <label class="block text-sm text-vs-text-secondary mb-2">Pages to Create</label>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${d.map(u=>`
              <label class="flex items-center gap-2 text-xs text-vs-text-secondary rounded-lg border border-vs-border-subtle px-2.5 py-2">
                <input type="checkbox" class="accent-[var(--vs-accent)]" data-onboard-page="${u.key}" ${s.pages.includes(u.key)?"checked":""}>
                <span>${u.label}</span>
              </label>
            `).join("")}
          </div>
        </div>
        <div>
          <label class="block text-sm text-vs-text-secondary mb-1">Content Mode</label>
          <select id="onboard-content-mode" class="vs-input w-full">
            <option value="ai" ${s.content_mode==="ai"?"selected":""}>AI writes content for me</option>
            <option value="placeholder" ${s.content_mode==="placeholder"?"selected":""}>Use realistic placeholder content</option>
            <option value="guided" ${s.content_mode==="guided"?"selected":""}>Leave structured blocks for my copy</option>
          </select>
        </div>
      </div>
    `}i.disabled=t===1,r.classList.toggle("hidden",t===3),l.classList.toggle("hidden",t!==3),ty()}function ty(){let e=window.__vsOnboarding||{draft:Vn()},t=()=>{var n,o,a,i,r,l,c,d,u,p,m;e.draft={...e.draft,business_name:((o=(n=document.getElementById("onboard-business-name"))==null?void 0:n.value)==null?void 0:o.trim())||e.draft.business_name||"",business_type:((i=(a=document.getElementById("onboard-business-type"))==null?void 0:a.value)==null?void 0:i.trim())||e.draft.business_type||"",offer:((l=(r=document.getElementById("onboard-offer"))==null?void 0:r.value)==null?void 0:l.trim())||e.draft.offer||"",audience:((d=(c=document.getElementById("onboard-audience"))==null?void 0:c.value)==null?void 0:d.trim())||e.draft.audience||"",style:((u=document.getElementById("onboard-style"))==null?void 0:u.value)||e.draft.style||"modern-minimal",tone:((p=document.getElementById("onboard-tone"))==null?void 0:p.value)||e.draft.tone||"confident",content_mode:((m=document.getElementById("onboard-content-mode"))==null?void 0:m.value)||e.draft.content_mode||"ai"};let s=document.querySelectorAll("[data-onboard-page]");s.length&&(e.draft.pages=Array.from(s).filter(f=>f.checked).map(f=>f.dataset.onboardPage).filter(Boolean)),Vv(e.draft),window.__vsOnboarding=e};["onboard-business-name","onboard-business-type","onboard-offer","onboard-audience","onboard-style","onboard-tone","onboard-content-mode"].forEach(s=>{let n=document.getElementById(s);n&&(n.addEventListener("input",t),n.addEventListener("change",t))}),document.querySelectorAll("[data-onboard-page]").forEach(s=>{s.addEventListener("change",t)})}function sy(e){let t={"modern-minimal":"Modern Minimal","bold-vibrant":"Bold Vibrant","elegant-classic":"Elegant Classic","playful-creative":"Playful Creative","dark-premium":"Dark Premium"},s={confident:"confident and clear",friendly:"friendly and approachable",luxury:"refined and premium",playful:"energetic and playful"},n=(e.pages&&e.pages.length?e.pages:["home","about","services","contact"]).map(a=>a.charAt(0).toUpperCase()+a.slice(1)).join(", "),o=e.content_mode==="placeholder"?"Use realistic placeholder copy that feels context-aware.":e.content_mode==="guided"?"Use structured content blocks that clearly indicate where final copy goes.":"Write complete high-quality content for all pages.";return[`Create a complete website for ${e.business_name||"my business"}.`,e.business_type?`Business type: ${e.business_type}.`:"",e.offer?`Core offer: ${e.offer}.`:"",e.audience?`Target audience: ${e.audience}.`:"",`Style preference: ${t[e.style]||"Modern Minimal"}.`,`Copy tone: ${s[e.tone]||"confident and clear"}.`,`Build these pages: ${n}.`,o,"Use a premium visual hierarchy, strong CTA strategy, and conversion-focused section flow."].filter(Boolean).join(" ")}function ny(){let e=document.querySelector("[data-onboarding-overlay]");e&&e.addEventListener("click",()=>ur());let t=document.getElementById("btn-close-onboarding");t&&t.addEventListener("click",()=>ur());let s=document.getElementById("btn-onboarding-prev");s&&s.addEventListener("click",()=>{let a=window.__vsOnboarding||{step:1,draft:Vn()};a.step=Math.max(1,(a.step||1)-1),window.__vsOnboarding=a,hv()});let n=document.getElementById("btn-onboarding-next");n&&n.addEventListener("click",()=>{let a=window.__vsOnboarding||{step:1,draft:Vn()};a.step=Math.min(3,(a.step||1)+1),window.__vsOnboarding=a,hv()});let o=document.getElementById("btn-onboarding-generate");o&&o.addEventListener("click",()=>{let i=(window.__vsOnboarding||{step:3,draft:Vn()}).draft||Vn(),r=sy(i);try{localStorage.setItem(kb,"1")}catch{}Vv(i),ur(),zv(r,"create_site",!0)})}function oy(){let e=document.getElementById("btn-theme-toggle");e&&e.addEventListener("click",()=>{var R,P;let C=Za()==="light";e.innerHTML=C?L.sun:L.moon,e.title=C?"Switch to dark":"Switch to light",window.__vsEditorPage&&((R=window.monaco)!=null&&R.editor)&&window.monaco.editor.setTheme(Cn()),document.getElementById("vs-code-editor-overlay")&&((P=window.monaco)!=null&&P.editor)&&window.monaco.editor.setTheme(Cn())}),document.querySelectorAll(".vs-nav-group").forEach(I=>{I.addEventListener("click",()=>{let C=I.dataset.target;C&&Pt.navigate(C)})}),Pb();let t=document.getElementById("btn-command-palette");t&&t.addEventListener("click",()=>{cd()});let s=document.querySelector("[data-command-overlay]");s&&s.addEventListener("click",()=>Oa());let n=document.getElementById("command-palette-input");n&&(n.addEventListener("input",()=>{ja(n.value,0)}),n.addEventListener("keydown",I=>{let C=window.__vsCommandPalette||{commands:[],activeIndex:0};if((I.metaKey||I.ctrlKey)&&I.key.toLowerCase()==="p"){I.preventDefault();let j=C.commands[C.activeIndex];j&&jv(j.id);return}if(I.key==="ArrowDown"){I.preventDefault(),ja(n.value,C.activeIndex+1);return}if(I.key==="ArrowUp"){I.preventDefault(),ja(n.value,C.activeIndex-1);return}if(I.key==="Enter"){I.preventDefault(),Uv();return}I.key==="Escape"&&(I.preventDefault(),Oa())})),ny();let o=document.getElementById("btn-user-menu"),a=document.getElementById("user-dropdown");o&&a&&(o.addEventListener("click",I=>{I.stopPropagation(),a.classList.toggle("hidden")}),document.addEventListener("click",I=>{!a.classList.contains("hidden")&&!a.contains(I.target)&&I.target!==o&&!o.contains(I.target)&&a.classList.add("hidden")})),["btn-edit-profile","btn-team-nav","btn-settings-nav"].forEach(I=>{let C=document.getElementById(I);C&&a&&C.addEventListener("click",()=>{a.classList.add("hidden")})});let i=document.getElementById("btn-logout");i&&i.addEventListener("click",async()=>{await W.post("/auth/logout"),window.location.href=Ce()});let r=document.getElementById("btn-undo-status");r&&r.addEventListener("click",()=>{ts()||yv()});let l=document.getElementById("btn-redo-status");l&&l.addEventListener("click",()=>{ts()||xv()});let c=document.getElementById("btn-preview-site");c&&c.addEventListener("click",()=>{window.open(Ce("api/router.php")+"?_path=%2Fpreview&path=index.php","_blank")});let d=document.getElementById("btn-snapshot");d&&d.addEventListener("click",async()=>{if(ts())return;d.disabled=!0,Ys("Creating snapshot...");let{ok:I,error:C}=await we("/snapshots/capture",Ze("/snapshots/capture")||{domain:"draft",label:"Manual snapshot"});d.disabled=!1,Ys(I?"\u2713 Snapshot saved":"\u2717 "+((C==null?void 0:C.message)||"Snapshot failed"),I?"success":"error",4e3)});let u=document.getElementById("btn-download");u&&((async()=>{var R;let{ok:I,data:C}=await W.get("/settings");((R=C==null?void 0:C.settings)==null?void 0:R.last_published_at)||(u.disabled=!0,u.title="Publish your site first to enable download.",u.classList.add("opacity-40"))})(),u.addEventListener("click",()=>{u.disabled||ts()||ry()}));let p=document.getElementById("btn-publish");p&&($o(),p.addEventListener("click",async()=>{var Ge,kt,qt,D,N,te;let I=Ua();if(I.publishing)return;if(I.hasChanges===!1){T("No unpublished changes to publish.","warning");return}let C=I.counts||{added:0,modified:0,deleted:0},j=Number(C.added||0)+Number(C.modified||0)+Number(C.deleted||0),R=localStorage.getItem("vs_publish_snapshot"),O=await iy({totalChanges:j,snapshotDefault:R===null?!0:R!=="false"});if(!O||ts())return;localStorage.setItem("vs_publish_snapshot",String(O.createSnapshot)),I.publishing=!0,$o(),Ys("Publishing...");let U;try{U=sessionStorage.getItem("vs_pending_publish")}catch{}U||(U=`publish_${crypto.randomUUID().replaceAll("-","")}`);try{sessionStorage.setItem("vs_pending_publish",U)}catch{}let ee=await W.post("/publish",{create_snapshot:O.createSnapshot,operation_id:U}),pe=0;for(;ee.ok&&((kt=(Ge=ee.data)==null?void 0:Ge.operation)==null?void 0:kt.status)==="applying"&&pe++<100;)Ys(`Publishing... checkpoint ${ee.data.operation.checkpoint}`),ee=await W.post("/publish",{create_snapshot:O.createSnapshot,operation_id:U,checkpoint:ee.data.operation.checkpoint});let{data:be,error:Fe}=ee,st=ee.ok&&((qt=be==null?void 0:be.operation)==null?void 0:qt.status)==="succeeded";if(st||["failed_restored","expired","cancelled"].includes((D=be==null?void 0:be.operation)==null?void 0:D.status))try{sessionStorage.removeItem("vs_pending_publish")}catch{}if(I.publishing=!1,st){let ne=((N=be==null?void 0:be.published)==null?void 0:N.length)||0,_e=((te=be==null?void 0:be.removed)==null?void 0:te.length)||0,Q=_e>0?`Published ${ne} file(s), removed ${_e} stale file(s).`:`Published ${ne} file(s).`;T(Q,"success"),Ys(`\u2713 ${ne} published, ${_e} removed`,"success",5e3),B.set("previewDirty",!1),Cs({silent:!0}),window.open("/","_blank")}else{let ne=(Fe==null?void 0:Fe.message)||"Publication is paused. Click Publish to resume its retained progress.";T(ne,"error"),Ys("\u2717 "+ne,"error",5e3),Cs({silent:!0})}}));let m=document.getElementById("btn-publish-menu");m&&m.addEventListener("click",I=>{I.stopPropagation();let C=document.querySelector(".vs-publish-dropup");if(C){C.remove();return}let j=document.createElement("div");j.className="vs-publish-dropup",j.innerHTML=`
        <button type="button" class="vs-publish-dropup-item is-danger" id="btn-unpublish">
          ${L.cloudOff} Unpublish
        </button>
      `;let R=m.closest(".vs-publish-split");R?R.appendChild(j):m.parentElement.appendChild(j),j.querySelector("#btn-unpublish").addEventListener("click",async()=>{if(j.remove(),!await Ie({title:"Unpublish Website",description:"This will take your live website offline and replace it with a default placeholder page. Your preview and all your work stays intact.",confirmLabel:"Unpublish",danger:!0})||ts())return;Ys("Unpublishing...");let{ok:ee,data:pe,error:be}=await we("/publish/unpublish");ee?(T("Unpublished. Default page restored.","success"),Ys("\u2713 Site unpublished","success",5e3),Cs({silent:!0})):(T((be==null?void 0:be.message)||"Unpublish failed.","error"),Ys("\u2717 "+((be==null?void 0:be.message)||"Unpublish failed"),"error",5e3))});let P=U=>{!j.contains(U.target)&&U.target!==m&&(j.remove(),document.removeEventListener("click",P))};setTimeout(()=>document.addEventListener("click",P),0);let O=U=>{U.key==="Escape"&&(j.remove(),document.removeEventListener("keydown",O),document.removeEventListener("click",P))};document.addEventListener("keydown",O)});let f=document.getElementById("resize-handle"),y=document.getElementById("conversation-panel");if(f&&y){let I,C;f.addEventListener("mousedown",j=>{j.preventDefault(),I=j.clientX,C=y.offsetWidth;let R=O=>{let U=O.clientX-I,ee=Math.min(580,Math.max(340,C+U));y.style.width=`${ee}px`,B.set("sidebarWidth",ee)},P=()=>{document.removeEventListener("mousemove",R),document.removeEventListener("mouseup",P)};document.addEventListener("mousemove",R),document.addEventListener("mouseup",P)})}let g=document.getElementById("prompt-input");g&&(g.addEventListener("input",()=>{g.style.height="auto",g.style.height=Math.min(200,g.scrollHeight)+"px"}),g.addEventListener("keydown",I=>{I.key==="Enter"&&(I.metaKey||I.ctrlKey)&&(I.preventDefault(),hr())}));let b=document.getElementById("btn-send");b&&b.addEventListener("click",hr);let v=document.getElementById("btn-attach-image"),w=document.getElementById("image-file-input");v&&w&&(v.addEventListener("click",()=>w.click()),w.addEventListener("change",()=>{w.files.length>0&&(rd(w.files),w.value="")})),py();let k=document.getElementById("btn-voice-input");if(k){let I=window.SpeechRecognition||window.webkitSpeechRecognition,C=null,j=!1,R=()=>{j=!1,k.classList.remove("is-recording"),k.innerHTML=L.mic};k.addEventListener("click",()=>{if(j){C&&C.stop();return}if(location.protocol!=="https:"&&location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"){T("Voice input requires HTTPS","warning");return}C=new I,C.continuous=!1,C.interimResults=!1,C.lang=navigator.language||"en-US",C.onstart=()=>{j=!0,k.classList.add("is-recording")},C.onresult=P=>{var pe,be;let O=(be=(pe=P.results[0])==null?void 0:pe[0])==null?void 0:be.transcript;if(!O)return;let U=document.getElementById("prompt-input");if(!U)return;let ee=U.value;U.value=ee+(ee.length>0?" ":"")+O,U.dispatchEvent(new Event("input",{bubbles:!0})),U.style.height="auto",U.style.height=U.scrollHeight+"px",U.focus()},C.onerror=P=>{if(P.error==="no-speech")return;let U={"audio-capture":"No microphone found","not-allowed":"Microphone permission denied",network:"Speech service unavailable",aborted:null}[P.error];U?T(U,"warning"):U!==null&&console.warn("[VoxelSite] Voice input error:",P.error)},C.onend=()=>{R();let P=document.getElementById("prompt-input");P&&P.focus()};try{C.start()}catch(P){console.warn("[VoxelSite] Voice input failed to start:",P.message),T("Voice input unavailable","warning"),R()}})}let $=document.querySelector(".vs-prompt-area");$&&($.addEventListener("dragover",I=>{I.preventDefault(),I.stopPropagation(),$.classList.add("vs-drag-over")}),$.addEventListener("dragleave",I=>{I.preventDefault(),I.stopPropagation(),$.classList.remove("vs-drag-over")}),$.addEventListener("drop",I=>{I.preventDefault(),I.stopPropagation(),$.classList.remove("vs-drag-over");let C=Array.from(I.dataTransfer.files).filter(j=>dd.includes(j.type));C.length>0&&rd(C)})),g&&g.addEventListener("paste",I=>{var R;let j=Array.from(((R=I.clipboardData)==null?void 0:R.items)||[]).filter(P=>P.kind==="file"&&dd.includes(P.type));if(j.length>0){I.preventDefault();let P=j.map(O=>O.getAsFile()).filter(Boolean);rd(P)}}),Wn();let x=document.getElementById("btn-new-chat");x&&x.addEventListener("click",Hb);let E=document.getElementById("btn-scope-selector");E&&E.addEventListener("click",()=>{jb()});let S=document.getElementById("btn-toggle-history");S&&S.addEventListener("click",Nb);let _=document.getElementById("btn-visual-editor");_&&_.addEventListener("click",()=>Jr());let q=document.getElementById("btn-refresh-preview");q&&q.addEventListener("click",()=>kn());let G=document.getElementById("btn-save-design");if(G){G.addEventListener("click",()=>{ts()||br()||ca()});let I=()=>{let C=B.get("pages")||[];G.disabled=C.length===0};I(),B.on("pages",I)}let H=document.querySelectorAll("[data-device]"),Y=document.getElementById("preview-frame-container");if(H.length&&Y){let I={desktop:"100%",tablet:"768px",mobile:"375px"};H.forEach(C=>{C.addEventListener("click",()=>{let j=C.dataset.device,R=I[j]||"100%";j==="desktop"?(Y.style.maxWidth="",Y.style.width="",Y.style.alignSelf=""):(Y.style.maxWidth=R,Y.style.width="100%",Y.style.alignSelf="center"),H.forEach(P=>{P.classList.remove("vs-device-btn-active"),P.dataset.device===j&&P.classList.add("vs-device-btn-active")})})})}let K=document.getElementById("btn-external-preview");K&&K.addEventListener("click",()=>{let I=window.__vsCurrentPreviewPath||"index.php";window.open(Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(I),"_blank")}),window.__vsCodeCollapseBound||(window.__vsCodeCollapseBound=!0,document.addEventListener("click",I=>{var j,R;let C=(R=(j=I.target)==null?void 0:j.closest)==null?void 0:R.call(j,"[data-code-toggle]");C&&(I.preventDefault(),my(C))})),window.__vsKeyboardShortcutsBound||(window.__vsKeyboardShortcutsBound=!0,document.addEventListener("keydown",I=>{if((I.metaKey||I.ctrlKey)&&I.key==="k"){I.preventDefault(),Na()?Oa():cd();return}if(I.key==="Escape"&&Na()){I.preventDefault(),Oa();return}if(I.key==="Escape"&&cr()){I.preventDefault(),ur();return}if((I.metaKey||I.ctrlKey)&&I.key==="z"&&!I.shiftKey){if(Na()||cr()||B.get("route")!=="chat")return;let C=document.activeElement;if(C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"))return;I.preventDefault(),yv()}if((I.metaKey||I.ctrlKey)&&I.key==="z"&&I.shiftKey){if(Na()||cr()||B.get("route")!=="chat")return;let C=document.activeElement;if(C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"))return;I.preventDefault(),xv()}if(I.key==="v"&&!I.metaKey&&!I.ctrlKey&&!I.altKey&&!I.shiftKey){if(Na()||cr())return;let C=document.activeElement;if(C&&(C.tagName==="INPUT"||C.tagName==="TEXTAREA"||C.isContentEditable))return;let j=B.get("route");if(!ld.includes(j))return;I.preventDefault(),Jr()}if(I.key==="Escape"&&Wo()){if(I.preventDefault(),ci())return;if(di()){Xr();return}if(pc()){Go();return}oo();return}}));let J=B.get("route");if(ld.includes(J))try{let I=B.get("activeConversationId"),C=localStorage.getItem("vs-active-conversation"),j=I||C,R=document.getElementById("chat-messages"),P=R==null?void 0:R.querySelector(".vs-empty-state");j&&!B.get("aiStreaming")?(I||B.set("activeConversationId",j),P&&Ha(j)):j||R&&R.children.length===0&&(R.innerHTML=Gn(),Wn())}catch{}So(),ly()}function ay(){let e=document.getElementById("preview-frame-container");if(!e||e.querySelector(".vs-generating-overlay"))return;let t=B.get("pages"),s=!t||t.length===0,n=s?"Building your site":"Applying your changes",o=s?"Generating a new website can take up to 10 minutes.<br>Please be patient while the AI works.":"Small changes can take a minute, larger updates can take up to 10 minutes.",a=document.createElement("div");a.className="vs-generating-overlay",a.innerHTML=`
    <div class="vs-gen-dots">
      <span class="vs-gen-dot"></span>
      <span class="vs-gen-dot"></span>
      <span class="vs-gen-dot"></span>
    </div>
    <div class="vs-gen-title">${n}</div>
    <div class="vs-gen-subtitle">${o}</div>
    <div class="vs-gen-note">Keep this page open \u2014 do not navigate away during generation.</div>
    <div class="vs-gen-metrics" id="overlay-metrics"></div>
  `,e.appendChild(a)}function bv(){let e=document.querySelector(".vs-generating-overlay");e&&(e.classList.add("removing"),e.addEventListener("animationend",()=>e.remove(),{once:!0}),setTimeout(()=>e==null?void 0:e.remove(),600))}function kn(e){let t=document.getElementById("preview-iframe");if(t){let s=e||window.__vsCurrentPreviewPath||"index.php";t.src=Ce("api/router.php")+"?_path=%2Fpreview&path="+encodeURIComponent(s)+"&t="+Date.now()}}window.refreshPreview=kn;window.__vsPreviewPathListenerBound||(window.__vsPreviewPathListenerBound=!0,window.addEventListener("message",e=>{typeof e.data=="string"&&e.data.startsWith("voxelsite:path:")&&(window.__vsCurrentPreviewPath=e.data.slice(15),fr())}));function ud(e){let t=document.getElementById("preview-iframe");if(t&&t.contentWindow)try{t.contentWindow.postMessage(e,"*")}catch{kn()}}window.sendPreviewMessage=ud;async function yv(){var t;Go();let e=await we("/revisions/undo");e.ok?(setTimeout(()=>kn(),300),await So(),Cs({silent:!0})):T(((t=e.error)==null?void 0:t.message)||"History change needs attention.","error")}async function xv(){var t;Go();let e=await we("/revisions/redo");e.ok?(setTimeout(()=>kn(),300),await So(),Cs({silent:!0})):T(((t=e.error)==null?void 0:t.message)||"History change needs attention.","error")}async function So(){let{ok:e,data:t}=await W.get("/revisions/state");if(!e||!t)return;let s=!!t.can_undo,n=!!t.can_redo,o=t.undo_description?`Undo: ${t.undo_description}`:"Nothing to undo",a=t.redo_description?`Redo: ${t.redo_description}`:"Nothing to redo";["btn-undo","btn-undo-status"].forEach(i=>{let r=document.getElementById(i);r&&(r.disabled=!s,r.title=o,r.classList.toggle("opacity-40",!s))}),["btn-redo","btn-redo-status"].forEach(i=>{let r=document.getElementById(i);r&&(r.disabled=!n,r.title=a,r.classList.toggle("opacity-40",!n))})}function Ua(){return window.__vsPublishState||(window.__vsPublishState={hasChanges:null,counts:{added:0,modified:0,deleted:0},checking:!1,publishing:!1,error:null,intervalId:null}),window.__vsPublishState}function Fa(e,t){let s=document.getElementById("vs-global-status");if(!s)return;let n=s.querySelector(".vs-global-status-dot"),o=s.querySelector(".vs-global-status-text");if(!(!n||!o))switch(window.__vsStatusResetTimer&&(clearTimeout(window.__vsStatusResetTimer),window.__vsStatusResetTimer=null),s.className="vs-global-status",e){case"saving":s.classList.add("vs-global-status--active","vs-global-status--saving"),o.textContent=t||"Saving\u2026";break;case"saved":s.classList.add("vs-global-status--active","vs-global-status--saved"),o.textContent=t||"Saved",window.__vsStatusResetTimer=setTimeout(()=>{Fa("idle")},2e3);break;case"loading":s.classList.add("vs-global-status--active","vs-global-status--loading"),o.textContent=t||"Loading\u2026";break;case"error":s.classList.add("vs-global-status--active","vs-global-status--error"),o.textContent=t||"Error",window.__vsStatusResetTimer=setTimeout(()=>{Fa("idle")},4e3);break;case"idle":default:o.textContent="";break}}function Ys(e,t="neutral",s=0){Fa(t==="success"?"saved":t==="error"?"error":"idle",e),s>0&&(window.__vsStatusResetTimer&&clearTimeout(window.__vsStatusResetTimer),window.__vsStatusResetTimer=setTimeout(()=>{Fa("idle")},s))}window.__vsSetGlobalStatus=Fa;function $o(){let e=Ua(),t=document.getElementById("btn-publish"),s=document.getElementById("btn-publish-menu"),n=document.getElementById("publish-state-label");if(!t)return;if(e.direct){for(let r of[t.closest(".vs-publish-split"),document.getElementById("btn-download")])r&&(r.style.display="none");n&&(n.textContent="Every save is live",n.className="text-2xs text-vs-text-ghost");return}let o=r=>{s&&(r?(s.classList.remove("vs-btn-ghost"),s.classList.add("vs-btn-primary")):(s.classList.remove("vs-btn-primary"),s.classList.add("vs-btn-ghost")))},a=e.counts||{added:0,modified:0,deleted:0},i=Number(a.added||0)+Number(a.modified||0)+Number(a.deleted||0);if(e.publishing){t.disabled=!0,t.innerHTML=`${L.publish} Publishing...`,s&&(s.disabled=!0),n&&(n.textContent="Publishing changes...",n.className="text-2xs text-vs-text-tertiary");return}if(s&&(s.disabled=!1),e.checking&&e.hasChanges===null){t.disabled=!0,t.innerHTML=`${L.publish} Checking...`,n&&(n.textContent="Checking publish status...",n.className="text-2xs text-vs-text-ghost");return}if(e.error){t.disabled=!1,t.innerHTML=`${L.publish} Publish`,o(!0),n&&(n.textContent="Status unavailable",n.className="text-2xs text-vs-warning");return}if(e.hasChanges){if(t.disabled=!1,t.innerHTML=`${L.publish} Publish`,t.classList.remove("vs-btn-ghost"),t.classList.add("vs-btn-primary"),o(!0),n){let r=i===1?"":"s";n.textContent=`${i} unpublished change${r}`,n.className="text-2xs text-vs-accent"}return}t.disabled=!0,t.innerHTML=`${L.publish} Up to date`,t.classList.remove("vs-btn-primary"),t.classList.add("vs-btn-ghost"),o(!1),n&&(n.textContent="No unpublished changes",n.className="text-2xs text-vs-text-ghost")}window.applyPublishStateUi=$o;function iy({totalChanges:e=0,snapshotDefault:t=!0}){return new Promise(s=>{var l,c;let n=document.getElementById("vs-confirm-overlay");n&&n.remove();let o=e>0?`${e} unpublished change${e===1?"":"s"} will go live.`:"Your current preview will be published.",a=document.createElement("div");a.id="vs-confirm-overlay",a.className="vs-modal-overlay",a.innerHTML=`
      <div class="vs-modal" style="max-width: 520px;">
        <div class="vs-modal-header">
          <h2 class="vs-modal-title">Publish Website</h2>
          <p class="vs-modal-desc">${h(o)}</p>
          <label class="vs-modal-option" for="vs-publish-snapshot-cb">
            <input type="checkbox" id="vs-publish-snapshot-cb" ${t?"checked":""}>
            <span class="vs-modal-option-check">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
            <span class="vs-modal-option-label">Create snapshot before publishing</span>
          </label>
        </div>
        <div class="vs-modal-footer">
          <button id="vs-confirm-cancel" class="vs-btn vs-btn-secondary vs-btn-sm" type="button">Cancel</button>
          <button id="vs-confirm-ok" class="vs-btn vs-btn-primary vs-btn-sm" type="button">Publish</button>
        </div>
      </div>
    `;let i=d=>{d.key==="Escape"&&(d.preventDefault(),r(null))},r=d=>{document.removeEventListener("keydown",i),Be(a),s(d)};document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-visible")),Re(a,()=>r(null)),(l=document.getElementById("vs-confirm-cancel"))==null||l.addEventListener("click",()=>r(null)),(c=document.getElementById("vs-confirm-ok"))==null||c.addEventListener("click",()=>{let d=document.getElementById("vs-publish-snapshot-cb");r({createSnapshot:d?d.checked:!0})}),document.addEventListener("keydown",i),setTimeout(()=>{var d;return(d=document.getElementById("vs-confirm-ok"))==null?void 0:d.focus()},220)})}function ry(){var g;let e=document.getElementById("vs-download-modal-overlay");e&&e.remove();let n=Ua().hasChanges===!0?`
    <div class="vs-download-warning">
      <div class="vs-download-warning-content">
        ${L.alertTriangle}
        <span>You have unpublished changes. This export reflects your last published version.</span>
      </div>
      <a href="#" id="vs-download-publish-link" class="vs-download-publish-link">Publish first \u2192</a>
    </div>
  `:"",o=document.createElement("div");o.id="vs-download-modal-overlay",o.className="vs-modal-overlay",o.innerHTML=`
    <div class="vs-modal" style="max-width: 520px;">
      <div class="vs-modal-header" style="position: relative;">
        <button id="vs-download-close" class="vs-download-close-btn" type="button" title="Close">
          ${L.x}
        </button>
        <h2 class="vs-modal-title">Download Your Website</h2>
        <p class="vs-modal-desc">Take your files anywhere. No VoxelSite required to run them.</p>
      </div>
      <div class="vs-modal-body" style="padding-top: 16px;">
        ${n}
        <p id="vs-download-version" class="text-xs text-vs-text-tertiary mb-3 break-all" role="status">Loading the published version\u2026</p>
        <div class="vs-download-cards" id="vs-download-cards">
          <button type="button" class="vs-download-card is-selected" data-format="php">
            <div class="vs-download-card-icon">
              ${L.fileCode}
            </div>
            <div class="vs-download-card-body">
              <div class="vs-download-card-title">
                PHP Website
                <span class="vs-download-badge">Recommended</span>
              </div>
              <p class="vs-download-card-desc">Your complete website source. PHP pages, stylesheets, scripts, and all your assets. Upload to any shared hosting with PHP support.</p>
            </div>
          </button>
          <button type="button" class="vs-download-card" data-format="html">
            <div class="vs-download-card-icon">
              ${L.globe}
            </div>
            <div class="vs-download-card-body">
              <div class="vs-download-card-title">Static HTML</div>
              <p class="vs-download-card-desc">Every page rendered to plain HTML. Open directly in a browser, or drop on any static host or CDN. No PHP required.</p>
              <p class="vs-download-card-note">Dynamic features like contact forms require a server.</p>
            </div>
          </button>
        </div>
      </div>
      <div style="padding: 0 24px 24px;">
        <button id="vs-download-action" class="vs-btn vs-btn-primary" type="button" disabled style="width: 100%; justify-content: center; height: 42px; font-size: 14px; font-weight: 600;">
          ${L.download} Download PHP
        </button>
      </div>
    </div>
  `,document.body.appendChild(o),requestAnimationFrame(()=>o.classList.add("is-visible"));let a=b=>{b.key==="Escape"&&i()},i=()=>{document.removeEventListener("keydown",a),Be(o)};o.querySelector("#vs-download-close").addEventListener("click",i),Re(o,i),document.addEventListener("keydown",a);let r=o.querySelector("#vs-download-publish-link");r&&r.addEventListener("click",b=>{b.preventDefault(),i(),setTimeout(()=>{let v=document.getElementById("btn-publish");v&&!v.disabled&&v.click()},400)});let l=o.querySelectorAll(".vs-download-card"),c=o.querySelector("#vs-download-action"),d="php",u=null,p=(g=B.get("user"))==null?void 0:g.id,m=o.querySelector("#vs-download-version"),f=()=>{let b=od(d,p,sessionStorage);m.textContent=`${b?"Retrying saved download":"Published version"}: ${(b==null?void 0:b.version)||u}`};W.get("/export").then(b=>{var v,w;if(!(!o.isConnected||((v=B.get("user"))==null?void 0:v.id)!==p)){if(!b.ok){m.textContent=((w=b.error)==null?void 0:w.message)||"The published version could not be loaded. Open Download again.";return}u=b.data.version,f(),c.disabled=!1}}).catch(()=>{m.textContent="The published version could not be loaded. Open Download again."}),l.forEach(b=>{b.addEventListener("click",()=>{if(b.classList.contains("is-loading"))return;l.forEach(w=>w.classList.remove("is-selected")),b.classList.add("is-selected"),d=b.dataset.format;let v=d==="php"?"Download PHP":"Download HTML";c.innerHTML=`${L.download} ${v}`,u&&f()})});let y=!1;c.addEventListener("click",async()=>{if(!(y||!u)){y=!0,c.disabled=!0,c.innerHTML='<span class="vs-download-spinner"></span> Preparing download\u2026',l.forEach(b=>b.style.pointerEvents="none");try{let b=B.get("sessionToken"),v={"Content-Type":"application/json",Accept:"application/zip"};b&&(v["X-VS-Token"]=b);let w=await uv(d,u,p,S=>fetch(Ce("api/router.php")+"?_path=%2Fexport",{method:"POST",headers:v,credentials:"same-origin",body:JSON.stringify(S)}),sessionStorage,()=>{var S;return(S=B.get("user"))==null?void 0:S.id});if(!w.ok){T(w.error.message,"error");return}let{blob:k,filename:$}=w.data,x=URL.createObjectURL(k),E=document.createElement("a");E.href=x,E.download=$,E.style.display="none",document.body.appendChild(E),E.click(),setTimeout(()=>{URL.revokeObjectURL(x),E.remove()},100),T(`\u2713 ${$} downloaded`,"success")}catch{T("Download failed. Retry to retrieve the same archive.","error")}finally{y=!1,c.disabled=!1;let b=d==="php"?"Download PHP":"Download HTML";c.innerHTML=`${L.download} ${b}`,l.forEach(v=>v.style.pointerEvents=""),f()}}})}async function Cs({silent:e=!1}={}){let t=Ua();if(t.publishing){$o();return}t.checking=!0,e||$o();let{ok:s,data:n,error:o}=await W.get("/preview/diff");t.checking=!1,s&&n?(t.direct=!!n.direct,t.direct&&t.intervalId&&(clearInterval(t.intervalId),t.intervalId=null),t.hasChanges=!!n.has_changes,t.counts=n.counts||{added:0,modified:0,deleted:0},t.error=null):t.error=(o==null?void 0:o.message)||"Could not check publish status.",$o()}window.refreshPublishState=Cs;function ly(){let e=Ua();e.intervalId&&(clearInterval(e.intervalId),e.intervalId=null),Cs({silent:!0}),e.intervalId=window.setInterval(()=>{document.hidden||Cs({silent:!0})},15e3)}function dy(e){if(!e)return{text:"",images:[],webRefUrl:null};let t=null,s=e;s.includes("[vx-ref:")&&(s=s.replace(/\[vx-ref:(https?:\/\/[^\]]+)\]/g,(o,a)=>(t=a,"")));let n=[];return s.includes("[vx-img:")&&(s=s.replace(/\[vx-img:(data:image\/[^;]+;base64,[A-Za-z0-9+/=]+)\]/g,(o,a)=>(n.push(a),""))),{text:s.trim(),images:n,webRefUrl:t}}function rd(e){let t=Array.from(e),s=pv-wn.length;if(s<=0){T(`Maximum ${pv} images per message.`,"warning");return}let n=t.slice(0,s);t.length>s&&T(`Only ${s} more image${s===1?"":"s"} allowed.`,"warning"),n.forEach(o=>{if(!dd.includes(o.type)){T(`${o.name}: unsupported format. Use JPEG, PNG, GIF, or WebP.`,"warning");return}if(o.size>Sb){T(`${o.name}: too large (max 5MB).`,"warning");return}let a=new FileReader;a.onload=()=>{let i=a.result,r=i.match(/^data:(image\/[a-z+]+);base64,(.+)$/);if(!r)return;let l=new Image;l.onload=()=>{let c=cy(l,120);wn.push({media_type:r[1],data:r[2],name:o.name,preview:i,thumbnail:c}),hd()},l.src=i},a.readAsDataURL(o)})}function cy(e,t=120){let s=e.naturalWidth,n=e.naturalHeight;if(s>t||n>t){let i=t/Math.max(s,n);s=Math.round(s*i),n=Math.round(n*i)}let o=document.createElement("canvas");return o.width=s,o.height=n,o.getContext("2d").drawImage(e,0,0,s,n),o.toDataURL("image/jpeg",.6)}function hd(){let e=document.getElementById("image-attachments");if(e){if(wn.length===0){e.setAttribute("hidden",""),e.innerHTML="";return}e.removeAttribute("hidden"),e.innerHTML=wn.map((t,s)=>`
    <div class="vs-image-thumb" data-index="${s}">
      <img src="${t.preview}" alt="${h(t.name)}" />
      <button class="vs-image-thumb-remove" data-remove-index="${s}" title="Remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg></button>
    </div>
  `).join(""),e.querySelectorAll("[data-remove-index]").forEach(t=>{t.addEventListener("click",s=>{let n=parseInt(s.currentTarget.dataset.removeIndex,10);wn.splice(n,1),hd()})})}}function uy(){wn=[],hd()}function Wv(){let t=(B.get("pages")||[]).length>0,s=document.getElementById("website-ref-restyle-options"),n=document.getElementById("website-ref-helper"),o=document.getElementById("btn-website-ref-confirm");s&&(s.hidden=!t),n&&(n.textContent=t?"Use another website as design reference for your site.":"Uses an existing website as design reference."),o&&(o.textContent=t?"Add":"Attach")}function Gv(){Ss=null;let e=document.getElementById("website-ref-chip");e&&(e.hidden=!0);let t=document.getElementById("prompt-input");t&&(t.placeholder="Describe what you want to build...");let s=document.getElementById("btn-attach-website");s&&s.classList.remove("is-active")}function py(){let e=document.getElementById("btn-attach-website"),t=document.getElementById("website-ref-sheet"),s=document.getElementById("website-ref-url"),n=document.getElementById("website-ref-mode"),o=document.getElementById("btn-website-ref-confirm"),a=document.getElementById("btn-website-ref-cancel"),i=document.getElementById("website-ref-chip"),r=document.getElementById("website-ref-chip-label"),l=document.getElementById("btn-remove-website-ref"),c=document.getElementById("prompt-input");function d(p){if(u(),s&&s.classList.add("vs-input-error"),s){let m=document.createElement("div");m.className="vs-field-error vs-ref-url-error",m.textContent=p,s.insertAdjacentElement("afterend",m)}}function u(){s&&s.classList.remove("vs-input-error");let p=t==null?void 0:t.querySelector(".vs-ref-url-error");p&&p.remove()}e&&t&&e.addEventListener("click",()=>{br()||(Wv(),u(),t.hidden=!t.hidden,e.classList.toggle("is-active",!t.hidden||Ss!==null),!t.hidden&&s&&s.focus())}),o&&o.addEventListener("click",async()=>{var f;if(ts())return;let p=(f=s==null?void 0:s.value)==null?void 0:f.trim();if(!p||!p.match(/^https?:\/\/.+/)){d("Enter a valid URL starting with http:// or https://");return}let m=o.textContent;o.disabled=!0,o.textContent="Checking\u2026",u();try{let{ok:y,data:g,error:b}=await W.post("/ai/check-url",{url:p});if(!y){d((b==null?void 0:b.message)||"Could not reach this URL.");return}let v=(g==null?void 0:g.url)||p,k=(B.get("pages")||[]).length>0;Ss={url:v,contentMode:k?(n==null?void 0:n.value)||"keep":"regenerate",restyle:k};let $="Design reference";r.textContent=`${$}: ${Do(v)}`,r.title=v,i&&(i.hidden=!1),t&&(t.hidden=!0),e&&e.classList.add("is-active"),c&&(c.placeholder="Describe what to change (optional)...",c.focus())}catch{d("Network error \u2014 please check your connection and try again.")}finally{o.disabled=!1,o.textContent=m}}),a&&t&&a.addEventListener("click",()=>{u(),t.hidden=!0,e&&!Ss&&e.classList.remove("is-active")}),l&&l.addEventListener("click",()=>{Gv()}),s&&o&&(s.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),o.click())}),s.addEventListener("input",u))}async function hr(){if(window.builtInAiGuard()||ts())return;let e=document.getElementById("prompt-input");if(!e)return;let t=e.value.trim(),s=wn.length>0;if(!t&&!s&&!(Ss!==null)||B.get("aiStreaming"))return;if(Ss!=null&&Ss.restyle)try{let Q=B.get("siteName")||"Untitled";if(!(await we("/designs",{name:`${Q} (before restyle)`,description:`Automatic snapshot saved before restyling from ${Ss.url}`})).ok){T("Could not save your current design before restyling. Please try again.","error");return}}catch{T("Could not save your current design before restyling. Please try again.","error");return}e.value="",e.style.height="auto";let o=document.getElementById("chat-messages");if(!o)return;let a=[...wn];uy();let i=Ss;Gv();let r=a.length>0?`<div class="vs-msg-user-images">${a.map(Q=>`<img src="${Q.preview}" alt="${h(Q.name)}" class="vs-msg-user-image" />`).join("")}</div>`:"",l=i?`<div class="vs-msg-user-webref"><a href="${X(i.url)}" target="_blank" rel="noopener" title="${X(i.url)}">${L.globe} <span>${h(Do(i.url))}</span></a></div>`:"",c=`
    <div class="vs-msg-user mb-6 mt-4">
      ${r}
      ${l}
      ${t?`<div class="vs-msg-user-bubble">${h(t)}</div>`:""}
    </div>
  `,d=`${Date.now()}-${Math.floor(Math.random()*1e6)}`,u=`
    <div class="vs-msg-ai mb-6" data-stream-id="${d}">
      <div class="flex items-center gap-2 mb-2">
        <span class="text-vs-accent">${L.box}</span>
        <span class="text-xs text-vs-text-ghost font-medium">VoxelSite</span>
      </div>
      <div data-role="typing" class="vs-typing-indicator">
        <span class="vs-typing-dot"></span>
        <span class="vs-typing-dot"></span>
        <span class="vs-typing-dot"></span>
      </div>
      <div data-role="stream-content" hidden class="vs-msg-ai-bubble"></div>
      <div data-role="files-section" hidden class="vs-files-section">
        <div class="vs-files-header">
          <svg class="vs-files-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 1.5H3.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V6L9 1.5Z"/><path d="M9 1.5V6h4.5"/></svg>
          <span data-role="files-label">Writing files</span>
          <span data-role="files-count" class="vs-files-count"></span>
        </div>
        <div data-role="files" class="vs-files-list"></div>
        <div data-role="files-progress" class="vs-files-progress">
          <div class="vs-files-progress-bar"></div>
        </div>
      </div>
      <div data-role="status" class="text-xs text-vs-text-tertiary mt-2 flex items-center gap-2">
        <svg class="animate-spin w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
        <span data-role="status-timer" class="tabular-nums opacity-60"></span>
        <span data-role="status-step" class="opacity-75" style="margin-left: 2px;"></span>
        <span data-role="status-tokens" class="tabular-nums opacity-50" style="margin-left: 2px;"></span>
        <button data-role="stop-btn" class="vs-btn vs-btn-ghost vs-btn-xs" style="margin-left: 4px; color: var(--vs-text-tertiary);">Stop</button>
      </div>
      <div data-role="error" hidden class="mt-3 px-4 py-3 bg-vs-error-dim text-vs-error text-sm rounded-xl border border-vs-error/10"></div>
    </div>
  `,p=o.querySelector(".vs-empty-state");p&&p.remove(),o.insertAdjacentHTML("beforeend",c+u),o.scrollTop=o.scrollHeight;let m=!0,f=80,y=()=>{m=o.scrollHeight-o.scrollTop-o.clientHeight<=f};o.addEventListener("scroll",y);let g=()=>{m&&(o.scrollTop=o.scrollHeight)},b=o.querySelector(`.vs-msg-ai[data-stream-id="${d}"]`);if(!b)return;let v=b.querySelector('[data-role="typing"]'),w=b.querySelector('[data-role="status"]'),k=b.querySelector('[data-role="stream-content"]'),$=b.querySelector('[data-role="files-section"]'),x=b.querySelector('[data-role="files"]'),E=b.querySelector('[data-role="files-label"]'),S=b.querySelector('[data-role="files-count"]'),_=b.querySelector('[data-role="files-progress"]'),q=b.querySelector('[data-role="error"]'),G=b.querySelector('[data-role="status-timer"]'),H=b.querySelector('[data-role="status-step"]'),Y=b.querySelector('[data-role="status-tokens"]'),K=Q=>{Q&&Q.removeAttribute("hidden")},J=Q=>{Q&&Q.setAttribute("hidden","")},I=Date.now(),C=0,j=Date.now(),R=!1,P=!1,O=setInterval(()=>{let Q=Math.floor((Date.now()-I)/1e3),M=Math.floor(Q/60),A=Q%60,F=M>0?`${M}m ${A}s`:`${A}s`;if(Y&&C>0){let oe=C>=1e3?`~${(C/1e3).toFixed(1)}K tokens`:`${C} tokens`;Y.textContent=`\xB7 ${oe}`}G&&(G.textContent=F);let V=document.getElementById("overlay-metrics");V&&(V.textContent=F),Date.now()-j>3e5&&!R&&(R=!0,G&&(G.textContent=`${F} \xB7 No data for 5 min \u2014 may have stalled`,G.style.color="var(--vs-warning, #d97706)"))},1e3);B.set("aiStreaming",!0),document.body.classList.add("vs-ai-streaming");let U=document.getElementById("btn-send");U&&(U.disabled=!0,U.classList.add("opacity-50")),ay();let ee="",pe=[],be=!1,Fe=null,st=!0,Ge=new AbortController,kt=null,qt=b.querySelector('[data-role="stop-btn"]');qt&&qt.addEventListener("click",()=>{Ge.abort(),kt&&(W.post("/ai/cancel-generation",{prompt_id:kt}).catch(()=>{}),kt=null)});let D=e.dataset.actionType||"free_prompt";delete e.dataset.actionType;let N=e.dataset.actionData,te=null;if(N){try{te=JSON.parse(N)}catch{}delete e.dataset.actionData}let ne=t||"";if(!ne)if(i)try{let Q=Do(i.url);ne=i.restyle?`(restyle from: ${Q})`:`(import from: ${Q})`}catch{ne=`(reference: ${i.url})`}else a.length>0&&(ne="(see attached images)");i&&(ne=`[vx-ref:${i.url}]`+ne),a.length>0&&(ne=a.map(M=>`[vx-img:${M.thumbnail}]`).join("")+ne);let _e={user_prompt:ne,action_type:D,page_scope:window.__vsCurrentPreviewPath||B.get("activePageScope"),conversation_id:B.get("activeConversationId"),action_data:te};i&&(_e.action_type=i.restyle?"restyle_site":"import_site",_e.action_data={url:i.url,content_mode:i.contentMode},_e.page_scope=null),a.length>0&&(_e.images=a.map(Q=>({data:Q.data,media_type:Q.media_type}))),await ms("/ai/prompt",_e,{signal:Ge.signal,onPromptId(Q){kt=Q},onConversation(Q){if(Q){B.set("activeConversationId",Q);try{localStorage.setItem("vs-active-conversation",Q)}catch{}}},onStatus(Q){let M=typeof Q=="string"?Q:Q.message||"";H&&(H.textContent=`\xB7 ${M}`),!P&&$&&!$.hasAttribute("hidden")&&E&&(E.textContent=M)},onToken(Q){ee+=Q,C+=Math.ceil(Q.length/4),j=Date.now(),R=!1,G&&(G.style.color="");let M=ee.trimStart();if(!be&&M.length>0&&(be=M.startsWith("{")||M.startsWith("```json")||M.startsWith("```")||M.startsWith("<|")||M.startsWith("<message>")||M.startsWith("<file ")||Q.includes("<|")||M.includes("<|channel|>")||M.includes('"operations"')||M.includes('"assistant_message"'),be&&k&&(k.innerHTML="")),J(v),k&&be){let A=ee.match(/<message>([\s\S]*?)(<\/message>|$)/);if(A){let F=A[1].trim();F&&(K(k),k.innerHTML=pr(F))}$&&ee.includes("<file ")&&K($)}else k&&(K(k),k.innerHTML=pr(ee));g()},onFile(Q){if(pe.push(Q),$&&K($),S){let M=pe.length;S.textContent=`${M} file${M!==1?"s":""}`}if(x){let M=Q.action==="delete",A=(pe.length-1)*60,F=M?'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="8" x2="12" y2="8"/></svg>':'<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 8 6.5 11.5 13 5"/></svg>';x.insertAdjacentHTML("beforeend",`
          <div class="vs-file-badge ${M?"vs-file-badge-deleted":"vs-file-badge-created"}" style="animation-delay: ${A}ms">
            <span class="vs-file-badge-icon">${F}</span>
            <span>${h(Q.path)}</span>
          </div>
        `)}Fe||(st=!0),Q.path.endsWith(".css")||(st=!1),clearTimeout(Fe),Fe=setTimeout(()=>{ud(st?"voxelsite:reload-css":"voxelsite:reload"),Fe=null,st=!0},600),g()},onDone(Q){P=!0,clearTimeout(Fe),Fe=null,clearInterval(O),J(v),J(w);let M=Q.files_modified||[],A=pe.length>0||M.length>0;if($&&A){J(_),$.classList.add("vs-files-done"),E&&(E.textContent=Q.partial?"Files updated (partial)":"Files updated");let z=document.createElement("div");z.className="vs-chat-action-row",z.innerHTML=`
          <button class="vs-btn vs-btn-ghost vs-btn-xs vs-chat-save-btn" title="Save current design to the library">
            ${L.save} Save to Designs
          </button>
        `,z.querySelector("button").addEventListener("click",()=>{ca()}),$.insertAdjacentElement("afterend",z)}else $&&!$.hasAttribute("hidden")&&(J(_),J($));if(k)if(Q.message)K(k),k.innerHTML=pr(Q.message);else if(be)J(k);else{let z=k.textContent||"";(z.includes("<|channel|>")||z.includes('"operations"')||z.includes('"assistant_message"')||z.includes("<file ")||z.includes("<message>"))&&(J(k),k.innerHTML="")}let F=Q.missing_files||[];if((Q.truncated||F.length>0)&&k){let z;F.length>0?z=`The following pages are linked in the navigation but were NOT created yet: ${F.join(", ")}. Please generate ONLY these missing pages. Match the existing design, layout, and style exactly. Do NOT regenerate any files that already exist.`:z="The previous response was truncated. Complete any unfinished files. Do NOT regenerate files that already exist.",setTimeout(()=>{let oe=document.getElementById("prompt-input");oe&&!B.get("aiStreaming")&&(E&&(E.textContent="Generating remaining files..."),$&&($.classList.remove("vs-files-done"),K($)),oe.value=z,oe.dataset.actionType="free_prompt",hr())},800)}if(Q.conversation_id){B.set("activeConversationId",Q.conversation_id);try{localStorage.setItem("vs-active-conversation",Q.conversation_id)}catch{}}let V=[...pe,...M];if(V.length>0){let z=V.map(ce=>ce.path||ce),oe=z.some(ce=>ce==="index.php"),Z=z.filter(ce=>ce.endsWith(".php")&&!ce.includes("/")&&ce!=="index.php"),ae=oe&&Z.length>0,le;ae?le="index.php":Z.length>0?le=Z[0]:le=oe?"index.php":null,kn(le),B.set("previewDirty",!0),Cs({silent:!0})}bv(),fd(),So(),o.removeEventListener("scroll",y),o.scrollTop=o.scrollHeight},onEvaluation(Q){let M=(Q==null?void 0:Q.issues)||[];if(M.length===0)return;let A={error:0,warning:0,info:0};M.forEach(de=>A[de.severity]=(A[de.severity]||0)+1);let F={error:0,warning:1,info:2},V=[...M].sort((de,Ae)=>(F[de.severity]??3)-(F[Ae.severity]??3)),z=V.filter(de=>de.severity!=="info"),oe=V.filter(de=>de.severity==="info"),Z=[];A.error>0&&Z.push(`${A.error} error${A.error!==1?"s":""}`),A.warning>0&&Z.push(`${A.warning} warning${A.warning!==1?"s":""}`),A.info>0&&Z.push(`${A.info} suggestion${A.info!==1?"s":""}`);let ae=de=>de==="error"?"var(--vs-error, #ef4444)":de==="warning"?"var(--vs-warning, #d97706)":"var(--vs-text-ghost)",le=de=>de==="error"?"rgba(239,68,68,0.08)":de==="warning"?"rgba(217,119,6,0.08)":"var(--vs-bg-raised)",ce=de=>{let Ae=de.file?` in ${de.file}`:"",ss=de.suggested_fix?`

Suggested approach: ${de.suggested_fix}`:"";return`Review this suggestion and apply if appropriate \u2014 ${de.severity}${Ae}: ${de.description}${ss}`},$e=(de,Ae)=>`
        <div style="padding: 8px 12px; border-bottom: 1px solid var(--vs-border-subtle);">
          <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
            <span style="font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; padding: 1px 5px; border-radius: 3px; color: ${ae(de.severity)}; background: ${le(de.severity)};">${h(de.severity)}</span>
            <span style="font-size: 11px; color: var(--vs-text-ghost);">${h(de.category||"")}</span>
            ${de.file?`<span style="font-size: 11px; color: var(--vs-text-ghost); margin-left: auto; font-family: 'SF Mono', monospace; opacity: 0.7;">${h(de.file)}${de.line?":"+de.line:""}</span>`:""}
          </div>
          <div style="font-size: 12px; color: var(--vs-text-secondary); line-height: 1.4;">${h(de.description||"")}</div>
          ${de.suggested_fix?`<div style="font-size: 11px; color: var(--vs-text-ghost); margin-top: 6px; line-height: 1.3;">\u{1F4A1} ${h(de.suggested_fix)}</div>`:""}
          <div style="margin-top: 4px; text-align: right;">
            <button class="vs-eval-add-to-chat" data-eval-idx="${Ae}" style="
              background: none; border: none; cursor: pointer; padding: 2px 0;
              font-size: 11px; color: var(--vs-accent); opacity: 0.7;
              transition: opacity 0.15s ease;
            " onmouseenter="this.style.opacity='1'" onmouseleave="this.style.opacity='0.7'">Add to chat \u2192</button>
          </div>
        </div>
      `,he=z.map((de,Ae)=>$e(de,Ae)).join(""),He=oe.length>0?`
        <details style="border-top: 1px solid var(--vs-border-subtle);">
          <summary style="display: flex; align-items: center; gap: 6px; padding: 6px 12px; cursor: pointer; user-select: none; font-size: 11px; color: var(--vs-text-ghost); list-style: none;">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.5; flex-shrink: 0; transition: transform 0.2s;"><polyline points="6 9 12 15 18 9"/></svg>
            ${oe.length} additional suggestion${oe.length!==1?"s":""}
          </summary>
          ${oe.map((de,Ae)=>$e(de,z.length+Ae)).join("")}
        </details>
      `:"",ke=A.error>0?"error":A.warning>0?"warning":"info",xe=ae(ke),dt=`
        <details class="vs-eval-details" style="margin-top: 8px; border: 1px solid ${ke==="error"?"rgba(239,68,68,0.15)":ke==="warning"?"rgba(217,119,6,0.15)":"var(--vs-border-subtle)"}; border-radius: var(--radius-md, 8px); overflow: hidden; background: var(--vs-bg-surface, var(--vs-bg-floating));">
          <summary style="display: flex; align-items: center; gap: 8px; padding: 8px 12px; cursor: pointer; user-select: none; font-size: 12px; color: var(--vs-text-secondary); list-style: none;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${xe}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
            </svg>
            <span>Expert Review \xB7 ${Z.join(", ")}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: auto; opacity: 0.4; flex-shrink: 0; transition: transform 0.2s;"><polyline points="6 9 12 15 18 9"/></svg>
          </summary>
          <div style="border-top: 1px solid var(--vs-border-subtle);">
            <div style="padding: 6px 12px; font-size: 10px; color: var(--vs-text-ghost); border-bottom: 1px solid var(--vs-border-subtle); line-height: 1.4;">These are heuristic suggestions \u2014 verify before applying.</div>
            ${he}
            ${He}
          </div>
        </details>
      `,Lt;$&&!$.hasAttribute("hidden")?($.insertAdjacentHTML("afterend",dt),Lt=$.nextElementSibling):k?(k.insertAdjacentHTML("afterend",dt),Lt=k.nextElementSibling):(b.insertAdjacentHTML("beforeend",dt),Lt=b.lastElementChild),Lt&&Lt.addEventListener("click",de=>{let Ae=de.target.closest(".vs-eval-add-to-chat");if(!Ae)return;de.preventDefault();let ss=parseInt(Ae.dataset.evalIdx,10),Nt=V[ss];if(!Nt)return;let rt=document.getElementById("prompt-input");if(!rt)return;let Oe=ce(Nt),Xe=rt.value.trim();rt.value=Xe?Xe+`

`+Oe:Oe,rt.focus(),rt.style.height="auto",rt.style.height=Math.min(rt.scrollHeight,200)+"px",rt.selectionStart=rt.selectionEnd=rt.value.length,Ae.textContent="\u2713 Added",Ae.style.opacity="1",setTimeout(()=>{Ae.textContent="Add to chat \u2192",Ae.style.opacity="0.7"},1500)}),g()},onWarning(Q){Q.toLowerCase().includes("truncat")||x&&(x.innerHTML+=`
          <div class="vs-badge vs-badge-warning mt-2">${h(Q)}</div>
        `)},onError(Q){clearTimeout(Fe),Fe=null,clearInterval(O),J(v),J(w),q&&(q.textContent=Q.message||"Something went wrong.",K(q)),bv(),_&&J(_),$&&pe.length>0&&($.classList.add("vs-files-done"),E&&(E.textContent="Files updated (partial)"))}}),B.set("aiStreaming",!1),document.body.classList.remove("vs-ai-streaming"),U&&(U.disabled=!1,U.classList.remove("opacity-50"))}function wv(){var u;Bv.innerHTML=`
    <div class="vs-login-backdrop">
      <!-- Film grain -->
      <div class="vs-login-grain" aria-hidden="true"></div>
      <!-- Amber aura -->
      <div class="vs-login-aura" aria-hidden="true"><div class="vs-login-aura-blob"></div></div>

      <!-- Top-left logo frame -->
      <div class="vs-login-brand">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
          <path d="m3.3 7 8.7 5 8.7-5"/>
          <path d="M12 22V12"/>
        </svg>
        <span>VoxelSite</span>
      </div>

      <!-- Login Card -->
      <div class="vs-login-card" id="login-card">

        <!-- \u2550\u2550\u2550 Login State \u2550\u2550\u2550 -->
        <div id="login-state">
          <div class="vs-login-header">
            <svg class="vs-login-logo-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
              <path d="m3.3 7 8.7 5 8.7-5"/>
              <path d="M12 22V12"/>
            </svg>
            <h1 class="vs-login-title">${Js?"Welcome to the Demo":"Enter the Studio"}</h1>
            <p class="vs-login-subtitle">${Js?"Explore freely \u2014 this is a live preview.":"Resume construction."}</p>
          </div>

          ${Js?`
            <div class="vs-demo-login-banner">
              <strong>Demo Mode</strong>
              <span>Browse everything. Changes won\u2019t be saved.</span>
            </div>
          `:""}

          <div id="login-error" class="hidden mb-5 px-4 py-3 bg-vs-error-dim text-vs-error text-sm rounded-xl border border-vs-error/10"></div>

          <form id="login-form" class="flex flex-col gap-4">
            <div>
              <label class="vs-input-label">Email</label>
              <input id="login-email" type="email" required
                class="vs-input"
                placeholder="you@example.com"
                ${Js?'value="demo@example.com"':""}>
            </div>

            <div>
              <div class="vs-login-field-header">
                <label class="vs-input-label">Password</label>
                ${Js?"":'<button type="button" id="btn-forgot" class="vs-login-forgot">Forgot?</button>'}
              </div>
              <div class="vs-login-password-wrap">
                <input id="login-password" type="password" required
                  class="vs-input"
                  placeholder="Your password"
                  ${Js?'value="welcome3210"':""}>
                <button type="button" id="btn-toggle-pw" class="vs-login-eye" title="Show password">
                  ${L.eye}
                </button>
              </div>
            </div>

            <button type="submit" class="vs-btn vs-btn-primary vs-login-submit">
              ${Js?"Enter Demo":"Open Studio"}
            </button>
          </form>

          <div class="vs-login-footer">
            <p>${Js?"Read-only preview \u2014 install your own copy to get started.":"Your files. Your server. Your website."}</p>
          </div>
        </div>

        <!-- \u2550\u2550\u2550 Forgot State \u2550\u2550\u2550 -->
        <div id="forgot-state" class="hidden">
          <div id="forgot-content">
            <div class="vs-login-header">
              <h1 class="vs-login-title">Reset Password</h1>
              <p class="vs-login-subtitle">Checking recovery options\u2026</p>
            </div>
          </div>

          <div class="vs-login-footer">
            <button type="button" id="btn-back-login" class="vs-login-back">\u2190 Back to login</button>
          </div>
        </div>

      </div>

      <!-- Theme toggle \u2014 subtle floating button in the corner -->
      <button id="btn-login-theme" class="vs-login-theme-toggle"
        title="Toggle light/dark mode">
        ${(B.get("theme")||"light")==="light"?L.sun:L.moon}
      </button>
    </div>
  `;let e=document.getElementById("login-password"),t=document.getElementById("btn-toggle-pw");t&&e&&t.addEventListener("click",()=>{let p=e.type==="password";e.type=p?"text":"password",t.innerHTML=p?L.eyeOff:L.eye,t.title=p?"Hide password":"Show password"});let s=document.getElementById("btn-login-theme");s&&s.addEventListener("click",()=>{let p=Za();s.style.transform="rotate(180deg) scale(0.8)",s.style.opacity="0",setTimeout(()=>{s.innerHTML=p==="light"?L.sun:L.moon,s.style.transform="rotate(0deg) scale(1)",s.style.opacity="1"},150)});function n(){document.querySelectorAll("[data-toggle-target]").forEach(p=>{p.addEventListener("click",()=>{let m=document.getElementById(p.dataset.toggleTarget);if(!m)return;let f=m.type==="password";m.type=f?"text":"password",p.innerHTML=f?L.eyeOff:L.eye,p.title=f?"Hide password":"Show password"})})}let o=document.getElementById("login-state"),a=document.getElementById("forgot-state"),i=document.getElementById("btn-forgot"),r=document.getElementById("btn-back-login");i&&i.addEventListener("click",async()=>{var m,f,y;o.classList.add("hidden"),a.classList.remove("hidden");let p=document.getElementById("forgot-content");try{let b=await(await fetch(Ce("api/router.php")+"?_path=%2Fauth%2Frecovery-mode")).json();(((m=b==null?void 0:b.data)==null?void 0:m.mode)||"file")==="email"?(p.innerHTML=`
            <div class="vs-login-header">
              <h1 class="vs-login-title">Reset Password</h1>
              <p class="vs-login-subtitle">Enter your email to receive a recovery link.</p>
            </div>
            <div id="forgot-message" class="hidden mb-5 px-4 py-3 text-sm rounded-xl border"></div>
            <form id="forgot-form" class="flex flex-col gap-4">
              <div>
                <label class="vs-input-label">Email</label>
                <input id="forgot-email" type="email" required class="vs-input" placeholder="you@example.com">
              </div>
              <button type="submit" class="vs-btn vs-btn-primary vs-login-submit">Send Recovery Link</button>
            </form>
          `,(f=document.getElementById("forgot-form"))==null||f.addEventListener("submit",async w=>{var S,_,q;w.preventDefault();let k=document.getElementById("forgot-message"),$=document.getElementById("forgot-email"),x=w.target.querySelector('button[type="submit"]'),E=(S=$==null?void 0:$.value)==null?void 0:S.trim();if(E){x&&(x.disabled=!0,x.textContent="Sending...");try{let H=await(await fetch(Ce("api/router.php")+"?_path=%2Fauth%2Fsend-reset",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:E})})).json();k&&(H.ok?(k.textContent=((_=H.data)==null?void 0:_.message)||"Recovery link sent. Check your inbox.",k.className="mb-5 px-4 py-3 text-sm rounded-xl border",k.style.cssText="background: color-mix(in srgb, var(--vs-success) 10%, transparent); border-color: color-mix(in srgb, var(--vs-success) 25%, transparent); color: var(--vs-success);",$&&($.value="")):(k.textContent=((q=H.error)==null?void 0:q.message)||"Failed to send recovery email.",k.className="mb-5 px-4 py-3 text-sm rounded-xl border",k.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);"),k.classList.remove("hidden"))}catch{k&&(k.textContent="Network error. Please try again.",k.className="mb-5 px-4 py-3 text-sm rounded-xl border",k.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",k.classList.remove("hidden"))}finally{x&&(x.disabled=!1,x.textContent="Send Recovery Link")}}})):(p.innerHTML=`
            <div class="vs-login-header">
              <h1 class="vs-login-title">Reset Password</h1>
              <p class="vs-login-subtitle">Server-side recovery \u2014 no email required.</p>
            </div>
            <div class="vs-login-reset-instructions">
              <div class="vs-login-reset-step">
                <span class="vs-login-reset-num">1</span>
                <span>Create an empty file named <code>.reset</code> in your <code>_data/</code> folder</span>
              </div>
              <div class="vs-login-reset-step">
                <span class="vs-login-reset-num">2</span>
                <span>Fill in your email and new password below</span>
              </div>
            </div>
            <div id="forgot-message" class="hidden mb-5 px-4 py-3 text-sm rounded-xl border"></div>
            <form id="forgot-form" class="flex flex-col gap-4">
              <div>
                <label class="vs-input-label">Email</label>
                <input id="forgot-email" type="email" required class="vs-input" placeholder="you@example.com">
              </div>
              <div>
                <label class="vs-input-label">New Password</label>
                <div class="vs-login-password-wrap">
                  <input id="forgot-new-password" type="password" required minlength="8" class="vs-input" placeholder="Minimum 8 characters">
                  <button type="button" data-toggle-target="forgot-new-password" class="vs-login-eye" title="Show password">${L.eye}</button>
                </div>
              </div>
              <button type="submit" class="vs-btn vs-btn-primary vs-login-submit">Reset Password</button>
            </form>
          `,n(),(y=document.getElementById("forgot-form"))==null||y.addEventListener("submit",async w=>{var S,_,q;w.preventDefault();let k=document.getElementById("forgot-message"),$=(S=document.getElementById("forgot-email"))==null?void 0:S.value,x=(_=document.getElementById("forgot-new-password"))==null?void 0:_.value;if(!$||!x)return;let E=await W.post("/auth/reset-password",{email:$,new_password:x});E.ok?(k&&(k.textContent="Password reset. You can now sign in with your new password.",k.className="mb-5 px-4 py-3 text-sm rounded-xl border",k.style.cssText="background: color-mix(in srgb, var(--vs-success) 10%, transparent); border-color: color-mix(in srgb, var(--vs-success) 25%, transparent); color: var(--vs-success);",k.classList.remove("hidden")),setTimeout(()=>{a.classList.add("hidden"),o.classList.remove("hidden")},2500)):k&&(k.textContent=((q=E.error)==null?void 0:q.message)||"Reset failed. Make sure the .reset file exists in _data/.",k.className="mb-5 px-4 py-3 text-sm rounded-xl border",k.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",k.classList.remove("hidden"))}))}catch{p.innerHTML=`
          <div class="vs-login-header">
            <h1 class="vs-login-title">Reset Password</h1>
            <p class="vs-login-subtitle">Could not determine recovery mode. Contact your administrator.</p>
          </div>
        `}}),r&&r.addEventListener("click",()=>{a.classList.add("hidden"),o.classList.remove("hidden")});let c=new URLSearchParams(window.location.search).get("reset");if(c&&c.length===64&&a&&o){let p=window.location.pathname+window.location.hash;window.history.replaceState(null,"",p),o.classList.add("hidden"),a.classList.remove("hidden");let m=document.getElementById("forgot-content");m&&(m.innerHTML=`
        <div class="vs-login-header">
          <h1 class="vs-login-title">Set New Password</h1>
          <p class="vs-login-subtitle">Enter your new password below.</p>
        </div>
        <div id="forgot-message" class="hidden mb-5 px-4 py-3 text-sm rounded-xl border"></div>
        <form id="token-reset-form" class="flex flex-col gap-4">
          <div>
            <label class="vs-input-label">New Password</label>
            <div class="vs-login-password-wrap">
              <input id="token-new-password" type="password" required minlength="8" class="vs-input" placeholder="Minimum 8 characters">
              <button type="button" data-toggle-target="token-new-password" class="vs-login-eye" title="Show password">${L.eye}</button>
            </div>
          </div>
          <div>
            <label class="vs-input-label">Confirm Password</label>
            <div class="vs-login-password-wrap">
              <input id="token-confirm-password" type="password" required minlength="8" class="vs-input" placeholder="Confirm your password">
              <button type="button" data-toggle-target="token-confirm-password" class="vs-login-eye" title="Show password">${L.eye}</button>
            </div>
          </div>
          <button type="submit" class="vs-btn vs-btn-primary vs-login-submit">Reset Password</button>
        </form>
      `,n(),(u=document.getElementById("token-reset-form"))==null||u.addEventListener("submit",async f=>{var w,k,$,x;f.preventDefault();let y=document.getElementById("forgot-message"),g=(w=document.getElementById("token-new-password"))==null?void 0:w.value,b=(k=document.getElementById("token-confirm-password"))==null?void 0:k.value,v=f.target.querySelector('button[type="submit"]');if(!g||g.length<8){y&&(y.textContent="Password must be at least 8 characters.",y.className="mb-5 px-4 py-3 text-sm rounded-xl border",y.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",y.classList.remove("hidden"));return}if(g!==b){y&&(y.textContent="Passwords do not match.",y.className="mb-5 px-4 py-3 text-sm rounded-xl border",y.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",y.classList.remove("hidden"));return}v&&(v.disabled=!0,v.textContent="Resetting...");try{let S=await(await fetch(Ce("api/router.php")+"?_path=%2Fauth%2Freset-with-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:c,new_password:g})})).json();y&&(S.ok?(y.textContent=(($=S.data)==null?void 0:$.message)||"Password reset. You can now sign in.",y.className="mb-5 px-4 py-3 text-sm rounded-xl border",y.style.cssText="background: color-mix(in srgb, var(--vs-success) 10%, transparent); border-color: color-mix(in srgb, var(--vs-success) 25%, transparent); color: var(--vs-success);",y.classList.remove("hidden"),f.target.querySelectorAll("input").forEach(_=>_.disabled=!0),v&&(v.style.display="none"),setTimeout(()=>{a.classList.add("hidden"),o.classList.remove("hidden")},2500)):(y.textContent=((x=S.error)==null?void 0:x.message)||"Reset failed. The link may have expired.",y.className="mb-5 px-4 py-3 text-sm rounded-xl border",y.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",y.classList.remove("hidden")))}catch{y&&(y.textContent="Network error. Please try again.",y.className="mb-5 px-4 py-3 text-sm rounded-xl border",y.style.cssText="background: color-mix(in srgb, var(--vs-error) 10%, transparent); border-color: color-mix(in srgb, var(--vs-error) 25%, transparent); color: var(--vs-error);",y.classList.remove("hidden"))}finally{v&&(v.disabled=!1,v.textContent="Reset Password")}}))}let d=document.getElementById("login-form");d&&d.addEventListener("submit",async p=>{var b,v,w,k;p.preventDefault();let m=(b=document.getElementById("login-email"))==null?void 0:b.value,f=(v=document.getElementById("login-password"))==null?void 0:v.value,y=document.getElementById("login-error");if(!m||!f)return;let g=await W.post("/auth/login",{email:m,password:f});g.ok&&((w=g.data)!=null&&w.token)?(B.batch(()=>{B.set("user",g.data.user),B.set("sessionToken",g.data.token)}),Rv()):y&&(y.textContent=((k=g.error)==null?void 0:k.message)||"Invalid email or password.",y.classList.remove("hidden"))}),So()}function cr(){let e=document.getElementById("onboarding-modal");return!!e&&!e.classList.contains("hidden")}function pr(e){if(!e)return"";if(!window.marked)return h(e);let t=window.marked.parse(e);return vy(t)}function vy(e){if(!e||typeof e!="string")return"";if(!e.includes("<pre"))return e;let t=document.createElement("template");return t.innerHTML=e,t.content.querySelectorAll("pre").forEach(n=>{let o=n.querySelector("code"),i=((o?o.textContent:n.textContent)||"").replace(/\r\n/g,`
`).replace(/\r/g,`
`).replace(/\n+$/g,""),r=i?i.split(`
`):[];if(r.length<=$b)return;let l=r.slice(0,Eb).join(`
`)+`
...`,c=document.createElement("div");c.className="vs-code-collapse",c.setAttribute("data-code-collapse","1");let d=document.createElement("pre");d.className="vs-code-collapse-preview",d.setAttribute("data-code-preview","1");let u=document.createElement("code");o!=null&&o.className&&(u.className=o.className),u.textContent=l,d.appendChild(u),n.classList.add("vs-code-collapse-full","hidden"),n.setAttribute("data-code-full","1");let p=document.createElement("button");p.type="button",p.className="vs-code-collapse-toggle",p.setAttribute("data-code-toggle","1"),p.setAttribute("data-lines",String(r.length)),p.setAttribute("aria-expanded","false"),p.textContent=`More (${r.length} lines)`;let m=n.parentNode;m&&(m.replaceChild(c,n),c.appendChild(d),c.appendChild(n),c.appendChild(p))}),t.innerHTML}function my(e){let t=e.closest("[data-code-collapse]");if(!t)return;let s=t.querySelector("[data-code-preview]"),n=t.querySelector("[data-code-full]"),o=e.dataset.lines||"",a=t.classList.toggle("is-expanded");s&&s.classList.toggle("hidden",a),n&&n.classList.toggle("hidden",!a),e.setAttribute("aria-expanded",a?"true":"false"),e.textContent=a?"Less":`More${o?` (${o} lines)`:""}`}Rv();})();
