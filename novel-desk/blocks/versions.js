// 입력: 작품과 백업 폴더. 출력: 버전 저장, 목록과 불러올 작품.
(()=>{'use strict';
const INTERVAL_MS=30*60*1000, ROOT='글쓰기작업대-버전';
const cleanName=(s,max=55)=>String(s||'').replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').replace(/[. ]+$/g,'').trim().slice(0,max)||'이름없음';
const meaningful=w=>Boolean(w.title.trim()||w.idea?.trim()||w.plan.trim()||w.chapters.length||w.characters.length||w.notes.length||w.relations.length||w.foreshadow.length||w.states.length||
  (typeof w.genre==='string'&&w.genre.trim())||
  (typeof w.ending==='string'&&w.ending.trim())||
  (typeof w.backward==='string'&&w.backward.trim())||
  (Array.isArray(w.arcs)&&w.arcs.some(arc=>arc&&typeof arc==='object'&&!Array.isArray(arc)))||
  (w.genreAnswers&&typeof w.genreAnswers==='object'&&!Array.isArray(w.genreAnswers)&&Object.values(w.genreAnswers).some(value=>typeof value==='string'&&value.trim()))||
  (w.checks&&typeof w.checks==='object'&&Object.values(w.checks).some(list=>Array.isArray(list)&&list.includes(true)))||
  Object.values(w.bible).some(x=>x.trim()));
const fingerprint=w=>JSON.stringify(w);
const versionNo=n=>{const m=/^v(\d+)_.*\.json$/i.exec(n);return m?Number(m[1]):0};
async function entries(dir){const a=[];for await(const [name,handle] of dir.entries())a.push({name,handle});return a}
async function workFolder(root,w){const base=await root.getDirectoryHandle(ROOT,{create:true}),suffix='_'+w.id.slice(0,8);let found=(await entries(base)).find(e=>e.handle.kind==='directory'&&e.name.endsWith(suffix));return found?found.handle:base.getDirectoryHandle(cleanName(w.title)+suffix,{create:true})}
function readable(w){const chapters=[...w.chapters].sort((a,b)=>a.no-b.no).map(c=>`${c.no}화 ${c.title}\n\n${c.body.replace(/\r\n?/g,'\n').split('\n').filter(x=>!/^333(?:\s|$)/.test(x.trimStart())).join('\n')}`);return `${w.title||'(이름 없는 작품)'}\n\n${chapters.join('\n\n')}`}
async function list(root,w,valid){const dir=await workFolder(root,w),out=[];for(const e of await entries(dir)){if(!versionNo(e.name))continue;try{const data=JSON.parse(await(await e.handle.getFile()).text());if(!valid(data)||data.id!==w.id)throw Error('invalid');out.push({name:e.name,no:versionNo(e.name),work:data})}catch{out.push({name:e.name,no:versionNo(e.name),broken:true})}}return out.sort((a,b)=>b.no-a.no)}
async function discover(root,valid){let base;try{base=await root.getDirectoryHandle(ROOT)}catch(e){if(e?.name==='NotFoundError'||e?.message==='missing')return [];throw e}const found=[];for(const folder of await entries(base)){if(folder.handle.kind!=='directory')continue;const files=(await entries(folder.handle)).filter(e=>e.handle.kind==='file'&&versionNo(e.name)).sort((a,b)=>versionNo(b.name)-versionNo(a.name));for(const item of files){try{const work=JSON.parse(await(await item.handle.getFile()).text());if(!valid(work))continue;found.push({name:item.name,no:versionNo(item.name),work});break}catch{}}}return found}
async function save(root,w,memo='자동'){const dir=await workFolder(root,w),names=new Set((await entries(dir)).map(e=>e.name));let no=Math.max(0,...[...names].map(versionNo))+1;const d=new Date(),stamp=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}_${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}`;let stem;do{stem=`v${String(no++).padStart(3,'0')}_${stamp}_${cleanName(memo,35)}`}while(names.has(stem+'.json')||names.has(stem+'.txt'));
const body=JSON.stringify(w,null,2),file=await dir.getFileHandle(stem+'.json',{create:true});const writer=await file.createWritable();try{await writer.write(body);await writer.close()}catch(e){try{await writer.abort?.()}catch{}throw e}const stored=await(await file.getFile()).text();if(!stored||stored!==body)throw Error('JSON 파일 쓰기를 확인하지 못했어요.');
const text=await dir.getFileHandle(stem+'.txt',{create:true}),tw=await text.createWritable();try{await tw.write(readable(w));await tw.close()}catch(e){try{await tw.abort?.()}catch{}throw e}return {name:stem+'.json',at:Date.now(),work:JSON.parse(stored)} }
async function autoSave(root,works,valid,last,onSaved){let count=0;for(const w of works){if(!meaningful(w))continue;const versions=await list(root,w,valid),latest=versions.find(v=>!v.broken);if(latest&&fingerprint(latest.work)===fingerprint(w))continue;const result=await save(root,w);last[w.id]=result.at;onSaved?.(w,result);count++}return count}
const api={INTERVAL_MS,cleanName,meaningful,fingerprint,versionNo,workFolder,readable,list,discover,save,autoSave};if(typeof module!=='undefined')module.exports=api;if(typeof window!=='undefined')window.DeskVersions=api;
})();
