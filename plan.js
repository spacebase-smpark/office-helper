/* 대표님 보고용 사무실 이전 기획서 — 준비 도우미(index.html)의 계산을 그대로 써서 A4 기획서를 만든다.
   금액 없음. 도우미 화면의 S, calc(), RULE, SITES, Q 등을 그대로 읽는다. (2026-12-16) */
{
const PT = {
  natural:{name:'포근한 내추럴형', line:'나무와 베이지 톤, 오래 머물러도 편한 사무실', color:'#9a7550', feat:['바닥·벽·가구에 나무를 써서 따뜻하게','눈이 편한 베이지·아이보리 벽','카페처럼 쉬어 갈 수 있는 라운지'], ex:['XCENA','AITRICS']},
  color:{name:'생기 넘치는 컬러형', line:'색과 식물로 사람이 모이는 사무실', color:'#d4572a', feat:['회사 색을 살린 소파·벽 포인트','곳곳에 화분과 초록 식물','다 같이 모이는 넓은 라운지·카페'], ex:['SONOMAMG','murata']},
  gallery:{name:'정돈된 갤러리형', line:'흰색과 회색으로 덜어 낸 깔끔한 사무실', color:'#6f7680', feat:['군더더기 없는 흰 벽과 밝은 바닥','눈에 안 띄게 넣은 수납과 간접 조명','조용하고 집중하기 좋은 분위기'], ex:['pacsen','athome']},
  signature:{name:'또렷한 시그니처형', line:'진한 색과 금속으로 첫인상이 강한 사무실', color:'#1f2a44', feat:['검정·남색처럼 진한 색 벽과 바닥','금속·유리로 단단하고 세련되게','들어서자마자 보이는 로고 벽'], ex:['fadu-2','OCEAN-BLUE']}
};
const TASTE_URL = 'taste/';   // 취향 테스트 주소 (깃허브: office-helper/taste/)
// 이전 이유 → 보고서 문장
const WHY = [
  ['grow','인원이 늘어 자리가 부족함', c=>`인원 증가로 지금 사무실의 자리가 부족함. ${S.staff>0?`1년 뒤 인원(${S.staff}명)까지`:'앞으로 늘어날 인원까지'} 앉을 수 있는 업무 공간 확보가 필요함.`],
  ['lease','임대 계약 만료',     c=>`지금 사무실의 임대 계약 만료에 맞춰 이전함. 입주 희망일(${c.mi?kd(c.mi):'미정'}) 전에 공사를 마쳐야 함.`],
  ['rooms','회의실·공간이 부족함',c=>`회의실과 집중 공간이 부족해 회의 잡기와 통화가 어려움. 회의실 ${c.mt}개${S.booth?`, 1인 통화 부스 ${S.booth}개`:''} 등 필요한 공간을 갖춘 배치가 필요함.`],
  ['brand','분위기·브랜드 이미지 개선', c=>`회사의 성장에 맞는 분위기와 브랜드 이미지를 공간에 담아, 직원 만족·채용·손님 응대에 도움이 되도록 함.`],
  ['loc','위치(출퇴근·손님 방문)', c=>`출퇴근과 손님 방문이 편한 위치로 옮겨 이동 시간을 줄임.`],
  ['merge','흩어진 팀을 한곳으로', c=>`나뉘어 있는 팀을 한 공간에 모아 소통과 협업을 쉽게 함.`],
  ['old','건물·시설이 낡음', c=>`냉난방·전기·마감 등 낡은 시설로 생기는 불편을 없앰.`]
];
const $p = id => document.getElementById(id);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kd = d => `${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}.(${'일월화수목금토'[d.getDay()]})`;
const pairs = a => a.reduce((o,x,i)=>(i%2?o[o.length-1].push(x):o.push([x]),o),[]);
// 3D로 꾸며 보기에서 저장한 배치 (같은 평수일 때만)
function sb3d(){ try { const d = JSON.parse(localStorage.getItem('sb3d')||'null'); return d && d.py ? d : null; } catch(e){ return null; } }
function sec3d(p){ const d = sb3d(); if (!d || !d.img || Math.abs(d.py - p) > 1) return '';
  const mt = (d.mtS||0)+(d.mtM||0)+(d.mtL||0);
  const rest = [d.exec&&`대표실 ${d.exec}`, d.booth&&`폰부스 ${d.booth}`, d.lounge&&'라운지·탕비실', d.relax&&`휴게실 ${d.relax}`, d.store&&`창고·서버실 ${d.store}`, d.guest&&`접견실 ${d.guest}`].filter(Boolean).join(' · ');
  return `<div class="sec"><h3>2-1. 3D로 꾸며 본 배치(안)</h3>
    <img src="${d.img}" alt="" style="width:100%;height:340px;object-fit:contain;background:#f1f0ec;border-radius:6px;display:block">
    <p style="margin:8px 0 0"><b>${d.seats}석 · 회의실 ${mt}개</b>${rest?' · '+esc(rest):''} (가로 약 ${d.W}m × 세로 약 ${d.D}m로 가정)</p>
    <p class="muted" style="margin-top:4px">스페이스베이스 '3D로 꾸며 보기'로 직접 놓아 본 배치. 실제 설계와 다를 수 있음 — 기둥·창·출입구 위치에 따라 달라지므로 평면도를 받아 확정함.</p></div>`; }
const IMG = f => 'https://www.spacebase.co.kr/api/media/file/'+f;

/* ---------- 모양 ---------- */
const css = `
#planBox{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.5);display:none;overflow:auto;-webkit-overflow-scrolling:touch}
#planBox.on{display:block}
#planBox .pin{background:#f4f4f2;max-width:900px;margin:0 auto;min-height:100%;padding:18px 14px 60px}
#planBox .ptop{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
#planBox h2{font-size:21px;margin:0}
#planBox .x{border:0;background:#fff;border-radius:10px;min-width:44px;min-height:44px;font-size:20px;cursor:pointer}
#planBox .pf{background:#fff;border-radius:14px;padding:16px;margin-bottom:14px}
#planBox .pf label.t{display:block;font-weight:700;font-size:14px;margin:12px 0 6px}
#planBox .pf label.t:first-child{margin-top:0}
#planBox .pf input[type=text],#planBox .pf textarea{width:100%;padding:10px 12px;border:1px solid #ccc;border-radius:8px;font-size:16px;font-family:inherit;box-sizing:border-box}
#planBox .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
@media(max-width:560px){#planBox .g2{grid-template-columns:1fr}}
#planBox .chipsel{display:flex;flex-wrap:wrap;gap:6px}
#planBox .chipsel label{display:inline-flex;align-items:center;gap:6px;border:1px solid #ccc;border-radius:20px;padding:8px 12px;font-size:14px;cursor:pointer;background:#fff}
#planBox .chipsel input{width:18px;height:18px;margin:0}
#planBox .chipsel label:has(input:checked){border-color:#111;background:#111;color:#fff}
#planBox .tip{font-size:13px;color:#666;margin:6px 0 0}
#planBox .pbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
#planBox .pbtns button{flex:1;min-height:48px;border-radius:10px;border:0;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit}
#planBox .b1{background:#111;color:#fff}
#planBox .b2{background:#fff;color:#111;border:1px solid #bbb!important}
#planBox #planMsg{font-size:14px;margin-top:8px;color:#333}
#planPrev{display:none}
#planPrev.on{display:block}
#planPrev .sc{transform-origin:top left}
/* A4 쪽 (794×1123px) */
.rp{width:794px;height:1123px;background:#fff;color:#1a1a1a;padding:56px 64px 54px;box-sizing:border-box;position:relative;overflow:hidden;font-family:"Pretendard","Apple SD Gothic Neo","Malgun Gothic","맑은 고딕",sans-serif;font-size:13.5px;line-height:1.6;margin:0 0 14px;box-shadow:0 1px 6px rgba(0,0,0,.12)}
.rp h3{font-size:19px;margin:0 0 10px;padding-bottom:6px;border-bottom:2px solid #1a1a1a}
.rp h3+*{margin-top:0}
.rp h4{font-size:14.5px;margin:14px 0 6px}
.rp .sec{margin-bottom:20px}
.rp ul{margin:0;padding-left:18px}.rp li{margin:2px 0}
.rp table{width:100%;border-collapse:collapse;font-size:13px}
.rp th,.rp td{border:1px solid #d9d9d9;padding:5px 8px;text-align:left;vertical-align:top}
.rp th{background:#f3f3f3;font-weight:700;white-space:nowrap}
.rp .ft{position:absolute;left:64px;right:64px;bottom:26px;display:flex;justify-content:space-between;font-size:11px;color:#888;border-top:1px solid #e5e5e5;padding-top:8px}
.rp .box{background:#f6f6f4;border-radius:8px;padding:12px 14px}
.rp .warn{background:#fff1ec;color:#8a2c0d;border-radius:8px;padding:10px 12px;margin-top:8px}
.rp .ok{background:#eef8f1;color:#1e5e35;border-radius:8px;padding:10px 12px;margin-top:8px}
.rp .bar{display:flex;height:16px;border-radius:4px;overflow:hidden;margin:8px 0 6px}
.rp .lg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2px 12px;font-size:12px}
.rp .lg i{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:5px}
.rp .ph2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.rp .ph2 img,.rp .cs img{width:100%;height:180px;object-fit:cover;border-radius:6px;display:block;background:#eee}
.rp .cap{font-size:11.5px;color:#666;margin-top:3px}
.rp .cs{display:grid;grid-template-columns:1fr 1fr;gap:14px 14px}
.rp .cs img{height:170px}
.rp .muted{color:#777;font-size:12px}
.rp.cover{padding:0;display:flex;flex-direction:column}
.rp.cover .band{height:10px;background:#1a1a1a}
.rp.cover .cin{padding:110px 80px 0}
.rp.cover .k{font-size:14px;color:#666;letter-spacing:.04em}
.rp.cover h1{font-size:42px;line-height:1.2;margin:14px 0 8px;letter-spacing:-.01em}
.rp.cover .sub{font-size:17px;color:#444}
.rp.cover .meta{margin-top:44px;font-size:15px;line-height:2}
.rp.cover .meta b{display:inline-block;width:90px;color:#777;font-weight:500}
.rp.cover .sum{margin:40px 80px 0;border:1px solid #ddd;border-radius:10px;padding:18px 22px}
.rp.cover .sum h4{margin:0 0 8px;font-size:15px}
.rp.cover .sum table td,.rp.cover .sum table th{border:0;border-bottom:1px solid #eee;padding:7px 4px;font-size:14px}
.rp.cover .sum table th{background:none;width:120px;color:#666;font-weight:500}
.rp .sign{display:grid;grid-template-columns:repeat(3,84px);position:absolute;top:44px;right:64px}
.rp .sign div{border:1px solid #bbb;height:62px;background:#fff;font-size:11px;text-align:center;color:#777;padding-top:3px}
.rp.cover .ft{left:80px;right:80px}
`;
document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);

