/* Optional account (8 Dec 2026)  (c) alfirdows, all rights reserved.
   Anyone may (optionally) create an account, with email or with Google, so their progress follows them to another phone.
   - Only the small progress data (the site's "tuhfa2.*" settings) is copied. Recordings never leave the phone.
   - No account is needed to use the site. Signing out keeps everything on the phone.
   - If another phone changed the saved copy, the person chooses which progress to keep.
   - Delete my account erases the account and its copy completely.
   Free tier: Supabase, the same project as 99 Names (one login works on both sites; each site keeps its own progress).
   Row-level security: each person can read and change only their own row. Google's name and photo are removed on the server. */
(function(){'use strict';
if(window.TUHFA_ACCT)return;
const SB='https://pvxhnyioqiiaaysgfpix.supabase.co',KEY='sb_publishable_ypPrmde2SOCjnQQO8pXkSA_-TK1a4iJ';
const AK='tuhfaAcct',MK='tuhfaAcctSync',MAX=240000,TABLE='tuhfa_sync';
const PRIVACY='privacy.html';
const ar=()=>document.documentElement.lang!=='en';
const X=(en,a)=>ar()?a:en;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(_){return null}};
const put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
const XI='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const GI='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';

/* ---------- the site's own sheet and toast ---------- */
const UI={
 sheet(title,html,onMount){const S=window.TUHFA_UI;if(!S)return;css();
  S.open(`<div class="shd"><span class="t">${esc(title)}</span><button class="x" type="button" aria-label="${X('Close','إغلاق')}">${XI}</button></div><div class="ac" dir="${ar()?'rtl':'ltr'}">${html}</div>`);
  const el=document.querySelector('#sheet .in');if(el&&onMount)onMount(el)},
 close(){window.TUHFA_UI&&TUHFA_UI.close()},
 toast(m){window.TUHFA_UI?TUHFA_UI.toast(esc(m)):0}};

/* the Google button shows by itself once Google sign-in is turned on in Supabase */
let GOOGLE=false;fetch(SB+'/auth/v1/settings',{headers:{apikey:KEY}}).then(r=>r.json()).then(j=>{GOOGLE=!!(j&&j.external&&j.external.google);if(GOOGLE)refresh()}).catch(()=>{});

/* the account door stays hidden until the server has the Tuhfa table (404 = not set up yet) */
let READY=false;fetch(SB+'/rest/v1/'+TABLE+'?select=user_id&limit=0',{headers:{apikey:KEY}}).then(r=>{READY=r.status!==404;if(READY)refresh()}).catch(()=>{});

/* ---------- local progress ---------- */
const SKIP=new Set(['tuhfa2.owner','tuhfa2.remind','tuhfa2.remindT','tuhfa2.goRemind']);
const synced=k=>k.startsWith('tuhfa2.')&&!SKIP.has(k);
function collect(){const o={};Object.keys(localStorage).filter(synced).sort().forEach(k=>o[k]=localStorage.getItem(k));return o}
function hash(o){const s=JSON.stringify(o);let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)+'.'+s.length}
function apply(o){Object.keys(localStorage).filter(synced).forEach(k=>localStorage.removeItem(k));for(const k in o)if(synced(k)&&typeof o[k]==='string')localStorage.setItem(k,o[k])}
const kb=o=>Math.max(1,Math.round(JSON.stringify(o).length/1024));

/* ---------- auth (plain fetch, no library) ---------- */
async function auth(path,body){const r=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error_description||j.msg||j.error||'auth'),{status:r.status});return j}
function keep(j,email){const a={email:email||(j.user&&j.user.email)||'',at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,uid:j.user&&j.user.id,g:!!j.g};put(AK,a);return a}
async function token(){let a=get(AK);if(!a)return null;if(Date.now()<a.exp)return a;
 try{const n=keep(await auth('token?grant_type=refresh_token',{refresh_token:a.rt}),a.email);if(a.g){n.g=true;put(AK,n)}return n}catch(e){if(e.status&&e.status<500){put(AK,null);put(MK,null);refresh()}return null}}
