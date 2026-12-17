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
const gov='https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015'
const recipient='https://www.dpaper.kr/bbs/receptinsttinfo/BbsReceptInsttInfoList.do'
const welfare='https://www.myhome.go.kr/hws/portal/cont/selectHousingBenefitView.do'
const live=['localhost','127.0.0.1'].includes(location.hostname)&&location.protocol==='http:'&&!location.search.includes('demo')
const stack=[]
let request
function go(view){
 request?.abort()
 stack.push(view)
 render()
}
function render(){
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
 $('em').textContent='시연용　·　실제 발급 불가'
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
 ids.forEach(id=>add(services[id-1]+arrow,()=>detail(id),'',$('.list')))
}
function detail(id){
 if(id===38)return visit()
 if(id<=2)return recommend(id)
 const apply=id>=37
 show('민원 확인',apply?'신청 방법을<br>확인합니다':'서류 이름을<br>확인합니다','시연 목록에 포함된 업무입니다. 실제 처리 가능 여부는 담당 기관에서 확인하세요.','<h2>'+services[id-1]+'</h2><div class="box">'+(apply?'이 기기에서는 신청을 받지 않습니다. 주소지 행정복지센터에 문의하세요.':'이 서류의 발급 절차는 이번 시연에 포함되지 않습니다. 정부24에서 서류 이름으로 검색해 보세요.')+'<a href="https://www.gov.kr/" target="_blank" rel="noopener">정부24 열기 ↗</a></div>',2)
 add('이음이에게 물어보기',ask)
}
function ask(){
 show('이음이 민원 상담','필요한 내용을<br>말씀해 주세요','서류를 고르거나, 출력 없이 제출하는 방법과 방문할 곳을 알아볼 수 있습니다.',mascot('무엇을 도와드릴까요?')+'<div class="sub">시연할 질문을 선택하세요.</div><div class="list"></div>',1)
 for(const [q,view] of [['회사에 낼 주민등록 서류가 필요해요',clarify],['등본을 출력하지 않고 제출할 수 있나요?',digital],['주거급여를 여기서 신청할 수 있나요?',visit]])add(q+arrow,view,'',$('.list'))
 panel.insertAdjacentHTML('beforeend','<form class="row"><input required maxlength="300" aria-label="질문" placeholder="'+(live?'앱에 질문 전송 · 개인정보 입력 금지':'예시 검색 · 등본, 전자 제출, 주거급여')+'"><button class="primary">질문하기</button></form>')
 $('form').onsubmit=e=>{
  e.preventDefault()
  const q=$('input').value.trim()
  if(!q)return
  if(live)return go(()=>chat(q))
  if(/주거급여|월세/.test(q))go(visit)
  else if(/전자|출력|종이/.test(q))go(digital)
  else if(/초본|이전 주소|개인/.test(q))go(()=>recommend(2))
  else if(/등본|세대/.test(q))go(()=>recommend(1))
  else if(/주민|회사/.test(q))go(clarify)
  else $('.sub').textContent='예시 답변만 지원합니다. 아래 세 질문 중 하나를 골라 주세요.'
 }
}
function clarify(){
 show('서류 찾기　 /　 추가 질문','한 번 더 물어<br>범위를 좁힙니다','“회사에 낼 서류”만으로는 등본과 초본을 구분하기 어려워요. 제출처가 요구한 정보를 확인합니다.',mascot('어떤 정보가 필요하세요?')+'<div class="box">회사에 낼 주민등록 서류가 필요해요.</div>',2)
 add('세대 구성원 전체 정보',()=>recommend(1))
 add('나의 과거 주소 변동 내역',()=>recommend(2))
 add('잘 모르겠어요',compare)
}
function compare(){
 show('서류 찾기　 /　 비교','같은 주민등록,<br>다른 두 서류','제출처가 요구하는 정보가 불분명하면 발급 전에 확인하도록 안내합니다.',mascot('등본과 초본의 차이')+'<div class="box">등본은 한 세대 전체를, 초본은 한 사람의 기록을 보여 줍니다. 회사에 필요한 항목을 먼저 확인하세요.</div>',2)
 add('등본 자세히 보기',()=>recommend(1))
 add('초본 자세히 보기',()=>recommend(2))
}
function recommend(id){
 const name=services[id-1]
 show('서류 찾기　 /　 추천',name+'을<br>확인합니다','안내 근거를 확인한 뒤 바로 발급 절차로 이동할 수 있습니다.',mascot(name)+'<div class="box">'+(id===1?'한 세대의 구성원 전체를 확인할 때 사용해요.':'한 사람의 주민등록 기록을 확인할 때 사용해요. 이전 주소가 필요하면 과거 주소 변동 사항을 포함하세요.')+'<a target="_blank" rel="noopener" href="'+gov+'">정부24 · 등본과 초본 발급 안내 ↗</a></div>',3)
 add('이 기기에서 발급하기　·　시연',()=>issue(id),'primary wide')
 add('종이 없이 제출하는 방법',()=>digital(id))
}
function issue(id){
 show('발급 절차　 /　 본인 확인','기존 발급기로<br>이어집니다','이 단계부터는 발급기가 본인 확인과 출력을 담당합니다. 시연에서는 인증을 건너뜁니다.','<h2>'+services[id-1]+'</h2><div class="box"><b>본인 확인</b><p>실제 발급기에서는 기기의 안내에 따라 본인 확인을 진행합니다.</p>이 시연에서는 지문이나 주민등록번호를 받지 않습니다.</div>',4)
 add('본인 확인 생략하고 계속하기',()=>copies(id),'wide primary')
}
function copies(id){
 show('발급 절차　 /　 수량 선택','필요한 만큼만<br>선택합니다','중간에 궁금한 용어가 생기면 ‘잠깐 질문’을 열어 보세요. 선택한 수량은 그대로 남습니다.','<h2>'+services[id-1]+'</h2><div class="box">발급 수량을 선택하세요.<div class="row" style="margin-top:22px"><button id="minus" aria-label="한 통 줄이기">−</button><b id="count"></b><button id="plus" aria-label="한 통 늘리기">＋</button></div></div>',4)
 let n=1
 function update(){ $('#count').textContent=n+'통';$('#minus').disabled=n===1;$('#plus').disabled=n===5 }
 $('#minus').onclick=()=>{n--;update()}
 $('#plus').onclick=()=>{n++;update()}
 update()
 add('모의 발급 완료하기',()=>show('발급 절차　 /　 완료','발급 시연을<br>마쳤습니다','직접 메뉴를 찾지 않아도 상담에서 서류 선택과 발급까지 이어집니다.',mascot('모의 발급 완료')+'<div class="box">'+services[id-1]+'　'+n+'통<p>실제 결제나 출력은 이루어지지 않았습니다.</p></div>',4),'primary wide')
}
function digital(id=1){
 show('전자 제출　 /　 '+services[id-1],'출력하기 전에<br>확인해 보세요','제출처가 전자증명서를 받는다면 휴대폰으로 전달할 수 있습니다. QR로 수취 기관을 검색하세요.',mascot('종이 없이 제출하려면')+'<div class="box row"><img class="qr" src="recipient.png" alt="전자증명서 수취 기관 검색 QR"><div>① 제출처에 전자 제출 가능 여부를 확인하세요.<br>② 정부24에서 '+(id===1?'등본':'초본')+'을 전자문서지갑으로 받으세요.<br>③ 지갑에서 제출처로 보내세요.<a href="'+recipient+'" target="_blank" rel="noopener">전자증명서 수취 기관 검색 ↗</a></div></div>',3)
 add('종이 발급 절차 보기',()=>issue(id))
}
function visit(){
 show('복지　 /　 주거급여','기기에서 할 수<br>없는 일이라면?','방문할 곳과 미리 확인할 서류를 알려 드립니다. 신청 전에 담당 기관에 문의할 수 있어요.',mascot('주거급여는 여기서 신청할 수 없어요')+'<div class="box"><b>어디로 가나요?</b><br>주민등록 주소지의 읍·면·동 행정복지센터<br><br><b>무엇을 준비하나요?</b><br>신분증과 임대차계약서 등 본인 상황에 필요한 서류를 방문 전에 확인하세요.<a href="'+welfare+'" target="_blank" rel="noopener">마이홈 · 주거급여 안내 ↗</a></div><b>주거급여 상담　1600-0777</b>',3)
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
const terms={
 '세대원이란?':'주민등록표에 같은 세대로 등록된 사람을 말해요. 가족관계와는 다를 수 있어요.',
 '등본과 초본의 차이':'등본은 한 세대의 정보, 초본은 개인의 주민등록 기록을 보여 줘요.',
 '주소 변동이란?':'이사 등으로 주민등록상 주소가 바뀐 기록이에요.',
 '전자문서지갑이란?':'전자증명서를 보관하고 제출 기관으로 보낼 수 있는 서비스예요.',
 '한 통이란?':'증명서 한 부를 뜻해요. 여러 장으로 구성돼도 한 부라면 한 통이에요.',
 '임대차계약서란?':'집을 빌려주는 사람과 빌리는 사람이 보증금과 임대료 등 조건을 정한 문서예요.'
}
const dialog=$('dialog')
$('#quick').onclick=()=>{
 $('#topics').replaceChildren()
 $('#reply').textContent='궁금한 말을 골라 보세요. 닫으면 원래 화면으로 돌아갑니다.'
 for(const [term,explanation] of Object.entries(terms)){
  const b=document.createElement('button')
  b.textContent=term
  b.onclick=()=>{
   for(const item of $('#topics').children)item.setAttribute('aria-pressed',item===b)
   $('#reply').textContent=explanation
  }
  $('#topics').append(b)
 }
 for(const el of [panel,$('.bottom')])el.inert=true
 dialog.show()
 $('#close').focus()
}
function closeHelp(){
 dialog.close()
 for(const el of [panel,$('.bottom')])el.inert=false
 $('#quick').focus()
}
$('#close').onclick=closeHelp
dialog.onkeydown=e=>{if(e.key==='Escape')closeHelp()}
go(start)