/* ---------- 입력 창 ---------- */
document.body.insertAdjacentHTML('beforeend', `
<div id="planBox" role="dialog" aria-modal="true" aria-labelledby="planTitle"><div class="pin">
  <div class="ptop"><h2 id="planTitle">대표님 보고용 사무실 이전 기획서</h2><button class="x" id="planX" aria-label="닫기">✕</button></div>
  <div class="pf">
    <p class="tip" style="margin:0 0 10px">도우미에 넣은 평수·공간 구성·입주일로 기획서를 만들어요. 아래만 채우면 <b>A4 몇 쪽짜리 PDF</b>로 바로 보고하실 수 있어요. 금액은 들어가지 않아요.</p>
    <div class="g2">
      <div><label class="t" for="pl_co">회사 이름</label><input type="text" id="pl_co" placeholder="예: 스페이스랩"></div>
      <div><label class="t" for="pl_by">작성자 (이름·직함)</label><input type="text" id="pl_by" placeholder="예: 홍길동 / 경영지원팀 과장"></div>
      <div><label class="t" for="pl_to">보고 받는 분</label><input type="text" id="pl_to" value="대표님"></div>
      <div><label class="t" for="pl_now">지금 인원 (선택)</label><input type="text" id="pl_now" inputmode="numeric" placeholder="예: 24"></div>
      <div><label class="t" for="pl_next">1년 뒤 인원 (선택)</label><input type="text" id="pl_next" inputmode="numeric" placeholder="예: 32"></div>
    </div>
    <label class="t">이전하는 이유 <span style="font-weight:400;color:#777">(여러 개 고를 수 있어요)</span></label>
    <div class="chipsel" id="pl_why">${WHY.map(([k,t])=>`<label><input type="checkbox" value="${k}">${t}</label>`).join('')}</div>
    <label class="t" for="pl_whyEtc">그 밖의 이유 (선택)</label>
    <input type="text" id="pl_whyEtc" placeholder="예: 연구실을 같은 층에 두어야 함">
    <label class="t">원하는 분위기</label>
    <div class="chipsel" id="pl_taste">${Object.entries(PT).map(([k,v])=>`<label><input type="radio" name="pl_taste" value="${k}">${v.name}</label>`).join('')}<label><input type="radio" name="pl_taste" value="" checked>아직 모름</label></div>
    <p class="tip">잘 모르겠으면 <a href="${TASTE_URL}" target="_blank" rel="noopener">1분 사무실 취향 테스트</a>로 정할 수 있어요.</p>
    <div class="pbtns"><button class="b1" id="planMake">기획서 미리 보기</button></div>
  </div>
  <div id="planPrev">
    <div class="pbtns" style="margin:0 0 12px"><button class="b1" id="planPdf">PDF로 저장</button><button class="b2" id="planEdit">내용 고치기</button></div>
    <div id="planMsg"></div>
    <div id="planPages"></div>
  </div>
</div></div>`);