async function api(path,opt={}){const a=await token();if(!a)throw new Error('signed_out');
 const r=await fetch(SB+'/rest/v1/'+path,{...opt,headers:{apikey:KEY,Authorization:'Bearer '+a.at,'Content-Type':'application/json',...(opt.headers||{})}});
 if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||('http '+r.status))}return r.status===204?null:r.json()}

/* ---------- sync ---------- */
let busy=false;
async function serverRow(){const a=get(AK);const rows=await api(TABLE+'?select=data,updated_at&user_id=eq.'+a.uid);return rows[0]||null}
async function upload(local,force){const a=get(AK),m=get(MK);const h=hash(local);
 if(JSON.stringify(local).length>MAX){UI.toast(X('Your progress is too large to copy to the account. It stays safe on this phone.','تقدّمك أكبر من أن يُنسخ إلى الحساب، وهو محفوظ على هذا الجهاز.'));return 'big'}
 let rows;
 if(m&&m.at&&!force)rows=await api(TABLE+'?user_id=eq.'+a.uid+'&updated_at=eq.'+encodeURIComponent(m.at),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({data:local})});
 else rows=await api(TABLE+'?on_conflict=user_id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({user_id:a.uid,data:local})});
 if(!rows||!rows.length)return 'changed';
 put(MK,{hash:h,at:rows[0].updated_at});refresh();return 'ok'}
const fromAcct=()=>{UI.toast(X('Progress brought from your account.','جُلب تقدّمك من حسابك.'));setTimeout(()=>location.reload(),900)};
async function sync(manual){if(busy||!get(AK))return;busy=true;
 try{const local=collect(),m=get(MK),srv=await serverRow(),lh=hash(local);
  if(!srv||!srv.data||!Object.keys(srv.data).length){await upload(local,true);if(manual)UI.toast(X('Saved to your account.','حُفظ في حسابك.'));return}
  if(m&&srv.updated_at===m.at){if(lh!==m.hash){const r=await upload(local);if(r==='changed'){busy=false;return sync(manual)}}if(manual)UI.toast(X('Up to date.','كل شيء محدَّث.'));return}
  const localEmpty=Object.keys(local).length<3;
  if(localEmpty||(m&&lh===m.hash)){apply(srv.data);put(MK,{hash:hash(collect()),at:srv.updated_at});fromAcct();return}
  choose(local,srv)}
 catch(e){if(manual)UI.toast(X('Couldn’t reach your account. Your progress is safe on this phone; it will try again later.','تعذّر الوصول إلى حسابك. تقدّمك محفوظ على هذا الجهاز، وستُعاد المحاولة لاحقًا.'))}
 finally{busy=false}}
function when(iso){try{return new Date(iso).toLocaleString(ar()?'ar':'en',{dateStyle:'medium',timeStyle:'short'})}catch(_){return iso}}
function choose(local,srv){UI.sheet(X('Which progress should we keep?','أي تقدّم نحتفظ به؟'),`
 <p class="ac-p">${X('This phone and your account have different progress. Pick one; the other is replaced. Recordings on this phone are not affected.','على هذا الجهاز تقدّم مختلف عمّا في حسابك. اختر واحدًا ويُستبدل الآخر. التسجيلات على هذا الجهاز لا تتأثّر.')}</p>
 <button type="button" class="ac-opt" data-k="srv"><b>${X('Use my account’s progress','استخدام تقدّم الحساب')}</b><small>${X('Saved','حُفظ')} ${esc(when(srv.updated_at))} · ${kb(srv.data)} KB</small></button>
 <button type="button" class="ac-opt" data-k="loc"><b>${X('Keep this phone’s progress','الاحتفاظ بتقدّم هذا الجهاز')}</b><small>${X('Copies it to your account','يُنسخ إلى حسابك')} · ${kb(local)} KB</small></button>`,sh=>{
  sh.querySelector('[data-k=srv]').onclick=()=>{apply(srv.data);put(MK,{hash:hash(collect()),at:srv.updated_at});UI.close();fromAcct()};
  sh.querySelector('[data-k=loc]').onclick=async()=>{UI.close();try{await upload(collect(),true);UI.toast(X('Saved to your account.','حُفظ في حسابك.'))}catch(_){UI.toast(X('Couldn’t reach your account. Please try again.','تعذّر الوصول إلى حسابك. حاول مرة أخرى.'))}}})}
