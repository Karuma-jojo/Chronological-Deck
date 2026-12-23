// The same signed-in account as Chrono-Deck. No user records ship with the site.
import { DEFAULT_CLOUD_CONFIG as config } from '../../js/cloud-defaults.js'
const base=config.url.replace(/\/+$/, '')
const sessionKey='chrono_mastery_sync_session_v1'
const table=base+'/rest/v1/spire_foundations'
const localKey='spire:device:v1'
export const deviceMode=()=>sessionStorage.getItem('spire-mode')==='device'
export const chooseDevice=()=>sessionStorage.setItem('spire-mode','device')
export function session(){
 try {return JSON.parse(localStorage.getItem(sessionKey))}catch{return null}
}
export function leaveDevice(){sessionStorage.removeItem('spire-mode')}
function setSession(s){
 if(s)localStorage.setItem(sessionKey,JSON.stringify(s))
 else localStorage.removeItem(sessionKey)
 document.dispatchEvent(new CustomEvent('chrono:cloud-context-changed'))
}
const opts=(token)=>({'Content-Type':'application/json',apikey:config.key,...token?{Authorization:'Bearer '+token}:{}})
async function token(grant,data){
 const res=await fetch(base+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:opts(),body:JSON.stringify(data)})
 if(!res.ok)throw Error(grant==='password'?'Sign-in failed. Check your Chrono-Deck email and password.':'Your session expired. Sign in again.')
 const s=await res.json()
 if(!s.user?.id||!s.access_token)throw Error('Sign in again.')
 s.expires_at ||= Math.floor(Date.now()/1000)+s.expires_in
 return s
}
export async function login(email,password){
 const s=await token('password',{email:email.trim(),password})
 leaveDevice()
 setSession(s)
}
async function current(owner){
 const run=async()=>{
  let s=session()
  if(!s?.access_token||owner!==s.user?.id)throw Error('This account changed. Reopen Foundations.')
  if(s.expires_at*1000<Date.now()+60000){
   const next=await token('refresh_token',{refresh_token:s.refresh_token})
   if(session()?.user?.id!==owner||next.user?.id!==owner)throw Error('Sign in again.')
   setSession(next)
   s=next
  }
  return s
 }
 return navigator.locks?navigator.locks.request('chrono-foundations-login',run):run()
}
export async function logout(){
 if(deviceMode()){leaveDevice();return}
 const s=session()
 if(s?.access_token)await fetch(base+'/auth/v1/logout?scope=local',{method:'POST',headers:opts(s.access_token)}).catch(()=>{})
 setSession(null)
}
export function loadDevice(){return JSON.parse(localStorage.getItem(localKey)||'null')}
export async function load(owner){
 if(owner==='device')return loadDevice()
 const s=await current(owner)
 const res=await fetch(table+'?select=state,archive,version&user_id=eq.'+encodeURIComponent(owner),{headers:opts(s.access_token),cache:'no-store'})
 if(!res.ok)throw Error('Cloud records are unavailable. Check your connection or sign in again.')
 return (await res.json())[0]||null
}
export async function persist(owner,version,state,archive){
 const next=version+1
 const conflict='Newer work saved elsewhere'
 if(owner==='device'){
  const write=()=>{
   if((loadDevice()?.version||0)!==version)throw Error(conflict)
   localStorage.setItem(localKey,JSON.stringify({version:next,state,archive}))
   return next
  }
  return navigator.locks?navigator.locks.request(localKey,write):write()
 }
 const session=await current(owner)
 const body=JSON.stringify(version?{state,version:next}:{state,version:next,user_id:owner,archive})
 const res=await fetch(table+(version?'?user_id=eq.'+encodeURIComponent(owner)+'&version=eq.'+version+'&select=version':'?select=version'),{
  method:version?'PATCH':'POST',headers:{...opts(session.access_token),Prefer:'return=representation'},body,
  keepalive:body.length<15000
 })
 if(res.status===409)throw Error(conflict)
 if(!res.ok)throw Error(res.status===401?'Sign in again in another tab':'Cloud save failed')
 if((await res.json())[0]?.version!==next)throw Error(conflict)
 return next
}
