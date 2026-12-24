// 입력: 현재 작품. 출력: 줄거리·복선 화면과 줄거리 부탁 글.
(()=>{'use strict';
function overdue(items,no){return items.filter(f=>!f.done&&f.payNo>0&&f.payNo<no)}
function plotPrompt(w){
  const ending = typeof Desk !== 'undefined' ? Desk.ending?.promptLines(w) ?? [] : [];
  return [
    `작품: ${w.title}`,...(typeof Desk !== 'undefined' ? Desk.genres?.promptLines(w) ?? [] : []),
    '[세계]',w.bible.world,'[규칙]',w.bible.rules,'[큰 줄거리]',w.plan,...ending,
    '[복선]',...w.foreshadow.map(f=>`${f.text} (심은 ${f.plantNo}화, 거둘 ${f.payNo}화, ${f.done?'거둠':'아직'})`),
    '','앞뒤가 이어지는 줄거리 방향을 제안해 주세요. 쉬운 말로 짧게 설명하고, 주인공의 감정과 행동을 많이 보여 주세요. 이상한 비유는 쓰지 마세요.'
  ].concat(typeof Desk !== 'undefined' ? Desk.genres?.proseReminder?.(w) ?? [] : []).join('\n')
}
function render(root,a){const w=a.work();a.heading(root,'줄거리·복선');Desk.dice.attach(a.field(root,'큰 줄거리',w.plan,v=>{w.plan=v;a.save()},'textarea'),'plan');Desk.ending?.mount(root,a,w);Desk.arc?.mount(root,a,w);const list=document.createElement('div');root.append(list);function draw(){list.replaceChildren();a.heading(list,'복선',3);for(const f of w.foreshadow){const card=document.createElement('div');card.className='card';list.append(card);Desk.dice.attach(a.field(card,'내용',f.text,v=>{f.text=v;a.save()},'textarea'),'foreshadow');const plant=a.field(card,'심은 화',String(f.plantNo),v=>updateNo('plantNo',v));
const pay=a.field(card,'거둘 화',String(f.payNo),v=>updateNo('payNo',v));
for(const el of [plant,pay]){el.type='number';el.min='0'}
function updateNo(key,value){const no=Number(value);if(!Number.isSafeInteger(no)||no<0||!a.canWrite())return;f[key]=no;a.save();drawWarnings()}
Desk.foreshadow?.mount(card,a,f,pay,drawWarnings);const label=document.createElement('label'),check=document.createElement('input');check.type='checkbox';check.checked=f.done;check.addEventListener('change',()=>{f.done=check.checked;a.save();drawWarnings()});label.append(check,document.createTextNode(' 거둠'));card.append(label);a.button(card,'복선 삭제',()=>{if(!confirm('이 복선을 삭제할까요?'))return;w.foreshadow.splice(w.foreshadow.indexOf(f),1);a.save();draw()},'danger')}drawWarnings()}
const warning=document.createElement('div');root.append(warning);function drawWarnings(){warning.replaceChildren();const latest=w.chapters.reduce((max,c)=>Math.max(max,c.no),0);const late=overdue(w.foreshadow,latest);a.para(warning,late.length?`거둘 화가 지난 복선: ${late.map(f=>f.text||'(내용 없음)').join(', ')}`:'지난 복선 경고가 없어요.');Desk.foreshadow?.showWarnings(warning,a,w.foreshadow,latest)}draw();a.button(root,'복선 추가',()=>{w.foreshadow.push({text:'',plantNo:0,payNo:0,done:false});a.save();draw()},'secondary');const out=document.createElement('textarea');out.readOnly=true;out.placeholder='위 단추를 누르면 여기에 부탁 글이 나와요.';out.className='tall output';out.setAttribute('aria-label','줄거리 부탁 글');a.heading(root,'AI에게 부탁하기',3);a.button(root,'줄거리 부탁 글 만들기',()=>{out.value=plotPrompt(w)});a.button(root,'부탁 글 복사',async()=>{try{await navigator.clipboard.writeText(out.value);a.status('부탁 글을 복사했어요.')}catch{a.status('복사에 실패했어요.',true)}},'secondary');root.append(out)}
if(typeof module!=='undefined')module.exports={overdue,plotPrompt};if(typeof Desk!=='undefined')Desk.register({step:4,title:'줄거리·복선',render});
})();