/* quiet background saves: every minute if something changed, and when the page is hidden */
function quiet(){const a=get(AK),m=get(MK);if(!a||!m||busy)return;if(hash(collect())===m.hash)return;sync(false)}
setInterval(quiet,60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')quiet();else if(get(AK))sync(false)});

/* ---------- screens ---------- */
const CSS=`#sheet .ac{display:grid;gap:12px}
.ac-p{margin:0;color:var(--muted);font-size:.92rem;line-height:1.65}
.ac-f{display:grid;gap:8px}.ac-f label{font-size:.88rem;font-weight:700;margin-top:4px}
.ac-in{width:100%;box-sizing:border-box;min-height:50px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font:inherit;font-size:16px;background:var(--surface);color:var(--ink)}
.ac-in:focus{outline:2px solid var(--acc);outline-offset:1px}
.ac-chk{display:flex;gap:10px;align-items:flex-start;font-size:.9rem;line-height:1.55;font-weight:400!important}.ac-chk input{margin-top:3px;width:20px;height:20px;accent-color:var(--acc);flex:none}
.ac-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:14px;background:var(--acc-soft);border:1px solid var(--line)}
.ac-seg button{min-height:42px;border:0;border-radius:10px;background:none;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}.ac-seg button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.ac-err{color:var(--bad,#b3261e);font-size:.9rem;margin:0;min-height:0}.ac-err:empty{display:none}
.ac-opt{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:start;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:inherit;font:inherit;cursor:pointer}.ac-opt small{color:var(--muted)}.ac-opt:active{transform:scale(.985)}
.ac-card{padding:14px 16px;border-radius:14px;background:var(--acc-soft);border:1px solid var(--line);display:grid;gap:4px}.ac-card b{direction:ltr;text-align:start;overflow-wrap:anywhere}.ac-card small{color:var(--muted)}
.ac-ok{display:inline-flex;align-items:center;gap:6px;color:var(--olive,#5f6b4e);font-weight:700;font-size:.86rem}.ac-ok i{width:8px;height:8px;border-radius:50%;background:currentColor;display:inline-block}
/* Google's own sign-in button rules: standard G on white, its grey outline and text colour, in light and dark */
.ac-g{display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;width:100%;padding:0 12px;border:1px solid #747775;border-radius:999px;background:#fff;color:#1f1f1f;font:inherit;font-weight:500;font-size:1rem;cursor:pointer}
.ac-or{display:flex;align-items:center;gap:10px;font-size:.84rem;color:var(--muted)}.ac-or:before,.ac-or:after{content:"";flex:1;height:1px;background:var(--line)}
.ac .btn{width:100%;justify-self:stretch}.ac-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ac-row .btn{min-height:48px}
.ac-link{background:none;border:0;padding:6px 0;font:inherit;font-size:.88rem;color:var(--muted);text-decoration:underline;cursor:pointer;justify-self:start}
.ac-bad{color:var(--bad,#b3261e)}
.ac-small{font-size:.82rem}`;
function css(){if(document.getElementById('acCss'))return;const s=document.createElement('style');s.id='acCss';s.textContent=CSS;document.head.appendChild(s)}
const privacyLink=()=>`<a href="${PRIVACY}${ar()?'':'#en'}" target="_blank" rel="noopener">${X('Privacy note','ملاحظة الخصوصية')}</a>`;
function google(){try{sessionStorage.setItem('tuhfaG','1')}catch(_){}
 location.href=SB+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname)}
