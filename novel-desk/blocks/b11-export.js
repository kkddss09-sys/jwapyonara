// 입력: 고른 회차와 빈 줄 설정. 출력: 게시판에 붙일 본문(제목·333 메모 제외).
(()=>{'use strict';
function clean333(body){return body.replace(/\r\n?/g,'\n').split('\n').filter(x=>!/^333(?:\s|$)/.test(x.trimStart())).join('\n')}
function format(body,blank){const clean=clean333(body);return blank?clean.split(/\n+/).map(x=>x.trim()).filter(Boolean).join('\n\n'):clean}
function boardText(chapter,blank){return format(chapter.body,blank)}
function allText(w,blank){return [...w.chapters].sort((a,b)=>a.no-b.no).map(c=>`${c.no}화 ${c.title}\n\n${format(c.body,blank)}`).join('\n\n')}
function render(root,a){
  const w=a.work();a.heading(root,'내보내기');
  const lab=document.createElement('label'),check=document.createElement('input');
  check.type='checkbox';check.setAttribute('data-read-only-action','true');
  lab.append(check,document.createTextNode(' 문단 사이 빈 줄 넣기'));root.append(lab);
  const sel=document.createElement('select');sel.setAttribute('aria-label','내보낼 회차');sel.setAttribute('data-read-only-action','true');root.append(sel);
  for(const c of [...w.chapters].sort((x,y)=>x.no-y.no)){const o=document.createElement('option');o.value=c.no;o.textContent=`${c.no}화 ${c.title}`;sel.append(o)}
  if(w.chapters.some(c=>c.no===a.selectedNo))sel.value=a.selectedNo;
  else if(w.chapters.length)a.selectedNo=Number(sel.value);
  sel.addEventListener('change',()=>{a.selectedNo=Number(sel.value)});
  const chosen=()=>w.chapters.find(x=>x.no===Number(sel.value));
  a.button(root,'선택 회차 txt 내보내기',()=>{const c=chosen();if(!c){a.status('먼저 회차를 추가해 주세요.',true);return}a.download(`${w.title||'작품'}-${c.no}화.txt`,format(c.body,check.checked),'text/plain;charset=utf-8')});
  a.button(root,'전체 txt 내보내기',()=>{if(!w.chapters.length){a.status('먼저 회차를 추가해 주세요.',true);return}a.download(`${w.title||'작품'}-전체.txt`,allText(w,check.checked),'text/plain;charset=utf-8')},'secondary');
  const copy=a.button(root,'게시판용 복사',async()=>{
    const c=chosen();if(!c){a.status('먼저 회차를 추가해 주세요.',true);return}
    const body=boardText(c,check.checked);
    if(!body.trim()){a.status('복사할 본문이 없어요.',true);return}
    const notice=`${body.length.toLocaleString('ko-KR')}자${body.length>20000?' · 게시판은 20,000자까지라 나눠 올려야 해요':''}`;
    try{await navigator.clipboard.writeText(body);fallback.hidden=true;fallback.value='';a.status(`게시판용 본문을 복사했어요. ${notice}`)}
    catch{fallback.value=body;fallback.hidden=false;fallback.focus();fallback.select();a.status(`클립보드 복사가 안 돼 글을 전체 선택했어요. 직접 복사해 주세요. ${notice}`,true)}
  },'secondary');
  copy.setAttribute('data-read-only-action','true');
  const link=document.createElement('a');link.href='https://jwapyonara.com/board/novel/';link.target='_blank';link.rel='noopener';link.textContent='웹소설 게시판 열기';root.append(link);
  const fallback=document.createElement('textarea');fallback.readOnly=true;fallback.hidden=true;fallback.className='tall output';fallback.setAttribute('aria-label','게시판용 본문 직접 복사');root.append(fallback);
}
if(typeof module!=='undefined')module.exports={clean333,format,boardText,allText};if(typeof Desk!=='undefined')Desk.register({step:11,title:'내보내기',render});
})();
