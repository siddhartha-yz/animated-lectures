'use strict'
const S=require('./b-pen.cjs'),evt=require('./b-data.cjs'),prev=require('./a-tail.cjs')
const {W,E,scope,local,mark,c,K,smooth,ink,disk,ring,mix,line,swipe,put,write,win,box,label,trace,stroke,poly,fill,A,G,B,L,Y,O,T,R}=S
const POS=Array.from({length:64},(_,i)=>'ABCDEFGH'[i>>3]+(i%8+1))
const shot=POS.map(id=>evt.events.find(e=>e.id===id))
const hover=[
 [839.68,'A1'],[840.96,'A2'],[842.32,'B5'],[855.21,'B6'],[857.41,'B7'],[859.52,'B8'],
 [861.02,''],[862.54,'A6'],[863.72,'A3'],[864.74,'B5'],[866.65,''],[955.54,'A1'],[966.32,''],
 [1032.74,'B5'],[1044.93,'']
]
function hull(x,y,d){
 local(x,y,d,()=>{
  fill('M-55 -8 C-74 -7 -66 19 -36 19 H35 Q59 18 62 -6 L58 -10 H-55Z',Y)
  ink('M-57 -8 H54 M-11 -8 V-26 H8 L21 -8 M-2 -26 V-40 H10',W,5)
  fill('M-60 3 L-78 -7 V13Z',Y)
  for(let i=-1;i<=1;i++)disk(i*18,5,4,'#062A44')
  ink('M-78 27 q32 -4 57 1 T81 28',A,3.5)
 })
}
function sea(t,x=459,y=423,s=1){
 const last=evt.last(t),h=hover.findLast(e=>t>=e[0])?.[1]
 const num=E(t,1085.56,1088.38)-E(t,1116.48,1120.33)
 const pointed=E(t,1091.46,1093.18)*(1-E(t,1108.63,1112.93))
 const all=E(t,1110.65,1113.25)*(1-E(t,1116.4,1119.45))
 let current=t<1093.5?1:t<1094.34?0:t<1094.96?1:t<1095.52?2:t<1099.41?3:3+Math.floor(28*smooth(t,1099.41,1102.63))
 const inc=84*s
 for(let i=0;i<8;i++){
  const w=inc*(i-3.5)
  scope(1-num,()=>{
    put('g'+'ABCDEFGH'[i],x-inc*4.54,y+w,41*s,t,814.2+i*.121,814.84+i*.121)
    put('d'+(i+1),x+w,y-inc*4.53,44*s,t,814.09+i*.122,814.73+i*.122)
  })
 }
 for(let j=0;j<64;j++){
  const id=POS[j],cx=x+((j%8)-3.5)*inc,cy=y+((j>>3)-3.5)*inc
  const e=shot[j],done=e&&t>=e.at
  const show=E(t,807.34+(j%8+(j>>3))*.33,808.62+(j%8+(j>>3))*.33)
  if(show<.001)continue
  const only=done?e.hit?'#FF555E':'#42DEA0':'#134583'
  const border=done?e.hit?'#FFCDC0':'#5DF4BE':'#208DCA'
  const a=(inc-8*s)*show
  box(cx-a/2,cy-a/2,a,a,only,show,7*s)
  if(show>.97){
   c.beginPath();c.roundRect(cx-a/2,cy-a/2,a,a,7*s);stroke(border,2.4*s,E(show,.97,1))
  }
  if(done){
    const v=E(t,e.at,e.at+.31)
    if(!e.hit){
      local(cx,cy,s,()=>ink('M-11 -11 L11 11 M11 -11 L-11 11','#054C47',5,v,1-num))
    }else if(v)hull(cx,cy,.37*s*v)
  }
  if(num)scope(num,()=>{
    // Contrast against the cleared half of the board.
    if(done)box(cx-28*s,cy-25*s,56*s,50*s,'#073B4D',1,9*s)
    put('d'+j,cx,cy,38*s,t,1085.47+j*.026,1086.08+j*.026)
  })
  const lit=h===id?1:(last?.id===id?1-E(t,last.at+.1,last.at+.48):0)
  const strength=Math.max(lit,current===j?pointed:0)
  if(strength){
   c.beginPath();c.roundRect(cx-a/2,cy-a/2,a,a,6*s)
   stroke(Y,6*s,strength)
  }
 }
 if(all){
  c.beginPath();c.roundRect(x-4*inc-3,y-4*inc-3,8*inc+6,4*inc+4,11)
  stroke(Y,5*s,all)
 }
 if(t>=830.25){
  const take=1-E(t,1084.53,1086.38)+E(t,1118.34,1121.23)
  scope(take*(1-win(t,917.56,944.03,1.53)),()=>{
    label('Unhit squares',x-37*s,y+396*s,46*s,W,E(t,830.25,831.62))
    put('d'+(last?.left??64),x+154*s,y+396*s,57*s,t,830.47,831.57)
  })
 }
}
function draw(t){
 if(t<809.65)local(0,262*E(t,804.82,809.15),1,()=>prev.tail(802,1-E(t,807.10,809.61)))
 const move=E(t,823.31,831.44),end=E(t,1146.42,1149.15)
 const k=E(t,1176.42,1182.82)
 const x=960-501*move-94*end,y=460-37*move-193*end
 const compare=win(t,917.25,943.89,2.24)
 if(t>=807.31)sea(t,x-7*k,y+215*k-59*compare,.9+.1*move-.512*end+.235*k-.164*compare)
 // Three equal outcomes in weighing, two in Sixty-three, then a single square against the other 63.
 if(compare){
   function bars(n,a,b,dist){
    const fade=win(t,a,b,.68)
    if(!fade)return
    for(let i=0;i<n;i++){
     const l=dist?i/64:i/n,r=dist&&i===0?1/64:(i+1)/n
     const h=a+i*.575
     const width=(r-l)*(641-4*(n-1)),x0=x-321+(641-4*(n-1))*l+4*i,col=dist?[R,G][i]:[Y,L,A][i]
     box(x0,690,width*E(t,h,h+.74),22,col,fade,2)
     if(dist){
      const center=i?x+24:x0+3
      scope(fade,()=>S.frac(t,center,785,55,i?'d63':'d1','d64',h+.25,h+1.39))
     }else put(n===2?'half':'third',x0+width*.5,785,65,t,h+.38,h+1.11,fade)
    }
   }
   bars(3,920.29,925.82,false)
   bars(2,927.87,934.03,false)
   bars(2,934.04,942.43,true)
 }
 if(t>=815&&t<=827.51)scope(win(t,815.11,827.45,1.43),()=>hull(1597,461,1.83))
}
async function init(){await prev.init();await S.init()}
module.exports={init,draw,sea}
