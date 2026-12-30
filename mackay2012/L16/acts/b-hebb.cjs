// The sum, its limits and the superscripts are separate, so the terms go
// down in blackboard order. p.19 adds M below a rule only after N=3.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const rule=require('./b-rule.cjs')
const {pixels,mem,col}=require('./pixels.cjs')
const rms=require('./b-rms.cjs')
async function init(){
 await rule.init()
 await load({hSum:M`\sum`,hSup:['(n)',C],hN:['N',V],hN1:'n=1',h4:['4',V]})
}
function equation(t,x=441,y=373,s=1,a=923.11){
 const d=a-923.11,q=t-d
 // Anchor the equality at exactly the socket in the preceding scene.
 row(q,x-237*s,y,84*s,[['hbW',923.11,925.19],['hbEq',925.36,926.14]],.24)
 mark('hSum',x-28*s,y,89*s,q,946.45,948.45)
 mark('hN1',x-28*s,y+106*s,53*s,q,957.62,958.89)
 mark('hN',x-28*s,y-108*s,55*s,q,959.05,959.88)
 for(let i=0;i<2;i++){
   const p=x+(122+i*172)*s
   at(i?'hbJ':'hbX',p,y,s*87,q,950.48+i*1.43,951.87+i*1.41)
   mark('hSup',p+51*s,y-48*s,s*55,q,953.66+i*1.61,955.32+i*1.62)
 }
}
function n(t){
 const u=1-E(t,976.86,980.61)
 scope(u,()=>{
  fly([[552,120],[495,127],[454,168],[441,219]],E(t,959.86,960.72),V,3.94,17)
  mark('rHash',605,119,55,t,960.71,961.46)
  hand('patterns to learn',934,120,.759,t,961.36,965.82,W,5.78)
  for(let i=0;i<4;i++){
    const a=[966.07,966.88,967.58,970.86][i]
    pixels(mem[i],1380,[144,333,522,758][i],27.9,col[i],{p:ramp(t,a,a+1)})
  }
  row(t,1645,146,65,[['hN',968.32,969.13],['hbEq',969.14,969.58],['r3',969.62,970.27]],.19)
  along(1220,638,1778,633,E(t,970.21,970.87),W,4.32)
  row(t,1645,756,65,[['hN',972.21,973.13],['hbEq',973.15,973.79],['h4',973.91,975.15]],.19)
 })
}
function banana(t){
 const x=503,y=533
 const v=E(t,995.35,998.93)
 const node=(X,col,k,z,b)=>{
   const r=94+6*z
   ring(X,y,r,col,5.9,k,k)
   disk(X,y,r*.976,col,k*(.12+.772*z))
 }
 const lc=rgb(C,Y,E(t,1000.27,1003.69)),rc=rgb(T,'#FF9F61',E(t,1007.66,1011.69))
 const sync=win(t,996.02,998.33,.97)+pulse(t,1013.71,2.75)+pulse(t,1017.14,2.67)
 const zl=sync+win(t,1003.24,1006.82,.81)+win(t,1026.73,1034.47,1.5)
 const zr=sync+win(t,1010.06,1012.78,.62)+win(t,1029.33,1034.47,1.51)
 const strengthen=E(t,1020.19,1023.96)
 const h=win(t,1027.83,1031.49,1.01)
 node(x,lc,E(t,989.47,990.52),zl)
 node(1920-x,rc,E(t,991.63,992.42),zr)
 // Directed exactly as on the board, from yellow to banana. Co-activity
 // strengthens the entire connection rather than sending particles over it.
 const path=[[x+81,y-57],[799,355],[1124,350],[1920-x-86,y-55]]
 fly(path,E(t,990.41,991.85),rgb(W,Y,h),4.24+v*2.36+6*strengthen,19+4*v+9*strengthen)
 letters('yellow',x,720,78,lc,t,1000.15,1004.39)
 letters('banana',1920-x,720,78,rc,t,1007.76,1011.64)
 const recall=win(t,1034.31,1051.03,1.76)
 scope(recall,()=>slant(1920-x,782,307,t,1034.58,1035.65,rc,1,4))
}
const peach='#FF9F82'
// Schematic lip aperture without a face. This is a visualisation of the
// lecturer's words, not a recording or soundtrack of a McGurk stimulus.
function aperture(x,y,open,teeth,u,col){
 if(u<.001)return
 const h=44*open,r=93+6*open
 local(x,y,1,()=>{
   const l=-r
   ink('M '+l+' 0 Q -38 '+(-29-h)+' -14 '+(-24-h)+
       ' Q 0 '+(-18-h)+' 14 '+(-24-h)+' Q 38 '+(-29-h)+' '+r+' 0',col,5,u)
   ink('M '+l+' 0 Q 0 '+(50+h*2.35)+' '+r+' 0',col,5,clamp(1.85*u-.85))
   ink('M '+l+' 0 Q 0 '+(-1.47*h)+' '+r+' 0',col,4.55,u)
   if(h>1)ink('M '+l+' 0 Q 0 '+(1.89*h)+' '+r+' 0',col,4.39,u)
   if(teeth>.008)ink('M-53 -9 V 3 Q 0 12 53 3 V-9',W,5,u,teeth)
 })
}
const first=[
 ['ba',1065.589,1065.745,1066.12],
 ['pa',1066.134,1066.266,1066.542],
 ['da',1066.55,1066.587,1066.86],
 ['fa',1066.877,1067.024,1067.296]]
