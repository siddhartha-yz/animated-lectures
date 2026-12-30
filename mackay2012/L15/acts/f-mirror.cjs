'use strict'
// The p.120 photograph shows a gold-coloured cellular blank with a
// central opening and the rails of a platform. Build the projected
// hexagons directly in the plane of the mirror.
const {c,E,ramp,mix,scope,local,shape,face,ink,stroke,line,curve,rule,rect,box,letters,disk,arrowPath,ring,at,row,hand,C,G,Y,O,W}=require('./ink.cjs')
const N=require('./d-network.cjs')
const facets=[]
for(let i=-21;i<=21;i++)for(let j=-18;j<=18;j++){
 const x=25.5*i,y=Math.sqrt(3)*17*(j+.5*(i%2))
 const d=Math.hypot(x,y)
 if(d>392||d<37)continue
 const v=Array.from({length:6},(_,k)=>[x+17*Math.cos(k*Math.PI/3),y+17*Math.sin(k*Math.PI/3)])
 facets.push([d,x,y,v])
}
function mirror(t,x,y,s,a,b,tilt=.56,rail=false){
 const p=E(t,a,b)
 if(!p)return
 const honey='#E49239',edge='#FFE78F'
 local(x,y,s,()=>{
   shape('M-377 0L-377 38C-356 324 354 324 377 38L377 0Z'.replace('324',String(38+491*tilt)).replace('324',String(38+491*tilt)),'#97452A',O,3.22,E(p,0,.44))
   c.save()
   c.scale(1,tilt)
   c.beginPath();c.arc(0,0,376,.885*Math.PI,.885*Math.PI+2*Math.PI*E(p,0,.47))
   stroke(edge,5.31)
   if(p>.126){
    c.save()
    c.beginPath();c.arc(0,0,374,0,2*Math.PI);c.clip()
    const paint=E(p,.185,.627)
    if(paint>.001)disk(0,0,374,honey,paint)
    const batch=[[],[],[],[],[],[]]
    for(const [d,x,y,path] of facets){
      const progress=E(p,.126+d*.00113,.55+d*.00114)
      if(progress<=.001)continue
      const group=Math.min(5,Math.floor(.5+2.5*(1-x/550-y/940)))
      batch[group].push([x,y,path,progress])
    }
    const cols=['#FFAF4F','#FFBA57','#FFC165','#FFD16E','#FFDC80','#FFE58F']
    for(const [i,list] of batch.entries()){
      if(!list.length)continue
      c.beginPath()
      for(const [x,y,path,u] of list){
        for(let j=0;j<6;j++){
          const [v,w]=path[j];c[j?'lineTo':'moveTo'](mix(x,v,u*.961),mix(y,w,u*.961))
        }
        c.closePath()
      }
      c.fillStyle=cols[i];c.fill()
      stroke('#DA8430',.987)
    }
    c.restore()
   }
   const k=E(p,.23,.58)
   if(k>.001){
    disk(0,0,57*k,'#743921')
    disk(0,8*k,50*k,'#1B1717')
    ring(0,0,57*k,'#CE712A',3.29)
   }
   c.restore()
   if(rail){
    for(let i=0;i<3;i++){
     const y0=106+i*72
     rule(t,-371,y0+51,352,y0-64,b-.41+i*.116,b+1.09+i*.116,'#5E8AA4',11.43)
     rule(t,-371,y0+47,352,y0-68,b-.41+i*.116,b+1.09+i*.116,'#B6E4F5',4.66)
    }
    for(let i=0;i<=2;i++)rule(t,-369+i*357,152-i*55,-369+i*357,316-i*56,b+.37,b+1.74,'#86BDD8',9.48)
   }
 })
}
// A schematic focus cue. An unresolved point is deliberately
// extended and anisotropic; there is no purported star photograph.
function focus(t,x,y,u){
 const k=E(t,4946.16,4949.48)
 if(!k)return
 local(x,y,1,()=>{
  const dx=48*(1-u),dy=32*(1-u)
  c.save();c.beginPath();c.arc(0,0,143,0,2*Math.PI);c.clip()
  for(let j=0;j<16;j++){
   const f=(16-j)/16,r=(111*f+23)*(1-u)+(12+17*f)*u
   const col=j<8?'#71D9FF':j<14?'#C1FAFF':'#FFFFFF'
   const v=.016+.145*(j/16)**1.7
   for(const [a,b] of [[-.73,.85],[1,-.4],[-.49,-.77]]){
     disk(dx*a,dy*b,r,col,k*v)
   }
  }
  c.restore()
  ring(0,0,147,C,3.41,1,k)
 })
}
function telescope(t){
 const shrink=E(t,4943.71,4946.36)
 const change=E(t,4957.41,4964.31)
 const x=979-445*shrink,y=435+20*shrink,s=1.28-.29*shrink
 mirror(t,x,y,s,4934.49,4939.41,.568+.053*change,true)
 letters('Roger Angel',x,y-280*s,63,Y,t,4938.07,4940.06,1-shrink)
 if(shrink>.001){
  arrowPath(t,[[785,207],[921,110],[1084,111],[1209,165]],4945.98,4948.14,W,4.46,17.7)
  focus(t,1452,199,change)
  arrowPath(t,[[1416,357],[1351,387],[1365,397],[1356,441]],4949.03,4950.41,W,4.17,16.41)
  local(1452,630,.972,()=>N.fan(t,{x:0,y:0,s:1,start:4949.87,span:3.39}),Math.PI)
  // The output denotes the adjustment. Keep its sign and size
  // unspecified as in MacKay's account.
  arrowPath(t,[[1387,801],[1117,810],[1032,714],[957,575]],4953.39,4956.94,Y,4.93,19.1)
 }
}
module.exports={mirror,focus,telescope}
