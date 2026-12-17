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
const consultation={open:ask,submit:route,notice:'개인정보는 입력하지 마세요.'}
const stack=[]
function go(view){
 consultation.cancel?.()
 stack.push(view)
 render()
}
function render(){
 resetDevice()
 $('#back').disabled=$('#home').disabled=stack.length===1
 stack.at(-1)()
 panel.scrollTop=0
}
$('#back').onclick=()=>{consultation.cancel?.();stack.pop();render()}
$('#home').onclick=()=>{stack.length=0;go(start)}
function show(step,title,caption,html){
 $('#step').textContent=step
 $('h1').innerHTML=title
 $('#caption').innerHTML=caption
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
 consultation.reset?.()
 show('민원 선택','무엇을<br>도와드릴까요?','서류 이름을 몰라도 괜찮아요.<br>이음이를 누르고 어디에 쓸지<br>평소 말투로 적어 보세요.','<div class="welcome"><div class="friend"></div><div class="directory"><h2>분야별 민원</h2><div class="grid"></div></div></div>')
 $('em').textContent='첫 화면'
 add('<span class="speech"><strong>어디에 내실 건가요?</strong>필요한 서류를 찾아드릴게요.</span>'+
  '<span class="character"><img src="ieumi.png" alt="이음이"><svg aria-hidden="true" viewBox="0 0 280 260"><path d="M39 48Q40 63 52 64Q40 65 39 80Q38 65 26 64Q38 63 39 48M238 24Q239 35 248 36Q239 37 238 48Q237 37 228 36Q237 35 238 24M253 169Q254 183 266 184Q254 185 253 199Q252 185 240 184Q252 183 253 169"/></svg></span>'+
  '<span class="cta">필요한 서류 찾기<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></span>',
  consultation.open,'hero',$('.friend'))
 groups.forEach(([name,ids,path])=>add('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+path+'"/></svg>'+name+'<span aria-hidden="true">›</span>',()=>menu(name,ids),'',$('.grid')))
}
function serviceHeading(title,action=''){
 return '<div class="serviceHeading"><h2>'+title+'</h2>'+action+'</div>'
}
function menu(name,ids){
 show('민원 목록',name+'<br>업무를 고릅니다','증명서와 신청 업무를 구분해 필요한 절차를 안내합니다.',serviceHeading(name)+'<div class="list"></div>',1)
 if(ids.length>5) $(".list").classList.add("catalog")
 ids.forEach(id=>add(services[id-1]+(wallet(id)?'<small class="badge">전자 발급</small>':id>36?'<small class="badge">신청 안내</small>':'')+arrow,()=>detail(id),'',$('.list')))
}
const urls=["https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000015", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000026", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000026", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000013", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000012", "https://www.iros.go.kr/", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000334", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000334", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://efamily.scourt.go.kr/", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000044", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12700000044", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000280", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000273", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=10601000001", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000084", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13100000056", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000017", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000019", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000011", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000018", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000021", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000331", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12100000329", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000020", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000020", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13410000019", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13404000021", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13000000016", "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13800000014"]
const descriptions=[
  {
    "meaning": "주민등록상 한 세대의 구성과 주소를 증명하는 서류입니다. 세대원별로 세대주와의 관계를 확인할 수 있습니다.",
    "fields": "세대 주소, 세대주 및 세대원 성명, 세대주와의 관계",
    "uses": "주택 청약 자격 심사, 복지급여 신청 시 세대 구성 확인",
    "tip": "제출처가 요구한 세대원과 표시 항목을 확인하세요."
  },
  {
    "meaning": "한 사람의 주민등록 사항을 증명하는 서류입니다. 주소 변동 사항을 포함하면 과거 주소와 전입일을 확인할 수 있습니다.",
    "fields": "성명, 현재 주소, 주소 변동 내역 및 변동일(선택)",
    "uses": "채용 시 거주지 확인, 공공주택 입주 자격 심사",
    "tip": "이전 주소가 필요하면 주소 변동 사항과 기간을 확인하세요."
  },
  {
    "meaning": "토지대장에 등록된 개별 토지의 위치와 면적, 토지의 종류를 확인하는 서류입니다.",
    "fields": "토지 소재지, 지번, 지목, 면적, 소유자에 관한 사항",
    "uses": "토지 매매계약 전 면적 확인, 지적공부 대조",
    "tip": "토지 소재지와 지번"
  },
  {
    "meaning": "임야대장에 등록된 필지의 위치와 면적 등 토지 현황을 확인하는 서류입니다.",
    "fields": "임야 소재지, 지번, 지목, 면적, 소유자에 관한 사항",
    "uses": "임야 매매계약 검토, 산지 관련 인허가 준비",
    "tip": "산 지번과 소재지"
  },
  {
    "meaning": "해당 토지에 지정된 용도지역·지구와 법령에 따른 토지 이용 제한 사항을 확인하는 서류입니다.",
    "fields": "토지 소재지, 면적, 지역·지구 지정 현황, 행위 제한 내용",
    "uses": "건축 가능 용도 검토, 토지 매입 전 이용 제한 확인",
    "tip": "조회할 필지와 적용 지역"
  },
  {
    "meaning": "건축물대장에 등록된 건물의 현황을 확인하는 서류입니다. 건물의 실제 이용 상태와 등록된 용도를 비교할 수 있습니다.",
    "fields": "소재지, 건축물 용도, 구조, 면적, 층수",
    "uses": "임대차 계약 전 용도 확인, 건축물 현황 조사",
    "tip": "건물 주소와 동·호수"
  },
  {
    "meaning": "특정 필지에 대해 시장·군수·구청장이 결정·공시한 기준일별 토지의 단위면적당 가격을 증명하는 서류입니다.",
    "fields": "토지 소재지, 지번, 기준일, 제곱미터당 공시지가",
    "uses": "토지 공시가격 증빙, 재산가액 산정 자료 제출",
    "tip": "기준 연도와 지번"
  },
  {
    "meaning": "토지 또는 건물의 등기기록에 기재된 소유권과 그 밖의 권리관계를 확인하는 서류입니다.",
    "fields": "부동산 표시, 소유권 변동 내역, 근저당권 등 권리 사항",
    "uses": "부동산 매매·임대차 계약 전 권리관계 확인",
    "tip": "토지·건물 구분과 정확한 주소"
  },
  {
    "meaning": "자동차의 기본 정보와 소유자, 소유권 이전 등 차량의 등록 이력을 확인하는 서류입니다.",
    "fields": "자동차등록번호, 차대번호, 차명, 소유자, 등록 변경 내역",
    "uses": "중고자동차 매매 전 소유권 확인, 차량 등록 이력 조회",
    "tip": "차량번호와 필요한 이력 범위"
  },
  {
    "meaning": "자동차에 설정된 저당권과 그 변경 또는 말소 내역을 확인하는 서류입니다.",
    "fields": "자동차등록번호, 저당권자, 채권가액, 저당권 설정 내역",
    "uses": "차량 인수 전 담보권 확인, 저당권 말소 확인",
    "tip": "차량번호와 저당권 내역 필요 여부"
  },
  {
    "meaning": "발급 대상자를 기준으로 부모·배우자·자녀와의 법률상 가족관계를 증명하는 서류입니다. 주소가 다른 가족도 확인할 수 있습니다.",
    "fields": "본인과 가족의 성명, 출생연월일, 가족관계",
    "uses": "가족수당 신청, 건강보험 피부양자 자격 확인",
    "tip": "누구를 기준으로 발급할지와 증명서 종류"
  },
  {
    "meaning": "본인의 출생·사망 등 개인의 신분에 관한 등록 사항을 증명하는 서류입니다. 증명서 종류에 따라 표시 범위가 달라집니다.",
    "fields": "등록기준지, 성명, 출생연월일, 신분 변동 사항",
    "uses": "개명 사실 증빙, 미성년자 친권자 확인",
    "tip": "일반·상세·특정 중 요구된 종류"
  },
  {
    "meaning": "본인의 혼인관계를 증명하는 서류입니다. 상세증명서에는 과거 혼인과 이혼에 관한 사항도 표시됩니다.",
    "fields": "본인과 배우자의 인적 사항, 혼인 신고일 등 혼인 기록",
    "uses": "신혼부부 주택 지원 신청, 혼인관계 증빙",
    "tip": "제출처가 요청한 증명서 종류"
  },
  {
    "meaning": "본인을 기준으로 입양에 따른 부모·자녀 관계와 입양에 관한 등록 사항을 증명하는 서류입니다.",
    "fields": "본인, 친생부모, 양부모 또는 양자에 관한 사항, 입양 기록",
    "uses": "입양 사실 증빙, 양부모·양자 관계 확인",
    "tip": "발급 대상과 증명서 종류"
  },
  {
    "meaning": "과거 호적에 함께 기록된 구성원 전체의 신분 사항을 확인하는 서류입니다. 현재 가족관계등록부에 나타나지 않는 기록을 확인하는 데 쓰입니다.",
    "fields": "본적, 호주, 호적 구성원 및 신분 변동 내역",
    "uses": "상속인 범위 확인, 과거 친족관계 증빙",
    "tip": "본적과 호주 정보"
  },
  {
    "meaning": "과거 호적에 기록된 사람 중 특정인 한 명에 관한 사항을 발췌한 서류입니다.",
    "fields": "본적, 호주, 대상자의 인적 사항 및 신분 변동 내역",
    "uses": "상속 절차상 동일인 확인, 개인의 과거 호적 기록 증빙",
    "tip": "대상자와 본적"
  },
  {
    "meaning": "국민기초생활보장제도에 따른 급여 수급자임을 증명하는 서류입니다.",
    "fields": "수급자 성명, 주소, 수급자 구분",
    "uses": "복지 지원사업 자격 심사, 공공시설 이용료 감면 신청",
    "tip": "제출 기관과 증명 대상"
  },
  {
    "meaning": "장애인복지법에 따라 장애인으로 등록된 사실을 증명하는 서류입니다.",
    "fields": "등록 장애인의 인적 사항, 장애 유형 및 정도, 등록일",
    "uses": "장애인 복지서비스 신청, 공공요금 감면 자격 확인",
    "tip": "제출처가 요청한 증명서 명칭"
  },
  {
    "meaning": "한부모가족지원법에 따른 지원 대상자임을 증명하는 서류입니다.",
    "fields": "지원 대상자 인적 사항, 세대주와의 관계, 보호대상 구분",
    "uses": "교육비 지원 신청, 한부모가족 지원 자격 확인",
    "tip": "증명 대상과 제출처"
  },
  {
    "meaning": "선택한 지역과 연도에 재산세·자동차세 등 지방세가 부과된 내역을 세금 종류별로 증명하는 서류입니다.",
    "fields": "과세 기관, 과세 연도, 세목, 과세 대상, 세액",
    "uses": "재산세 과세 내역 증빙, 자산 심사 자료 제출",
    "tip": "과세 지역·연도·세목"
  },
  {
    "meaning": "발급일 현재 법령에서 정한 유예액 등을 제외하고 체납한 지방세가 없음을 증명하는 서류입니다.",
    "fields": "납세자 인적 사항, 증명서 사용 목적, 유효기간",
    "uses": "공공기관 계약 대금 청구, 지방세 체납 여부 확인",
    "tip": "국세와 지방세 구분 및 유효기간"
  },
  {
    "meaning": "세무서에 사업자로 등록된 사실과 해당 사업장의 등록 정보를 증명하는 서류입니다.",
    "fields": "상호, 사업자등록번호, 대표자, 사업장 소재지, 업태·종목",
    "uses": "거래처 등록, 금융기관 사업자 확인",
    "tip": "해당 사업장과 제출 용도"
  },
  {
    "meaning": "사업자가 세무서에 신고한 휴업 사실과 휴업 기간을 증명하는 서류입니다.",
    "fields": "상호, 사업자등록번호, 사업장 소재지, 휴업 기간",
    "uses": "휴업 기간 증빙, 사업자 지원 자격 심사",
    "tip": "사업장과 휴업 기간"
  },
  {
    "meaning": "사업자가 세무서에 신고한 폐업 사실과 폐업일을 증명하는 서류입니다.",
    "fields": "상호, 사업자등록번호, 사업장 소재지, 개업일 및 폐업일",
    "uses": "폐업 지원사업 신청, 사업 종료 사실 증빙",
    "tip": "사업장과 폐업일"
  },
  {
    "meaning": "발급일 현재 법령에서 정한 유예액 등을 제외하고 체납한 국세가 없음을 증명하는 서류입니다.",
    "fields": "납세자 인적 사항, 증명서 사용 목적, 유효기간",
    "uses": "공공기관 계약 대금 청구, 국세 체납 여부 확인",
    "tip": "지방세 증명서와의 구분 및 유효기간"
  },
  {
    "meaning": "지정한 기간에 실제로 납부한 국세의 종류와 금액을 증명하는 서류입니다.",
    "fields": "납세자 인적 사항, 세목, 납부일, 납부 금액",
    "uses": "국세 납부 실적 증빙, 세무 정산 자료 제출",
    "tip": "납부 기간과 세목"
  },
  {
    "meaning": "종합소득세 신고 또는 연말정산을 통해 확인된 개인의 연도별 소득금액을 증명하는 서류입니다.",
    "fields": "소득 귀속 연도, 소득 종류, 수입금액, 소득금액",
    "uses": "금융기관 대출 심사, 주거 지원사업 소득 확인",
    "tip": "소득 귀속 연도와 발급 가능 시기"
  },
  {
    "meaning": "사업자가 부가가치세 신고 시 제출한 과세기간별 과세표준과 납부세액 등을 증명하는 서류입니다.",
    "fields": "사업자등록번호, 과세기간, 과세표준, 납부세액",
    "uses": "사업자 대출 심사, 사업 매출 규모 증빙",
    "tip": "증명할 과세기간"
  },
  {
    "meaning": "부가가치세 면세사업자가 세무서에 신고한 연도별 사업 수입금액을 증명하는 서류입니다.",
    "fields": "사업자등록번호, 상호, 귀속 연도, 수입금액",
    "uses": "면세사업자 수입 증빙, 금융기관 여신 심사",
    "tip": "사업장과 귀속 연도"
  },
  {
    "meaning": "초등학교·중학교·고등학교의 교육과정을 이수하고 해당 학교를 졸업한 사실을 증명하는 서류입니다.",
    "fields": "성명, 학교명, 졸업일",
    "uses": "상급학교 입학 전형, 채용 시 최종 학력 확인",
    "tip": "학교명과 졸업 연도"
  },
  {
    "meaning": "현재 재학 중인 학교에서 해당 교육과정을 마치고 졸업할 예정임을 증명하는 서류입니다.",
    "fields": "성명, 학교명, 졸업 예정일",
    "uses": "상급학교 입학 지원, 졸업예정자 채용 전형",
    "tip": "학교명과 졸업 예정일"
  },
  {
    "meaning": "중학교 또는 고등학교에서 이수한 교과목과 해당 과목의 성적을 증명하는 서류입니다.",
    "fields": "학교명, 학년, 이수 과목, 교과 성적",
    "uses": "진학 전형 자료 제출, 장학금 신청",
    "tip": "학교와 필요한 학년"
  },
  {
    "meaning": "학교에서 작성한 학생의 학적과 출결, 교과 학습 및 학교생활에 관한 종합 기록입니다.",
    "fields": "학적 사항, 출결 상황, 교과 학습 발달 상황, 창의적 체험활동",
    "uses": "상급학교 입학 전형, 학교생활 기록 확인",
    "tip": "학교와 제출 용도"
  },
  {
    "meaning": "초등학교·중학교·고등학교 졸업학력 검정고시에 합격한 사실을 증명하는 서류입니다.",
    "fields": "성명, 검정고시 종류, 합격일, 합격증서 번호",
    "uses": "상급학교 입학 자격 증빙, 채용 시 학력 확인",
    "tip": "시험 종류와 합격 연도"
  },
  {
    "meaning": "병무청이 관리하는 개인의 병역 사항을 증명하는 서류입니다. 병역 이행 상태에 따라 복무 또는 병역처분 내역이 표시됩니다.",
    "fields": "병역 구분, 군별, 계급, 입영일 및 전역일 등 해당 사항",
    "uses": "채용 시 병역 사항 확인, 군 복무 경력 증빙",
    "tip": "제출처가 요구하는 병역 기재 항목"
  },
  {
    "meaning": "필지별 농지대장에 등록된 농지의 소유와 이용 현황을 확인하는 서류입니다.",
    "fields": "농지 소재지, 지번, 면적, 소유 및 이용 현황",
    "uses": "농지 이용 현황 확인, 농지 관련 행정절차 자료 제출",
    "tip": "농지 소재지와 지번"
  }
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
 const benefit=Object.keys(welfareGraph).find(key=>welfareGraph[key].aliases.some(alias=>t.includes(compact(alias))&&alias!=='생계지원'))
 if(benefit)return go(()=>visit(Number(benefit),q))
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
 field.oninput=()=>{
  submit.disabled=!field.value.trim()
  notice.textContent=consultation.notice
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
  consultation.submit(q,prior)
 }
 field.oninput()
 if(matchMedia('(pointer:fine)').matches&&!prior)field.focus({preventScroll:true})
}
function ask(){
 show('이음이 민원 상담','서류 이름 대신<br>상황을 들려주세요','어디에 제출하는지, 어떤 정보가 필요한지 적어 주세요. 더 필요한 정보가 있으면 이음이가 다시 물어봅니다.',
  mascot('무엇을 도와드릴까요?')+
  '<form class="question"><textarea aria-label="질문" aria-describedby="notice" maxlength="300" rows="2" placeholder="평소에 말하듯 편하게 적어 주세요."></textarea>'+
  '<div class="row"><span id="notice" class="sub"></span><button class="primary" disabled>질문하기</button></div></form>'+
  '<div class="examples"><b>이렇게 물어보세요</b><div>회사에 낼 주민등록 서류가 필요한데 뭘 떼야 해요?</div><div>등본을 종이로 뽑지 않고 보낼 수 있어요?</div><div>주거급여 신청할 때 가족관계증명서가 필요한가요?</div></div>',1)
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
 show('서류 비교','세대 전체인가요,<br>개인 기록인가요?','두 서류 모두 주소가 표시될 수 있어요. 제출처에서 요청한 대상과 기간을 먼저 확인하세요.',serviceHeading('등본과 초본의 차이')+'<div class="box">등본은 한 세대에 누가 함께 등록돼 있는지, 초본은 한 사람의 주소가 어떻게 바뀌었는지 확인할 때 유용해요.</div>',2)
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
 const name=services[id-1], {meaning,fields,uses}=descriptions[id-1]
 const caption=wallet(id)?'종이 서류가 필요하면 발급하기를 선택하세요. QR 코드로는 전자증명서를 받는 기관을 검색할 수 있습니다.':'서류의 내용과 용도를 확인한 후 발급하기를 선택하세요.'
 show('서류 안내','필요한 서류가<br>맞는지 확인하세요',caption,
  '<div class="document">'+
   serviceHeading(name,link(urls[id-1],'발급 안내'))+
   '<p>'+meaning.replaceAll('. ','.<br>')+'</p>'+
   '<dl><div><dt>주요 기재사항</dt><dd>'+fields+'</dd></div>'+
   '<div><dt>주요 용도</dt><dd>'+uses+'</dd></div></dl>'+
   '<div class="actions"></div></div>')
 add('발급하기',()=>issue(id),'primary',$('.actions'))
 if(wallet(id))add('QR 코드 <small>전자 제출처 검색</small>',()=>digital(id),'',$('.actions'))
}
function digital(id){
 if(!wallet(id))return detail(id)
 const issuer=id>=11&&id<=16?'전자가족관계등록시스템':id>=22&&id<=29?'홈택스 등':'정부24 등'
 show('전자 제출','전자증명서를<br>어디에 내시나요?', '휴대폰 카메라로 QR 코드를 스캔하면 정부 전자문서지갑의 제출가능기관 검색 화면이 열립니다.',
  serviceHeading('전자증명서 제출 방법')+
  '<div class="scan"><div class="scanTarget"><img class="qr" src="recipient.png" alt="전자문서지갑 제출가능기관 검색 QR 코드">'+
  link(recipient,'제출가능기관 검색')+'</div>'+
  '<ol><li><b>QR로 제출처 검색</b><p>스캔하면 전자증명서를 받는 기관을 검색할 수 있습니다. 해당 업무의 접수 여부는 기관에 확인하세요.</p></li>'+
  '<li><b>내 전자문서지갑에 발급</b><p>'+issuer+'에서 <strong>'+services[id-1]+'</strong> 신청 시 수령 방법을 ‘전자문서지갑’으로 선택하세요.</p></li>'+
  '<li><b>지갑에서 제출처로 전송</b><p>휴대폰에서 내 전자문서지갑을 열고 증명서를 선택한 뒤 ‘보내기’에서 제출처를 지정하세요.</p></li></ol></div>'+
  '<div class="qrNotice">QR을 스캔해도 증명서가 자동으로 발급되거나 전송되지 않습니다.</div>')
}
let timer
function resetDevice(){
 clearTimeout(timer)
 document.querySelector('article').removeAttribute('data-stage')
 $('.finger').onclick=null
 $('.card').onclick=null
 $('.slot').textContent=''
}
function issue(id,resume){
 const state={id,resume,name:services[id-1],unit:fee[id]||0,count:1,selected:options[id].map(row=>row[1])}
 if(needsID(id))identify(state)
 else selectFields(state)
}
function stage(s,i,title,desc,body){
 const steps=['본인 확인','항목 선택','수량 선택','결제','출력']
 const flow=steps.flatMap((name,j)=>{
  if((j===0&&!needsID(s.id))||(j===3&&!s.unit))return []
  const status=j===i?'aria-current="step"':j<i?'class="past"':''
  return ['<li '+status+'><span>'+name+'</span></li>']
 }).join('')
 show('발급 절차　 /　 '+steps[i],title,desc,
  '<section class="issuance"><ol class="steps" aria-label="발급 진행 단계">'+flow+'</ol><h2 class="doc">'+s.name+'</h2>'+body+'</section>')
 $('em').textContent='가상 기기 · 실제 결제 없음'
}
function identify(s){
 stage(s,0,'본인 확인부터<br>시작합니다','발급기 아래의 지문 인식부를 눌러 보세요. 실제 지문은 읽거나 저장하지 않습니다.',
 '<div class="verify"><svg viewBox="0 0 64 64"><path d="M8 29a24 24 0 0 1 48 0M11 44c5-11-1-27 15-31s23 8 23 20q0 10 5 15M17 51c11-15-1-30 15-30 15 0 4 19 14 34M25 56c9-11 1-27 7-27s-2 17 6 29M55 34l2 5"/></svg><h2>오른손 엄지손가락을 대세요</h2><p>화면 아래의 지문 인식부 또는 확인 버튼을 누르세요.</p></div>')
 const device=$('article')
 device.dataset.stage='finger'
 const b=add('지문 확인',()=>selectFields(s),'primary wide',$('.issuance'))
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
  row.setAttribute('role','group')
  row.setAttribute('aria-label',label)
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
 add('수량 선택',()=>copies(s),'primary wide',$('.issuance'))
}
function selectionSummary(s){
 return s.selected.map((value,i)=>options[s.id][i][0]+' '+value).join(' · ')
}
function copies(s){
 stage(s,2,'필요한 만큼만<br>선택합니다','제출처에서 요구한 수량을 확인하면 불필요한 출력을 줄일 수 있어요.',
 '<div class="summary"><div class="selected">'+selectionSummary(s)+'</div>'+
 '<div class="row quantity"><span>발급 수량</span><div><button id="minus" aria-label="한 통 줄이기">−</button><b id="count" aria-live="polite"></b><button id="plus" aria-label="한 통 늘리기">＋</button></div></div>'+
 '<div class="row cost"><span>발급 수수료'+(s.unit?' <small>1통 '+won(s.unit)+'</small>':'')+'</span><b id="total"></b></div></div>'+
 '<div class="sub check"><b>확인 사항</b><span>'+descriptions[s.id-1].tip+'</span></div>')
 function update(){
  $('#count').textContent=s.count+'통'
  $('#minus').disabled=s.count===1
  $('#plus').disabled=s.count===99
  $('#total').textContent=s.unit?'합계 '+won(s.unit*s.count):'무료'
 }
 $('#minus').onclick=()=>{s.count--;update()}
 $('#plus').onclick=()=>{s.count++;update()}
 update()
 add(s.unit?'결제하기':'출력하기',()=>s.unit?pay(s):printDocs(s),'primary wide',$('.issuance'))
}
function pay(s){
 const amount=won(s.unit*s.count)
 const symbol=method=>'<svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+(method==='카드'?'M3 7h26v18H3z M3 13h26 M8 20h5':'M2 8h28v16H2z M6 16h1m18 0h1 M20 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0')+'"/></svg>'
 stage(s,3,'결제 수단을<br>선택하세요','가상 결제만 진행합니다. 카드 번호를 입력하거나 실제 돈을 넣지 마세요.',
  '<div class="payment"><div class="row"><span>결제 금액</span><b>'+amount+'</b></div>'+
  '<div class="row sub"><span>'+selectionSummary(s)+'</span><span>'+won(s.unit)+' × '+s.count+'통</span></div></div>'+
  '<p class="methodTitle">'+(s.id===8?'이 서류는 현금 결제만 가능합니다.':'결제 수단을 선택하세요.')+'</p><div class="actions methods"></div>')
 function confirm(method){
  stage(s,3,method+' 결제','결제 확인 후 자동으로 출력 단계로 넘어갑니다.',
   '<div class="confirm">'+symbol(method)+'<h2>'+method+' 결제　'+amount+'</h2><p>'+(method==='카드'?'화면 아래 카드 투입구 또는 카드 결제 확인 버튼을 누르세요.':'현금 투입 버튼을 누르세요. 실제 돈은 넣지 마세요.')+'</p></div>')
  const b=add(method==='카드'?'카드 결제 확인':'현금 투입',()=>printDocs(s),'primary wide',$('.issuance'))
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
 if(s.id!==8)add(symbol('카드')+'카드',()=>confirm('카드'),'',$('.methods'))
 add(symbol('현금')+'현금',()=>confirm('현금'),'',$('.methods'))
}
function printDocs(s){
 stage(s,4,'증명서가<br>나오고 있어요','화면 아래 증명서 나오는 곳을 확인하세요.',
 '<div class="printing"><svg aria-hidden="true" viewBox="0 0 48 48"><path d="M13 16V5h22v11M12 34H5V16h38v18h-7M13 27h22v16H13z M34 21h2M19 33h10m-10 5h7"/></svg><h2>출력 중입니다</h2><p>'+s.count+'통　·　'+(s.unit?won(s.unit*s.count):'무료')+'</p><progress aria-label="출력 중"></progress></div>')
 $('#back').disabled=true
 $('article').dataset.stage='printing'
 $('.slot').textContent=s.name+'　'+s.count+'통'
 timer=setTimeout(()=>{
  $('article').dataset.stage='done'
  $('h1').innerHTML='서류를<br>챙겨 주세요'
  $('#caption').textContent='서류를 챙긴 뒤 처음으로 돌아가면 선택 내역이 지워집니다.'
  $('.printing').innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/><path d="m14 24 7 7 13-14"/></svg><h2>'+s.count+'통 출력 완료</h2><p>아래 증명서 나오는 곳에서 서류를 모두 가져가세요.</p>'
  const finish=add('서류 수령',start,'primary wide',$('.issuance'))
  if(s.resume){
   $('#caption').textContent='서류 수령을 누르면 보던 신청 안내로 돌아갑니다.'
   finish.textContent='서류 수령 후 신청 안내로'
   finish.onclick=()=>s.resume(s.count)
  }else finish.onclick=$('#home').onclick
 },2300)
}

// Guide-specific submission rules supplement the graph's legal references.
// Each document number points to the same service as the main kiosk menu.
const commonGuide='https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14600000275'
const commonChecks=[
 ['담당자 조회','주민등록정보, 가족관계등록부, 휴·폐업 사실, 자동차등록원부, 토지·임야대장과 건물·토지 등기 정보 등'],
 ['본인정보 제공 요구','본인 소득금액증명과 부가가치세 과세표준증명은 본인이 정보 제공을 요청해 확인할 수 있어요.']
]
const records=[
 [11,'가족관계 전산 확인이 어려울 때'],[1,'세대 구성을 종이로 요청받은 경우'],
 [27,'소득 자료를 별도로 요청받은 경우'],[28,'사업자의 과세표준 확인이 필요한 경우'],
 [23,'휴업을 증명해야 할 때'],[24,'폐업을 증명해야 할 때'],
 [9,'차량 등록 내역을 요청받은 경우'],[10,'차량 저당 내역을 요청받은 경우'],
 [3,'토지 현황 확인이 필요한 경우'],[4,'임야 현황 확인이 필요한 경우'],
 [6,'건축물 현황을 요청받은 경우'],[8,'토지·건물 등기 내용을 요청받은 경우']
]
const familyException=[15,'가족관계증명서로 부양의무자를 확인할 수 없을 때만']
const guides={
 37:{
  where:'거주지 읍·면·동 행정복지센터',
  prepare:'사회보장급여 신청서, 소득·재산 신고서와 금융정보 제공 동의서를 준비하세요. 임대차계약서나 급여명세서 등은 상황에 따라 달라요.',
  next:'가구 상황을 조사한 뒤 지원 여부와 내용을 알려 줍니다.',
  shared:commonChecks,docs:[familyException,...records],
  links:[['정부24 · 사회보장급여 신청 서류',commonGuide],['보건복지부 · 보장 절차','https://www.mohw.go.kr/menu.es?mid=a10708010200']]
 },
 38:{
  where:'주소지 행정복지센터 · 주거급여 상담 1600-0777',
  prepare:'소득·재산 신고서와 금융정보 제공 동의서를 준비하세요. 임차 가구는 임대차계약서, 대리 신청은 위임장과 양쪽 신분 확인 서류도 확인하세요.',
  next:'소득과 재산, 주거 상황을 조사한 뒤 결과를 알려 줍니다.',
  shared:[['담당자 조회','가족관계등록 전산정보와 외국인등록사실증명(해당자)은 동의 후 전산 확인이 가능하면 따로 제출하지 않아도 돼요.'],['직접 준비','임대차계약서와 소득·재산 신고서는 이 조회로 대체되지 않아요.']],
  docs:[[11,'가족관계 조회가 안 돼 증명서를 요청받은 경우'],familyException],
  links:[['정부24 · 주거급여 제출 서류','https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=16130000040'],['마이홈 · 주거급여 안내',welfare]]
 },
 39:{
  where:'지금 바로 129 또는 시·군·구청에 요청하세요.',
  prepare:'서류를 모으느라 요청을 미루지 마세요. 현재 겪는 위기와 필요한 도움을 먼저 말씀하세요.',
  next:'담당자가 위기 상황을 확인하고 필요한 지원을 검토합니다.',
  shared:[['지원 요청이 먼저예요','이 업무에서 공동이용으로 제출이 생략되는 개별 서류는 확인되지 않았어요. 담당자에게 조회 가능 여부를 먼저 물어보세요.']],
  docs:[[23,'휴업으로 생계가 어려워 담당자가 확인을 요청한 경우'],[24,'폐업으로 생계가 어려워 담당자가 확인을 요청한 경우']],
  links:[['보건복지부 · 긴급복지지원','https://www.mohw.go.kr/menu.es?mid=a10708010100'],['국가법령정보센터 · 위기사유','https://www.law.go.kr/admRulInfoP.do?admRulSeq=2100000280438']]
 },
 40:{
  where:'행정복지센터 · 국민연금공단 지사 · 복지로',
  prepare:'신분증, 통장 사본, 소득·재산 신고서와 금융정보 제공 동의서를 준비하세요. 임대차계약서와 대리 신청 서류는 해당할 때 준비하세요.',
  next:'지자체가 소득과 재산 등을 조사하고 지급 여부를 알려 줍니다.',
  shared:[['소득·재산 확인 자료','기초연금 신청 시 전산으로 확인한 자료는 생략할 수 있어요. 소득·재산 신고서와 금융정보 제공 동의서는 별도로 준비하세요.'],...commonChecks],
  docs:[...records.slice(2),...records.slice(0,2)],
  links:[['정부24 · 기초연금 신청 서류','https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=13520000048'],['정부24 · 사회보장급여 공동이용',commonGuide],['국민연금공단 · 접수와 결정','https://www.nps.or.kr/comm/pop/getOHAH0015P1.do'],['복지로','https://www.bokjiro.go.kr/']]
 }
}
function visit(id,query=''){
 const graph=welfareGraph[id],guide=guides[id]
 const focus=guide.docs.find(([doc])=>compact(query).includes(compact(services[doc-1])))
 const intent=compact(query)
 let tab=0
 if(/근거|법령|몇조/.test(intent))tab=3
 else if(/공동이용|생략|전산|동의|제출안/.test(intent))tab=1
 else if(focus?.[0]===15)tab=2
 else if(focus&&/필요|제출/.test(intent)&&id!==39)tab=1
 else if(focus||/서류발급/.test(intent))tab=2
 const state={tab,received:new Map(),scroll:0}
 const tabs=['신청 안내','공동이용','서류 발급','안내 근거']
 const depth=stack.length
 // Keep the original guide as the return target, including its tab and scroll position.
 stack[depth-1]=draw
 function draw(){
  const urgent=id===39
  const heads=[
   [urgent?'서류보다 먼저<br>도움을 요청하세요':'신청부터 결과까지<br>확인하세요',urgent?'휴업이나 폐업을 증명할 서류가 없어도 먼저 129에 상담하세요.':'직접 준비할 자료를 확인하세요. 공동이용으로 조회되는 서류는 출력을 줄일 수 있어요.'],
   ['출력 전에<br>조회 가능 여부를<br>확인하세요','기관에서 이미 확인할 수 있는 자료라면 종이를 아낄 수 있어요. 이 화면에서는 개인정보 조회나 동의 처리를 하지 않습니다.'],
   ['요청받은 서류만<br>발급하세요','서류를 수령하면 이 목록으로 돌아옵니다. 이미 받은 서류는 수량과 함께 표시됩니다.'],
   ['안내의 근거를<br>확인하세요','신청 서류는 기관 안내에서, 지원 절차는 관련 법 조문에서 확인할 수 있습니다.']
  ]
  const [title,caption]=heads[state.tab]
  show('복지　 /　 '+tabs[state.tab],title,caption,'<div class="guide">'+serviceHeading(graph.name)+'<div class="tabs"></div><section class="guideBody"></section></div>',state.tab+1)
  const body=$('.guideBody')
  tabs.forEach((name,i)=>{
   const b=document.createElement('button')
   b.textContent=name
   b.setAttribute('aria-pressed',i===state.tab)
   b.onclick=()=>{state.tab=i;state.scroll=0;draw()}
   $('.tabs').append(b)
  })
  function block(label,text){
   const item=document.createElement('div')
   item.className='guideBlock'
   item.innerHTML='<b>'+label+'</b><div>'+text+'</div>'
   body.append(item)
  }
  if(state.tab===0){
   block(urgent?'긴급 지원 요청':'신청·상담',guide.where)
   block(urgent?'지금 할 일':'직접 준비',guide.prepare)
   block('접수 후',guide.next)
  }else if(state.tab===1){
   if(!urgent)body.innerHTML='<div class="hint">동의 후 조회되면 제출 생략 · 미동의 또는 조회 실패 시 별도 제출이 필요할 수 있어요.</div>'
   if(focus&&focus[0]===15)block('제적등본','가족관계증명서로 부양의무자를 확인할 수 없을 때만 필요한 자료예요. 접수처에 확인하세요.')
   for(const pair of guide.shared)block(...pair)
   if(id===37||id===40)body.insertAdjacentHTML('beforeend','<div class="sub">사회보장급여 공통 안내 중 예시입니다. 개인별 대상은 접수처에서 확인하세요.</div>')
  }else if(state.tab===2){
   body.innerHTML='<div class="hint">'+(urgent?'129에 먼저 상담하고 증빙을 요청받은 경우에만 발급하세요.':'필수 목록이 아닙니다. 전산 확인이 어렵거나 별도 제출을 요청받은 경우에만 발급하세요.')+'</div>'
   const docs=focus?[focus,...guide.docs.filter(d=>d!==focus)]:guide.docs
   for(const [doc,reason] of docs){
    const row=document.createElement('div')
    const count=state.received.get(doc)||0
    row.className='paperRow'
    row.innerHTML='<div><b>'+services[doc-1]+'</b>'+(count?'<span class="badge">✓ '+count+'통 수령</span>':'')+'<div>'+reason+'</div></div>'
    const btn=document.createElement('button')
    btn.className=count?'':'primary'
    btn.textContent=count?'추가 발급':'발급하기'
    btn.setAttribute('aria-label',services[doc-1]+' '+btn.textContent)
    btn.onclick=()=>{
     state.scroll=body.scrollTop
     const resume=n=>{
      state.received.set(doc,count+n)
      stack.length=depth
      render()
     }
     go(()=>issue(doc,resume))
    }
    row.append(btn)
    body.append(row)
   }
  }else{
   block('신청·서류 기준',guide.links.map(([label,url])=>link(url,label)).join(''))
   block('관련 법령 · '+graph.refs[0].law,graph.refs.map(ref=>link('https://www.law.go.kr/법령/'+encodeURIComponent(ref.law)+'/'+ref.section,ref.title)).join(''))
  }
  body.scrollTop=state.scroll
 }
 draw()
}
window.addEventListener('DOMContentLoaded',()=>go(start),{once:true})
