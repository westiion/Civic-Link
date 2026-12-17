const $=s=>document.querySelector(s)
const main=$('main'), panel=$('#screen')
function resize(){
  main.style.setProperty('--zoom',Math.min(innerWidth/main.offsetWidth,innerHeight/900))
}
onresize=resize
resize()
const captions=[
 ['서류 선택','서류 이름을<br>모른다면?','무인민원발급기 첫 화면에서<br>이음이에게 물어볼 수 있습니다.'],
 ['상황 설명','필요한 내용을<br>그대로 질문합니다','민원 용어를 몰라도 어떤 정보가<br>필요한지 설명하면 됩니다.'],
 ['서류 비교','등본과 초본,<br>무엇이 다를까요?','두 서류에 표시되는 정보의 차이와<br>안내 근거를 함께 확인합니다.'],
 ['메뉴 연결','안내받은 서류를<br>바로 선택합니다','처음부터 메뉴를 다시 찾지 않고<br>주민등록 서류 목록으로 이동합니다.'],
 ['선택 확인','이음이의 안내는<br>여기까지입니다','이후 본인 확인과 발급은 기존 발급기가<br>담당하도록 설계했습니다.']
]
const groups=['주민등록','가족관계','토지 · 건축물','자동차']
const docs=[['주민등록표 등본','주민등록표 초본'],['가족관계증명서','기본증명서','혼인관계증명서'],['토지대장 등본','건축물대장 등·초본'],['자동차등록원부 갑부','자동차등록원부 을부']]
const icons=['M7 10h42v34H7z M32 23h10m-10 8h8 M15 34q5-10 11 0 M25 22a5 5 0 1 1-10 0 5 5 0 1 1 10 0','M28 17a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M5 44q1-15 15-15t15 15z M35 12q12 6 0 13 M39 30q9 2 10 14h-8','M7 46V9h25v37z M32 20h15v26H32 M15 18h8m-8 8h8m-8 8h8','M6 36V25l7-13h28l7 13v11z M8 24h38 M12 30h6m18 0h6 M12 37v5m30-5v5']
const samples=['우리 집 세대원 전체가 나오는 서류가 필요해요','제 개인 기록만 보려면 어떤 서류가 필요해요?']
const source={title:'정부24 · 주민등록표 등본(초본) 발급 ↗',url:'https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015&HighCtgCD=A01010001'}
const live=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&location.protocol==='http:'&&!location.search.includes('demo')
let request
function show(n,body){
 request?.abort()
 const [name,title,caption]=captions[n]
 $('#step').textContent='0'+(n+1)+'　/　'+name
 $('h1').innerHTML=title
 $('#caption').innerHTML=caption
 $('#dots').innerHTML=captions.map((_,i)=>'<span class="'+(i<=n?'on':'')+'"></span>').join('')
 $('em').textContent=live?'앱 연동 모드':'예시 답변 모드'
 panel.innerHTML=body
 panel.scrollTop=0
}
function button(text,action,cls='wide'){
 const b=document.createElement('button')
 b.className=cls
 b.innerHTML=text
 b.onclick=action
 panel.append(b)
 return b
}
function start(){
 show(0,'<h2>어떤 서류가 필요하세요?</h2><div class="grid"></div>')
 groups.forEach((g,i)=>$('.grid').append(button('<svg viewBox="0 0 54 54"><path d="'+icons[i]+'"/></svg>'+g,()=>menu(i),'')))
 button('<img src="ieumi.png" alt=""><span>서류를 잘 모르시나요?<small>이음이에게 물어보기</small></span><strong>›</strong>',ask,'wide primary hero')
}
const mascot='<div class="row"><img src="ieumi.png" alt="이음이"><h2>'
function ask(){
 show(1,mascot+'어떤 정보가 필요하세요?</h2></div><form class="row"><input aria-label="질문" maxlength="300" required placeholder="필요한 내용을 입력하세요"><button class="primary">질문하기</button></form><div class="muted">'+(live?'질문은 외부 AI로 전송됩니다. 개인정보는 입력하지 마세요.':'등본·초본 비교 시연입니다. 아래 질문을 눌러 보세요.')+'</div>')
 $('form').onsubmit=e=>{e.preventDefault();answer($('input').value.trim())}
 samples.forEach(q=>button(q,()=>{$('input').value=q;$('input').focus()}))
}
async function answer(q){
 if(!q)return
 let result
 if(live){
  show(2,mascot+'안내 자료를 확인하고 있어요.</h2></div>')
  button('취소',ask)
  const job=request=new AbortController()
  const timer=setTimeout(()=>job.abort('timeout'),60000)
  try{
   const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q}),signal:job.signal})
   result=await response.json()
   if(!response.ok||!result.answer)throw Error()
  }catch{
   if(job.signal.aborted&&job.signal.reason!=='timeout')return
   show(1,'<h2>답변을 받지 못했습니다</h2><p>기존 앱의 팀 이용 코드와 인터넷 연결을 확인해 주세요.</p>')
   button('다시 질문하기',ask)
   return
  }finally{clearTimeout(timer)}
 }else{
  const personal=/개인|저만|혼자|초본/.test(q)
  if(!personal&&!/세대|등본|우리 집/.test(q)){
   $('.muted').textContent='이 시연에서는 등본과 초본만 비교합니다. 아래 예시를 선택하세요.'
   return
  }
  result={answer:(personal?'한 사람의 기록은 주민등록표 초본에서 확인해요.':'세대원 전체를 보려면 주민등록표 등본을 선택하세요.')+'\n등본은 한 세대의 모든 구성원을, 초본은 한 사람의 상세한 주민등록 사항을 보여 줍니다.',sources:[source]}
 }
 show(2,'<div class="muted"></div>'+mascot+'이음이의 안내</h2></div><div class="box"></div>')
 if(live){
  $('h1').innerHTML='답변과 근거를<br>확인합니다'
  $('#caption').innerHTML='Civic-Link의 검색 결과를 바탕으로<br>이음이가 질문에 답합니다.'
 }
 $('.muted').textContent=q
 const box=$('.box')
 box.textContent=result.answer
 for(const s of [...result.sources||[],...result.laws||[]]){
  if(!/^https:\/\//.test(s.url))continue
  const a=document.createElement('a')
  a.textContent=s.title
  a.href=s.url
  a.target='_blank'
  a.rel='noopener noreferrer'
  box.append(document.createElement('br'),a)
 }
 if(/등본|초본/.test(result.answer)&&/주민등록|세대원/.test(result.answer))button('주민등록 메뉴로 이동　→',()=>menu(0),'wide primary')
 button('다른 질문하기',ask)
}
function menu(i){
 show(3,'<h2>'+groups[i]+' 서류를 선택하세요</h2>')
 if(i!==0)$('#caption').innerHTML='선택한 분야의 증명서 목록에서<br>필요한 서류를 고릅니다.'
 docs[i].forEach((d,j)=>button(d+(i===0?'<span class="muted">'+['세대 전체','개인별 기록'][j]+'　›</span>':'　›'),()=>confirmDoc(i,d)))
 button('다른 분야 보기',start)
}
function confirmDoc(i,d){
 show(4,'<h2>선택한 서류를 확인하세요</h2><div class="box"><b>✓　'+d+'</b><p>다음 단계　→　발급기에서 본인 확인</p></div><p class="muted">시연은 여기서 끝납니다. 개인정보를 수집하거나 서류를 발급하지 않습니다.</p>')
 button('선택 변경',()=>menu(i))
 button('안내 종료　·　처음으로',start,'primary wide')
}
$('#home').onclick=start
start()