function open(mode){const a=get(AK);if(a)return signedIn(a);
 mode=mode||'up';
 UI.sheet(X('Your progress on every phone','تقدّمك على كل أجهزتك'),`
 <p class="ac-p">${X('Optional. With an account, your progress follows you to another phone. Recordings stay on this phone only. Without an account, everything keeps working on this phone.','اختياري. مع الحساب ينتقل تقدّمك معك إلى جهاز آخر. التسجيلات الصوتية تبقى على هذا الجهاز فقط. وبدون حساب يعمل كل شيء على هذا الجهاز كما هو.')}</p>
 <div class="ac-seg" role="group"><button type="button" data-m="up" aria-pressed="${mode==='up'}">${X('Create account','إنشاء حساب')}</button><button type="button" data-m="in" aria-pressed="${mode==='in'}">${X('Sign in','تسجيل الدخول')}</button></div>
 ${GOOGLE?`<button type="button" class="ac-g" id="acG">${GI}${mode==='up'?X('Sign up with Google','إنشاء حساب عبر Google'):X('Sign in with Google','الدخول عبر Google')}</button><div class="ac-or">${X('or with email','أو بالبريد')}</div>`:''}
 <form class="ac-f" id="acF" novalidate>
  <label for="acE">${X('Email','البريد الإلكتروني')}</label><input class="ac-in" id="acE" type="email" dir="ltr" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required>
  <label for="acP">${X('Password (8 or more characters)','كلمة المرور (٨ أحرف أو أكثر)')}</label><input class="ac-in" id="acP" type="password" dir="ltr" autocomplete="${mode==='up'?'new-password':'current-password'}" minlength="8" required>
  ${mode==='up'?`<label class="ac-chk"><input type="checkbox" id="acA"><span>${X('I am 13 or older. (Under 13: a parent creates the account.)','عمري ١٣ سنة أو أكثر. (دون ١٣: يُنشئ وليّ الأمر الحساب.)')}</span></label>`:''}
  <p class="ac-err" id="acErr" role="alert"></p>
  <button class="btn pri" type="submit">${mode==='up'?X('Create account','إنشاء الحساب'):X('Sign in','دخول')}</button>
 </form>
 <p class="ac-p ac-small">${X('We keep only your email and a small copy of your progress. Never shared or sold. You can delete your account at any time.','نحفظ بريدك ونسخة صغيرة من تقدّمك فقط. لا نشاركها ولا نبيعها، ويمكنك حذف حسابك في أي وقت.')} ${privacyLink()}</p>`,sh=>{
  sh.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const e=sh.querySelector('#acE').value;open(b.dataset.m);const n=document.getElementById('acE');if(n)n.value=e});
  const g=sh.querySelector('#acG');if(g)g.onclick=()=>{if(mode==='up'){const ok=sh.querySelector('#acA');if(ok&&!ok.checked){sh.querySelector('#acErr').textContent=X('Please tick the age box first.','ضع علامة على مربّع العمر أولًا.');return}}google()};
  const f=sh.querySelector('#acF'),err=sh.querySelector('#acErr');
  f.onsubmit=async ev=>{ev.preventDefault();err.textContent='';const em=sh.querySelector('#acE').value.trim().toLowerCase(),pw=sh.querySelector('#acP').value;
   if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){err.textContent=X('Please check the email address.','تحقّق من كتابة البريد الإلكتروني.');return}
   if(pw.length<8){err.textContent=X('The password needs 8 or more characters.','كلمة المرور تحتاج ٨ أحرف أو أكثر.');return}
   if(mode==='up'&&!sh.querySelector('#acA').checked){err.textContent=X('Please tick the age box.','ضع علامة على مربّع العمر.');return}
   const btn=f.querySelector('button[type=submit]');btn.disabled=true;
   try{
    if(mode==='up'){const r=await fetch(SB+'/rest/v1/rpc/register_personal',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p_email:em,p_password:pw,p_name:''})});const v=await r.json();
     if(v==='exists'){err.textContent=X('This email already has an account. Tap “Sign in”.','هذا البريد له حساب بالفعل. اضغط «تسجيل الدخول».');btn.disabled=false;return}
     if(v!=='ok')throw new Error(v)}
    keep(await auth('token?grant_type=password',{email:em,password:pw}),em);put(MK,null);refresh();UI.close();
    UI.toast(X('Signed in. Your progress will follow you.','تم الدخول. سيتبعك تقدّمك.'));setTimeout(()=>sync(true),400)}
   catch(e){err.textContent=e.status===400?X('Email or password is not right. If you made the account with Google, use the Google button.','البريد أو كلمة المرور غير صحيحة. إن أنشأت الحساب بـ Google فاستخدم زر Google.'):X('Couldn’t connect. Please check the internet and try again.','تعذّر الاتصال. تحقّق من الإنترنت وحاول مرة أخرى.');btn.disabled=false}}})}