function sync(){ // 도우미 칸과 같이 쓰기
  if (!$p('pl_co').value) $p('pl_co').value = $('company').value;
  if (!$p('pl_by').value) $p('pl_by').value = $('person').value;
  if (!$p('pl_next').value && S.staff>0) $p('pl_next').value = S.staff;
  const tk = new URLSearchParams(location.search).get('taste');
  if (PT[tk] && !document.querySelector('#pl_taste input:checked[value]:not([value=""])')) document.querySelector(`#pl_taste input[value="${tk}"]`).checked = true;
}
$p('pl_co').addEventListener('input', ()=>{ $('company').value = $p('pl_co').value; render(); });
$p('pl_by').addEventListener('input', ()=>{ $('person').value = $p('pl_by').value; render(); });
$p('pl_next').addEventListener('input', ()=>{ const v=parseInt($p('pl_next').value,10); setters.staff(v>0?v:0); });

function openPlan(){ sync(); $p('planBox').classList.add('on'); document.body.style.overflow='hidden'; $p('planPrev').classList.remove('on'); $p('planBox').scrollTop=0; }
function closePlan(){ $p('planBox').classList.remove('on'); document.body.style.overflow=''; }
window.openPlan = openPlan;
$p('planX').onclick = closePlan;
$p('planEdit').onclick = ()=>{ $p('planPrev').classList.remove('on'); $p('planBox').scrollTop=0; };
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && $p('planBox').classList.contains('on')) closePlan(); });

