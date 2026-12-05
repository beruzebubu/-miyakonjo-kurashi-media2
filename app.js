const jobs=[
{id:'grace-stylist',title:'美容師スタイリスト',company:'Art Hair GRACE',area:'都城市',address:'宮崎県都城市栄町13-4',type:'正社員',category:'美容・理容',salary:'月給25万円保証／歩合45％',hours:'9:00〜18:30',holidays:'年間休日120日',status:'募集中',tone:'beauty',photo:'https://imgbp.hotp.jp/CSP/IMG_SRC_K/06/71/C015620671/C015620671.jpg?h=500&impolicy=HPB_policy_default&w=666',photoPosition:'center 52%',description:'都城駅近くの地域密着サロン。スタッフや店内の雰囲気、実際のスタイルはホットペッパービューティーで確認できます。',links:[{label:'ホットペッパーを見る',url:'https://beauty.hotpepper.jp/slnH000200941/'},{label:'場所を見る',url:'https://www.google.com/maps/search/?api=1&query=Art%20Hair%20Grace%20%E9%83%BD%E5%9F%8E%E5%B8%82%E6%A0%84%E7%94%BA13-4'}],contact:'mailto:weeds_skillup_0128@yahoo.co.jp?subject=Art Hair GRACE求人への応募相談'},
{id:'toto-staff',title:'居酒屋スタッフ（ホール・調理補助）',company:'酒と食 人人',area:'都城市',address:'宮崎県都城市中町2-4 町田ビル1F',type:'アルバイト・パート',category:'飲食・販売・接客',salary:'給与・勤務条件は確認中',hours:'店舗確認後に掲載',holidays:'シフト制',status:'募集情報確認中',tone:'service',photo:'assets/toto-store.webp',photoPosition:'right center',description:'西都城駅から徒歩圏内の居酒屋。料理や店内の雰囲気は公式Instagramから確認できます。',links:[{label:'Instagramを見る',url:'https://www.instagram.com/saketosyoku_toto?igsh=MW0zcW1zNHNqY29qYw=='},{label:'店舗情報を見る',url:'https://tabelog.com/miyazaki/A4503/A450301/45013151/'},{label:'場所を見る',url:'https://www.google.com/maps/search/?api=1&query=%E9%85%92%E3%81%A8%E9%A3%9F%20%E4%BA%BA%E4%BA%BA%20%E9%83%BD%E5%9F%8E%E5%B8%82%E4%B8%AD%E7%94%BA2-4'}],contact:'mailto:weeds_skillup_0128@yahoo.co.jp?subject=酒と食 人人の求人相談'},
{id:'share-salon-staff',title:'美容師・アイリスト（社員募集）',company:'SHARE SALON',area:'都城市',address:'宮崎県都城市鷹尾5-1-2',type:'正社員',category:'美容・理容',salary:'給与・勤務条件は確認中',hours:'9:00〜19:00',holidays:'毎週月曜日',status:'募集情報確認中',tone:'beauty',photo:'assets/share-salon-store.webp',photoPosition:'center 52%',description:'美容師・アイリストとして働きたい方向け。店舗のメニュー、営業時間、アクセスは公式サイトで確認できます。',links:[{label:'公式サイトを見る',url:'https://sharesalon-hair.com/'},{label:'場所を見る',url:'https://www.google.com/maps/search/?api=1&query=SHARE%20SALON%20%E9%83%BD%E5%9F%8E%E5%B8%82%E9%B7%B9%E5%B0%BE5-1-2'}],contact:'mailto:weeds_skillup_0128@yahoo.co.jp?subject=SHARE SALON社員求人への相談'},
{id:'share-salon-booth',title:'シェアサロン利用者募集',company:'SHARE SALON',area:'都城市',address:'宮崎県都城市鷹尾5-1-2',type:'業務委託',category:'美容・理容',salary:'利用条件・歩合は確認中',hours:'働き方を相談可能',holidays:'自由設定',status:'利用者募集中',tone:'beauty',photo:'assets/share-salon-store.webp',photoPosition:'center 52%',description:'自分の顧客を担当しながら、働く日数や時間を相談できるシェアサロン型の募集です。',links:[{label:'公式サイトを見る',url:'https://sharesalon-hair.com/'},{label:'場所を見る',url:'https://www.google.com/maps/search/?api=1&query=SHARE%20SALON%20%E9%83%BD%E5%9F%8E%E5%B8%82%E9%B7%B9%E5%B0%BE5-1-2'}],contact:'mailto:weeds_skillup_0128@yahoo.co.jp?subject=SHARE SALON利用相談'}
];
const state={keyword:'',area:'',type:'',category:''};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menuButton=$('.menu-button'),nav=$('.desktop-nav');
function closeMenu(){nav?.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';nav?.classList.toggle('open',!open);menuButton.setAttribute('aria-expanded',String(!open))});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',closeMenu));
function filteredJobs(){const key=state.keyword.toLowerCase();return jobs.filter(j=>{const text=`${j.title} ${j.company} ${j.area} ${j.address} ${j.type} ${j.category}`.toLowerCase();return(!key||text.includes(key))&&(!state.area||j.area===state.area)&&(!state.type||j.type===state.type)&&(!state.category||j.category===state.category)})}
function renderLinks(links=[]){return links.map(l=>`<a class="shop-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join('')}
function visual(j){const style=j.photo?` style="--job-photo:url('${j.photo}');--job-photo-position:${j.photoPosition||'center'}"`:'';return `<div class="job-visual ${j.tone}${j.photo?' has-photo':''}"${style}><small>${j.status}</small><strong>${j.company}</strong></div>`}
function renderJobs(){const list=filteredJobs();if($('#resultCount'))$('#resultCount').textContent=list.length;if($('#jobList'))$('#jobList').innerHTML=list.map(j=>`<article class="job-card store-card" data-job-id="${j.id}">${visual(j)}<div class="job-body"><p class="job-meta">${j.area}｜${j.type}</p><h3>${j.title}</h3><p class="job-address">📍 ${j.address}</p><p class="job-description">${j.description}</p><strong class="job-salary">${j.salary}</strong><div class="job-conditions"><span>勤務時間　${j.hours}</span><span>休日　${j.holidays}</span></div><div class="shop-links">${renderLinks(j.links)}</div><a class="job-link apply-link" href="${j.contact}">応募・問い合わせ →</a></div></article>`).join('');const empty=$('#emptyJobs');if(empty){empty.hidden=list.length>0;if(!list.length)empty.innerHTML=`<h3>${state.category?state.category+'の求人は現在掲載準備中です':'条件に合う求人がまだありません'}</h3><p>条件を変えるか、希望条件を登録してください。</p><a href="#wish">希望条件を登録する</a>`}}
const jobFilters = {area: $('#areaFilter'), type: $('#typeFilter'), category: $('#categoryFilter')};
const heroKeyword = $('#heroKeyword');
const heroArea = $('#heroArea');

function applyJobFilters() {
  for (const [key, field] of Object.entries(jobFilters)) {
    if (field) state[key] = field.value;
  }
  renderJobs();
}

Object.values(jobFilters).forEach(field => field?.addEventListener('change', applyJobFilters));
$('#resetFilters')?.addEventListener('click', () => {
  for (const field of [heroKeyword, heroArea, ...Object.values(jobFilters)]) {
    if (field) field.value = '';
  }
  state.keyword = '';
  applyJobFilters();
});
$('#heroSearch')?.addEventListener('submit', event => {
  event.preventDefault();
  state.keyword = heroKeyword?.value.trim() || '';
  if (jobFilters.area) jobFilters.area.value = heroArea?.value || '';
  applyJobFilters();
  $('#jobs')?.scrollIntoView({behavior: 'smooth', block: 'start'});
});
$$('.category-card').forEach(card=>card.addEventListener('click',()=>{state.category=card.dataset.category||'';if($('#categoryFilter'))$('#categoryFilter').value=state.category;renderJobs();$('#jobs')?.scrollIntoView({behavior:'smooth',block:'start'})}));
renderJobs();

const wishForm = $('#wishForm');
wishForm?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(wishForm);
  const fields = [
    ['希望職種', data.get('job')],
    ['希望エリア', data.getAll('area').join('、')],
    ['希望する雇用形態', data.get('type')],
    ['希望給与', data.get('salary')],
    ['働き始めたい時期', data.get('start')],
    ['希望勤務時間', data.get('hours')],
    ['希望休日', data.get('holidays')],
    ['譲れない条件・相談したいこと', data.get('priority')],
    ['お名前', data.get('name')],
    ['連絡先', data.get('contact')]
  ];
  const body = fields.map(([label, value]) => `${label}：${String(value ?? '').trim() || '未入力'}`).join('\r\n');
  const subject = 'みやこんじょ求人・希望条件のご相談';
  window.location.href = `${wishForm.action}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
(()=>{const style=document.createElement('style');style.textContent=`
.intro{display:none!important}.category-section{padding:10px 6px 6px!important}.category-section .section-title{margin-bottom:6px!important}.category-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:auto!important;align-items:start!important;gap:5px!important}.category-card,.category-card.large{grid-column:auto!important;grid-row:auto!important;height:160px!important;min-height:160px!important;margin:0!important;padding:12px!important;border-radius:12px!important;background-size:cover!important;background-repeat:no-repeat!important;box-shadow:0 5px 16px rgba(21,45,34,.09)!important}.category-card.outing{grid-column:1/-1!important;height:132px!important;min-height:132px!important}.category-card p{display:none!important}.category-card h3{font-size:16px!important;line-height:1.28!important}.category-card.beauty{background-image:url('assets/category-beauty.svg')!important}.category-card.work{background-image:url('assets/category-construction.svg')!important}.category-card.food{background-image:url('assets/category-service.svg')!important}.category-card.service{background-image:url('assets/category-care.svg')!important}.category-card.outing{background-image:url('assets/category-office.svg')!important}.jobs-section{padding-top:28px!important}.store-card{overflow:hidden;border-radius:18px!important;border:1px solid #e3e8e4!important;box-shadow:0 12px 34px rgba(18,42,31,.09)!important}.job-visual{min-height:190px!important;display:flex!important;flex-direction:column!important;justify-content:flex-end!important;align-items:flex-start!important;padding:20px!important;position:relative!important;overflow:hidden!important}.job-visual.has-photo{background-image:var(--job-photo)!important;background-size:cover!important;background-position:var(--job-photo-position,center)!important;background-repeat:no-repeat!important;background-blend-mode:normal!important;filter:none!important}.job-visual.has-photo::before,.job-visual.has-photo::after{display:none!important}.job-visual.has-photo small,.job-visual.has-photo strong{position:relative;z-index:1;color:#fff!important;text-shadow:0 2px 8px rgba(0,0,0,.75)}.job-visual.has-photo small{padding:4px 7px!important;border-radius:6px!important;background:rgba(0,0,0,.28)!important}.job-visual.has-photo strong{margin-top:5px!important;padding:4px 8px 6px!important;border-radius:7px!important;background:rgba(0,0,0,.18)!important}.job-card[data-job-id='toto-staff'] .job-visual.has-photo{aspect-ratio:357/220!important;min-height:0!important;height:auto!important;background-size:100% auto!important;background-position:right center!important}.job-visual strong{font-size:23px!important;line-height:1.25!important}.job-body{padding:16px!important}.job-meta{margin:0 0 7px!important;font-size:11px!important;font-weight:700!important;color:#6a776f!important}.job-body h3{font-size:21px!important;line-height:1.4!important;margin:0 0 9px!important}.job-address{font-size:13px!important;color:#5d6c64!important;margin:0 0 10px!important}.job-description{font-size:13px!important;line-height:1.65!important;color:#4f5c55!important;margin:0 0 12px!important;display:-webkit-box!important;-webkit-line-clamp:3!important;-webkit-box-orient:vertical!important;overflow:hidden!important}.job-salary{display:block!important;font-size:18px!important;color:#173426!important;margin:11px 0 10px!important}.job-conditions{display:grid!important;grid-template-columns:1fr!important;gap:6px!important}.job-conditions span{padding:9px 10px!important;background:#f4f7f5!important;border-radius:10px!important;font-size:12px!important}.shop-links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;margin:14px 0 10px!important}.shop-link{display:flex!important;align-items:center!important;justify-content:center!important;min-height:42px!important;padding:9px 8px!important;border:1px solid #b8c8bf!important;border-radius:10px!important;background:#f7fbf8!important;color:#214f3a!important;font-size:11px!important;font-weight:700!important;text-align:center!important}.shop-links .shop-link:last-child:nth-child(odd){grid-column:1/-1!important}.apply-link{display:flex!important;justify-content:center!important;align-items:center!important;min-height:46px!important;margin-top:10px!important;padding:12px 14px!important;border:0!important;border-radius:11px!important;background:#173426!important;color:#fff!important;font-size:14px!important;font-weight:800!important;text-decoration:none!important}@media(min-width:701px){.category-section{padding:30px 4vw 22px!important}.category-grid{gap:7px!important}.category-card,.category-card.large{height:210px!important;min-height:210px!important}.category-card.outing{height:176px!important;min-height:176px!important}.job-conditions{grid-template-columns:1fr 1fr!important}.job-body{padding:20px!important}.job-visual{min-height:220px!important}.job-card[data-job-id='toto-staff'] .job-visual.has-photo{min-height:0!important}}
/* desktop-category-framing-20260923 */
@media(min-width:901px){
  .category-section{padding:48px 4vw 40px!important}
  .category-section .section-title{margin-bottom:22px!important}
  .category-grid{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:10px!important}
  .category-card,.category-card.large,.category-card.outing{
    grid-column:auto!important;
    grid-row:auto!important;
    width:100%!important;
    height:auto!important;
    min-height:0!important;
    aspect-ratio:1/1!important;
    padding:18px!important;
    background-position:center!important
  }
  .category-card h3{font-size:clamp(17px,1.55vw,24px)!important;line-height:1.35!important}
  .category-card small{font-size:9px!important}
  .jobs-section{padding-top:60px!important}
}

`;document.head.appendChild(style)})();
