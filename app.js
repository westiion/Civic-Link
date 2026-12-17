const services=["주민등록표 등본","주민등록표 초본","토지대장 등본","임야대장 등본","토지이용계획확인서","건축물대장 등·초본","개별공시지가확인서","부동산 등기사항증명서","자동차등록원부 갑부","자동차등록원부 을부","가족관계증명서","기본증명서","혼인관계증명서","입양관계증명서","제적등본","제적초본","국민기초생활수급자증명서","장애인증명서","한부모가족증명서","지방세 세목별 과세증명서","지방세 납세증명서","사업자등록증명","휴업사실증명","폐업사실증명","국세 납세증명서","국세 납부내역증명","소득금액증명","부가가치세 과세표준증명","부가가치세 면세사업자 수입금액증명","초·중·고 졸업증명","초·중·고 졸업예정증명","중·고 성적증명","초·중·고 학교생활기록부","검정고시 합격증명","병적증명서","농지대장 등본","생계급여 신청","주거급여 신청","긴급복지 생계지원 요청","기초연금 신청"]
const $=s=>document.querySelector(s)
const main=$('main'), panel=$('#screen')
function resize(){
 document.documentElement.style.setProperty('--zoom',Math.min(innerWidth/main.offsetWidth,innerHeight/900))
}
onresize=resize
resize()
const groups=[
 ['주민등록',[1,2],'M3 6h26v20H3z M7 20q4-7 8 0 M14 13a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M19 13h6m-6 5h4'],
 ['가족관계·제적',[11,12,13,14,15,16],'M16 10a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M2 26q0-8 9-8t9 8z M21 6q9 4 0 9 M23 19q6 0 6 7h-5'],
 ['복지',[17,18,19,37,38,39,40],'M16 27L5 16C-3 5 11 0 16 10C21 0 35 5 27 16Z'],
 ['토지·건축·부동산',[3,4,5,6,7,8],'M4 28V4h16v24z M20 12h8v16h-8 M10 10h4m-4 6h4m-4 6h4'],
 ['교육',[30,31,32,33,34],'M2 12l14-8 14 8-14 8z M8 16v8q8 5 16 0v-8 M29 13v10'],
 ['자동차',[9,10],'M3 23V15l4-8h18l4 8v8z M4 15h24 M7 19h3m12 0h3 M7 24v3m18-3v3'],
 ['지방세',[20,21],'M6 3h20v26l-5-3-5 3-5-3-5 3z M11 10h10m-10 5h10m-10 5h6'],
 ['국세·개인사업',[22,23,24,25,26,27,28,29],'M3 11l13-8 13 8z M6 15v9m7-9v9m6-9v9m7-9v9 M3 28h26'],
 ['병역',[35],'M16 3l11 4v8q0 9-11 14Q5 24 5 15V7z M11 15l4 4 6-7'],
 ['농지',[36],'M16 28v-9Q4 19 4 7q12 0 12 12Q16 4 29 4q0 15-13 15 M7 28h18']
]
const recipient='https://www.dpaper.kr/bbs/receptinsttinfo/BbsReceptInsttInfoList.do'
const welfare='https://www.myhome.go.kr/hws/portal/cont/selectHousingBenefitView.do'
const live=false // Enable only after the local Agent integration is ready.
const stack=[]
let request
function go(view){
 request?.abort()
 stack.push(view)
 render()
}
function render(){
 resetDevice()
 $('#back').disabled=$('#home').disabled=stack.length===1
 stack.at(-1)()
 panel.scrollTop=0
}
$('#back').onclick=()=>{request?.abort();stack.pop();render()}
$('#home').onclick=()=>{stack.length=0;go(start)}
function show(step,title,caption,html,progress=0){
 $('#step').textContent=step
 $('h1').innerHTML=title
 $('#caption').innerHTML=caption
 $('#dots').innerHTML=Array.from({length:5},(_,i)=>'<span class="'+(i<=progress?'on':'')+'"></span>').join('')
 $('em').textContent=step
 panel.innerHTML=html
}
const arrow='<span class="chev">›</span>'
const mascot=title=>'<div class="row"><img src="ieumi.png" alt="이음이"><h2>'+title+'</h2></div>'
function add(text,next,cls='wide',parent=panel){
 const b=document.createElement('button')
 b.innerHTML=text
 b.className=cls
 b.onclick=()=>go(next)
 parent.append(b)
 return b
}
function start(){
 show('민원 선택','서류 이름을<br>모른다면?','이음이에게 필요한 내용을 설명하세요. 서류 이름을 알면 아래 분야에서 바로 찾을 수 있습니다.','')
 add('<img src="ieumi.png" alt=""><span><small>어떤 서류가 필요한지 모르시나요?</small>이음이에게 물어보기</span>'+arrow,ask,'hero')
 panel.insertAdjacentHTML('beforeend','<h2 class="intro">민원 분야를 선택하세요</h2><div class="grid"></div>')
 groups.forEach(([name,ids,path])=>add('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+path+'"/></svg>'+name,()=>menu(name,ids),'',$('.grid')))
}
function menu(name,ids){
 show('민원 목록',name+'<br>업무를 고릅니다','증명서와 신청 업무를 구분해 필요한 절차를 안내합니다.','<h2>'+name+'</h2><div class="list"></div>',1)
 if(ids.length>5) $(".list").classList.add("catalog")
 ids.forEach(id=>add(services[id-1]+(wallet(id)?'<small class="badge">전자 발급</small>':id>36?'<small class="badge">신청 안내</small>':'')+arrow,()=>detail(id),'',$('.list')))
}
const urls=["https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000026", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000026", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000013", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000012", "https://www.iros.go.kr/", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000334", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000334", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000044", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000044", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000280", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000273", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=10601000001", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000084", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000056", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000017", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000019", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000011", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000018", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000021", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000331", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000329", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000020", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000020", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000019", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13404000021", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13000000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13800000014"]
const descriptions=[
 [
  "같은 세대로 등록된 사람과 세대주와의 관계를 확인해요.",
  "주택 청약이나 복지 신청에서 세대 구성을 확인할 때",
  "제출처가 요구한 세대원과 표시 항목을 확인하세요."
 ],
 [
  "한 사람의 주민등록 기록을 보여 줘요. 과거 주소도 포함할 수 있어요.",
  "채용이나 입주 신청에서 이전 주소나 거주 기간을 확인할 때",
  "이전 주소가 필요하면 주소 변동 사항과 기간을 확인하세요."
 ],
 [
  "토지의 지번, 지목과 면적 등 대장 정보를 보여 줘요.",
  "토지 거래 전 면적과 지목을 확인할 때",
  "토지 소재지와 지번"
 ],
 [
  "임야의 지번과 면적 등 임야대장 기록을 보여 줘요.",
  "임야 매매 전 등록 정보를 확인할 때",
  "산 지번과 소재지"
 ],
 [
  "토지에 적용되는 용도지역과 이용 제한 등을 보여 줘요.",
  "건축 계획을 세우기 전 토지 이용 조건을 살필 때",
  "조회할 필지와 적용 지역"
 ],
 [
  "건축물의 용도, 구조, 면적 등을 확인해요.",
  "임대차 계약 전 건물의 등록 용도를 확인할 때",
  "건물 주소와 동·호수"
 ],
 [
  "필지별로 공시된 단위 면적당 땅값을 확인해요.",
  "특정 연도의 토지 공시가격을 증명할 때",
  "기준 연도와 지번"
 ],
 [
  "부동산 소유권과 등기된 권리 관계를 보여 줘요.",
  "매매나 임대차 계약 전 권리 관계를 확인할 때",
  "토지·건물 구분과 정확한 주소"
 ],
 [
  "차량의 소유자와 등록 변경 내역 등을 확인해요.",
  "중고차 거래 전 차량 등록 이력을 살필 때",
  "차량번호와 필요한 이력 범위"
 ],
 [
  "차량에 설정된 저당권 관련 기록을 확인해요.",
  "차량을 인수하기 전 저당 설정 내역을 살필 때",
  "차량번호와 저당권 내역 필요 여부"
 ],
 [
  "본인을 기준으로 부모, 배우자, 자녀 등의 관계를 보여 줘요.",
  "가족 수당 신청 등에서 가족관계를 증명할 때",
  "누구를 기준으로 발급할지와 증명서 종류"
 ],
 [
  "본인의 출생 등 신분에 관한 등록 사항을 확인해요.",
  "신분 변동 사실을 증명해야 할 때",
  "일반·상세·특정 중 요구된 종류"
 ],
 [
  "본인의 혼인 관계에 관한 등록 사항을 확인해요.",
  "혼인 사실을 증명하거나 관련 행정 절차를 진행할 때",
  "제출처가 요청한 증명서 종류"
 ],
 [
  "입양에 따른 가족관계와 관련 기록을 확인해요.",
  "양부모와 양자의 관계를 증명할 때",
  "발급 대상과 증명서 종류"
 ],
 [
  "옛 호적부에 기록된 구성원 전체의 신분 사항을 보여 줘요.",
  "상속 등으로 과거 가족관계를 확인할 때",
  "본적과 호주 정보"
 ],
 [
  "옛 호적부에서 특정인의 기록을 확인해요.",
  "과거 호적 중 한 사람의 기록만 필요할 때",
  "대상자와 본적"
 ],
 [
  "기초생활보장 수급자임을 증명해요.",
  "지원 사업이나 이용료 감면을 신청할 때",
  "제출 기관과 증명 대상"
 ],
 [
  "장애인 등록 사실을 증명해요.",
  "복지 서비스나 편의 지원을 신청할 때",
  "제출처가 요청한 증명서 명칭"
 ],
 [
  "한부모가족 지원 대상임을 증명해요.",
  "교육비 지원 등에서 대상 자격을 확인할 때",
  "증명 대상과 제출처"
 ],
 [
  "세목별로 지방세가 부과된 내역을 보여 줘요.",
  "재산세 등 특정 세금의 과세 내역을 증명할 때",
  "과세 지역·연도·세목"
 ],
 [
  "지방세 체납 여부 등을 확인하는 증명서예요.",
  "계약이나 대금 청구 때 지방세 납세 상태를 증명할 때",
  "국세와 지방세 구분 및 유효기간"
 ],
 [
  "사업자 등록 사실과 사업장 정보를 증명해요.",
  "거래처 등록이나 금융기관에 사업 사실을 증명할 때",
  "해당 사업장과 제출 용도"
 ],
 [
  "사업자가 휴업한 사실을 증명해요.",
  "지원 신청 등에서 휴업 상태를 확인할 때",
  "사업장과 휴업 기간"
 ],
 [
  "사업자가 폐업한 사실을 증명해요.",
  "지원 신청 등에서 폐업 사실을 확인할 때",
  "사업장과 폐업일"
 ],
 [
  "국세 체납 여부 등을 확인하는 증명서예요.",
  "공공 계약 등에서 국세 납세 상태를 증명할 때",
  "지방세 증명서와의 구분 및 유효기간"
 ],
 [
  "납부한 국세의 세목과 금액 등을 확인해요.",
  "특정 기간의 세금 납부 내역이 필요할 때",
  "납부 기간과 세목"
 ],
 [
  "신고하거나 연말정산한 소득금액을 증명해요.",
  "금융기관이나 지원 기관에서 연간 소득을 확인할 때",
  "소득 귀속 연도와 발급 가능 시기"
 ],
 [
  "신고한 부가가치세 과세표준 등을 보여 줘요.",
  "사업 매출 관련 자료를 제출할 때",
  "증명할 과세기간"
 ],
 [
  "면세사업자가 신고한 수입금액을 보여 줘요.",
  "면세사업자의 수입 규모를 증명할 때",
  "사업장과 귀속 연도"
 ],
 [
  "초·중·고등학교 졸업 사실을 증명해요.",
  "입학이나 채용 과정에서 학력을 확인할 때",
  "학교명과 졸업 연도"
 ],
 [
  "학교를 졸업할 예정임을 증명해요.",
  "졸업 전에 진학이나 취업 서류를 제출할 때",
  "학교명과 졸업 예정일"
 ],
 [
  "중·고등학교 성적 기록을 증명해요.",
  "진학이나 장학금 신청에 성적을 제출할 때",
  "학교와 필요한 학년"
 ],
 [
  "학교생활과 학적 등에 관한 기록을 확인해요.",
  "진학이나 채용 과정에서 학교생활 기록을 제출할 때",
  "학교와 제출 용도"
 ],
 [
  "검정고시 합격 사실을 증명해요.",
  "진학이나 취업을 위해 학력을 증명할 때",
  "시험 종류와 합격 연도"
 ],
 [
  "병역 이행에 관한 기록을 증명해요.",
  "채용 등에서 병역 사항을 확인할 때",
  "제출처가 요구하는 병역 기재 항목"
 ],
 [
  "농지의 소유와 이용 현황 등 대장 기록을 확인해요.",
  "농지 관련 행정 절차에서 등록 현황을 확인할 때",
  "농지 소재지와 지번"
 ]
]
function detail(id){
 if(id>36)return visit(id)
 recommend(id)
}
const compact=s=>s.replace(/[\s·()]/g,'')
const patterns=[
 [38,/주거급여|월세지원/],[37,/생계급여/],[39,/긴급복지|긴급생계/],[40,/기초연금/],
 [16,/제적초본/],[15,/제적등본/],[8,/등기부|부동산등기/],[4,/임야대장/],[3,/토지대장/],
 [5,/토지이용/],[6,/건축물대장/],[7,/공시지가/],[10,/저당|자동차.*을부/],[9,/자동차.*갑부|차량소유/],
 [14,/입양/],[13,/혼인|결혼사실/],[12,/기본증명/],[11,/가족관계|부모님.*관계|가족임을/],
 [17,/수급자/],[18,/장애인/],[19,/한부모/],[20,/세목별/],[21,/지방세.*납세/],
 [22,/사업자등록/],[23,/휴업/],[24,/폐업/],[25,/국세.*납세/],[26,/국세.*납부/],
 [27,/소득금액|소득증명/],[29,/면세사업/],[28,/부가가치세/],
 [31,/졸업예정/],[30,/졸업/],[32,/성적/],[33,/생활기록부|생기부/],[34,/검정고시/],
 [35,/병적|병역|군복무/],[36,/농지대장/],
 [2,/초본|이사.*(기록|내역)|살았던주소|살던곳|살던주소|예전.*주소|이전.*주소|과거.*주소|주소.*바뀐|주소.*(변동|이력|내역)|거주기간|저만|나혼자|개인기록/],
 [1,/등본|세대(원|구성|전체)|같이사|같이살|함께사|함께살|한집|가족전체/]
]
function match(text){
 const exact=services.findIndex(s=>compact(s)===text)
 if(exact>=0)return exact+1
 if(/법인|대학교|대학졸업/.test(text))return 0
 return patterns.find(([,pattern])=>pattern.test(text))?.[0]||0
}
const electronic=t=>/전자|모바일|온라인|종이없이|종이로.*않|출력.*(않|없이|안)|안(뽑|찍|출력)|뽑지않|QR/i.test(t)
function route(q,prior=''){
 const t=compact(q)
 const online=electronic(compact(prior+q))
 const id=match(t)
 if((/등본/.test(t)&&/초본/.test(t))||(/잘모르|모르겠/.test(t)&&!id&&/주민|주소|거주|이사/.test(prior)))return go(compare)
 if(id)return go(()=>online&&wallet(id)?digital(id):detail(id))
 if(prior&&/전체|다같이|가족모두/.test(t)&&/주민|주소|거주|이사/.test(prior))return go(()=>online?digital(1):detail(1))
 if(prior&&/본인|개인|혼자|저만|나만|제것/.test(t)&&/주민|주소|거주|이사/.test(prior))return go(()=>online?digital(2):detail(2))
 const topic=groups.find(([name])=>t.includes(name.split('·')[0]))
 if(topic&&topic[0]!=='주민등록')return go(()=>menu(topic[0],topic[1]))
 if(!prior)return go(()=>clarify(q))
 $('#notice').textContent='확인할 정보나 서류 이름을 조금 더 알려 주세요.'
}
function bindQuestion(prior=''){
 const field=$('textarea'), submit=$('form button'), notice=$('#notice')
 const hint=live&&!prior?'외부 AI로 전송됩니다. 개인정보는 빼 주세요.':'개인정보는 입력하지 마세요.'
 field.oninput=()=>{
  submit.disabled=!field.value.trim()
  notice.textContent=hint
 }
 field.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
   e.preventDefault()
   if(!submit.disabled)submit.click()
  }
 }
 $('form').onsubmit=e=>{
  e.preventDefault()
  const q=field.value.trim()
  if(!q)return
  if(live&&!prior)return go(()=>chat(q))
  route(q,prior)
 }
 field.oninput()
 if(matchMedia('(pointer:fine)').matches&&!prior)field.focus({preventScroll:true})
}
function ask(){
 show('이음이 민원 상담','서류 이름 대신<br>상황을 들려주세요','어디에 제출하는지, 어떤 정보가 필요한지 적어 주세요. 더 필요한 정보가 있으면 이음이가 다시 물어봅니다.',
  mascot('무엇을 도와드릴까요?')+
  '<form class="question"><textarea aria-label="질문" aria-describedby="notice" maxlength="300" rows="2" placeholder="평소에 말하듯 편하게 적어 주세요."></textarea>'+
  '<div class="row"><span id="notice" class="sub"></span><button class="primary" disabled>질문하기</button></div></form>'+
  '<div class="examples"><b>이렇게 물어보세요</b><div>회사에 낼 주민등록 서류가 필요한데 뭘 떼야 해요?</div><div>등본을 종이로 뽑지 않고 보낼 수 있어요?</div><div>주거급여도 여기서 신청할 수 있나요?</div></div>',1)
 bindQuestion()
}

function clarify(q){
 const resident=/주민|주소|거주|이사/.test(q)
 const choices=resident?['세대원 전체','과거 주소 내역','잘 모르겠어요']:['주민등록 서류','가족관계증명서','소득금액증명']
 show('이음이 민원 상담','한 번 더 물어<br>범위를 좁힙니다','가까운 답을 고르거나 필요한 내용을 직접 적어 주세요. 서류 이름을 몰라도 괜찮아요.',
 '<div class="quote"></div>'+mascot(resident?'어떤 정보가 나와야 하나요?':'어떤 내용을 확인하고 싶으세요?')+
 '<div class="choices"></div><form class="question follow"><label for="answer">직접 답하기</label><div class="row"><textarea id="answer" maxlength="300" rows="1" placeholder="예를 들어, 예전에 살았던 주소가 필요해요"></textarea><button class="primary" disabled>답하기</button></div><span class="sub" id="notice"></span></form>',2)
 $('.quote').textContent=q
 choices.forEach((label,i)=>{
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=()=>{
   if(resident&&i===2)return go(compare)
   if(!resident&&!i)return go(()=>clarify(q+' · 주민등록'))
   route(label,q)
  }
  $('.choices').append(b)
 })
 bindQuestion(q)
}
function compare(){
 show('서류 비교','세대 전체인가요,<br>개인 기록인가요?','두 서류 모두 주소가 표시될 수 있어요. 제출처에서 요청한 대상과 기간을 먼저 확인하세요.',mascot('등본과 초본의 차이')+'<div class="box">등본은 한 세대에 누가 함께 등록돼 있는지, 초본은 한 사람의 주소가 어떻게 바뀌었는지 확인할 때 유용해요.</div>',2)
 add('주민등록표 등본',()=>recommend(1))
 add('주민등록표 초본',()=>recommend(2))
}
function link(url,title){
 return '<a target="_blank" rel="noopener" href="'+url+'">'+title+' ↗</a>'
}
// Electronic issuance and acceptance by a particular recipient are separate.
// https://www.dpaper.kr/ewp/smm/docIssuInfo.do and court electronic certificates
const wallet=id=>id>=1&&id<=35&&id!==8
const needsID=id=>id<3||id>8
// Reference amounts for the UI; not a billing service. https://www.seongnam.go.kr/cn020403
const fee={3:500,4:500,5:1000,6:500,7:800,8:1000,9:300,10:300,11:500,12:500,13:500,14:500,15:500,16:300,20:800,36:1000}
const won=value=>value.toLocaleString('ko-KR')+'원'
const years=Array.from({length:10},(_,i)=>new Date().getFullYear()-i+'년')
const privacy=['주민번호 뒷자리','비공개','공개']
const year=['귀속 연도',...years]
const period=['조회 기간','최근 1년','최근 3년','최근 5년']
const school=['학교 구분','초등학교','중학교','고등학교']
const family=['증명서 유형','일반','상세']
const language=['발급 언어','국문','영문']
const vehicle=['등록 이력','현재 유효 사항','말소 사항 포함']
const options={
 1:[['세대 구성 정보','전체','세대주와의 관계만'],privacy],
 2:[['과거 주소 변동','전체 이력','최근 5년','미포함'],privacy],
 3:[['토지 이동 이력','현재 사항','연혁 포함'],['대지권등록부','제외','포함']],
 4:[['임야 이동 이력','현재 사항','연혁 포함']],
 5:[['도면 표시','컬러','흑백']],
 6:[['대장 구분','일반건축물','집합건축물'],['발급 범위','등본','초본']],
 7:[['기준 연도',...years]],
 8:[['부동산 종류','건물','토지','집합건물'],['등기 내역','현재 유효 사항','말소 사항 포함']],
 9:[vehicle,privacy],10:[['저당권 기록','유효 사항','말소 사항 포함'],privacy],
 11:[family,privacy],12:[family,privacy],13:[family,privacy],14:[family,privacy],
 15:[privacy],16:[privacy],
 17:[['제출 용도','복지 신청','요금 감면','기타'],privacy],
 18:[language,privacy],19:[['제출 용도','교육비 지원','복지 신청','기타'],privacy],
 20:[['과세 연도',...years],['세목','재산세','자동차세','주민세']],
 21:[['사용 목적','대금 수령','기타'],privacy],
 22:[language,privacy],23:[language,privacy],24:[language,privacy],
 25:[['사용 목적','대금 수령','기타'],language],
 26:[period,language],27:[year,language],28:[year,['과세 기간','전체','상반기','하반기']],29:[year,language],
 30:[school,language],31:[school,language],32:[['학교 구분','중학교','고등학교'],['성적 범위','전체 학년','1학년','2학년','3학년']],
 33:[school,['사용 목적','일반','입시 제출']],
 34:[['시험 구분','초졸','중졸','고졸'],language],
 35:[['군 복무 내역','기본 사항','복무 기록 포함'],privacy],
 36:[['농지 이용 이력','현재 사항','이력 포함']]
}
function recommend(id){
 const name=services[id-1], [meaning,use,tip]=descriptions[id-1]
 show('서류 안내','어디에 쓰는지<br>먼저 확인하세요',wallet(id)?'전자증명서 발급을 지원하는 서류예요. 제출처가 전자 제출을 받는지 QR 코드로 확인할 수 있어요.':'제출처가 요구한 항목을 확인하고 기기에서 발급 절차를 시작하세요.',
 mascot(name)+'<div class="info"><p>'+meaning+'</p><div><b>사용 예</b><span>'+use+'</span></div><div><b>발급 전</b><span>'+tip+'</span></div>'+link(urls[id-1],'발급 안내')+'</div><div class="actions"></div>',3)
 add('발급하기',()=>issue(id),'primary',$('.actions'))
 if(wallet(id))add('QR 코드 <small>전자 발급 가능</small>',()=>digital(id),'',$('.actions'))
}
function digital(id){
 if(!wallet(id))return detail(id)
 const issuer=id>=11&&id<=16?'전자가족관계등록시스템':'정부24'
 show('전자 제출','출력 한 번을<br>줄이는 선택','QR 코드는 수취 기관 검색을 열어요. 증명서는 휴대폰에서 직접 발급하고 전송합니다.',
 mascot('전자증명서로 제출하기')+'<div class="scan"><img class="qr" src="recipient.png" alt="전자증명서 수취 기관 검색 QR 코드"><div><b>'+services[id-1]+'</b><p>① QR로 제출처를 검색하고 해당 업무의 전자 제출 여부를 확인하세요.</p><p>② '+issuer+'에서 전자문서지갑으로 발급받으세요.</p><p>③ 지갑에서 제출처로 보내세요.</p>'+link(recipient,'수취 기관 검색')+'</div></div>',4)
}
let timer
function resetDevice(){
 clearTimeout(timer)
 document.querySelector('article').removeAttribute('data-stage')
 $('.finger').onclick=null
 $('.card').onclick=null
 $('.slot').textContent=''
}
function issue(id){
 const state={id,name:services[id-1],unit:fee[id]||0,count:1,selected:options[id].map(row=>row[1])}
 if(needsID(id))identify(state)
 else selectFields(state)
}
function stage(s,i,title,desc,body){
 const steps=['본인 확인','항목 선택','수량 선택','결제','출력']
 const flow=steps.map((name,j)=>(j===0&&!needsID(s.id))||(j===3&&!s.unit)?'':'<span class="'+(j===i?'current':j<i?'past':'')+'">'+name+'</span>').join('')
 show('발급 절차　 /　 '+steps[i],title,desc,'<div class="steps">'+flow+'</div><h2 class="doc">'+s.name+'</h2>'+body,i)
 $('em').textContent='가상 기기 · 실제 결제 없음'
}
function identify(s){
 stage(s,0,'본인 확인부터<br>시작합니다','발급기 아래의 지문 인식부를 눌러 보세요. 실제 지문은 읽거나 저장하지 않습니다.',
 '<div class="verify"><svg viewBox="0 0 64 64"><path d="M8 29a24 24 0 0 1 48 0M11 44c5-11-1-27 15-31s23 8 23 20q0 10 5 15M17 51c11-15-1-30 15-30 15 0 4 19 14 34M25 56c9-11 1-27 7-27s-2 17 6 29M55 34l2 5"/></svg><h2>오른손 엄지손가락을 대세요</h2><p>화면 아래의 지문 인식부 또는 확인 버튼을 누르세요.</p></div>')
 const device=$('article')
 device.dataset.stage='finger'
 const b=add('지문 확인',()=>selectFields(s),'primary wide')
 $('.finger').onclick=b.onclick=()=>{
  if(b.disabled)return
  b.disabled=true
  b.textContent='확인 중…'
  timer=setTimeout(()=>go(()=>selectFields(s)),850)
 }
}
function selectFields(s){
 stage(s,1,'필요한 정보만<br>선택하세요','제출처가 요구한 항목에 맞춰 표시 범위를 정합니다. 선택한 내용은 결제 전까지 바꿀 수 있어요.',
 '<div class="fields"></div>')
 options[s.id].forEach(([label,...values],i)=>{
  const row=document.createElement('div')
  row.innerHTML='<b>'+label+'</b>'
  if(values.length>4){
   const select=document.createElement('select')
   select.setAttribute('aria-label',label)
   values.forEach(v=>select.add(new Option(v,v)))
   select.value=s.selected[i]
   select.onchange=()=>s.selected[i]=select.value
   row.append(select)
  }else{
   const buttons=values.map(v=>{
    const b=document.createElement('button')
    b.textContent=v
    b.setAttribute('aria-pressed',s.selected[i]===v)
    b.onclick=()=>{s.selected[i]=v;buttons.forEach(item=>item.setAttribute('aria-pressed',item===b))}
    row.append(b)
    return b
   })
  }
  $('.fields').append(row)
 })
 add('수량 선택',()=>copies(s),'primary wide')
}
function copies(s){
 stage(s,2,'필요한 만큼만<br>선택합니다','제출처에서 요구한 수량을 확인하면 불필요한 출력을 줄일 수 있어요.',
 '<div class="box summary"><div>'+s.selected.join('　·　')+'</div><div class="row quantity"><button id="minus" aria-label="한 통 줄이기">−</button><b id="count"></b><button id="plus" aria-label="한 통 늘리기">＋</button></div><div class="row"><span>'+(s.unit?'1통 '+won(s.unit):'수수료')+'</span><b id="total"></b></div></div><div class="sub check">확인 사항　'+descriptions[s.id-1][2]+'</div>')
 function update(){
  $('#count').textContent=s.count+'통'
  $('#minus').disabled=s.count===1
  $('#plus').disabled=s.count===99
  $('#total').textContent=s.unit?'합계 '+won(s.unit*s.count):'무료'
 }
 $('#minus').onclick=()=>{s.count--;update()}
 $('#plus').onclick=()=>{s.count++;update()}
 update()
 add(s.unit?'결제하기':'출력하기',()=>s.unit?pay(s):printDocs(s),'primary wide')
}
function pay(s){
 stage(s,3,'수수료를<br>확인하세요','가상 결제만 진행합니다. 카드 번호를 입력하거나 실제 돈을 넣지 마세요.',
 '<div class="box"><div>'+s.selected.join(' · ')+'</div><div class="row quantity"><span>'+won(s.unit)+' × '+s.count+'통</span><b>'+won(s.unit*s.count)+'</b></div><div class="sub">예시 금액 · 지역과 발급 조건에 따라 달라질 수 있어요.</div></div><div class="actions"></div>')
 function confirm(method){
  stage(s,3,method+' 결제','결제 확인 후 자동으로 출력 단계로 넘어갑니다.',
   '<div class="box"><b>'+won(s.unit*s.count)+'</b><p>'+(method==='카드'?'아래 카드 투입구 또는 결제 버튼을 눌러 주세요.':'아래 버튼으로 현금 투입을 진행하세요.')+'</p></div>')
  const b=add(method==='카드'?'카드 결제 확인':'현금 투입',()=>printDocs(s),'primary wide')
  b.onclick=()=>{
   if(b.disabled)return
   b.disabled=true
   b.textContent='결제 처리 중…'
   $('#back').disabled=true
   timer=setTimeout(()=>go(()=>printDocs(s)),900)
  }
  if(method==='카드'){
   $('article').dataset.stage='card'
   $('.card').onclick=b.onclick
  }
 }
 if(s.id!==8)add('카드',()=>confirm('카드'),'primary',$('.actions'))
 add('현금',()=>confirm('현금'),'',$('.actions'))
}
function printDocs(s){
 stage(s,4,'증명서가<br>나오고 있어요','화면 아래 증명서 나오는 곳을 확인하세요.',
 '<div class="box printing"><h2>출력 중입니다</h2><p>'+s.count+'통　·　'+(s.unit?won(s.unit*s.count):'무료')+'</p><progress aria-label="출력 중"></progress></div>')
 $('#back').disabled=true
 $('article').dataset.stage='printing'
 $('.slot').textContent=s.name+'　'+s.count+'통'
 timer=setTimeout(()=>{
  $('article').dataset.stage='done'
  $('h1').innerHTML='서류를<br>챙겨 주세요'
  $('#caption').textContent='서류를 챙긴 뒤 처음으로 돌아가면 선택 내역이 지워집니다.'
  $('.printing').innerHTML='<h2>출력 완료</h2><p>'+s.name+'　'+s.count+'통</p>아래에서 서류를 모두 가져가세요.'
  const finish=add('서류 수령',start,'primary wide')
  finish.onclick=$('#home').onclick
 },2300)
}

function visit(id){
 const [where,tip,next,url]=[
 ['거주지 읍·면·동 행정복지센터','가구 상황과 소득·재산 관련 자료를 문의하세요.','가구 상황을 조사한 뒤 보장 여부와 급여 내용을 알려 줍니다.','https://www.mohw.go.kr/menu.es?mid=a10708010200'],
 ['주민등록 주소지 행정복지센터 · 상담 1600-0777','신분증과 임대차계약서 등 필요한 서류를 확인하세요.','소득·재산과 주거 상황을 조사한 뒤 결과를 알려 줍니다.',welfare],
 ['시·군·구청 또는 보건복지상담센터 129','서류 준비를 기다리지 말고 지금 겪는 위기와 필요한 도움을 먼저 말씀하세요.','담당자가 위기 상황을 확인하고 필요한 지원을 검토합니다.','https://www.mohw.go.kr/menu.es?mid=a10708010100'],
 ['행정복지센터 · 국민연금공단 지사 · 복지로','신분증과 연금을 받을 계좌 등 준비할 내용을 문의하세요.','지자체가 소득과 재산 등을 조사한 뒤 지급 여부를 알려 줍니다.','https://www.nps.or.kr/comm/pop/getOHAH0015P1.do']
 ][id-37]
 show('복지　 /　 신청·상담',id===39?'도움이 급하면<br>바로 요청하세요':'신청부터 결과까지<br>안내합니다','이 업무는 지원을 신청하거나 요청하는 절차예요. 담당 기관이 상황을 확인한 뒤 지원 여부를 결정합니다.',mascot(services[id-1])+'<div class="info"><p>'+where+'</p><div><b>첫 단계</b><span>'+tip+'</span></div><div><b>그다음</b><span>'+next+'</span></div>'+link(url,'공식 안내')+'</div>',3)
 if(id===40)panel.insertAdjacentHTML('beforeend',link('https://www.bokjiro.go.kr/','복지로에서 신청 방법 확인'))
}
async function chat(question){
 show('이음이 민원 상담','민원 자료를<br>확인합니다','기존 앱에서 검색한 내용과 출처를 보여 줍니다.',mascot('답변을 기다리고 있어요.'),2)
 const job=request=new AbortController()
 const timer=setTimeout(()=>job.abort('timeout'),60000)
 try{
  const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question}),signal:job.signal})
  const result=await response.json()
  if(!response.ok||!result.answer)throw Error()
  panel.innerHTML=mascot('이음이의 안내')+'<div class="box"></div>'
  const box=$('.box')
  box.textContent=result.answer
  for(const s of [...result.sources||[],...result.laws||[]]){
   if(!/^https:\/\//.test(s.url))continue
   const a=document.createElement('a')
   a.textContent=s.title
   a.href=s.url
   a.target='_blank'
   a.rel='noopener'
   box.append(a)
  }
  if(/등본|초본/.test(result.answer)&&/주민등록|세대원/.test(result.answer))add('주민등록 메뉴',()=>menu('주민등록',[1,2]))
 }catch{
  if(!job.signal.aborted||job.signal.reason==='timeout')panel.textContent='답변을 받지 못했습니다. 팀 이용 코드와 연결을 확인해 주세요.'
 }finally{clearTimeout(timer)}
}
go(start)