/* ---------- 계산 (도우미와 같은 방식) ---------- */
function data(){
  const p = netPy(), c = calc(), mt = S.mtS+S.mtM+S.mtL;
  const sim = similarSites(p), near = sim.filter(s=>s.s).slice(0, RULE.similar);
  const ds = near.map(s=>s.d), med = median(ds), mn = Math.min(...ds), mx = Math.max(...ds);
  const mi0 = new Date($('moveIn').value+'T00:00:00'), mi = isNaN(mi0) ? null : mi0;
  const today = new Date(); today.setHours(0,0,0,0);
  let st=null, sMax=null, d1=null, d2=null, alert=null;
  if (mi) { st = addD(mi,-med); sMax = addD(mi,-mx); d2 = addD(st,-RULE.design2); d1 = addD(d2,-RULE.design1);
    if (st < today) alert = ['warn', `보통 공사 기간으로도 약 ${Math.ceil((today-st)/864e5)}일이 모자람. 입주일 조정 또는 공사 범위·순서 조정 검토가 필요함.`];
    else if (d1 < today) alert = ['warn', `공사 시작까지 ${Math.floor((st-today)/864e5)}일 남아 설계 기간(약 2~3주)이 빠듯함. 바로 업체 상담을 시작해야 함.`];
    else alert = ['ok', `늦어도 ${kd(d1)}까지 업체 상담을 시작하면 입주일에 맞출 수 있음 (오늘부터 ${Math.floor((d1-today)/864e5)}일 남음).`]; }
  const tasteK = (document.querySelector('#pl_taste input:checked')||{}).value || '';
  const why = [...document.querySelectorAll('#pl_why input:checked')].map(i=>i.value);
  const bld = [...document.querySelectorAll('#checklist li')].map((li,i)=>({q:Q[i][0], d:Q[i][1], a: li.classList.contains('open') ? li.querySelector('textarea').value.trim() : ''}));
  return {p,c,mt,sim,near,med,mn,mx,mi,st,sMax,d1,d2,alert,today,tasteK,why,bld,
    co:$p('pl_co').value.trim(), by:$p('pl_by').value.trim(), to:$p('pl_to').value.trim()||'대표님', now:parseInt($p('pl_now').value,10)||0, whyEtc:$p('pl_whyEtc').value.trim()};
}

