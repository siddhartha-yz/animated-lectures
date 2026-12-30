// p.64 and the live board at 4995–5036. The lower-right digit really
// is a second 5 until a student points it out. Keep it as a drawing error,
// never as an extra occurrence of x_5 in the projected formula or the model.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {groups,hues,orange,chalk}=require('./g-law.cjs')
const xy=[[0,0],[-162,-88],[154,-91],[0,13],[0,199],[0,-289],[375,203],[-377,204]]
const ctr=[[0,-163],[205,103],[-207,103]]
const leaf=[[0,0],[-275,-174],[302,-46],[94,-29],[-46,327],[125,-330],[316,327],[-347,327]]
const numbers=[undefined,[4774.86,4775.34],[4775.80,4776.32],[4776.84,4777.34],[4791.01,4791.95],
    [4777.51,4778.24],[4797.73,4799.27],[4807.36,4808.61]]
const paths=[
 [[5,4779.51,4780.04],[2,4780.24,4780.72],[3,4780.89,4781.38],[1,4781.58,4782.24]],
 [[3,4792.42,4793.11,1],[2,4794.78,4795.62,1],[4,4796.02,4796.44],[6,4796.75,4797.64]],
 [[1,4803.34,4803.75,1],[3,4803.90,4804.37,1],[4,4804.61,4805.18],[7,4806.45,4807.13]]
]
const square=[[4778.34,4779.46,4823.68,4824.53],[4793.22,4794.38,4820.12,4821.82],[4805.19,4806.34,4822.32,4823.43]]
// The first six leaf edges are off camera. Place each in an actual group
// of chalk contacts. Only the seventh is visible from the edge to the fill.
const leafTime=[[4974.45,4976.38],[4976.63,4979.98],[4981.10,4983.24],[4983.76,4985.42],
                [4986.86,4988.73],[4989.69,4992.97],[4994.48,4997.72]]
