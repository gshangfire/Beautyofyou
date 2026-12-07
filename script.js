{
  const esc=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const $=id=>document.getElementById(id);
  const ns="http://www.w3.org/2000/svg";
  const KAKAO="pf.kakao.com/_BtDxgT";

  /* 시술 메뉴: 가격이 정해지면 p에 숫자를 넣으세요 (예: p:150000). 비워 두면 "카톡 문의"로 표시 */
  const MENU=[
    {c:"눈썹",n:"여자 눈썹 · 콤보 브로우",d:"결을 한 올씩 그리고 앞머리는 연하게, 꼬리 쪽은 음영을 채워 화장한 듯 정돈된 눈썹.",time:"약 2시간",keep:"리터치 포함 상담",t:"대표"},
    {c:"눈썹",n:"남자 눈썹",d:"원래 결과 숱을 살려 두께와 진하기를 과하지 않게. 정리한 듯 깔끔한 인상.",time:"약 2시간",keep:"리터치 포함 상담"},
    {c:"눈썹",n:"리터치",d:"첫 시술 후 자리 잡은 눈썹의 빈 곳을 채우고 모양을 다듬습니다.",time:"약 1시간",keep:"보통 4~6주 후"},
    {c:"눈썹",n:"잔흔 제거 · 리무버",d:"붉거나 푸르게 변한 예전 눈썹 색을 옅게 빼서 새 디자인이 가능하게 합니다.",time:"상태에 따라",keep:"횟수는 상담 후"},
    {c:"속눈썹",n:"쥬쥬펌 · 속눈썹펌",d:"뿌리부터 올려 또렷하게. 무쌍·얇쌍·연쌍 눈매에 맞춰 롯드 크기와 컬을 고릅니다.",time:"약 1시간",keep:"보통 4~6주",t:"대표"},
    {c:"두피·수강",n:"두피문신 SMP",d:"모근처럼 작은 점을 찍어 헤어라인이나 정수리의 빈 곳을 채워 보이게 합니다.",time:"범위에 따라",keep:"상담 후 안내"},
    {c:"두피·수강",n:"반영구 눈썹 수강",d:"디자인 잡는 법, 결 표현, 시술 순서와 사후관리 안내까지.",time:"과정별 상이",keep:"일정 문의"},
    {c:"두피·수강",n:"속눈썹펌 수강",d:"눈매 진단, 롯드 선택, 컬 고정까지 실습 위주로 배웁니다.",time:"과정별 상이",keep:"일정 문의"}
  ];
  const CATS=["전체",...new Set(MENU.map(m=>m.c))];
  const won=n=>n.toLocaleString("ko-KR")+"원";
  let cat="전체";
  function renderMenu(){
    $("tabs").innerHTML=CATS.map(c=>`<button class="tab" type="button" data-c="${esc(c)}" aria-pressed="${c===cat}">${esc(c)}</button>`).join("");
    $("items").innerHTML=MENU.filter(m=>cat==="전체"||m.c===cat).map(m=>`<div class="item"><h3>${esc(m.n)}${m.t?` <span class="tag">${esc(m.t)}</span>`:""}</h3><span class="p">${m.p?won(m.p):'<span class="tag">카톡 문의</span>'}</span><p>${esc(m.d)}</p><div class="meta"><span><b>시간</b> ${esc(m.time)}</span><span><b>유지·일정</b> ${esc(m.keep)}</span></div></div>`).join("");
  }
  $("tabs").addEventListener("click",e=>{const b=e.target.closest(".tab");if(!b)return;cat=b.dataset.c;renderMenu();const f=[...$("tabs").children].find(x=>x.dataset.c===cat);if(f)f.focus()});
  renderMenu();

  /* 히어로 그림: 눈썹 결, 펌 롯드 위로 올라간 속눈썹, 스풀리 솔 */
  let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const q=(a,b,c,t)=>(1-t)**2*a+2*(1-t)*t*b+t**2*c;
  const brow=$("brow");
  for(let i=0;i<70;i++){
    const t=i/69,x=q(414,600,866,t),y=q(226,140,212,t)+4+rnd()*20*(1-t*.6);
    const ang=t<.25?-80:(t<.6?-40:-12);const len=14+rnd()*12;const r=(ang+rnd()*14-7)*Math.PI/180;
    const l=document.createElementNS(ns,"line");
    l.setAttribute("x1",x.toFixed(1));l.setAttribute("y1",y.toFixed(1));l.setAttribute("x2",(x+Math.cos(r)*len).toFixed(1));l.setAttribute("y2",(y+Math.sin(r)*len).toFixed(1));
    l.setAttribute("opacity",(.55+rnd()*.45).toFixed(2));brow.appendChild(l);
  }
  const lashes=$("lashes");
  for(let i=0;i<34;i++){
    const t=.04+i/33*.92,x=q(470,645,822,t),y=q(344,414,344,t);
    const out=(t-.5)*40,h=48+Math.sin(t*Math.PI)*14;
    const p=document.createElementNS(ns,"path");
    p.setAttribute("d",`M${x.toFixed(1)} ${y.toFixed(1)}Q${(x+out*.2).toFixed(1)} ${(y-h*.75).toFixed(1)} ${(x+out).toFixed(1)} ${(y-h).toFixed(1)}`);
    lashes.appendChild(p);
  }
  const bristle=$("bristle");
  for(let x=1104;x<=1136;x+=4){const l=document.createElementNS(ns,"line");l.setAttribute("x1",x);l.setAttribute("x2",x);l.setAttribute("y1",364);l.setAttribute("y2",398);bristle.appendChild(l)}

  /* 속눈썹펌 미리보기 */
  const LIDS=[{k:"무쌍",fold:0},{k:"얇쌍",fold:1},{k:"연쌍",fold:2}];
  const CURLS=[{k:"자연스럽게",lift:.62},{k:"또렷하게",lift:.82},{k:"진하게",lift:1}];
  const TIPS={
    "무쌍":"무쌍은 눈꺼풀이 속눈썹 뿌리를 덮기 쉬워요. 뿌리부터 확실히 올리는 롯드를 써서 펌 후 변화가 큰 편입니다.",
    "얇쌍":"얇은 쌍꺼풀은 라인이 눌리지 않게 롯드 높이를 낮게 잡고, 컬은 라인 위로 살짝 보일 만큼 올립니다.",
    "연쌍":"쌍꺼풀이 흐린 눈은 라인을 살리면서 앞머리부터 꼬리까지 고르게 올리는 데 신경 씁니다."
  };
  const DEF={lid:"무쌍",curl:"또렷하게",svc:"쥬쥬펌 · 속눈썹펌",day:"토요일",time:"오후",flags:["처음 방문해요"]};
  const KEY="beautyofyou-memo";
  let st=JSON.parse(JSON.stringify(DEF));
  try{const v=JSON.parse(localStorage.getItem(KEY)||"null");if(v&&typeof v==="object")st=Object.assign(st,v)}catch(e){}
  const chip=(name,type,v,on)=>`<label><input type="${type}" name="${name}" value="${esc(v)}"${on?" checked":""}>${esc(v)}</label>`;
  const FLAGS=["처음 방문해요","다른 곳에서 시술한 적 있어요","렌즈를 껴요","피부가 예민해요","사진 먼저 보낼게요"];

  const eye=$("eye");
  function drawEye(){
    const W=eye.clientWidth,H=eye.clientHeight;if(!W||!H)return;
    const lid=LIDS.find(l=>l.k===st.lid)||LIDS[0],curl=CURLS.find(c=>c.k===st.curl)||CURLS[1];
    const ew=Math.min(W*.74,520),cx=W/2,cy=H*.66,x0=cx-ew/2,x1=cx+ew/2,top=cy-ew*.2,bot=cy+ew*.13;
    const L=ew*.17;
    let s=`<path d="M${x0} ${cy}Q${cx} ${top-ew*.06} ${x1} ${cy}Q${cx} ${bot+ew*.05} ${x0} ${cy}z" fill="#fbf7f4"/>`;
    s+=`<clipPath id="ec"><path d="M${x0} ${cy}Q${cx} ${top-ew*.06} ${x1} ${cy}Q${cx} ${bot+ew*.05} ${x0} ${cy}z"/></clipPath>`;
    s+=`<g clip-path="url(#ec)"><circle cx="${cx}" cy="${cy-ew*.01}" r="${ew*.15}" fill="#5a4034"/><circle cx="${cx}" cy="${cy-ew*.01}" r="${ew*.07}" fill="#1b1310"/><circle cx="${cx+ew*.05}" cy="${cy-ew*.06}" r="${ew*.025}" fill="#fff"/></g>`;
    let lashes="";
    for(let i=0;i<40;i++){
      const t=.03+i/39*.94,x=q(x0,cx,x1,t),y=q(cy,top-ew*.06,cy,t);
      const len=L*(.7+Math.sin(t*Math.PI)*.45),out=(t-.5)*len*1.1,up=len*curl.lift;
      lashes+=`M${x.toFixed(1)} ${y.toFixed(1)}Q${(x+out*.15).toFixed(1)} ${(y-up*.85).toFixed(1)} ${(x+out).toFixed(1)} ${(y-up).toFixed(1)}`;
    }
    s+=`<path d="${lashes}" fill="none" stroke="#1f1610" stroke-width="2.2" stroke-linecap="round"/>`;
    s+=`<path d="M${x0} ${cy}Q${cx} ${top-ew*.06} ${x1} ${cy}" fill="none" stroke="#3b2b25" stroke-width="4" stroke-linecap="round"/>`;
    if(lid.fold===0){s+=`<path d="M${x0-ew*.04} ${cy-ew*.02}Q${cx} ${top-ew*.16} ${x1+ew*.04} ${cy-ew*.02}Q${cx} ${top-ew*.02} ${x0-ew*.04} ${cy-ew*.02}z" fill="#e8c8bb" opacity=".9"/>`}
    if(lid.fold===1){s+=`<path d="M${x0+ew*.06} ${cy-ew*.07}Q${cx} ${top-ew*.2} ${x1-ew*.02} ${cy-ew*.09}" fill="none" stroke="#b98a7a" stroke-width="3" stroke-linecap="round"/>`}
    if(lid.fold===2){s+=`<path d="M${x0+ew*.1} ${cy-ew*.09}Q${cx} ${top-ew*.22} ${x1-ew*.04} ${cy-ew*.11}" fill="none" stroke="#c9a091" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>`}
    s+=`<path d="M${x0+ew*.08} ${top-ew*.36}Q${cx} ${top-ew*.52} ${x1+ew*.02} ${top-ew*.34}" fill="none" stroke="#6a5148" stroke-width="${Math.max(6,ew*.03)}" stroke-linecap="round" opacity=".55"/>`;
    eye.innerHTML=s;
  }
  const ro=new ResizeObserver(drawEye);ro.observe(eye);

  function buildForm(){
    $("lid").innerHTML=LIDS.map(l=>chip("lid","radio",l.k,st.lid===l.k)).join("");
    $("curl").innerHTML=CURLS.map(c=>chip("curl","radio",c.k,st.curl===c.k)).join("");
    $("svc").innerHTML=MENU.map(m=>`<option${m.n===st.svc?" selected":""}>${esc(m.n)}</option>`).join("");
    $("flags").innerHTML=FLAGS.map(f=>chip("flags","checkbox",f,st.flags.includes(f))).join("");
    $("day").value=st.day;$("time").value=st.time;
  }
  function read(){
    st.lid=(document.querySelector("input[name=lid]:checked")||{}).value||st.lid;
    st.curl=(document.querySelector("input[name=curl]:checked")||{}).value||st.curl;
    st.svc=$("svc").value;st.day=$("day").value;st.time=$("time").value;
    st.flags=[...document.querySelectorAll("input[name=flags]:checked")].map(i=>i.value);
  }
  function out(){
    $("tip").textContent=TIPS[st.lid]||"";
    const isLash=/펌/.test(st.svc)&&!/수강/.test(st.svc);
    const lines=["[뷰티오브유 예약 문의]",`관심 시술: ${st.svc}`];
    if(isLash)lines.push(`눈매·컬: ${st.lid}, ${st.curl}`);
    lines.push(`희망 일정: ${st.day} ${st.time}`);
    if(st.flags.length)lines.push(`참고: ${st.flags.join(", ")}`);
    lines.push("가능한 날짜와 시간 알려 주세요.");
    $("out").textContent=lines.join("\n");
    drawEye();
    try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
  }
  for(const id of ["lid","curl"]){$(id).addEventListener("change",()=>{read();out()})}
  $("form").addEventListener("change",()=>{read();out()});
  $("form").addEventListener("submit",e=>e.preventDefault());
  $("copy").addEventListener("click",async()=>{
    try{await navigator.clipboard.writeText($("out").textContent);$("copied").textContent=`복사했어요. 카카오톡 채널(${KAKAO})에 붙여 넣어 보내 주세요.`}
    catch(e){const r=document.createRange();r.selectNodeContents($("out"));const s=getSelection();s.removeAllRanges();s.addRange(r);$("copied").textContent="자동 복사가 막혀 있어요. 선택된 글을 길게 눌러 복사해 주세요."}
  });
  buildForm();out();
  $("yr").textContent=new Date().getFullYear();
}