/* ---------- 기획서 쪽 만들기 ---------- */
function pages(D){
  const {p,c,mt} = D, T = PT[D.tasteK], title = '사무실 이전 기획(안)';
  const area = S.areaType==='lease' ? `계약면적 ${S.py}평 (전용 약 ${Math.round(p)}평)` : `전용면적 ${S.py}평 (약 ${Math.round(c.total)}㎡)`;
  const need = S.staff>0 ? S.staff : (D.now||0);
  const seatLine = need ? (c.seats>=need ? (c.seats===need ? `${need}명이 꼭 맞게 앉음 (여유 자리 없음)` : `${need}명 기준 ${c.seats-need}석 여유`) : `${need}명 기준 ${need-c.seats}석 부족 — 평수 또는 구성 조정 필요`) : '필요 인원 미입력';
  const ft = (n,N) => `<div class="ft"><span>${esc(title)}${D.co?' · '+esc(D.co):''}</span><span>${n} / ${N}</span></div>`;
  const N = 5;
  const rooms = [
    ['회의실', `${mt}개` + ([S.mtS&&`4인 ${S.mtS}`, S.mtM&&`8인 ${S.mtM}`, S.mtL&&`12인 이상 ${S.mtL}`].filter(Boolean).length ? ` (${[S.mtS&&`4인 ${S.mtS}`, S.mtM&&`8인 ${S.mtM}`, S.mtL&&`12인 이상 ${S.mtL}`].filter(Boolean).join(', ')})` : '')],
    S.exec&&['대표실·임원실', S.exec+'개'], S.booth&&['1인 통화 부스', S.booth+'개'], S.relax&&['휴게실', S.relax+'개'], S.guest&&['손님 접견실', S.guest+'개'],
    S.edu&&['교육실·세미나실', S.edu+'개'], S.store&&['창고·서버실', S.store+'개'], $('lounge').checked&&['라운지·탕비실', '있음'],
    ...EXTRA.map(x=>[x.name, `${x.n}개 (1개 약 ${x.py}평)`])
  ].filter(Boolean);
  const bar = Object.entries(c.parts).filter(([,v])=>v>0.01);
  const RS = (window.ROOMSETS||[]).map(r=>({r, g:Math.abs(Math.log(r[0]/p))})).sort((a,b)=>a.g-b.g).slice(0,3).sort((a,b)=>a.r[0]-b.r[0]);

  // 1쪽 표지
  const p1 = `<div class="rp cover"><div class="band"></div><div class="sign"><div>담당</div><div>팀장</div><div>대표</div></div><div class="cin">
    <div class="k">${esc(D.to)} 보고</div>
    <h1>${D.co?esc(D.co)+'<br>':''}${title}</h1>
    <div class="sub">${area} · ${D.mi?kd(D.mi)+' 입주 목표':'입주일 미정'}</div>
    <div class="meta"><div><b>보고 일자</b>${kd(D.today)}</div><div><b>작성</b>${esc(D.by)||'&nbsp;'}</div><div><b>보고 받는 분</b>${esc(D.to)}</div></div>
    </div>
    <div class="sum"><h4>한눈에 보기</h4><table>
      <tr><th>면적</th><td>${area}</td></tr>
      <tr><th>자리·회의실</th><td>약 ${c.seats}석 · 회의실 ${mt}개 (${seatLine})</td></tr>
      <tr><th>원하는 분위기</th><td>${T?T.name+' — '+T.line:'미정'}</td></tr>
      <tr><th>공사 기간</th><td>보통 ${D.med}일 (약 ${wk(D.med)}주, 비슷한 평수 실제 현장 ${D.near.length}곳 기준)</td></tr>
      <tr><th>일정</th><td>${D.mi?`늦어도 ${kd(D.d1)} 업체 상담 시작 → ${kd(D.st)} 공사 시작 → ${kd(D.mi)} 입주`:'입주일을 정하면 거꾸로 계산'}</td></tr>
    </table></div>

    ${ft(1,N)}</div>`;

  // 2쪽 배경·목적 + 필요 공간
  const whyLines = WHY.filter(w=>D.why.includes(w[0])).map(w=>w[2]({mi:D.mi, mt}));
  if (D.whyEtc) whyLines.push(esc(D.whyEtc) + (/[.함음]$/.test(D.whyEtc)?'':'.'));
  if (!whyLines.length) whyLines.push('사업 확장과 업무 환경 개선을 위해 사무실 이전을 검토함.');
  const goals = [D.mi&&`${kd(D.mi)}까지 입주 완료`, (need ? `${need}명이 앉는 업무 공간` : `약 ${c.seats}석의 업무 공간`) + `과 회의실 ${mt}개 확보`, T&&`'${T.name}' 분위기로 회사 이미지 개선`].filter(Boolean);
  const p2 = `<div class="rp">
    <div class="sec"><h3>1. 이전 배경과 목적</h3>
      <h4>배경</h4><ul>${whyLines.map(l=>`<li>${l}</li>`).join('')}</ul>
      ${D.now?`<p style="margin:8px 0 0">지금 인원 ${D.now}명${need?` → 1년 뒤 ${need}명 예상 (${need>=D.now?'+':''}${need-D.now}명)`:''}.</p>`:''}
      <h4>목표</h4><div class="box"><ul>${goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>
    </div>
    <div class="sec"><h3>2. 필요한 공간</h3>
      <table><tr><th style="width:120px">면적</th><td colspan="3">${area}</td></tr>
      <tr><th>앉을 수 있는 자리</th><td colspan="3"><b>약 ${c.seats}석</b> (1자리당 약 ${c.seats?r1(p/c.seats):'-'}평 · ${{tight:'알뜰하게',std:'보통',wide:'여유 있게'}[S.feel]} 배치)${need?`<br>${seatLine}`:''}</td></tr>
      ${pairs(rooms).map(pr=>`<tr>${pr.map(([a,b])=>`<th>${esc(a)}</th><td>${esc(b)}</td>`).join('')}${pr.length<2?'<th></th><td></td>':''}</tr>`).join('')}</table>
      <h4>면적 나누기</h4>
      <div class="bar">${bar.map(([k,v])=>`<div style="width:${v/c.total*100}%;background:${COLORS[k]}"></div>`).join('')}</div>
      <div class="lg">${bar.map(([k,v])=>`<span><i style="background:${COLORS[k]}"></i>${NAMES[k]} ${r1(v/PY)}평</span>`).join('')}</div>
      ${RS.length?`<h4>참고: 비슷한 평수 실제 사무실의 실 구성</h4><table><tr><th>평수</th><th>회의실</th><th>임원실</th><th>통화 부스</th><th>휴게실</th><th>창고</th></tr>${RS.map(({r})=>`<tr><td>${r[0]}평</td><td>${r[1]+r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${r[6]}</td></tr>`).join('')}<tr style="font-weight:700"><td>이번 계획</td><td>${mt}</td><td>${S.exec}</td><td>${S.booth}</td><td>${S.relax}</td><td>${S.store}</td></tr></table>`:''}
      <p class="muted" style="margin-top:8px">자리 수는 실제 시공 사무실 도면 12곳의 좌석 수, 실 구성은 실제 견적서 19곳 기준으로 계산함. 기둥·창·출입구 위치에 따라 달라지므로 평면도를 받아 확정함.</p>
    </div>${sec3d(p)}${ft(2,N)}</div>`;

  // 3쪽 분위기 + 일정
  const ex = T ? T.ex.map(id=>SITES.find(s=>s.id===id)).filter(Boolean) : [];
  const rows = D.mi ? [
    ['지금', '업체 문의·현장 미팅', '들어갈 사무실에서 업체와 만나 조건 확인'],
    [kd(D.d1), '1차 시안 (약 7~10일)', '평면 배치·이미지 시안·예상 견적 받기'],
    [kd(D.d2), '가계약 → 2차 시안 (약 7~10일)', '시공 도면·마감재·가구 시안, 공사 일정표·계약서. 건물 공사 신고'],
    [kd(D.st), '본계약 · 공사 시작', `비슷한 평수 보통 ${D.med}일 기준 (여유 있게는 ${kd(D.sMax)} 시작)`],
    [kd(addD(D.mi,-1)), '공사 끝 · 준공 청소', '준공 검사, 고칠 것은 일주일 안에 처리'],
    [kd(D.mi), '입주', '이사·IT 장비 설치']
  ] : [];
  const p3 = `<div class="rp">
    <div class="sec"><h3>3. 원하는 분위기</h3>
      ${T ? `<div class="box" style="border-left:6px solid ${T.color}"><b style="font-size:16px">${T.name}</b> — ${T.line}<ul style="margin-top:6px">${T.feat.map(f=>`<li>${f}</li>`).join('')}</ul></div>
      <div class="ph2">${ex.map(s=>`<div><img src="${IMG(s.img)}" crossorigin="anonymous" alt=""><div class="cap">예시: ${esc(s.n)} (${s.py}평, ${esc(s.loc)})</div></div>`).join('')}</div>`
      : `<div class="box">아직 정하지 않음. 1분 사무실 취향 테스트(실제 사무실 사진 고르기)로 정한 뒤 업체 1차 시안에 반영 요청 예정.</div>`}
    </div>
    <div class="sec"><h3>4. 일정</h3>
      ${D.mi ? `<p style="margin:0 0 8px">입주 희망일 <b>${kd(D.mi)}</b>에서 거꾸로 계산함.</p>
      <table><tr><th style="width:120px">날짜</th><th style="width:190px">단계</th><th>내용</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('')}</table>
      <div class="${D.alert[0]}">${D.alert[0]==='warn'?'⚠ ':'✓ '}${D.alert[1]}</div>` : '<div class="box">입주 희망일 미정. 날짜를 정하면 설계·공사 일정을 거꾸로 계산할 수 있음.</div>'}
      <h4>공사 기간 근거</h4>
      <p style="margin:0">실제 시공한 비슷한 평수 사무실 ${D.near.length}곳(${Math.round(Math.min(...D.near.map(s=>s.py)))}~${Math.round(Math.max(...D.near.map(s=>s.py)))}평)의 공정표 기준, 보통 <b>${D.med}일</b> (짧게 ${D.mn}일 ~ 길게 ${D.mx}일, 주말 포함).</p>
      <p class="muted" style="margin-top:6px">건물이 야간·주말 공사만 허락할 때, 철거·설비 이전이 많을 때, 제작 가구가 늦을 때는 늘어날 수 있고, 지금 천장·바닥을 그대로 쓰면 줄 수 있음. 정확한 일정은 2차 시안 때 공사 일정표로 확정.</p>
    </div>${ft(3,N)}</div>`;

  // 4쪽 준비할 일 + 빌딩 확인
  const todo = [
    ['지금', '들어갈 건물 관리사무소에서 평면도(CAD)·공사관리지침서 받기'],
    ['지금', '인테리어 업체 상담·현장 미팅 일정 잡기'],
    [D.d1?kd(D.d1)+' 전':'1차 시안 전', '필요 인원·회의실 구성 확정 (이 기획서 기준)'],
    [D.d2?kd(D.d2)+' 전':'가계약 전', '예산 범위 결정, 다시 쓸 가구·장비 정리'],
    [D.st?kd(D.st)+' 전':'공사 시작 전', '건물 공사 신고, 인터넷·전화 이전 신청, 이사 업체 예약'],
    [D.mi?kd(addD(D.mi,-7))+' 무렵':'입주 일주일 전', '가구·IT 장비 설치 일정 확인, 직원 안내'],
    ['계약 만료 전', '지금 사무실 원상복구 범위를 임대인과 확인']
  ];
  const p4 = `<div class="rp">
    <div class="sec"><h3>5. 준비할 일</h3>
      <table><tr><th style="width:150px">언제</th><th>할 일</th></tr>${todo.map(t=>`<tr><td>${t[0]}</td><td>${t[1]}</td></tr>`).join('')}</table>
    </div>
    <div class="sec"><h3>6. 들어갈 건물에 확인할 것</h3>
      <table><tr><th style="width:190px">항목</th><th>확인 내용</th></tr>${D.bld.map(b=>`<tr><td><b>${esc(b.q)}</b></td><td>${b.a?esc(b.a):`<span class="muted">확인 필요 — ${esc(b.d)}</span>`}</td></tr>`).join('')}</table>
      <p class="muted" style="margin-top:6px">비어 있는 항목은 업체가 설계·견적 기간에 관리사무소에 확인할 수 있음.</p>
    </div>${ft(4,N)}</div>`;

  // 5쪽 사례 + 결정·다음 단계
  const cases = D.sim.slice(0,4);
  const p5 = `<div class="rp">
    <div class="sec"><h3>7. 비슷한 평수 실제 사례</h3>
      <div class="cs">${cases.map(s=>`<div><img src="${IMG(s.img)}" crossorigin="anonymous" alt=""><div style="font-weight:700;margin-top:5px">${esc(s.n)}</div><div class="cap">${s.py}평 · ${esc(s.loc)} · ${s.y.replace('.','년 ')}월 완공${s.d?` · 공사 ${s.d}일`:''}</div></div>`).join('')}</div>
      <p class="muted" style="margin-top:8px">사례 사진·자료: 스페이스베이스 시공 현장 (spacebase.co.kr/ko/works)</p>
    </div>
    <div class="sec"><h3>8. 결정이 필요한 것과 다음 단계</h3>
      <h4>${esc(D.to)} 결정 요청</h4>
      <ol style="margin:0;padding-left:20px">
        <li>입주 희망일 확정${D.mi?` (안: ${kd(D.mi)})`:''}</li>
        <li>필요 인원·공간 구성 승인 (안: 약 ${c.seats}석, 회의실 ${mt}개)</li>
        <li>예산 범위 결정 (업체 1차 시안의 예상 견적을 보고 조정)</li>
        <li>상담 업체 선정 및 현장 미팅 진행 승인</li>
      </ol>
      <h4>다음 단계</h4>
      <table><tr><th style="width:150px">${D.d1?kd(D.today)+' ~':'바로'}</th><td>업체 상담 신청 → 현장 미팅 (평면도·공사관리지침서 전달)</td></tr>
      <tr><th>${D.d1?kd(D.d1)+'까지':'1~2주 안'}</th><td>1차 시안·예상 견적 받기 → ${esc(D.to)} 2차 보고</td></tr></table>
      <p class="muted" style="margin-top:14px">이 기획서의 공간·일정 계산은 스페이스베이스 '사무실 준비 도우미'(실제 시공 현장 자료 기준)로 작성함. 상담: hello@spacebase.co.kr · 02-517-9728</p>
    </div>${ft(5,N)}</div>`;
  return [p1,p2,p3,p4,p5];
}