async function init(){
 const d={}
 for(let i=1;i<=7;i++){
   d['gc'+i]=[String(i),W]
   d['gt'+i]=[String(i),orange]
   for(let j=0;j<3;j++)d['gck'+j+i]=[String(i),hues[j]]
 }
 await load(d)
}
function jig(x,y,k,p,hue,weight,fill,body){
 const s=k*.5
 if(p<.001)return
 local(x,y,s,()=>{
   ink('M-1 1 V-1 H1 V1 H-1',hue,weight/s,p)
   const d='M-.70 -.64 L-.01 -.74 -.7 -.08 .61 -.76 -.55 .27 .71 -.39 -.63 .73 .68 -.11 .12 .66 .63 .52'
   ink(d,hue,(weight+.63)/s,fill,1-body*.36)
 })
 if(body>.001)box(x-s+1,y-s+1,k-2,k-2,hue,body)
}
const pt=(q,x,y,z)=>[x+z*q[0],y+z*q[1]]
function trace(t,P,Q,a,b,hue,w,gap,end,rev=0){
 const [x,y]=P,[u,v]=Q,k=Math.hypot(u-x,v-y)
 const dx=(u-x)/k,dy=(v-y)/k
 const h=gap/Math.max(Math.abs(dx),Math.abs(dy))
 const p=[x+h*dx,y+h*dy]
 const r=[u-end*dx,v-end*dy]
 const s=ramp(t,a,b)
 if(rev)along(...r,...p,s,hue,w)
 else along(...p,...r,s,hue,w)
}
const max=(...xs)=>Math.max(0,...xs)
function highlighted(t,j){
 // 4896–4903 MacKay's hand goes right, up, left.
 return max(
  win(t,[4774.74,4790.98,4803.29][j],[4783.27,4800.06,4808.93][j],.63),
  win(t,[4823.58,4819.88,4822.15][j],[4824.92,4822.26,4823.59][j],.32),
  win(t,[4826.95,4829.87,4832.53][j],[4830.06,4832.84,4835.56][j],.79),
  win(t,[4838.72,4837.69,4836.74][j],[4839.98,4838.87,4837.88][j],.29),
  j===1?win(t,4839.63,4843.81,.36):0,
  j===0?win(t,4866.04,4872.51,.58):0,
  win(t,[4898.92,4894.61,4901.04][j],[4901.26,4899.06,4903.52][j],.424),
  win(t,[4913.38,4916.25,4918.21][j],[4916.52,4918.36,4919.99][j],.359),
  win(t,4903.28,4905.87,.521),
  win(t,4925.62,4928.16,.723),win(t,4928.97+j*.451,4930.19+j*.45,.452),
  win(t,4951.88+j*.887,4953.04+j*.892,.379),
 )
}
function emphasis(t,i){
 if(![1,2,3,5].includes(i))return 0
 return win(t,({1:4867.24,2:4867.95,3:4868.56,5:4869.29})[i],4872.39,.519)
}
function graph(t,x,y,z=1,opt={}){
 if(t<4774.76)return
 const multi=E(t,4811.45,4817.51)
 const focus=groups.map((g,j)=>opt.read?.[j]??highlighted(t,j))
 const spot=i=>pt(xy[i],x,y,z),unit=i=>pt(ctr[i],x,y,z),field=i=>pt(leaf[i],x,y,z)
 const leafPick=i=>max(
  win(t,5012.32+(i-1)*.562,5013.49+(i-1)*.557,.42),
  i===3?win(t,5023.11,5024.56,.23):0,i===2?win(t,5024.32,5025.61,.29):0,
  win(t,5043.78+(i-1)*.474,5045.26+(i-1)*.497,.36),
  win(t,5048.65+(i-1)*.184,5050.87+(i-1)*.089,.422),
  opt.leafFocus||0
 )
 for(let j=0;j<3;j++){
   const [s,e,u,v]=square[j]
   const f=focus[j],col=rgb(chalk,hues[j],.316*multi+f*.678)
   const r=49*z
   for(const [i,a,b,rev] of paths[j]){
     const finger=j===1&&t>4840?win(t,4840.25+groups[1].indexOf(i)*.511,4841.64+groups[1].indexOf(i)*.524,.411):0
     const h=max(j===0?emphasis(t,i):0,finger)
     trace(t,unit(j),spot(i),a,b,rgb(col,hues[j],h),4.26*z+2.41*f+1.78*h,r*.5,46*z,rev)
   }
   const [X,Z]=unit(j)
   jig(X,Z,r,E(t,s,e),W,Math.max(3.4,4.68*z),ramp(t,u,v),E(t,v,v+.36))
   if(f>.001&&t>4824.93&&(t<4836.01||t>4843.92))box(X-.5*r,Z-.5*r,r,r,hues[j],.77*f)
 }
 if(t>=4974.4)for(let i=1;i<=7;i++){
   const [a,b]=leafTime[i-1],d=b-a,p=leafPick(i)
   const color=rgb(orange,Y,p)
   trace(t,field(i),spot(i),a,a+.313*d,color,4.31*z+2*p,z*16.9,48*z,1)
   jig(...field(i),z*36,E(t,a+.305*d,a+.61*d),color,3.12,ramp(t,a+.637*d,b),E(t,b-.17,b+.18))
 }
 for(let i=1;i<=7;i++){
   const h=groups.map((g,j)=>g.includes(i)?focus[j]:0)
   const hot=max(...h)
   const k=h.indexOf(hot),index=i===6&&t<5034.85?5:i
   const [X,Y0]=spot(i)
   const [a,b]=i===6&&t>=5034.85?[5035.03,5035.81]:numbers[i]
   const pre=E(t,4812.96,4818.16)
   const flash=max(leafPick(i),i===5||i===6?win(t,5020.56,5022.47,.38):0,
     i===5?win(t,5026.22,5028.65,.38):0,
     i===6?win(t,5028.26,5030.47,.39):0,
     i===5||i===6?win(t,5030.88,5032.6,.35):0)
   const bright=max(hot*pre,flash)
   const size=(92+8.87*bright+7.17*emphasis(t,i))*z
   const remove=i===6&&t<5034.85 ? E(t,5033.79,5034.42):0
   if(remove>=.999)continue
   scope(1,()=>{
     if(remove>0){c.beginPath();c.rect(X-size*.5+remove*size,Y0-size,size*(1-remove),size*2);c.clip()}
     mark('gc'+index,X,Y0,size,t,a,b,1-.76*bright)
     if(hot*pre>0)mark('gck'+k+index,X,Y0,size,t,a,b,hot*pre)
     if(flash>0)mark('gt'+index,X,Y0,size,t,a,b,flash)
   })
 }
}
module.exports={init,graph,highlighted,emphasis}