const second=[
 ['pa',1093.521,1093.645,1093.97],
 ['ba',1093.98,1094.066,1094.451],
 ['fa',1094.461,1094.639,1094.963]]
function talk(t,other){
 const a=other?1093.49:1065.58,ph=other?second:first
 const hide=win(t,1078.39,1082.55,.78)
 const sw=win(t,1072.47,1092.31,2.79)
 const offset=-sw*153
 const y=273
 const w=1222,h=653,xx=549
 const amp=rms[+other]
 const qi=clamp((t-a)/(.008*amp.length))
 const alpha=other?1:1-E(t,1091.98,1093.36)
 const sec=other?E(t,1092.91,1093.62):1
 const dim=win(t,1084.76,1091.97,1.44)+win(t,1095.41,1103.28,1.91)
 const x=k=>xx+(k-a)/(.008*amp.length)*w
 scope(alpha,()=>{
   scope((1-hide)*sec,()=>{
    for(let i=0;i<ph.length;i++){
      const [txt,l,g,r]=ph[i],q=E(t,other?l-.5:1060+i*.977,other?l:1061.5+i*.977)
      const u=win(t,g-.014,r,.0803)
      const fric=txt==='fa'?1:0,part=txt==='da'?.374:.028+fric*.27
      const k=win(t,l-.072,r+.027,.093)
      const cx=x((l+r)*.5)+offset
      const col=rgb(peach,Y,k)
      const op=mix(part,1,u)
      aperture(cx,y,op,fric*(1-u)*k,q,col)
      letters(txt,cx,y+118,75,col,t,l,g+.155,1-sw)
    }
   })
   const gain=1-.53*dim
   scope(gain,()=>{
     along(xx,h,xx+w,h,E(t,1065.11,1067.29),C,2.93,.94)
     for(let j=0;j<Math.floor(amp.length*qi);j++){
       const y=amp[j]*.99,x=xx+j*w/amp.length
       line(x,h-y,x,h+y,C,3.95)
     }
   })
 })
}
function illusion(t){
 const alpha=1-E(t,1102.19,1104.62)
 scope(alpha,()=>{
  const v=E(t,1056.9,1060.7)
  letters('McGurk effect',960-667*v,552-106*v,66-10*v,Y,t,1054.26,1056.88)
  const hide=win(t,1078.39,1082.55,.78)
  letters('video',293,273,59,peach,t,1059.24,1061.07,1-hide)
  letters('audio',293,653,59,C,t,1067.97,1069.63)
  if(t<1093.4)talk(t,false)
  if(t>=1092.8)talk(t,true)
 })
}
function draw(t){
 if(t<940.02)return rule.draw(t)
 if(t<946.45)rule.count(t)
 const reveal=E(t,978.63,984.41)
 if(t>=946.45&&t<1054.71){
   scope(1-E(t,1050.63,1054.71),()=>equation(t,441+471*reveal,373-191*reveal,1-.078*reveal))
 }
 if(t>=944&&t<980.66)n(t)
 letters('Hebb rule',442,666,64,Y,t,942.11,945.05,1-E(t,982,986.86))
 letters('Donald Hebb',1434,665,66,W,t,983.34,986.19,1-E(t,986.62,989.05))
 if(t>=989.12&&t<1055.77)scope(1-E(t,1053.11,1055.77),()=>banana(t))
 if(t>=1054.4)illusion(t)
}
module.exports={init,draw,equation,illusion}
