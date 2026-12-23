import {useEffect,useRef} from 'react'
export default function Mountains(){
 const ref=useRef()
 useEffect(()=>{
 const c=ref.current.getContext('2d'),w=1440,h=340
 c.scale(2,2)
 let s=9189
 const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
 const poly=(pts,color)=>{c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fillStyle=color;c.fill()}
 const line=(pts,color,t=1)=>{c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.lineWidth=t;c.strokeStyle=color;c.stroke()}
 let sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#dce9df');sky.addColorStop(.6,'#f4f1d8');sky.addColorStop(1,'#d4e2cd');c.fillStyle=sky;c.fillRect(0,0,w,h)
 c.fillStyle='#edc582';c.beginPath();c.arc(1105,106,61,0,7);c.fill()
 function rough(a,b,r){if(b[0]-a[0]<2)return [a];let m=[(a[0]+b[0])/2,(a[1]+b[1])/2+(rand()-.5)*r];return [...rough(a,m,r*.61),...rough(m,b,r*.61)]}
 function ridge(nodes,color,amount=1){
 let points=[]
 for(let i=1;i<nodes.length;i++)points.push(...rough(nodes[i-1],nodes[i],(nodes[i][0]-nodes[i-1][0])*.28*amount))
 poly([...points,[w,400],[0,400]],color);return points
 }
 for(let i=0;i<95;i++){
 let x=rand()*w,y=45+rand()*151,l=rand()*220
 poly([...rough([x,y],[x+l*.6,y-3],6),[x+l,y+1],[x+20,y+2]],'#fffdeb42')
 }
 ridge([[0,260],[550,160],[670,197],[831,103],[972,158],[1028,142],[1124,184],[1284,71],[1390,120],[1450,68]],'#c6d8ca')
 let peaks=[[0,200],[478,130],[604,192],[766,128],[828,143],[930,54],[963,96],[989,88],[1070,160],[1184,197],[1280,161],[1390,111],[1450,131]]
 let p=ridge(peaks,'#97b8aa',1.4)
 for(let i=1;i<p.length;i++){
 let [x,y]=p[i],k=(930-x)*.65-80
 if(x<800||x>1085)continue
 let l=12+rand()*65
 poly([[x,y],p[i-1],[x+k*.23-5,y+l*.38],[x+k*.68-23,y+l],[x+k*.25,y+l*.34]],'#ecf0d7a6')
 }
 poly([...rough([930,55],[964,97],9),[990,89],[1076,167],[1200,220],[872,230],...rough([872,228],[930,55],21)],'#719b9090')
 for(let i=0;i<90;i++){
 let x=930+rand()*83;let y=61+(x-930)*1.1+rand()*18
 line([[x,y],[x+4,y+9],[x+rand()*55,y+rand()*62+30]],'#457e711f',rand()*5)
 }
 function fog(y,a){let g=c.createLinearGradient(0,y-85,0,y+56);g.addColorStop(0,'#eff1d900');g.addColorStop(.65,'rgba(244,244,221,'+a+')');g.addColorStop(1,'#f5f4df00');c.fillStyle=g;c.fillRect(0,y-85,w,145)}
 fog(198,.7)
 ridge([[0,160],[510,128],[665,198],[755,169],[920,222],[1066,195],[1230,146],[1368,63],[1450,74]],'#7fa69b')
 fog(224,.63)
 function tree(x,y,t,col){
 let b=t*(.12+rand()*.11)
 line([[x,y],[x,y-t]],col,Math.max(.6,t*.014))
 for(let j=.04;j<.96;j+=.034+rand()*.041){
 let a=y-t+j*t
 for(let d of [-1,1]){
 let l=b*d*(.14+j*.86)*(.45+rand()*.67)
 poly([[x,a-t*.09],[x+l*.4,a-t*.02],[x+l*.37,a-t*.045],[x+l*.74,a+t*.024],[x+l*.71,a],[x+l,a+t*.054],[x+l*.45,a+t*.049],[x+l*.55,a+t*.07],[x,a+t*.065]],col)
 }}}
 function forest(nodes,col,t){let points=ridge(nodes,col,.57);for(let [x,y] of points)tree(x,y+3,t*(.2+rand()),col)}
 forest([[0,247],[450,212],[605,180],[756,218],[947,273],[1167,236],[1378,143],[1450,142]],'#689489',12)
 fog(266,.58)
 forest([[0,190],[456,196],[722,265],[850,297],[960,307],[1122,255],[1289,218],[1450,110]],'#42796e',22)
 fog(311,.53)
 forest([[0,310],[590,232],[778,281],[950,348],[1140,318],[1280,272],[1450,229]],'#2c6259',36)
 forest([[0,340],[686,297],[851,370],[1090,368],[1295,308],[1450,246]],'#194a42',47)
 for(let [x,y,t] of [[1280,340,129],[1318,342,93],[1370,339,182],[1424,318,224],[1215,379,118],[1161,377,73],[716,374,101],[739,362,78],[635,355,153]])tree(x,y,t,'#16463e')
 for(let [x,y,l] of [[728,88,11],[768,67,9],[803,87,8],[836,51,6],[692,60,6]]){
 c.beginPath();c.moveTo(x-l,y-4);c.quadraticCurveTo(x-4,y-5,x,y);c.quadraticCurveTo(x+3,y-7,x+l,y-7);c.strokeStyle='#335a4d';c.lineWidth=l*.17;c.stroke()}
 let fade=c.createLinearGradient(0,0,900,0);fade.addColorStop(0,'#e5efe5');fade.addColorStop(.36,'#e5efe5');fade.addColorStop(.56,'#e5efe5ec');fade.addColorStop(.8,'#e5efe550');fade.addColorStop(1,'#e5efe500');c.fillStyle=fade;c.fillRect(0,0,w,h)
 const data=c.getImageData(0,0,w*2,h*2)
 for(let i=0;i<data.data.length;i+=4){let a=(rand()-.5)*19; for(let j=0;j<3;j++)data.data[i+j]+=a}
 c.putImageData(data,0,0)
 },[])
 return <canvas aria-hidden="true" ref={ref} width="2880" height="680"/>
}