function fit(){ // 휴대폰에서는 줄여서 보이기
  const box = $p('planPages'); const sc = box.querySelector('.sc'); if (!sc) return;
  const w = box.clientWidth, k = Math.min(1, w/794);
  sc.style.transform = `scale(${k})`; sc.style.width = '794px';
  box.style.height = (sc.scrollHeight*k)+'px';
}
window.addEventListener('resize', fit);

$p('planMake').onclick = () => {
  render();
  const D = data();
  // 단락 높이를 재서 쪽에 차례로 채움 (넘치면 다음 쪽으로)
  const [cover, ...rest] = pages(D);
  const tmp = document.createElement('div'); tmp.innerHTML = rest.join('');
  const secs = [...tmp.querySelectorAll('.sec')];
  $p('planBox').classList.add('on'); $p('planPrev').classList.add('on'); $p('planMsg').textContent = '';
  const box = $p('planPages');
  box.innerHTML = `<div class="sc" style="width:794px"><div class="rp" id="planMeasure"><div class="ft"><span>.</span><span>.</span></div></div></div>`;
  const mp = $p('planMeasure'), limit = mp.querySelector('.ft').offsetTop - 14;
  const out = []; let cur = [];
  const place = () => { mp.innerHTML = cur.map(s=>s.outerHTML).join('') + '<div class="ft"></div>'; const last = mp.children[mp.children.length-2]; return last ? last.offsetTop + last.offsetHeight : 0; };
  for (const s of secs) { cur.push(s); if (place() > limit && cur.length > 1) { cur.pop(); out.push(cur); cur = [s]; } }
  if (cur.length) out.push(cur);
  const N = out.length + 1, foot = n => `<div class="ft"><span>사무실 이전 기획(안)${D.co?' · '+esc(D.co):''}</span><span>${n} / ${N}</span></div>`;
  const coverEl = document.createElement('div'); coverEl.innerHTML = cover; coverEl.querySelector('.ft').outerHTML = foot(1);
  box.innerHTML = `<div class="sc">${coverEl.innerHTML}${out.map((g,i)=>`<div class="rp">${g.map(s=>s.outerHTML).join('')}${foot(i+2)}</div>`).join('')}</div>`;
  fit(); $p('planPrev').scrollIntoView({block:'start'});
  // 넘치는 쪽 확인 (시험용 표시)
  window.__planOverflow = [...document.querySelectorAll('#planPages .rp')].map((pg,i)=>pg.scrollHeight>pg.clientHeight+1 ? i+1 : 0).filter(Boolean);
  window.__planSpace = [...document.querySelectorAll('#planPages .rp')].map(pg=>{ const ft=pg.querySelector('.ft'); const kids=[...pg.children].filter(k=>k!==ft && !k.classList.contains('sign')); const b=Math.max(...kids.map(k=>k.offsetTop+k.offsetHeight)); return Math.round(ft.offsetTop-b); });
};

