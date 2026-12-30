// Board on pp.82–83, 4227–4528. No screen-capture inserts. The board
// sketch has a much smaller secondary peak and a long right tail, unlike
// the program's P*. Keep the lecturer's two distinct examples separate.
const S=require('./ink.cjs'),M=require('./f-measured.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke}=S
const data={fW:['w',G],fXw:['x_t',W],fPlus:['x_{t+1}',C]}
const raw=[
 [131,447],[144,438],[159,403],[170,356],[182,276],[190,249],[197,240],[205,254],[215,298],[224,339],
 [232.5,355],[239,358],[247,355],[255,343],[262,321],[271,267],[276,212],[284,163],
 [292,121],[301,94],[310,77],[320,70],[331,74],[344,88],[351,98],[358,114],[368,141],
 [380,196],[387,230],[396,274],[406,309],[418,331],[437,347],[466,358],[493,366],[545,380],[617,400],[689,416]
]
// Shape-preserving cubic interpolation of the ink centreline.
const sec=raw.slice(1).map(([u,v],i)=>(v-raw[i][1])/(u-raw[i][0]))
const derivatives=raw.map((p,i)=>{
 const u=sec[i-1]??sec[0],v=sec[i]??sec.at(-1)
 return u*v<=0?0:2*u*v/(u+v)
})
function height(x){
 let j=0
 while(j+2<raw.length&&x>raw[j+1][0])j++
 const [a,b]=raw[j],[d,e]=raw[j+1],u=clamp((x-a)/(d-a))
 return mix(b,e,u*u*(3-2*u))+(d-a)*u*(1-u)*((1-u)*derivatives[j]-u*derivatives[j+1])
}
const F=z=>125+(z-45)*2.266,H=y=>666+(y-490)*1.284
const y0=H(490),y1=H(321)
const fixed=387,L=348,w=117,left=L-w,right=L+w
const x0=F(fixed),x1=F(L),x2=F(right),x3=F(left),W0=w*2.266
const candidates=[429,241,281],at=candidates.map(F),v=z=>H(height(z))
const limit=F(755)
function plot(t){
 const a=E(t,4225.56,4229.17)
 along(F(49),y0,limit,y0,a,W,4.3,1,17)
 const n=360*clamp((t-4228.18)/4.16)
 if(n>.001){
  c.beginPath();c.moveTo(F(raw[0][0]),v(raw[0][0]))
  for(let i=1;i<=Math.ceil(n);i++){
    const z=mix(raw[0][0],raw.at(-1)[0],Math.min(i,n)/360)
    c.lineTo(F(z),v(z))
  }
  stroke(R,6.9)
 }
 const final=E(t,4516.8,4520.35)
 along(x0,y0-23,x0,y0+19,E(t,4233.15,4233.79),W,4.3,1-final)
 mark('fXw',x0+68*E(t,4507.75,4509.21),y0+82,68,t,4234.43,4236.08,1-final)
 mark('fP',1078,123,74,t,4260.21,4262.85)
}
function pole(t){
 const y=v(fixed)
 along(x0,y0,x0,y,E(t,4254.47,4256.49),V,5.5)
 ring(x0,y,8.8,W,4.17,1,E(t,4256.72,4258.23))
 const fade=1-E(t,4314.36,4317.34)
 along(x0+133,y,x0+17,y,E(t,4263.02,4264.86),W,3.83,fade,17)
 const p=win(t,4267.92,4276.13,.8)
 if(p>.001)along(x0,y0,x0,y+11,E(t,4268.19,4272.06),Y,8.3,p)
}
function white(t){
 const r=E(t,4273.62,4276.09)
 if(r<=0)return
 disk(x0,y1,15.97*r,K);disk(x0,y1,12.21*r,W)
}
function size(t,x,z,y,k,a,b){
 const p=E(t,a,b)
 if(p<.001)return
 const start=x+(z-x)*k
 for(let [s,j] of [[-1,x],[1,z]]){
   along(start+s*36,y,j,y,p,G,3.93,1,15)
 }
 disk(start,y,31.11*p,K)
 mark('fW',start,y-1,60,t,a+.21,b+.37)
}
function strut(t){
 const blend=E(t,4319.26,4322.08)-E(t,4324.34,4325.94)
 const jog=E(t,4311.94,4314.54)-E(t,4314.65,4316.43)
 const l=mix(x1,x0-W0,blend)-74*jog+(x0-x1)*win(t,4324.63,4333.49,1.76)
 const r=l+W0
 const cut=E(t,4446.85,4450.39)
 const cut2=E(t,4486.07,4487.78)
 const ext=E(t,4360.44,4362.04)
 const low=mix(x3,at[1],cut2),high=mix(r,at[0],cut)
 const reveal=E(t,4283.62,4286.13)
 if(reveal<=0)return
 along(l,y1,high,y1,reveal,G,7.09)
 const cap=(x,p)=>along(x,y1-19,x,y1+19,p,G,5)
 cap(l,E(t,4283.55,4284.53)*(1-ext))
 cap(high,E(t,4285.62,4286.62))
 const desc=win(t,4287.69,4311.63,.96)
 if(desc>0)scope(desc,()=>size(t,l,r,y1-69,.76,4288,4292.42))
 if(ext>0){
   along(l,y1,low,y1,ext,G,7.09)
   cap(low,E(t,4361.68,4362.82))
 }
 const second=win(t,4362.05,4406.51,1.26)
 if(second>0)scope(second,()=>size(t,x3,x1,y1+107,.50,4362.54,4365.17))
}
function helper(t,where,s,q,up=true,co=W){
 const x=F(where),y=v(where)
 const m=E(t,s,s+.76)
 if(m<=0)return
 along(x,y1,x,y0,m,co,3.27,.75)
 along(x,y1,x,y,E(t,q,q+(Math.abs(y1-y)>174?1.48:.71)),co,4.02)
 const z=E(t,q+.71,q+1.62)
 if(z>0){
   disk(x,y,9.64*z,K)
   ring(x,y,8.31,co,4.34,1,z)
 }
}
function ends(t){
 // The chalk mark on the right is checked before the taller one on the left.
 const h=1-E(t,4398.34,4404.61)
 scope(h,()=>{
   helper(t,right,4342.17,4345.40)
   mark('Q',x2+45,v(right)-26,45,t,4346.09,4346.67)
   helper(t,L,4343.81,4347.61)
   const a=win(t,4352.02,4358.6,1.51)
   along(x1,v(L)+11,x1,y1-15,E(t,4352.45,4355.88),Y,6.5,a,19)
   helper(t,left,4370.12,4371.36)
   tick(t,x2+38,y1-18,4377.3)
   tick(t,x3+15,y1-47,4384.51)
 })
 const p=win(t,4391.9,4402.71,1.07)
 letters('stepping out',1452,284,61,G,t,4392.26,4393.92,p)
}
function tick(t,x,y,a){
 const p=E(t,a,a+.63)
 along(x-22,y-7,x-7,y+11,clamp(2*p),Y,5.12)
 along(x-7,y+11,x+21,y-31,clamp(2*p-1),Y,5.12)
}
function proposal(t,j,start,test,reject,finish){
 const x=at[j],z=candidates[j],y=v(z)
 const p=E(t,start,start+.86)
 const h=1-E(t,finish-.74,finish)
 if(p<=0||h<=0)return
 scope(h,()=>{
    if(test)helper(t,z,test,test+.39,true,C)
    const q=reject?E(t,reject,reject+1.03):0
    disk(x,y1,13.8*p,K)
    ring(x,y1,13.7,C,5.07,1,p)
    if(q>0){
      along(x-16,y1-16,x+16,y1+16,clamp(q*2),W,4.23)
      along(x+16,y1-16,x-16,y1+16,clamp(q*2-1),W,4.23)
    }
    const exposure=j===0?win(t,4424.14,4428.7,.88):0
    if(exposure>0)along(x+54,y1-105,x+9,y1-22,exposure,C,5.21,1,18)
 })
}
function next(t){
 const x=at[2],y=v(candidates[2])
 if(t<4502.76)return
 const p=E(t,4503.11,4504.21)
 along(x,y1,x,y,p,C,5.67)
 const r=E(t,4504.06,4505.46)
 disk(x,y,11.08*r,C)
 along(x,y1,x,y0,E(t,4506.39,4507.11),C,5.15)
 const q=[[x0,y0+25],[x0-32,y0+132],[x+36,y0+132],[x,y0+21]]
 const u=E(t,4508.77,4510.33),h=1-E(t,4515.52,4519.76)
 if(h>.001){
   curve(q,Y,5.09,h,u)
   if(u>.7)tip(q,Y,19,h,u)
 }
 mark('fPlus',x-74*h,y0+77+76*h,65,t,4511.62,4514.32)
 const j=win(t,4518.17,4522.09,.72)
 if(j>0)along(x-131,y-64,x-15,y-8,E(t,4518.17,4519.62),W,4.63,j,16)
}
function scene(t){
 plot(t)
 const h=1-E(t,4515.26,4518.27)
 if(h>0)scope(h,()=>{
   pole(t);ends(t);strut(t)
   proposal(t,0,4408.63,4422.44,4438.57,4451.59)
   proposal(t,1,4473.68,0,4478.06,4488.68)
   proposal(t,2,4497.21,0,0,4509.86)
   white(t)
 })
 next(t)
}
module.exports={data,scene}
