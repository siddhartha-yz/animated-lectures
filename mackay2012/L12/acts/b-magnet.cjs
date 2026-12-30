// Nanomagnet. Keep the written equation white until "I forgot to draw ... in red".
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=require('./ink.cjs')
const cube=require('./b-lattice.cjs')
const {extend}=require('./extend.cjs')
const tasks=require('./b-tasks.cjs')
const notation=require('./notation.cjs')
async function init(){
 await load({
  mXn:['x_n',Y],mXp:[M`x_{n'}`,G],mJn:[M`J_{nn'}`,V],
  mX:M`\mathbf x`,mN:[M`N`,Y],mTen:[M`10\times10\times10`,C],mDim:[M`32\times32`,G],
  mOneThousand:[M`1000`,Y],mTenth:[M`1024`,Y],mApprox:M`\approx`,mEq:'=',mTime:M`\times`,
  mElement:M`\in`,mBits:[M`\{-1,+1\}`,C],mPower:[M`\{-1,+1\}^N`,C],
  mMinus:M`-1`,mPlus:M`+1`,mEnergy:M`E(\mathbf x)`,mEnergyJ:M`E(\mathbf x;\mathbf J)`,
  mSum:M`\sum`,mSumIJ:M`\sum_{n,n'}`,mNeg:'-',
  mCond:M`P(\mathbf x\mid`,mCondR:[M`P(\mathbf x\mid`,R],mBeta:M`\beta,`,mBetaR:[M`\beta,`,R],mJ:M`\mathbf J)`,mJR:[M`\mathbf J)`,R],
  mZ:M`Z(\beta,\mathbf J)`,mOne:'1',mEB:M`e^{-\beta}`,mExpo:M`e^{-\beta E(\mathbf x;\mathbf J)}`,mExpoR:[M`e^{-\beta E(\mathbf x;\mathbf J)}`,R],
  mOpen:M`\bigl\langle`,mClose:M`\bigr\rangle`,mCloseP:M`\bigr\rangle_P`,
  mNstates:[M`2^N`,Y],mStates:[M`2^{1000}`,Y],mLt:M`\ll`,mQuestion:[M`\text{?}`,Y],
  mJmat:[M`\mathbf J`,V]
 })
}
// Erasure follows the two boards, including the abrupt change of direction at 1088.
function erase(t){
 if(t>=1109)return
 tasks.draw(Math.min(t,1078))
 if(t<1078.16)return
 const wipe=(l,r,a,b,top=58,height=770,n=9)=>{
   const s=(r-l)/n
   for(let i=0;i<n;i++){
    const x=l+s*i,u=ramp(t,a+(b-a)*i/n,a+(b-a)*(i+1)/n)
    if(!u)break
    const y0=top+(i%2?height:0),y1=top+(i%2?0:height)
    ink('M '+x+' '+y0+' Q '+(x+.73*s)+' '+(top+.69*height)+' '+(x+s)+' '+y1,K,Math.abs(s)*2.56,u)
   }
 }
 wipe(1846,1011,1078.16,1088.53,87,633,10)
 wipe(897,63,1089.27,1107.76,87,663,15)
}
function dimensions(t){
 const s=E(t,1159.43,1165.1)
 const x=172+62*s,y=223+178*s
 const xvar={k:'mX',size:88-13*s,x,y,a:1111.85,b:1113.47}

 scope(1-s,()=>{

   const q=row(t,556,161,61,[['mTen',1117.42,1121.24],['mEq',1121.6,1122.35],['mOneThousand',1122.24,1124.08]],.21)
   const p=row(t,555,285,61,[['mDim',1128.67,1131.67],['mEq',1131.61,1132.29],['mTenth',1132.13,1133.55]],.21)
   letters('spins',896,161,51,W,t,1120.96,1122.76)
   letters('spins',839,285,51,W,t,1131.08,1132.72)
   row(t,530,420,64,[['mN',1133.5,1134.48],['mApprox',1134.39,1135.19],['mOneThousand',1135.07,1136.55]],.18)
   ink('M 224 222 Q 267 219 251 189 C 227 143 193 122 215 102 Q 237 77 317 79',C,4.2,ramp(t,1138.08,1140.65))
   ink('M 296 69 Q 320 78 330 85 L 298 94 Z',C,3.8,E(t,1140.53,1141.28))
 })
 paint(t,[xvar])

 at('mElement',314,y,71,t,1164.52,1165.54)
 const q=E(t,1169.82,1171.74)
 extend(t,{k:'mBits',x:535+18*q,y,size:72,a:1165.45,b:1169.94},'mPower',1169.82,1172.68)
 // The two orientations are alternatives for the same spin, not sampled states.
 scope(win(t,1164.38,1178.06,1),()=>{
   mark('mXn',490,149,73,t,1164.4,1165.7)
   for(let side of [-1,1]){
     const x=490+side*228
     const time=side<0?1166.3:1167.52
     along(490+side*78,132,x-side*63,132,E(t,time,time+1.02),W,3.4)
     along(x,132+side*44,x,132-side*44,E(t,time+.2,time+1.21),side<0?Y:G,5,1,15)
     mark(side<0?'mMinus':'mPlus',x,243,56,t,time+.45,time+1.73)
   }
 })
}
function energy(t,x,y,size=60){
 const arrange=E(t,1199.48,1204.25)
 const p=layout(x,y,size,['mEnergyJ','mEq','mNeg','mSumIJ','mJn','mXn','mXp'],.145)
 const [q,e,n,sum,j,u,v]=p
 extend(t,{...q,k:'mEnergy',size:mix(84,size,arrange),x:mix(478,q.x,arrange),a:1142.19,b:1145.28},'mEnergyJ',1202.08,1207.69)
 at('mEq',e.x,e.y,size,t,1207.56,1208.87)
 at('mNeg',n.x,n.y,size,t,1208.63,1209.61)
 extend(t,{...sum,k:'mSum',a:1209.51,b:1211.73},'mSumIJ',1214.12,1217.21)
 at(j.k,j.x,y,size,t,1217.39,1220.73)
 at(u.k,u.x,y,size,t,1220.66,1222.54)
 at(v.k,v.x,y,size,t,1222.32,1224.88)
 if(t>1227.11){
   slant((j.l+v.r)*.5,y+.91*size,v.r-j.l,t,1231.34,1234.28,Y,1-E(t,1235.94,1237.68))
   slant((j.l+v.r)*.5,y+.91*size,v.r-j.l,t,1257.98,1259.92,R)
   slant((j.l+v.r)*.5,y+1.07*size,v.r-j.l,t,1259.87,1261.62,R)
 }
 return p
}
function red(t,q,k,a,b){
 if(t<=a){paint(t,[q]);return}
 if(t>=b){paint(t,[{...q,k}]);return}
 const x=q.l-4+(q.w+8)*ramp(t,a,b)
 function side(l,w,key){
   c.save();c.beginPath();c.rect(l,q.y-100,w,200);c.clip()
   paint(t,[{...q,k:key}])
   c.restore()
 }
 side(x,1920-x,q.k)
 side(0,x,k)
}
function law(t,x,y,size=58){
 const cond=layout(x,y,size,['mCond','mBeta','mJ',['mEq',1185.81,1186.95,1,.21],['mZ',1194.21,1199.77,1,.24],['mExpo',0,.1,1,.19]],.078)
 const [p,b,j,eq,z,power]=cond
 p.a=1178.49;p.b=1181.47
 b.a=1181.77;b.b=1182.73
 j.a=1182.54;j.b=1184.61
 red(t,p,'mCondR',1249.85,1250.53)
 red(t,b,'mBetaR',1250.47,1250.85)
 red(t,j,'mJR',1250.78,1251.16)
 paint(t,[eq])
 at('mOne',z.x,y-.82*size,size,t,1186.89,1187.58)
 along(z.l-3,y,z.r+3,y,E(t,1187.39,1188.41),W,3.7)
 at(z.k,z.x,y+.84*size,size,t,z.a,z.b)
 if(t<1193.79){
   const q=E(t,1189.31,1192.67)
   extend(t,{...power,x:mix(power.l+geom.mEB.w*.5*size,power.x,q),k:'mEB',a:1187.69,b:1189.66},'mExpo',1189.62,1193.79)
 }else red(t,power,'mExpoR',1251.26,1252.59)
 const r1=y+.74*size,r2=y+.24*size
 slant((p.l+j.r)/2,r1,j.r-p.l,t,1249.85,1251.15,R)
 slant(power.x+.34*size,r2,power.w-.66*size,t,1251.26,1252.59,R)
 return cond
}
function mean(t,x,y,size=61){
 const q=layout(x,y,size,[['mOpen',1242.16,1242.77],['mEnergy',1242.63,1244.52],'mCloseP',
  ['mEq',1276.14,1277.53,1,.29],['bSum',1277.27,1279.47,1,.25],
  ['mEnergy',1279.97,1281.27],['dPx',1282.48,1284.74,1,.2]],.095)
 const u=1-E(t,1272.61,1277.48),center=(q[0].l+q[2].r)/2
 for(let i=0;i<=2;i++)q[i].x+=(x-center)*u
 paint(t,q.filter((p,i)=>i!==2))
 extend(t,{...q[2],k:'mClose',a:1244.41,b:1245.16},'mCloseP',1245.61,1247.52)
 return q
}
function draw(t){
 if(t<1109)erase(t)
 const keep=1-E(t,1304.75,1309.34)
 if(t>=1084&&t<=1309.34){
   cube.origin(t)
   scope(keep,()=>{
     if(t>1111.4)dimensions(t)
     const dy=E(t,1176.29,1181.32)
     const sy=E(t,1160.23,1164.26)
     const e=t>=1142.12&&energy(t,508,597+55*sy-63*dy)
     const p=t>=1178.22&&law(t,513,188,57)
     if(t>1265.9){
        slant(p[2].l+21,257,43,t,1266.13,1267.94,V,1-E(t,1268.74,1269.38))
        slant(e[4].x,665,e[4].w,t,1266.58,1268.1,V,1-E(t,1268.74,1269.38))
        slant(1395,763,275,t,1268.82,1270.41,C,1-E(t,1271.85,1272.94))
     }
   })
 }
 if(t>=1239.15){
   mean(t,1395,697,60)
   row(t,1395,826,68,[['mNstates',1290.16,1292.75],['mEq',1292.44,1293.28],['mStates',1293.18,1296.52]],.25)
 }
}
module.exports={init,draw,law,energy,mean}