function signOut(msg){const a=get(AK);if(a)fetch(SB+'/auth/v1/logout',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+a.at}}).catch(()=>{});put(AK,null);put(MK,null);refresh();UI.close();UI.toast(msg)}
function signedIn(a){const m=get(MK);
 UI.sheet(X('Your account','حسابك'),`
 <div class="ac-card"><b>${esc(a.email)}</b>${m&&m.at?`<span class="ac-ok"><i></i>${X('Progress saved','التقدّم محفوظ')} · ${esc(when(m.at))}</span>`:`<small>${X('Not synced yet','لم تتم المزامنة بعد')}</small>`}</div>
 <p class="ac-p">${X('Sign in the same way on another phone and your progress comes with you. Recordings stay on each phone.','ادخل بالطريقة نفسها على جهاز آخر وينتقل تقدّمك معك. التسجيلات تبقى على كل جهاز.')}</p>
 <div class="ac-row"><button type="button" class="btn pri" data-a="sync">${X('Sync now','مزامنة الآن')}</button><button type="button" class="btn out" data-a="out">${X('Sign out','تسجيل الخروج')}</button></div>
 <button type="button" class="ac-link" data-a="wipe">${X('Remove my saved copy from the account','حذف النسخة المحفوظة من الحساب')}</button>
 <button type="button" class="ac-link ac-bad" data-a="del">${X('Delete my account','حذف حسابي')}</button>
 <p class="ac-p ac-small">${privacyLink()}</p>`,sh=>{
  sh.querySelector('[data-a=sync]').onclick=async()=>{await sync(true);if(get(AK)&&!document.querySelector('#sheet .ac-opt'))signedIn(get(AK))};
  sh.querySelector('[data-a=out]').onclick=()=>signOut(X('Signed out. Your progress is still on this phone.','تم الخروج. تقدّمك ما زال على هذا الجهاز.'));
  sh.querySelector('[data-a=wipe]').onclick=()=>UI.sheet(X('Remove the saved copy?','حذف النسخة المحفوظة؟'),`<p class="ac-p">${X('Your progress is removed from the account and you are signed out. Everything on this phone stays.','يُحذف تقدّمك من الحساب ويتم الخروج. كل ما على هذا الجهاز يبقى.')}</p><button class="btn pri" type="button" id="acW">${X('Remove the copy','حذف النسخة')}</button>`,s2=>{
   s2.querySelector('#acW').onclick=async()=>{try{await api(TABLE+'?user_id=eq.'+a.uid,{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({data:{}})});signOut(X('Removed from the account.','حُذفت من الحساب.'))}catch(_){UI.toast(X('Couldn’t reach your account. Please try again.','تعذّر الوصول إلى حسابك. حاول مرة أخرى.'))}}});
  sh.querySelector('[data-a=del]').onclick=()=>UI.sheet(X('Delete your account?','حذف حسابك؟'),`<p class="ac-p">${X('Your email and every saved copy (on this site and on 99 Names) are erased for good. This can’t be undone. Your progress on this phone stays.','يُمحى بريدك وكل نسخة محفوظة (في هذا الموقع وفي موقع الأسماء الحسنى) نهائيًا، ولا يمكن التراجع. تقدّمك على هذا الجهاز يبقى.')}</p><button class="btn pri" type="button" id="acD" style="background:var(--bad,#b3261e)">${X('Delete my account','حذف حسابي')}</button>`,s2=>{
   s2.querySelector('#acD').onclick=async e=>{e.target.disabled=true;try{const v=await api('rpc/delete_personal_account',{method:'POST',body:'{}'});
    if(v==='portal'){UI.close();UI.toast(X('This account is also used in the teachers’ portal, so it can’t be deleted here. Please ask through the portal.','هذا الحساب مستخدم أيضًا في بوابة المعلّمين، فلا يمكن حذفه من هنا. اطلب ذلك من البوابة.'));return}
    if(v!=='ok')throw 0;put(AK,null);put(MK,null);refresh();UI.close();UI.toast(X('Your account is deleted. Your progress is still on this phone.','حُذف حسابك. تقدّمك ما زال على هذا الجهاز.'))}
    catch(_){e.target.disabled=false;UI.toast(X('Couldn’t reach your account. Please try again.','تعذّر الوصول إلى حسابك. حاول مرة أخرى.'))}}})})}

