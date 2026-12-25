import {session,login,logout,chooseDevice,deviceMode,load,persist} from './storage.js'
import {checkBackup} from './restore.js'
import {createRoot} from 'react-dom/client'
import {useState as state,useEffect as effect,useRef as ref} from 'react'
import {LayoutDashboard,Layers,History,BookOpen,Bookmark,Settings,ChevronDown,ChevronRight,ChevronLeft,ChevronsUpDown,CloudCheck,CloudOff,CloudUpload,ChartNoAxesColumn,Play,PauseCircle,Check,CircleCheck,Search,X,Download,Plus,Lightbulb,PenLine,NotebookPen,ClipboardList,BookMarked,Files,SlidersHorizontal,Link2,RotateCcw,Ellipsis,Archive,Menu,Flag,Compass,FileText,Trash2,Info,MapPin} from 'lucide-react'
import {title,topic,original66,problems} from './lessons'
import Mountains from './Mountains'
const $=document.getElementById('root'),root=createRoot($)
const pages=['Dashboard','Foundations','Lesson history','Pocket Math Notes'], icons=[LayoutDashboard,Layers,History,BookOpen]
const nums=Array.from({length:100},(_,i)=>i+1),blank={point:71,goal:100,lessons:{},notes:[],marks:[],hidden:[],style:'Adaptive'}
const today=()=>new Date().toISOString(), stamp=d=>new Date(d).toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'})
const archiveDate=n=>{const value=archive.by[n]?.match(/(?:\d+[–-])?(\d{1,2}) Dec(?:ember)? 2026/g)?.at(-1);return value?'Dec '+value.match(/(\d{1,2}) Dec/)[1]+', 2026':'Dec 2026'}
const hasRecord=n=>Boolean(archive.by[n])
const status=n=>hasRecord(n)?archive.statuses?.[n]||(n===66?'Deferred':'Resolved'):'Upcoming'
const released=n=>archive.released?.[n], locked=n=>n>=81&&!released(n)
const make=(n)=>({status:status(n),concepts:'',confidence:0,events:[],prompt:n===66&&hasRecord(n)?original66:n<=70?'Reconstruct the key idea behind “'+title(n)+'” in your own words. Test it on a new example.':(released(n)?.prompt||problems[n-71][1]),tasks:(n===66&&hasRecord(n)?['T ⇒ S','U ⇒ S','T ⇒ U','U ⇒ T']:['']).map(label=>({label,work:'',result:'Not attempted'}))})
let owner,archive,version,model,notify,signal,busy=false,dirty=false,fail='',timer
function exportData(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({state:model,archive},null,2)],{type:'application/json'}));a.download='SPiRE-Foundation-'+model.point+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function change(delta,immediate=false){model={...model,...delta,goal:100};if(!Number.isInteger(model.point)||model.point<1||model.point>100)model.point=81;notify(model);dirty=true;signal(fail||'Saving');clearTimeout(timer);if(!fail)timer=setTimeout(save,immediate?0:550)}
async function save(){
 if(busy||!dirty||fail)return
 busy=true;dirty=false
 try{
 version=await persist(owner,version,model,archive)
 }catch(e){dirty=true;fail=e.message;signal(fail)}
 busy=false;if(!dirty)signal('Saved');else if(!fail)save()
}
window.addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=''}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()})
const route=()=>location.hash.slice(1).split('/')
function go(to){location.hash=to}
function lesson(n){const base=make(n),saved=model.lessons[n];if(locked(n))return base;if(n>=81)return {...(saved?.prompt===base.prompt?saved:base),prompt:base.prompt,name:released(n)?.title,status:base.status};return saved?{...saved,status:hasRecord(n)?base.status:saved.status}:base}
function update(n,patch,event,immediate=false){
 const old=lesson(n),row={...old,...patch,updated:today()}
 if(event)row.events=[...old.events,{...event,time:today()}]
 if(!patch.status&&old.status==='Upcoming')row.status='In progress'
 const prior=model.lessons[n];const legacy=n>=81&&prior&&prior.prompt!==old.prompt?{legacyLessons:{...model.legacyLessons,[n]:prior}}:{};change({...legacy,lessons:{...model.lessons,[n]:row}},immediate||!!event)
}
const getTitle=n=>locked(n)?'Sealed investigation':released(n)?.title||lesson(n).name||title(n)
function Pill({s}){return <span className={'pill '+s.split(' ')[0]}>{s==='Resolved'?<CircleCheck/>:s==='Deferred'?<PauseCircle/>:null}{s}</span>}
function Modal({title,close,children}){
 const el=ref();effect(()=>{const d=el.current;d.showModal();return ()=>d.close()},[])
 return <dialog ref={el} onCancel={close} onClick={e=>e.target===el.current&&close()} aria-label={title}><div className="modal"><div className="between"><h2>{title}</h2><button className="icon" aria-label="Close dialog" onClick={close}><X/></button></div>{children}</div></dialog>
}
function App(){
 const [m,set]=state(model),[sync,report]=state('Saved'),[hash,hashSet]=state(route()),[modal,show]=state(''),[msg,say]=state('')
 notify=set;signal=report
 effect(()=>{window.onhashchange=()=>{hashSet(route());show('');window.scrollTo(0,0)}},[])
 effect(()=>{if(msg){let t=setTimeout(()=>say(''),3200);return ()=>clearTimeout(t)}},[msg])
 const [tab,id]=hash,n=+id,idx=['','foundations','history','notes'].indexOf(tab),close=()=>show('')
 const practice=(i,pin=true)=>{if(pin&&!locked(i)&&i!==model.point)change({point:i},true);go('practice/'+i)}
 const source=(i)=>go('record/'+i)
 const props={m,show,say,close,practice,source}
 return <>
 <header><div className="navwrap"><a href="#" className="brand" aria-label="SPiRE dashboard"><svg width="42" height="40" viewBox="0 0 44 42" fill="none"><path fill="#174f40" d="M1 36 21 4l3.6 6.1L8.5 36zm12 0L28 13l15 23H27L23 30h9l-4-6.4L20 36Z"/><circle cx="34.5" cy="6" r="3.5" fill="#c68c42"/></svg>SPiRE</a>
 <nav>{pages.map((p,i)=>{let Icon=icons[i];return <a key={i} href={['#','#foundations','#history','#notes'][i]} className={(idx===i||(i===1&&tab==='practice')||(i===2&&tab==='record'))?'active':''}><Icon/><span>{p}</span></a>})}</nav>
 <div className="navtools"><button className="icon" onClick={()=>show('settings')} aria-label="Settings"><Settings/></button><button className="avatar" onClick={()=>show('settings')} aria-label="Study settings">{owner==='device'?'D':session()?.user?.email?.[0]?.toUpperCase()||'S'}</button></div></div></header>
 <main>{owner==='device'&&<div className="deviceLabel">This browser only · Export backups in Study settings</div>}{fail&&<div className="warning"><CloudOff/>{sync}. Export this draft before reloading. <button onClick={exportData}>Export</button>{!fail.includes('elsewhere')&&<button onClick={()=>{fail='';save()}}>Retry</button>}</div>}
 {n>=1&&n<=100&&Number.isInteger(n)&&['practice','record'].includes(tab)?<Practice key={tab+n} n={n} record={tab==='record'} {...props} sync={sync}/>:idx===1||idx===2?<Browse key={idx} history={idx===2} {...props}/>:idx===3?<Notes {...props}/>:<Dashboard {...props} sync={sync}/>}
 </main>
 {modal==='settings'&&<SettingsDialog {...props}/>}
 {modal==='saves'&&<Saves {...props}/>}
 {msg&&<div role="status" className="toast"><Check/>{msg}</div>}
 </>
}
function Sync({sync}){return <span className="sync">{sync==='Saved'?<CloudCheck/>:<CloudUpload/>}{sync==='Saved'?(owner==='device'?'Saved on this device':'All changes saved'):sync==='Saving'?'Saving…':sync}</span>}
const visited=()=>nums.filter(n=>hasRecord(n)||model.lessons[n]).sort((a,b)=>(lesson(b).updated||'').localeCompare(lesson(a).updated||'')||b-a)
function Dashboard({m,show,sync,practice,source}){
 const n=m.point,l=lesson(n),active=nums.slice(0,m.goal),count=s=>active.filter(i=>lesson(i).status===s).length,r=count('Resolved'),d=count('Deferred'),p=count('In progress'),hold=nums.find(i=>i!==n&&lesson(i).status==='Deferred'),next=nums.find(i=>i!==n&&i>70&&!locked(i)&&lesson(i).status==='Upcoming')
 return <>
 <div className="between pageTitle"><h1>Dashboard</h1><div className="inline"><Sync sync={sync}/><button onClick={()=>show('saves')}><Bookmark/>Save points<ChevronDown size={15}/></button></div></div>
 <section className="hero"><Mountains/><div className="heroText"><div className="eyebrow"><span className="dash"/>{'Current save point'}</div>
 <h2>Foundation {n}</h2><p>{n>70?topic(n)+' · ':''}{getTitle(n)}</p>
 <div className="inline"><button className="primary" onClick={()=>practice(n)}><Play size={17}/>{l.status==='Upcoming'?'Start practice':'Continue practice'}</button><button className="soft" onClick={()=>go('foundations')}><Layers/>Browse Foundations</button><a className="soft" href="./genesis.html" style={{display:'inline-flex',alignItems:'center',gap:6,padding:'9px 12px',borderRadius:9,textDecoration:'none'}}><BookOpen size={17}/>Genesis investigations</a></div></div></section>
 <div className="grid">
 <section className="panel progress"><div className="between"><h3><ChartNoAxesColumn/>Foundation progress</h3><button className="icon" aria-label="Edit progress target" onClick={()=>show('settings')}><SlidersHorizontal size={17}/></button></div>
 <div className="score"><b>{r}</b><span>/ {m.goal}</span><small>resolved</small><div className="goal">Chapter target <strong>100</strong></div></div>
 <div className="track" aria-label={r+' resolved of '+m.goal}>{active.map(i=><i key={i} className={lesson(i).status.split(' ')[0]} title={'Foundation '+i+' · '+lesson(i).status}/>)}</div>
 <div className="legend">{[[r,'Resolved'],[d,'Deferred'],...(p?[[p,'In progress']]:[]),[m.goal-r-d-p,'Upcoming']].map(([number,s])=><span key={s}><i className={s.split(' ')[0]}/>{number} {s.toLowerCase()}</span>)}</div></section>
 <section className="panel deferred"><div className="between"><h3><Bookmark/>{hold?'Deferred work':next?'Next new lesson':'Save point'}</h3>{hold&&<Pill s="Deferred"/>}</div>
 <h2>Foundation {hold||next||n}</h2><p>{getTitle(hold||next||n)}</p>
 <div className="inline wrap"><button className="text" onClick={()=>practice(hold||next||n,!hold)}>{hold?'Resume '+hold:next?'Open new lesson':'Open practice'}<ChevronRight size={17}/></button>{hold&&next&&next<n&&<button className="text" onClick={()=>practice(next)}>Start {next}<ChevronRight/></button>}</div></section>
 </div>
 <section className="panel recent"><div className="between"><h3><History/>Recent lessons</h3><button className="text" onClick={()=>go('history')}>View history<ChevronRight size={16}/></button></div>
 {visited().length?<Rows list={visited().slice(0,5)} source={source}/>:<p className="empty">Your recorded lessons will appear here.</p>}</section>
 </>
}
function Rows({list,source}){
 return <div className="rows"><div className="row labels"><span>Foundation</span><span>Status</span><span>Assistance</span><span>Last activity</span><span/></div>
 {list.map(n=>{let l=lesson(n),help=l.events.filter(e=>e.assist);return <button key={n} className="row" onClick={()=>source(n)}><div><b>{String(n).padStart(2,'0')}</b>{getTitle(n)}</div><div><Pill s={l.status}/></div><span>{help.length?help.length+' logged':archive.assistance?.[n]||(hasRecord(n)?'See archive':'None recorded')}</span><span>{l.updated?new Date(l.updated).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):archiveDate(n)}</span><ChevronRight/></button>})}</div>
}
function SettingsDialog({m,close,say}){
 const [restore,setRestore]=state(null),[error,setError]=state('')
 async function readBackup(e){
  const file=e.target.files[0]; setError(''); setRestore(null)
  if(!file)return
  try{
   if(file.size>14000000)throw Error('This file is too large.')
   setRestore(checkBackup(JSON.parse(await file.text()),archive))
  }catch(err){setError(err instanceof SyntaxError?'Please choose a valid JSON export.':err.message)}
 }
 function applyBackup(){
  if(busy||dirty||fail){setError('Finish saving your current work first.');return}
  exportData()
  change(restore,true);close();go('');say('Backup loaded · saving changes')
 }

 const [goal,g]=state(m.goal),[style,s]=state(m.style)
 return <Modal title="Study settings" close={close}><label>Chapter target<input type="number" value={100} readOnly/></label><p>Chapter 000 ends at Foundation 100. Future source-first investigations are released by your tutor; no extra drill bank is active.</p>
 <label>Practice guidance<select value={style} onChange={e=>s(e.target.value)}><option>Adaptive</option><option>Hints on request only</option></select></label>
 <p>Adaptive guidance offers a small hint when you select “I’m stuck”. Hints are always available on request. You decide when to move on.</p>
 <button className="primary" onClick={()=>{change({goal:100,style},true);close();say('Study settings updated')}}>Save settings</button>
 <hr/><h3>Records & backup</h3><p>{owner==='device'?'Work stays in this browser. Clearing site data removes your device copy.':'Signed in to Chrono-Deck as '+session()?.user?.email+'.'} Backups contain private records. Drive and other copies stay separate.</p>
 <button onClick={exportData}><Download/>Export all records</button>
 <label>Import a SPiRE backup<input type="file" accept=".json,application/json" onChange={readBackup}/></label>
 {error&&<p role="alert">{error}</p>}
 {restore&&<div className="hint"><b>Resume at Foundation {restore.point}</b><p>This replaces this workspace’s progress, bookmarks and notes. Your current records will download first. The original site and Drive documents stay unchanged.</p><button onClick={applyBackup}>Back up & replace records</button></div>}
 <hr/><button onClick={async()=>{if(dirty||busy||fail){setError('Finish saving or export your draft before signing out.');return}await logout();location.replace('./')}}>{owner==='device'?'Leave device mode':'Sign out of Chrono-Deck'}</button>
 <div className="links"><a href="../"><Layers/>Chrono-Deck</a><a href="../spire-compass.html"><Compass/>Spire Compass</a>{archive.links.map((href,i)=><a key={href} href={href} target="_blank" rel="noreferrer"><Link2/>{['Live Checkpoint','Evidence Archive','My Pocket Math Notes'][i]}</a>)}</div></Modal>
}
function Saves({m,close,practice,say}){
 const [n,set]=state(m.point),[name,rename]=state('')
 const valid=n>=1&&n<=100&&Number.isInteger(n)&&!locked(n)
 return <Modal title="Save points" close={close}><p>Resume any Foundation without changing earlier results. Your work is saved as you type.</p>
 <label>Foundation number<input type="number" value={n} onChange={e=>set(+e.target.value)} min={1} max={100}/></label>
 <label>Bookmark label (optional)<input value={name} onChange={e=>rename(e.target.value)} placeholder={valid?getTitle(n):'Enter a released Foundation (1–100)'}/></label>
 <div className="inline"><button className="primary" disabled={!valid} onClick={()=>{change({point:n,marks:[{n,name:name.trim()||getTitle(n)},...m.marks.filter(x=>x.n!==n)]},true);close();say('Resume point set to Foundation '+n)}}>Set save point</button><button disabled={!valid} onClick={()=>{close();practice(n)}}>Resume now</button></div>
 <hr/><h3>Saved Foundations</h3>{[{n:m.point,name:'Current'},...m.marks,...(hasRecord(66)?[{n:66,name:lesson(66).status},{n:81,name:'Source-first expedition'}]:[])].filter((x,i,a)=>x.n>=1&&x.n<=100&&!locked(x.n)&&a.findIndex(y=>x.n===y.n)===i).map((x,i)=><button key={i} className="choice" onClick={()=>{close();practice(x.n)}}>Foundation {x.n} · {x.name}<ChevronRight/></button>)}</Modal>
}
function Browse({m,source,practice,history}){
 const [q,set]=state(''),[filter,f]=state('All statuses')
 const list=(history?visited():nums).filter(n=>{let l=lesson(n);return (filter==='All statuses'||filter===l.status)&&('Foundation '+n+' F'+n+' F000.'+String(n).padStart(2,'0')+' '+getTitle(n)+' '+topic(n)+' '+JSON.stringify(l)+' '+(archive.by[n]||'')).toLowerCase().includes(q.trim().toLowerCase())})
 return <><div className="between pageTitle"><h1>{history?'Lesson history':'Foundations'}</h1><button className="primary" onClick={()=>practice(m.point)}><Play/>Practice {m.point}</button></div>
 <div className="tools"><div className="search"><Search/><input type="search" aria-label="Search lessons" placeholder="Search by number, concept, problem or assistance…" value={q} onChange={e=>set(e.target.value)}/></div><select value={filter} aria-label="Filter by status" onChange={e=>f(e.target.value)}>{['All statuses','Resolved','In progress','Deferred',...history?[]:['Upcoming']].map(x=><option key={x}>{x}</option>)}</select></div>
 {!list.length?<div className="empty">No matching Foundations. Try a different search or status.</div>:history?<section className="panel recent"><Rows list={list} source={source}/></section>:nums.filter(x=>x%10===1).map(start=>{
 let block=list.filter(n=>n>=start&&n<start+10)
 return block.length>0&&<details key={start+q+filter} className="panel block" open={!!q||filter!=='All statuses'||block.includes(m.point)}><summary>Foundations {start}–{start+9}<span>{block.includes(m.point)?'Current block':block.filter(n=>lesson(n).status==='Resolved').length+' resolved'}<ChevronDown/></span></summary>
 {block.map(n=><button key={n} className="choice" onClick={()=>lesson(n).status==='Resolved'?source(n):practice(n)}><b>{n}</b><span>{getTitle(n)}<small>{topic(n)}{n>=81?(locked(n)?' · Awaiting tutor release':' · Source-first'):n>70?' · Practice record':''}</small></span><Pill s={lesson(n).status}/><ChevronRight/></button>)}</details>
 })}</>
}
function Practice({n,record,m,sync,practice,source,say}){
 const l=lesson(n),[modal,open]=state(''),[extra,more]=state(''),[kind,choose]=state('Tutor feedback'),[i,pick]=state(0),[editing,edit]=state(false)
 const close=()=>open(''),task=l.tasks[i],attempted=l.tasks.filter(t=>t.result!=='Not attempted').length,solved=l.tasks.filter(t=>t.result==='Solved').length
 const modify=patch=>update(n,{tasks:l.tasks.map((t,j)=>j===i?{...t,...patch}:t)})
 const hints=l.events.filter(e=>e.hint&&e.task===i)
 function hint(stuck){
 let generic=['What is given, and what would count as a complete answer?','Try the smallest example you can think of. What changes at the boundary?','Work backwards from the conclusion. Which definition could you use?']
 let specific=n===66&&hasRecord(n)?['Which side of the outer OR can you assume in each case?','Which witness do you already have for an arbitrary x?','Can a witness depend on x in the premise?','Can different x values rely on different predicates?'][i]:null
 let steps=!i&&n>70&&l.prompt===make(n).prompt?problems[n-71].slice(2):specific&&l.prompt===original66?[specific]:[]
 if(!hints.length&&n===71&&!i&&l.prompt===make(n).prompt&&task.work.trim()){
  if(/2\s*[a-z]\s*\+\s*1/i.test(task.work))steps[0]='After multiplying, which terms have a factor of 2?'
  else if(/\d\s*[×*]\s*\d/.test(task.work))steps[0]='Your example tests a pair. How could you represent every odd integer?'
 }
 if(l.confidence>=4&&task.work.trim()&&stuck)steps.unshift('Which part of your argument would you question if you were reading someone else’s proof?')
 if(l.confidence===1&&!task.work.trim()&&stuck)steps.unshift('Choose just one term in the question. What is its definition in your own words?')
 if(task.work.trim()&&steps.length===0)generic[0]='Read the last step of your attempt. Which assumption justifies it?'
 let text=[...steps,...generic].find(step=>!hints.some(e=>e.text===step))
 if(!text){say('No further hints for this problem. Try a fresh approach.');return}
 update(n,{}, {kind:stuck?'Stuck · small hint':'Requested hint',text,hint:true,assist:true,task:i,attempt:task.work})
 }
 const back=record?'history':'',trail=<Trail n={n} l={l}/>
 if(locked(n))return <section className="panel box"><h1>Foundation {n} — sealed</h1><p>This source-first investigation is sealed. Ask your tutor to release the next problem after the preceding investigation is reviewed.</p><button onClick={()=>go('foundations')}>Back to Foundations</button></section>
 return <>
 <div className="between back"><button className="text" onClick={()=>go(back)}><ChevronLeft/>{record?'Lesson history':'Dashboard'}</button><Sync sync={sync}/></div>
 <div className="between pageTitle"><h1>Foundation {n}</h1><Pill s={l.status}/></div>
 <div className="subhead"><h2>{getTitle(n)}</h2><span>{topic(n)}{n>=81?' · Source-first investigation':n>70&&l.prompt===make(n).prompt?' · Practice record':''}</span></div>
 {record?<><div className="inline actions"><button className="primary" onClick={()=>practice(n,false)}><PenLine/>Open practice</button><button onClick={()=>open('review')}>Review status & notes</button></div>
 <section className="panel box"><h3>Learning record</h3><p>{l.concepts||topic(n)}</p>{n===66&&hasRecord(n)&&<p className="pre">{original66}</p>}<p>Confidence · {l.confidence?l.confidence+' of 5':'Unrated'}</p>
 {hasRecord(n)&&<p>Original status · {status(n)}{n===66&&hasRecord(n)?' · Two counterexamples verified, four arguments deferred.':''} See the archive for the original work and assistance.</p>}
 {n>70&&<p className="pre">{l.prompt}</p>}
 <h4>Practice in this site · {attempted} attempted · {solved} solved</h4>{l.tasks.map((t,j)=><div key={j}><b>{t.label||'Problem '+(j+1)} · {t.result}</b><p className="pre">{t.work}</p></div>)}</section>{trail}</>:<>
 <div className="practice">
 <div><section className="panel box"><div className="between"><h3><BookOpen/>Problem</h3>{n<81&&<button className="text" onClick={()=>edit(!editing)}><PenLine/>{editing?'Done':'Edit prompt'}</button>}</div>
 {editing?<><label>Lesson title<input value={l.name??title(n)} onChange={e=>update(n,{name:e.target.value})}/></label><label>Problem<textarea rows="6" value={l.prompt} onChange={e=>update(n,{prompt:e.target.value})}/></label></>:<p className="pre prompt">{l.prompt}</p>}
 <hr/><div className="between"><h3>Your attempt</h3><button className="text" onClick={()=>{update(n,{tasks:[...l.tasks,{label:'',work:'',result:'Not attempted'}]});pick(l.tasks.length)}}><Plus/>Add problem</button></div>
 {l.tasks.length>1&&<div className="tabs">{l.tasks.map((t,j)=><button key={j} className={i===j?'selected':''} onClick={()=>pick(j)}>{t.label||'Problem '+(j+1)}</button>)}</div>}
 {(i>0||n===66||task.label)&&<label>Problem or part<input value={task.label} placeholder="Describe the problem" onChange={e=>modify({label:e.target.value})}/></label>}
 <textarea rows="6" aria-label="Your reasoning" placeholder="Start with what you know. Try an approach, even if it’s incomplete…" value={task.work} onChange={e=>modify({work:e.target.value,result:task.result==='Not attempted'&&e.target.value.trim()?'Attempted':task.result})}/>
 <div className="between wrap"><select aria-label="Problem outcome" value={task.result} onChange={e=>modify({result:e.target.value})}>{['Not attempted','Attempted','Solved'].map(v=><option key={v}>{v}</option>)}</select><button disabled={!task.work.trim()} onClick={()=>{update(n,{},{kind:'Attempt saved · '+task.result,text:task.work,task:i});say('Attempt added to the evidence trail')}}>Log attempt</button></div>
 <hr/><div className="inline wrap">{m.style==='Adaptive'&&<button onClick={()=>hint(true)}>I’m stuck</button>}<button onClick={()=>hint(false)}><Lightbulb/>Request a hint</button></div>
 {hints.length>0&&<div className="hint"><b>Hint {hints.length}</b><p>{hints.at(-1).text}</p></div>}</section>
 {trail}</div>
 <aside><section className="panel box"><h3><ClipboardList/>Lesson record</h3>
 <p>{attempted} attempted · {solved} solved</p>
 <label>Concepts learned<textarea rows="3" placeholder="What did you learn?" value={l.concepts} onChange={e=>update(n,{concepts:e.target.value})}/></label>
 <label>Confidence</label><div className="rating">{[1,2,3,4,5].map(v=><button key={v} aria-pressed={v===l.confidence} className={v===l.confidence?'selected':''} onClick={()=>update(n,{confidence:l.confidence===v?0:v})}>{v}</button>)}</div><div className="between"><small>Unsure</small><small>Confident</small></div>
 <hr/><button className="text" onClick={()=>open('help')}><Plus/>Log assistance</button><button className="primary wide" onClick={()=>open('review')}>Review & finish</button>
 <button className="text wide" onClick={()=>{change({point:n},true);say('Dashboard will resume at Foundation '+n)}}><Bookmark/>Set as save point</button></section>
 <section className="panel box"><h3><BookMarked/>Pocket Math Notes</h3><p>Keep only the ideas you choose.</p><button className="text" onClick={()=>open('note')}><Plus/>Add a note</button></section></aside></div></>}
 <div className="between foot"><button disabled={n===1} onClick={()=>record?source(n-1):practice(n-1,false)}><ChevronLeft/>Previous</button><button disabled={n===100} onClick={()=>record?source(n+1):practice(n+1,false)}>Next Foundation<ChevronRight/></button></div>
 {modal==='review'&&<Review {...{l,n,close,say,record}}/>}
 {modal==='note'&&<EditNote {...{n,close,say}}/>}
 {modal==='help'&&<Modal title="Log assistance" close={close}><label>Type<select value={kind} onChange={e=>choose(e.target.value)}>{['Tutor feedback','Hint','Worked example','Solution seen','Book or reference','Other assistance','Correction to record'].map(s=><option key={s}>{s}</option>)}</select></label><label>What did you receive, and from whom?<textarea rows="5" value={extra} onChange={e=>more(e.target.value)}/></label><button className="primary" disabled={!extra.trim()} onClick={()=>{update(n,{},{kind,text:extra,assist:kind!=='Correction to record',task:i,attempt:task.work});more('');close();say('Evidence logged')}}>Save entry</button></Modal>}
 </>
}
function Trail({n,l}){
 return <section className="panel box"><h3><History/>Evidence trail</h3>{!l.events.length&&<p>No new entries. Logged attempts, hints and decisions appear here.</p>}
 {[...l.events].reverse().map((e,j)=><div className="entry" key={j}><b>{e.kind}{e.task!=null?' · Problem '+(e.task+1):''}</b><small>{stamp(e.time)}</small><p className="pre">{e.text}</p>{e.attempt&&<details><summary>Work at this point</summary><p className="pre">{e.attempt}</p></details>}</div>)}
 {archive.by[n]&&<details className="entry"><summary>Original evidence & assistance · Foundation {n}</summary><p className="pre">{archive.by[n]}</p><a href={archive.links[1]} target="_blank" rel="noreferrer">View Evidence Archive</a></details>}</section>
}
function addNote(n,heading,body){return {id:crypto.randomUUID(),ref:String(n),title:heading.trim()||getTitle(n),body:body.trim(),time:today()}}
function Review({l,n,close,say,record}){
 const complete=l.tasks.every(t=>t.result==='Solved'),suggestion=l.status==='Resolved'||complete?'Resolved':l.status==='Deferred'?'Deferred':'In progress'
 const [result,set]=state(suggestion),[body,write]=state(''),[heading,name]=state(getTitle(n)),[reason,explain]=state('')
 function commit(){
 const next=nums.find(x=>x>n&&lesson(x).status!=='Resolved'&&lesson(x).status!=='Deferred')
 const point=n>=81||record||model.point!==n?model.point:result==='In progress'||!next||n===model.goal?n:next
 update(n,{status:result},{kind:result===suggestion?'Review · '+result:'Learner override · '+result,text:'Suggested '+suggestion+'. Selected '+result+'. Confidence '+(l.confidence||'unrated')+'. '+(l.concepts?'Concepts: '+l.concepts+'. ':'')+' '+(reason||'')+'\n'+l.tasks.map((t,i)=>(t.label||'Problem '+(i+1))+' · '+t.result+(t.work?'\n'+t.work:'')).join('\n')})
 change({point,notes:body.trim()?[addNote(n,heading,body),...model.notes]:model.notes},true)
 close();say('Foundation '+n+' saved'+(body.trim()?' with a pocket note':''));if(!record)go('')
 }
 return <Modal title={'Review Foundation '+n} close={close}><p>{l.tasks.filter(t=>t.result!=='Not attempted').length} attempted · {l.tasks.filter(t=>t.result==='Solved').length} solved · {l.events.filter(e=>e.assist).length} new assistance entries</p>
 <div className="hint">Suggested status · <b>{suggestion}</b><p>This is your self-assessment. Tutor-verified resolution and mastery are separate; the official archive status changes only after tutor review.</p></div>
 <label>Your decision<select value={result} onChange={e=>set(e.target.value)}><option>Resolved</option><option>In progress</option><option>Deferred</option></select></label>
 <label>{result===suggestion?'Reflection':'Reason for override'} (optional)<input value={reason} onChange={e=>explain(e.target.value)}/></label><hr/>
 <h3><BookOpen/>Pocket Math Notes</h3><p>Only the text you select or write below will be added. Leave it blank to skip.</p>
 {l.concepts.split(/[\n,]/).filter(t=>t.trim()).map((t,i)=><button key={i} className="insert" onClick={()=>write((body?body+'\n':'')+t.trim())}><Plus/>{t.trim()}</button>)}
 {body&&<label>Note title<input value={heading} onChange={e=>name(e.target.value)}/></label>}
 <textarea rows="3" aria-label="Text to retain" value={body} onChange={e=>write(e.target.value)} placeholder="An idea, example or trap to remember…"/>
 <button className="primary" onClick={commit}>{body.trim()?'Save lesson & note':'Save lesson without a note'}</button>
 </Modal>
}
function Notes({m,say,source}){
 const [q,set]=state(''),[selected,select]=state(null)
 const all=[...m.notes,...archive.items.map((t,i)=>({...t,id:'import-'+i})).reverse()].filter(t=>!m.hidden.includes(t.id))
 const list=all.filter(t=>('Foundation '+t.ref+' '+t.title+' '+t.body).toLowerCase().includes(q.trim().toLowerCase()))
 return <><div className="between pageTitle"><h1>Pocket Math Notes</h1><button className="primary" onClick={()=>select({})}><Plus/>Add note</button></div>
 <div className="tools"><div className="search"><Search/><input aria-label="Search notes" type="search" value={q} onChange={e=>set(e.target.value)} placeholder="Search your retained ideas, examples and formulas…"/></div></div>
 <div className="notes">{list.map(t=><article key={t.id} className="panel box"><div className="between"><button className="text" onClick={()=>source(parseInt(t.ref))}>Foundation {t.ref}</button><button className="icon" aria-label={'Edit '+t.title} onClick={()=>select(t)}><PenLine/></button></div><h2>{t.title}</h2><p className="pre">{t.body}</p></article>)}</div>
 {!list.length&&<p className="empty">No matching notes.</p>}
 {selected&&<EditNote note={selected} n={m.point} close={()=>select(null)} say={say}/>}</>
}
function EditNote({note={},n,close,say}){
 const [heading,name]=state(note.title||''),[text,write]=state(note.body||''),[num,set]=state(note.ref||String(n)),[remove,ask]=state(false)
 const imported=note.id?.startsWith('import-')
 function submit(del){
 const notes=model.notes.filter(x=>x.id!==note.id)
 if(!del)notes.unshift({...addNote(n,heading,text),ref:num})
 change({notes,hidden:imported?[...model.hidden,note.id]:model.hidden},true);close();say(del?'Note removed':'Pocket note saved')
 }
 return <Modal title={note.id?'Edit pocket note':'Add pocket note'} close={close}><label>Foundation<select value={num} onChange={e=>set(e.target.value)}>{note.ref&&!nums.map(String).includes(note.ref)&&<option>{note.ref}</option>}{nums.map(i=><option value={i} key={i}>{i} · {getTitle(i)}</option>)}</select></label>
 <label>Title<input value={heading} onChange={e=>name(e.target.value)}/></label><label>Text to retain<textarea rows="6" value={text} onChange={e=>write(e.target.value)}/></label>
 <div className="between"><button className="primary" disabled={!heading.trim()||!text.trim()} onClick={()=>submit(false)}>Save note</button>{note.id&&<button onClick={()=>remove?submit(true):ask(true)}><Trash2/>{remove?'Confirm removal':'Remove'}</button>}</div></Modal>
}
function Portal({message='',first=false}){
 const [error,warn]=state(message),[pending,wait]=state(false),[file,select]=state(null)
 async function task(work){
  wait(true);warn('')
  try{await work()}catch(e){warn(e.message||'Please try again.');wait(false)}
 }
 async function begin(data){
  const v=await persist(owner,0,data.state,data.archive)
  start({...data,version:v})
 }
 const device=owner==='device'
 return <main className="portal">
  <a href="../" className="text"><ChevronLeft/>Chrono-Deck</a>
  <section className="hero"><Mountains/><div className="heroText">
   <div className="eyebrow"><span className="dash"/>SPiRE</div>
   <h2>Foundations</h2><p>Mathematics practice & pocket notes</p>
  </div></section>
  <section className="panel box">
   <h2>{first?'Set up your workspace':'Welcome back'}</h2>
   {error&&<p className="warning" role="alert">{error}</p>}
   {!first?<><p>Sign in with your Chrono-Deck account to open your private records on any device.</p>
    <form onSubmit={e=>{e.preventDefault();const fields=new FormData(e.currentTarget);task(async()=>{await login(fields.get('email'),fields.get('password'));location.reload()})}}>
     <label>Email<input type="email" name="email" autoComplete="username" required/></label>
     <label>Password<input type="password" name="password" autoComplete="current-password" required/></label>
     <button disabled={pending} className="primary wide">{pending?'Signing in…':'Sign in'}</button>
    </form>
    <hr/><button disabled={pending} className="wide" onClick={()=>{chooseDevice();location.reload()}}>Use this device only</button>
    <p className="tip">Device records are separate from your account and available to anyone using this browser.</p>
   </>:<>
    <p>{device?'Work will be saved only in this browser. Use a personal device and keep backups.':'Signed in as '+session()?.user?.email+'. This account has no Foundations records yet.'}</p>
    <p>To carry over your progress, choose <b>Study settings · Export all records</b> in the original SPiRE app and open the JSON file here.</p>
    <label>SPiRE backup<input type="file" accept=".json,application/json" disabled={pending} onChange={e=>{select(null);const f=e.target.files[0];if(f)task(async()=>{if(f.size>14000000)throw Error('File too large.');const j=JSON.parse(await f.text());checkBackup(j);select(j);wait(false)})}}/></label>
    {file&&<button disabled={pending} className="primary wide" onClick={()=>task(()=>begin(file))}>Import & resume Foundation {file.state.point}</button>}
    <hr/><button disabled={pending} className="wide" onClick={()=>task(()=>begin({state:blank,archive:{by:{},items:[],links:[]}}))}>Start fresh at proof construction</button>
    <button className="wide text" onClick={async()=>{await logout();location.replace('./')}}>{device?'Return to sign-in':'Sign out'}</button>
   </>}
  </section>
 </main>
}
function start(j){
 archive=j.archive;version=j.version;model={...j.state,goal:100,point:Number.isInteger(j.state.point)&&j.state.point>=1&&j.state.point<=100?j.state.point:81}
 root.render(<App/>)
}
window.addEventListener('storage',e=>{
 if(owner&&owner!=='device'&&owner!==session()?.user?.id){
  clearTimeout(timer);dirty=false;location.replace('./')
 }
})
window.addEventListener('pageshow',e=>{if(e.persisted&&owner!=='device'&&owner!==session()?.user?.id)location.reload()})
async function init(){
 try{
  owner=deviceMode()?'device':session()?.user?.id
  if(!owner){root.render(<Portal/>);return}
  const data=await load(owner)
  if(data)start(data)
  else root.render(<Portal first/>)
 }catch(e){root.render(<Portal message={e.message}/>)}
}
init()
