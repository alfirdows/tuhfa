/* The Alfirdows account on this site (27 Dec 2026)  (c) alfirdows, all rights reserved.
   One account for every Alfirdows website: signing in happens on https://alfirdows.github.io/account/ and works everywhere.
   The shared file /account/alfirdows-account.js does the signing in and the saving; this file only connects it to this site.
   - Optional: everything works without an account.
   - Only the small progress data (the "tuhfa2.*" settings) is copied. Recordings and audio never leave the phone.
   - If another phone changed the saved copy, the person chooses which progress to keep. */
(function(){'use strict';
if(window.TUHFA_ACCT)return;
const ar=()=>document.documentElement.lang!=='en';
const CSS=`.ac{display:flex;flex-direction:column;gap:14px}.ac-p{margin:0;color:var(--muted,#5b6470);font-size:.92rem;line-height:1.6}
.ac-card{padding:14px 16px;border-radius:16px;background:var(--surface-2,#f4f5f7);border:1px solid var(--line,#e4e7eb);display:flex;flex-direction:column;gap:4px}.ac-card b{direction:ltr;text-align:start;overflow-wrap:anywhere}.ac-card small{color:var(--muted,#5b6470)}
.ac-ok{display:inline-flex;align-items:center;gap:6px;color:#2f6b45;font-weight:650;font-size:.85rem}.ac-ok i{width:8px;height:8px;border-radius:50%;background:#2f6b45;display:inline-block}
.ac-row{display:flex;flex-wrap:wrap;gap:10px}
.ac-link{background:none;border:0;padding:8px 0;font:inherit;font-size:.9rem;color:var(--muted,#5b6470);text-decoration:underline;cursor:pointer;align-self:flex-start;text-align:start}`;
function css(){if(document.getElementById('acCss'))return;const s=document.createElement('style');s.id='acCss';s.textContent=CSS;document.head.appendChild(s)}
const XI='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
/* the site's own sheet and toast */
const UI={
 sheet(title,html,onMount){const U=window.TUHFA_UI;if(!U)return;css();
  U.open(`<div class="shd"><span class="t">${esc(title)}</span><button class="x" type="button" aria-label="${X('Close','إغلاق')}">${XI}</button></div><div class="ac" dir="${ar()?'rtl':'ltr'}">${html}</div>`);
  const el=document.querySelector('#sheet .in');if(el&&onMount)onMount(el)},
 close(){window.TUHFA_UI&&TUHFA_UI.close()},
 toast(m){window.TUHFA_UI&&TUHFA_UI.toast(esc(m))}};
/* settings of this phone only are not copied */
const SKIP=new Set(['tuhfa2.owner','tuhfa2.remind','tuhfa2.remindT','tuhfa2.goRemind']);
/* a phone where nothing was learned yet: only choices the site writes by itself, and one learner without a name */
const SETUP=/^tuhfa2\.(lang|settings|bin|pid)$/;
function fresh(c){return Object.keys(c).every(k=>{if(SETUP.test(k)||/^(\[\]|\{\}|null|"")$/.test(c[k]))return true;
 if(k==='tuhfa2.profiles')try{const l=JSON.parse(c[k]);return l.length<2&&!(l[0]&&l[0].name)}catch(_){}return false})}
const X=(en,a)=>ar()?a:en;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PAGE='/account/',OFFLINE=()=>UI.toast(X('We couldn’t open your account. Please check the internet and try again.','تعذّر فتح حسابك. تحقّق من الإنترنت وحاول مرة أخرى.'));
let T=null;const S=()=>T?T.state():{on:false,at:null,email:''};
function when(iso){try{return new Date(iso).toLocaleString(ar()?'ar':'en',{dateStyle:'medium',timeStyle:'short'})}catch(_){return iso}}
const LOAD=new Promise((ok,no)=>{const s=document.createElement('script');s.src=PAGE+'alfirdows-account.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})
 .then(()=>{T=ALF.track({id:'tuhfa',keys:k=>k.startsWith('tuhfa2.')&&!SKIP.has(k),empty:fresh,changed:refresh});refresh()});
LOAD.catch(()=>{});
async function open(){try{await LOAD}catch(_){OFFLINE();return}
 if(!S().email){ALF.signIn();return}
 signedIn()}
function signedIn(){const s=S();
 UI.sheet(X('Your Alfirdows account','حسابك في Alfirdows'),`
 <div class="ac-card"><b>${esc(s.email)}</b>${s.at&&s.on?`<span class="ac-ok"><i></i>${X('Progress saved','التقدّم محفوظ')} · ${esc(when(s.at))}</span>`:`<small>${s.on?X('Not saved yet','لم يُحفظ بعد'):X('Saving is off for this site','الحفظ متوقّف في هذا الموقع')}</small>`}</div>
 <p class="ac-p">${X('One account for every Alfirdows website. Sign in on another phone and your progress comes with you. Recordings stay on each phone.','حساب واحد لكل مواقع Alfirdows. ادخل به على جهاز آخر وينتقل تقدّمك معك. التسجيلات تبقى على كل جهاز.')}</p>
 <div class="ac-row"><button type="button" class="btn out" data-a="sync">${X('Save now','حفظ الآن')}</button><button type="button" class="btn out" data-a="out">${X('Sign out','تسجيل الخروج')}</button></div>
 <a class="ac-link" href="${PAGE}">${X('Manage my account','إدارة حسابي')}</a>
 <button type="button" class="ac-link" data-a="wipe">${X('Remove this site’s saved copy from the account','حذف نسخة هذا الموقع من الحساب')}</button>
 <p class="ac-p" style="font-size:.82rem"><a href="privacy.html${ar()?'':'#en'}" target="_blank" rel="noopener">${X('Privacy note','ملاحظة الخصوصية')}</a></p>`,sh=>{
  const q=a=>sh.querySelector('[data-a='+a+']');
  q('sync').onclick=async()=>{await T.sync(true);const b=q('sync');if(b&&b.offsetParent&&S().email&&!S().asking)signedIn()};
  q('out').onclick=async()=>{await ALF.signOut();UI.close();UI.toast(X('Signed out of every Alfirdows website. Your progress is still on this phone.','تم الخروج من كل مواقع Alfirdows. تقدّمك ما زال على هذا الجهاز.'))};
  q('wipe').onclick=()=>UI.sheet(X('Remove the saved copy?','حذف النسخة المحفوظة؟'),`<p class="ac-p">${X('This site’s progress is removed from your account, and saving stops until you tap “Save now”. Everything on this phone stays.','يُحذف تقدّم هذا الموقع من حسابك، ويتوقّف الحفظ حتى تضغط «حفظ الآن». كل ما على هذا الجهاز يبقى.')}</p><button class="btn pri" type="button" id="acW">${X('Remove','حذف')}</button>`,s2=>{
   s2.querySelector('#acW').onclick=async e=>{e.target.disabled=true;try{await T.wipe();UI.close();UI.toast(X('Removed from the account.','حُذفت من الحساب.'))}catch(_){e.target.disabled=false;OFFLINE()}}})})}
/* entry points: the Settings panel and the Progress page */
function panel(){const s=S();
 return `<div class="panel" id="acPanel"><h3>${X('Save progress across phones','حفظ التقدّم على كل الأجهزة')}</h3>
  <p class="note" style="margin:0">${s.email?`${esc(s.email)}${s.at&&s.on?' · '+X('saved','محفوظ')+' '+esc(when(s.at)):''}`:X('Optional and free. One account for every Alfirdows website. Without it, progress stays on this phone.','اختياري ومجاني. حساب واحد لكل مواقع Alfirdows، وبدونه يبقى التقدّم على هذا الجهاز.')}</p>
  <button class="btn out" type="button" data-acc>${s.email?X('Your account','حسابك'):X('Create account or sign in','إنشاء حساب أو الدخول')}</button></div>`}
function refresh(){document.querySelectorAll('#acPanel').forEach(p=>{p.outerHTML=panel()})}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-acc]');if(b){e.preventDefault();open()}});
window.TUHFA_ACCT={open,panel,signedIn:()=>!!S().email,sync:m=>T&&T.sync(m)};
})();
