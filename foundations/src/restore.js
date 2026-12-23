// Accept exports from either version of this SPiRE workspace.
export function checkBackup(data, archive){
 const valid=n=>Number.isInteger(n)&&n>=1&&n<=120
 const str=v=>typeof v==='string'
 const s=data?.state
 const a=data?.archive
 const ordered=x=>JSON.stringify(x,(_,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a.localeCompare(b))):v)
 if(!a||!a.by||!Object.values(a.by).every(str)||!Array.isArray(a.items)||!a.items.every(t=>t&&str(t.body)&&str(t.ref)&&str(t.title))||!Array.isArray(a.links)||!a.links.every(url=>str(url)&&url.startsWith('https://docs.google.com/document/d/')))throw Error('Choose a SPiRE JSON backup.')
 if(archive && (ordered(a.by)!==ordered(archive.by)||ordered(a.items)!==ordered(archive.items)))
   throw Error('This file belongs to a different evidence archive. Your saved work is unchanged.')
 const invalid=()=>{throw Error('Choose a complete SPiRE JSON export. No changes were made.')}
 if(!s||!valid(s.point)||!valid(s.goal)||s.goal<80||!['Adaptive','Hints on request only'].includes(s.style)||
    !Array.isArray(s.marks)||!s.marks.every(x=>valid(x.n)&&str(x.name))||
    !Array.isArray(s.notes)||!s.notes.every(x=>str(x.id)&&str(x.title)&&str(x.body)&&str(x.ref)&&valid(parseInt(x.ref)))||
    !Array.isArray(s.hidden)||!s.hidden.every(str)||!s.lessons||Array.isArray(s.lessons)||typeof s.lessons!=='object')invalid()
 for(const [n,l] of Object.entries(s.lessons)){
   if(!valid(+n)||!['Resolved','Deferred','In progress','Upcoming'].includes(l.status)||
     !str(l.prompt)||!str(l.concepts)||(l.name!==undefined&&!str(l.name))||!Number.isInteger(l.confidence)||l.confidence<0||l.confidence>5||
     !str(l.updated)||!Array.isArray(l.tasks)||!l.tasks.length||
     !l.tasks.every(t=>str(t.label)&&str(t.work)&&str(t.result))||
     !Array.isArray(l.events)||!l.events.every(e=>str(e.kind)&&str(e.time)&&str(e.text)&&(!e.attempt||str(e.attempt))&&(!e.task||Number.isInteger(e.task)))) invalid()
 }
 if(new TextEncoder().encode(JSON.stringify(s)).length>1900000)throw Error('This backup exceeds the current journal size limit.')
 return s
}