async function makePlanPdf(){
  for (const s of LIBS) await loadJs(s);
  const holder = document.createElement('div'); holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:794px';
  holder.innerHTML = $p('planPages').querySelector('.sc').innerHTML; document.body.appendChild(holder);
  try {
    await Promise.all([...holder.querySelectorAll('img')].map(im => im.complete ? 0 : new Promise(r=>{ im.onload=im.onerror=r; })));
    const { jsPDF } = window.jspdf; const pdf = new jsPDF({unit:'mm', format:'a4'});
    const pgs = [...holder.querySelectorAll('.rp')];
    for (let i=0;i<pgs.length;i++) {
      pgs[i].style.margin='0'; pgs[i].style.boxShadow='none';
      const cv = await html2canvas(pgs[i], {scale:2, backgroundColor:'#ffffff', useCORS:true, logging:false, width:794, height:1123, windowWidth:794});
      if (i) pdf.addPage();
      const jpg = cv.toDataURL('image/jpeg', 0.86); if (window.__keepPages) window.__keepPages.push(jpg);
      pdf.addImage(jpg, 'JPEG', 0, 0, 210, 297);
    }
    return pdf;
  } finally { holder.remove(); }
}
window.makePlanPdf = makePlanPdf;
$p('planPdf').onclick = async () => {
  const b = $p('planPdf'); b.disabled = true; b.textContent = 'PDF 만드는 중… (10초쯤)';
  try {
    const pdf = await makePlanPdf(), co = $p('pl_co').value.trim().replace(/[\\/:*?"<>|\s]+/g,'_');
    const d = new Date(), name = `사무실이전기획안_${co?co+'_':''}${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}.pdf`;
    const url = URL.createObjectURL(pdf.output('blob'));
    const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    $p('planMsg').innerHTML = `✓ <b>${esc(name)}</b> 을(를) 저장했어요. 휴대폰에서 안 보이면 <a href="${url}" target="_blank" rel="noopener">여기를 눌러 PDF 열기</a> 후 공유·저장하세요.`;
  } catch(e) { console.warn(e); $p('planMsg').textContent = 'PDF를 만들지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'; }
  b.disabled = false; b.textContent = 'PDF로 저장';
};

/* 도우미 화면에 버튼 넣기 + ?plan=1 이면 바로 열기 */
const cta = (document.getElementById('copyBtn')||{}).parentElement;
if (cta) cta.insertAdjacentHTML('afterbegin', `<button class="btn white" id="planOpen" style="background:#ffd84d;color:#111;border-color:#ffd84d">대표님 보고용 기획서 만들기</button>`);
$p('planOpen') && ($p('planOpen').onclick = openPlan);
const hd = document.querySelector('header');
if (hd) hd.insertAdjacentHTML('beforeend', `<p class="planLink" style="margin-top:8px;font-size:14px">사무실 이전을 보고해야 하나요? <a href="#" id="planOpen2" style="color:#111;font-weight:700">대표님 보고용 기획서 만들기 →</a></p>`);
$p('planOpen2') && ($p('planOpen2').onclick = e => { e.preventDefault(); openPlan(); });
// 3D로 꾸며 보기·다른 도구에서 넘어온 값 (?py= &feel= &from3d=1)
{ const q = new URLSearchParams(location.search);
  const py = parseFloat(q.get('py'));
  if (py > 0) { const b = document.querySelector('.seg[data-name=areaType] button[data-v=net]'); if (b && S.areaType!=='net') b.click(); setPy(py); }
  const fe = q.get('feel'); if (['tight','std','wide'].includes(fe)) { const b = document.querySelector(`.seg[data-name=feel] button[data-v=${fe}]`); if (b) b.click(); }
  const d = q.get('from3d')==='1' ? sb3d() : null;
  if (d) { for (const k of ['mtS','mtM','mtL','exec','booth','relax','guest','store']) if (setters[k]) setters[k](d[k]||0, false);
    S.custom = true; $('lounge').checked = !!d.lounge; render();
    const mt = (d.mtS||0)+(d.mtM||0)+(d.mtL||0);
    const line = `3D로 꾸며 본 배치: ${d.seats}석, 회의실 ${mt}개${d.exec?`, 대표실 ${d.exec}`:''}${d.booth?`, 폰부스 ${d.booth}`:''} (배치 그림은 기획서 PDF에 들어가요)`;
    const msg = document.getElementById('rf_message'); if (msg && !msg.value) { msg.value = line; msg.dispatchEvent(new Event('input', {bubbles:true})); }
    const n = document.createElement('div'); n.className = 'tasteNote'; n.textContent = `3D로 꾸민 배치(${d.seats}석 · 회의실 ${mt}개)를 불러왔어요. 공간 구성 칸에 그대로 넣어 뒀어요.`;
    document.querySelector('header').appendChild(n); render(); } }
// 3D로 꾸며 보기 링크
if (hd) { hd.insertAdjacentHTML('beforeend', `<p class="planLink" style="margin-top:4px;font-size:14px">공간을 눈으로 보고 싶나요? <a href="3d/" id="open3d" style="color:#111;font-weight:700">우리 사무실 3D로 꾸며 보기 →</a></p>`);
  $p('open3d').onclick = e => { const t = new URLSearchParams(location.search).get('taste'); const r = ['mtS','mtM','mtL','exec','booth','relax','guest','store'].map(k => S[k]||0).join('-'); // 도우미에서 고른 실 개수도 함께
    e.currentTarget.href = `3d/?py=${Math.round(netPy()*10)/10}&feel=${S.feel}&r=${r}&lg=${$('lounge').checked?1:0}${t?'&taste='+t:''}`; }; }
if (new URLSearchParams(location.search).get('plan') === '1') setTimeout(openPlan, 50);
}