/* ---------- entry points: Settings panel and the Progress page ---------- */
function panel(){const a=get(AK),m=get(MK);
 if(!READY&&!a)return `<div class="panel" id="acPanel" hidden></div>`;
 return `<div class="panel" id="acPanel"><h3>${X('Save progress across phones','حفظ التقدّم على كل الأجهزة')}</h3>
  <p class="note" style="margin:0">${a?`${esc(a.email)}${m&&m.at?' · '+X('saved','محفوظ')+' '+esc(when(m.at)):''}`:X('Optional and free. Without an account, progress stays on this phone.','اختياري ومجاني. بدون حساب يبقى التقدّم على هذا الجهاز.')}</p>
  <button class="btn out" type="button" data-acc>${a?X('Your account','حسابك'):X('Create account or sign in','إنشاء حساب أو الدخول')}</button></div>`}
function refresh(){document.querySelectorAll('#acPanel').forEach(p=>{p.outerHTML=panel()});bind()}
function bind(){document.querySelectorAll('[data-acc]').forEach(b=>{if(!b._ac){b._ac=1;b.onclick=()=>open()}})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-acc]');if(b&&!b._ac){e.preventDefault();open()}});
window.TUHFA_ACCT={open,panel,signedIn:()=>!!get(AK),sync};

/* back from Google: index.html kept the sign-in that came back in the address */
setTimeout(async()=>{let g=null;try{g=JSON.parse(sessionStorage.getItem('tuhfaGret')||'null');sessionStorage.removeItem('tuhfaGret')}catch(_){}
 if(g){if(!g.access_token){UI.toast(X('Google sign-in was not completed.','لم يكتمل الدخول بحساب Google.'))}
  else try{const r=await fetch(SB+'/auth/v1/user',{headers:{apikey:KEY,Authorization:'Bearer '+g.access_token}});const u=await r.json();if(!u||!u.id)throw 0;
   keep({...g,user:u,g:true},u.email);put(MK,null);refresh();UI.toast(X('Signed in with Google. Your progress will follow you.','تم الدخول بحساب Google. سيتبعك تقدّمك.'));setTimeout(()=>sync(true),400)}
  catch(_){UI.toast(X('Google sign-in was not completed.','لم يكتمل الدخول بحساب Google.'))}}
 refresh();if(get(AK))sync(false)},900);
})();
