// The chalk in p.31 has P* at the integral, despite the first spoken "P".
const {W,K,V,C,Y,G,R,T,M,scope,load,E,ramp,win,clamp,mark,at,layout,row,paint,move,geom,
       mix,letters,hand,slant,along,line,ink,fly,underline,disk,c}=require('./ink.cjs')
const {estimator}=require('./c-weight.cjs')
async function init(){
 await load({
  yInt:M`\int`,yDx:M`\mathrm{d}x`,yEq:'=',
  yPS:[M`P^*(x)`,R],yQS:[M`Q(x)`,G],yPhi:[M`\phi(x)`,C],
  wPs:[M`P^*(x^{(r)})`,R],wQx:[M`Q(x^{(r)})`,G],wPhi:[M`\phi(x^{(r)})`,C]
 })
}
function part(t,x,y,s,sample){
 const width=(sample?4.42:3.22)*s
 const l=x-width*.5,r=x+width*.5,top=y-.94*s,bot=y+.93*s
 const a=sample?2301.38:2274.16
 const p=sample?'wPs':'yPS',q=sample?'wQx':'yQS',phi=sample?'wPhi':'yPhi'
 const b=sample?2306.01:2275.82,d=sample?2309.22:2278.32
 at(p,x,top,s,t,a,b)
 along(l,y,r,y,E(t,b-.15,b+.73),W,3.8)
 at(q,x,bot,s,t,b+.39,d)
 const right=r+s*(.26+geom[phi].w)
 at(phi,r+s*.26+geom[phi].w*.5*s,y,s,t,d+.15,sample?2312.81:2283.01)
 return {x,y,s,l,r,top,bot,right}
}
function cancel(t,q,a,b){
 const x=q.x,y=q.y,s=q.size??q.s
 const u=E(t,a,b)
 along(x-s*1.38,y+.72*s,x+s*1.32,y-.76*s,u,K,9)
 along(x-s*1.38,y+.72*s,x+s*1.32,y-.76*s,u,Y,4.7)
}
function draw(t){
 const y=564,s=59
 const x=1053
 at('yInt',x-177,y,s*1.36,t,2270.67,2273.55)
 const top=part(t,x,y,s,false)
 const p=layout(top.right+23,y,s,[['yQS',2283.23,2287.07],['yDx',2287.24,2290.37]],.27,0)
 paint(t,p)
 const a=top.l,b=top.right,h=436,xm=(a+b)/2
 ink('M '+a+' '+(h+13)+' C '+(a+34)+' '+(h-36)+' '+(xm-65)+' '+(h+36)+' '+xm+' '+h+
    ' C '+(xm+64)+' '+(h-33)+' '+(b-54)+' '+(h-35)+' '+b+' '+(h-5),Y,3.9,ramp(t,2290.67,2292.61))
 letters('expected value of',408,421,53,W,t,2294.64,2299.12)
 const sample=part(t,254,y,s,true)
 at('yEq',760,y,s,t,2312.67,2313.71)
 slant(1084,199,417,t,2299.53,2301.33,V,1-E(t,2302.14,2303.63))
 cancel(t,{x:top.x,y:top.bot,s},2317.45,2318.43)
 cancel(t,p[0],2318.43,2319.54)
 // Write the second line in place, bringing the surviving factors down in order.
 const end=layout(737,y+210,s,[['yEq',2319.53,2320.41],['yInt',2320.07,2321.35],
   ['yDx',2321.02,2322.98],['yPS',2323.16,2325.92],['yPhi',2326.23,2327.91]],.32,0)
 paint(t,end)
 const below=win(t,2327.74,2333.13,.71)
 slant((end[1].l+end[4].r)/2,862,end[4].r-end[1].l,t,2327.74,2330.02,V,below)
}
function end(t){estimator(t,1035,219,52);draw(t)}
module.exports={init,draw,end}
