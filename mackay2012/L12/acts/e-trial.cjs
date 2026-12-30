// pp.50–55 and lecture.mp4, including the second run missing from the PDF.
// Purple is the current point, amber is only a proposal, cyan marks a recorded sample.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
       ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,underline,rgb,ring}=require('./ink.cjs')
const {O,clause}=require('./e-location.cjs')
const {P,Q,box,axis,trace}=require('./density.cjs')
const chart=require('./c-chart.cjs')
const {ratio,generate,qSlots,chalkStates,trajectory,limit}=require('./e-rule.cjs')
const {five,more}=require('./e-marks.cjs')
const TAU=Math.PI*2
async function init(){
 const atoms={
    etZero:[M`x^{(0)}`,V],etOne:[M`x^{(1)}`,V],etTwo:[M`x^{(2)}`,V],etThree:[M`x^{(3)}`,V],
    etFour:[M`x^{(4)}`,V],etFive:[M`x^{(5)}`,V],eAbout:M`\simeq`,
    eFifty:[M`50\%`,Y],eHalf:[M`\frac{1}{2}`,Y],eQuestion:[M`?`,W]
 }
 for(let i=0;i<=25;i++)atoms['en'+i]=String(i)
 await load(atoms)
}
const et=['etZero','etOne','etTwo','etThree','etFour','etFive']
function legend(t,m,j,green){
 const x=m.X(3.6),y=m.Y(2.9)
 const font=44+6*E(m.width,960,1440)
 mark('pLab',x,y,font,t,3846.61,3848.73)
 const xx=m.x-99
 const last=j>0?(t<3998.34?five[j-1][2]:more[j-1][0]):3846.01
 const f=j>0&&t>=3998.34?.012:.184
 mark('en'+j,xx,77,47,t,last,last+f)
 letters(j===1?'sample':'samples',m.x+29,77,44,W,t,3846.52,3848.26)
 const q=layout(x,y+89,font,[['qS',3849.11,3850.11],['eLt',3850.14,3850.45,1,.01],
  ['eu',3850.44,3850.93],['esc',3850.94,3851.22],['eT',3851.19,3851.87,1,.16],['eRt',3851.84,3852.09]],.04)
 scope(green,()=>paint(t,q))
}
function sight(m,x,v,p,col,t,initial=0,sz=10){
 if(p<=.001)return
 along(m.X(x),m.Y(.03),m.X(x),m.Y(3),p,col,3.67)
 const h=E(p,.5,1)*E(t,initial,initial+.47)
 scope(h,()=>{
   disk(m.X(x),m.Y(v),sz,K)
   ring(m.X(x),m.Y(v),sz,Y,3.91)
 })
}
function slow(t,m){
 const j=five.filter(a=>t>=a[2]).length
 const x=j>0?five[j-1][3]:0,ends=j<five.length
 const [on,draw,done,v]=five[Math.min(j,4)]
 const h=E(t,3849.34,3851.04)
 const end=1-E(t,3997.41,3998.34)
 // Entry and exit of the two reciprocal proposal densities.
 const reverse=win(t,3901.54,3909.87,1.61)
 const u=ends?ramp(t,on,j===0?3851.57:Math.min(draw-.03,on+.92)):0
 const p=ends?E(t,draw,Math.min(done-.08,draw+.58)):0
 const close=ends?1-E(t,done-.23,done):0
 const q=v=>Q(v-x,1.5)
 trace(m,q,G,u,6.39,close)
 legend(t,m,j,(j===0?h:E(u,0,.47))*close*end)
 if(reverse>.001){
   c.save();c.setLineDash([14,13])
   trace(m,r=>Q(r-v,1.5),G,1,5.73,reverse)
   c.restore()
 }
 if(j===0){
   const width=win(t,3898.12,3911.65,1.66)
   const y=m.Y(q(v))
   const a=m.X(v),b=m.X(x)
   const reverseCenter=E(t,3901.33,3905.78)
   scope(width,()=>{
     disk(a,y,9.1,G,E(t,3898.11,3900.19))
     c.save();c.setLineDash([10,9])
     along(a,y,b,y,reverseCenter,W,3.45)
     c.restore()
     disk(b,y,9.1,G,E(t,3904.19,3905.97))
   })
 }
 for(let i=0;i<j;i++)chart.asterisk(m.X(five[i][3]),m.y+31,10.2,C,E(t,five[i][2],five[i][2]+.34),3.26)
 if(ends)sight(m,v,P(v),p*close,O,t,j===0?3879.43:draw+.26,j===2?7.58:10.65)
 const point=j===0?E(t,3851.53,3853.1):1
 let current=x
 if(j>0&&t<five[j-1][2]+.45){
   const prev=j>1?five[j-2][3]:0
   current=mix(prev,x,E(t,five[j-1][2],five[j-1][2]+.45))
 }
 sight(m,current,P(current),point,V,t,3851.5,j===2?7.57:10.65)
 if(j===0){
   const open=1-E(t,3864.27,3866.38)
   mark(et[0],m.X(0)+91,m.Y(2.49),57,t,3858.49,3860.45,open)
   const emphasis=win(t,3866.84,3872.35,1.22)
   const ref=E(t,3866.86,3868.51)
   scope(emphasis,()=>trace(m,q,G,ref,8.24))
   mark('eu',m.X(v)+47,m.Y(2.72),58,t,3874.31,3876.16,1-E(t,3878.15,3879.66))
   const y0=m.Y(P(x)),y1=m.Y(P(v))
   scope(win(t,3881.71,3889.51,1.38)+win(t,3915.73,3920.73,1.29),()=>{
     const t0=t<3900?3881.71:3915.73
     c.save();c.setLineDash([11,12])
     along(m.X(v)-12,y1,m.X(-5),y1,E(t,t0,t0+1.51),O,3.2)
     along(m.X(x)-12,y0,m.X(-5),y0,E(t,t0+1.65,t0+3.61),V,3.2)
     c.restore()
   })
 }
}
function toss(t,start,land,last,turns){
 const p=ramp(t,start,land),rotation=turns*TAU*(p-1)
 const u=Math.cos(rotation),v=Math.sin(rotation)
 const size=68,x=1497+108*p,y=738-4*131*p*(1-p)
 const thick=12*Math.abs(v),depth=Math.max(.012,Math.abs(u))
 scope(win(t,start-.72,last,.69),()=>{
   c.save();c.translate(x,y);c.rotate(-.08*(1-p))
   // Orthographic cylinder. The rim keeps a finite thickness edge-on.
   for(let j=0;j<9;j++){
      c.beginPath();c.ellipse(0,thick*(.5-j/8),size,size*depth,0,0,TAU)
      c.fillStyle=j===8?(u>0?'#F9BF39':'#CB8136'):'#B76122'
      c.fill()
   }
   c.translate(0,-thick*.5);c.scale(1,depth)
   ring(0,0,size-6,'#6C4427',2.88)
   if(u>0)letters('heads',0,0,37,'#36261F',t,start,start+.55)
   c.restore()
 })
}
function commentary(t){
 const g=E(t,3871.31,3875.37),h=1-E(t,3987.48,3989.73)
 scope(g*h,()=>{
   const gen=1-E(t,3879.14,3880.82)
   scope(gen,()=>{
     mark('eOne',1258,385,54,t,3875.38,3876.08)
     generate(3542.26+10.9*ramp(t,3875.92,3878.76),1340,379,63)
   })
   if(t<3879.4)return
   const cancel=E(t,3909.32,3910.69),shrink=E(t,3910.57,3912.34)
   const y=336-86*E(t,3928.71,3930.88)
   scope(E(t,3879.76,3881.43),()=>{
      // Same ratio as before. The red pair keep their actual glyphs as Q cancels.
      const x=1570-4*shrink,s=55+9*shrink
      const r=ratio(t,x,y,s,{cancel,shrink})
      for(const [slot,a,b] of [[r.a,3883.56,3885.74],[r.b,3885.91,3888.08]]){
         slant(slot.x,slot.y+.7*s,slot.w,t,a,b,R,1-E(t,3888.41,3889.74))
      }
      if(t>=3888.43&&t<3909.55){
        for(let [i,p] of [r.base,r.top].entries()){
          const k=win(t,3888.43+i*.55,3897.38,1.24)+win(t,3898.21+i*3.6,3902.2+i*4.6,1.33)
          slant(p[2].x+.36*s,p[2].y+.71*s,s*4.23,t,3888.53+i*.73,3890.27+i*.69,G,k)
        }
      }
   })
   for(const [j,a,b] of [[0,3912.77,3927.66],[2,3961.46,3965.11]]){
      scope(win(t,a,b,.77),()=>{
        row(t,1499,y+202,65,[['ea',a,a+.57],['eg1',a+.57,a+1.27],['eGt',a+1.26,a+1.96]],.29)
        letters('accept',1499,y+315,55,C,t,j?3962.08:3919.43,j?3963.23:3921.19)
      })
   }
   for(const [j,a,b] of [[1,3924.24,3929.37],[2,3953.97,3958.97]]){
      const OX=1498
      scope(win(t,a,b,.79),()=>{
         if(j===1)row(t,OX,y+423,60,[[et[1],a+.31,a+1.18],['eEq',a+1.09,a+1.59],['eu',a+1.48,a+2.15]],.29)
         else row(t,OX,y+262,64,[['eR',a+.11,a+.73],['eLt',a+.68,a+1.02],['eu',a+1.02,a+1.41],['esc',a+1.36,a+1.74],[et[2],a+1.69,a+2.67,1,.16],['eRt',a+2.61,a+2.94]],.05)
      })
   }
   scope(win(t,3936.94,3948.48,1.12),()=>{
      row(t,1498,412,60,[['ea',3937.25,3938.23],['dLt',3938.19,3938.88],['eGt',3938.84,3939.69]],.26)
   })
   if(t>=3943.75&&t<3954.26){
      toss(t,3944.47,3948.81,3954.26,4.5)
      letters('accept',1377,736,49,C,t,3951.71,3952.85,1-E(t,3953.69,3954.61))
   }
   scope(win(t,3970.54,3983.32,1.27),()=>{
      row(t,1498,430,60,[['ea',3970.61,3971.24],['eAbout',3971.2,3971.84],['eHalf',3971.87,3973.52],['eEq',3973.52,3974.2],['eFifty',3974.16,3975.27]],.26)
   })
   if(t>=3977.23&&t<3983.37){
      toss(t,3977.95,3980.47,3983.36,3.5)
      letters('accept',1377,736,49,C,t,3981.61,3982.32,1-E(t,3982.63,3983.38))
   }
 })
}
function fast(t,m){
 const j=more.filter(d=>t>=d[0]).length,x=j?more[j-1][1]:0
 const prev=j>=2?more[j-2][1]:0
 const p=j?E(t,more[j-1][0],more[j-1][0]+.044):1
 const cur=mix(prev,x,p),green=win(t,3998.33,4000.77,.09)
 trace(m,r=>Q(r-cur,1.5),G,1,6.4,green)
 legend(t,m,j,green)
 sight(m,cur,P(cur),1,V,t,0)
 if(j<25&&more[j][2]!==null){
    const [end,d,newX]=more[j]
    const a=j?more[j-1][0]:3998.34
    const u=win(t,a,end,Math.min((end-a)/2.2,.021))
    along(m.X(newX),m.Y(.03),m.X(newX),m.Y(3),1,O,2.9,u)
    disk(m.X(newX),m.Y(P(newX)),6.8,O,u)
 }
 let stack=0
 const expand=win(t,4001.61,4008.31,1.88)
 for(let i=0;i<j;i++){
   const [time,x]=more[i],stay=i>0&&more[i-1][1]===x
   stack=stay?stack+1:0
   const y=m.y+93-17.35*stack
   const p=E(t,time,time+.06)
   const emphasize=(stay?expand:0)+win(t,4007.61,4011.41,1.11)*(stay?1:0)
   chart.asterisk(m.X(x),y,8.68,rgb(C,Y,emphasize),p,3.07)
 }
}
// An alternative view of exactly the same run. The horizontal coordinates are
// retained, including the near-coincident proposals that cannot be disambiguated
// in the lower star plot alone. Vertical segments mark repeated states.
const temporal=[[0,0],...more.map(([t,x],i)=>[4013.26+.336*i,x])]
function repeated(t,m){
 const emphasis=win(t,4006.09,4011.86,1.25)+win(t,4021.38,4027.89,1.16)
 const sparse=win(t,4011.57,4016.41,1.17)
 if(emphasis>.001||sparse>.001){
   for(let i of [6,11,0,23]){
     const x=more[i][1],high=i===6||i===11
     const u=high?emphasis:sparse
     const y=m.Y(P(x))
     along(m.X(x),m.y-6,m.X(x),y,u,C,3.19,u)
     disk(m.X(x),y,8.77,C,E(u,.81,1))
   }
 }
 if(t<4011.01)return
 const when=1-E(t,4030.76,4033.05),late=win(t,4073.62,4090.18,1.85)
 scope(when+late,()=>{
    const now=late>.001?t-4073.67+4011.55:t
    const x=1260,y=752,w=498,h=589
    trajectory(now,x,y,w,h,{start:4011.21,times:temporal,lo:-2.97,hi:2.4,labels:false})
    if(t>4022.86&&t<4028.35){
       // The two long vertical runs on the left of the projection.
       for(let n of [7,12]){
          const list=temporal[n]
          const xx=x+w*(list[1]+2.97)/5.37,yy=y-h*n/25
          const r=win(t,4023.49+(n-7)*.27,4028.22,.88)
          const stop=n===7?11:15
          ink('M '+(xx-22)+' '+(yy+5)+' h -13 v '+(-h*(stop-n)/25-10)+' h 13',C,4,r,r)
       }
    }
    if(t>4081.02){
       // Follow consecutive points. This is time order; repeated values remain vertical.
       for(let n=0;n<25;n++){
          const start=4082.61+.215*n
          const u=win(t,start,start+1.22,.24)
          const X=i=>x+w*(temporal[i][1]+2.97)/5.37
          const y0=y-h*n/25
          along(X(n),y0,X(n+1),y0-h/25,E(t,start,start+.28),C,6.4,u)
       }
    }
 })
}
function finalPoint(t,m){
 // At the theorem revert to the schematic trace. Twenty-five draws are not a
 // claim that the demonstration is already in equilibrium.
 const axis=win(t,4031.9,4043.61,1.86)
 scope(axis,()=>{
   const x=1268,y=737,w=488,h=573
   const end=win(t,4035.28,4045.7,1.58)
   trajectory(3829,x,y,w,h,{labels:false,markLast:end})
   const last=x+w*(chalkStates.at(-1)[1]-173)/(806-173)
   const p=E(t,4033.67,4036.62)
   fly([[last-179,y-h+16],[last-117,y-h+29],[last-100,y-h],[last-25,y-h]],p,C,4.61,20)
   const k=win(t,4037.13,4042.08,1.28)
   along(x-47,y-47,x-47,y-h+67,E(t,4037.26,4040.14),k?Y:W,4.1,k,16)
 })
 const questions=win(t,4055.91,4068.17,1.04)
 const back=win(t,4072.36,4091.34,1.22)
 const x=1501
 scope((1-win(t,4054.73,4069.22,1.19))*(1-back),()=>{
   limit(t,x,484,{a:4043.46})
   slant(x+122,554,82,t,4092.63,4094.14,R)
 })
 scope(questions,()=>{
   row(t,x,321,85,[['et',4056.98,4058.37],['eQuestion',4058.29,4059.13]],.28)
   row(t,x,531,85,[['eR',4060.84,4062.2],['eQuestion',4062.19,4063.15]],.28)
   slant(x,609,154,t,4063.4,4064.68,G,1-E(t,4065.19,4065.79))
   slant(x,388,134,t,4065.32,4066.64,Y,1-E(t,4067.28,4068.54))
 })
}
function draw(t){
 const shift=win(t,3871.31,3990.17,3.12)
 const end=E(t,4009.1,4013.63)
 const m=box(951-323*shift-330*end,674,1450-514*shift-558*end,494,3)
 chart.scale(t,m,{v:3843.68,u:3846.76,yOffset:85+56*E(t,3995.38,3998.07),step:.5})
 trace(m,P,R,ramp(t,3845.12,3849.8),6.91)
 if(t<3998.34)slow(t,m)
 else fast(t,m)
 if(t>3871.29&&t<3990.19)commentary(t)
 if(t>=4005.28)repeated(t,m)
 if(t>=4031.71)finalPoint(t,m)
}
module.exports={init,draw,fast}
