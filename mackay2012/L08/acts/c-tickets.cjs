const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// L08, projection 28–29 and 34. Match the slips the audience held in L04.
// The enlarged noise ticket on p.34 has its own sequence.
const {Path2D}=require('@napi-rs/canvas')
const B0=require('./b-syndrome.cjs')
const shape='M-404 -69 H404 V-17 A17 17 0 0 0 404 17 V69 H-404 V17 A17 17 0 0 0 -404 -17 Z'
const edge=new Path2D(shape)
const slips=[
 [338,735,.307,.09],[588,711,.301,-.18],[489,689,.302,.03],
 [634,639,.36,.16],[275,617,.271,-.53],[441,594,.30,-.22],
 [599,555,.354,.23],[373,535,.32,.15],[608,498,.30,-.13],
 [304,454,.315,-.27],[493,425,.34,.22],[524,345,.33,-.18],[415,334,.339,-.39]
]
const samples=[
 '001000001000','000101000000','000010000000','000010000001',
 '000000010001','000100100001','000000000000','100000000010',
 '010000000000','101000101000'
]
const sack='M318 92 C333 143 382 156 339 206 C294 233 215 251 165 314 C46 462 86 736 235 805 C315 840 677 846 738 802 C828 735 889 502 786 361 C731 281 639 235 608 210 C563 175 599 128 645 100'
async function init(){
 await load({tk0:['0',C],tk1:['1',Y],tkP:[math`99.99\%`,Y],tkT:[math`|T|`,G],tkAp:math`\approx`,tkTwo:['2',W],tkN:['N',V],tkH:[math`H_2(f)`,Y],tkF:['f',Y],tkR:[math`O(\sqrt{N})`,C],tkPlus:['+',C],tkq:math`\ll`,tkC:math`\cdots`,tkRate:[math`P(1)`,C]})
}
// Front and back share a single piece of paper. Ink on the back never shows
// on the front. There is no fake syndrome bit pattern.
function ticket(t,x,y,s,rot,fl,idx,opts={}){
 const {back,draw=1,light=0,outline,only=false}=opts
 const face=Math.cos(fl*Math.PI),col=outline||(face<0?V:idx<6?C:G)
 local(x,y,s,()=>{
  c.scale(1,Math.max(.011,Math.abs(face)))
  c.fillStyle='#040E18';c.fill(edge)
  if(draw<1)ink(shape,col,5,draw)
  else{c.strokeStyle=col;c.lineWidth=s<.45?8.1:5;c.stroke(edge)}
  if(draw<.58)return
  for(let i=0;i<6;i++)for(const k of [-1,1])line(352*k,-59+21*i,352*k,-49+21*i,col,3.6,clamp((draw-.58)*3))
  if(Math.abs(face)<.024)return
  if(face<0){if(back)back();return}
  if(opts.front){opts.front();return}
  if(only)return
  const pattern=samples[idx%10]+'...00'
  for(let j=0;j<pattern.length;j++){
   const r=pattern[j],u=(j-8)*38.5
   if(j>12&&j<15)continue
   if(r==='.')for(let m=-1;m<=1;m++)disk(u+38.5+m*13,14,4.3,W)
   else{
    const start=opts.at===undefined?-10:opts.at+.139*j
    let scale=1+(r==='1'?.19*light:0)
    dot('tk'+r,u,0,58*scale,t,start,start+.42)
    if(r==='1')underline(1,u,37,28,-1,0,Y,3.7,light)
   }
  }
 },rot)
}
function ribbons(t,x,y,w,txt,a,b,col){
 rule(t,x-50,y,x-w*.5,y,a,a+.59*(b-a),col,3.1,1,16)
 dot(txt,x,y,62,t,a+.19*(b-a),a+.65*(b-a))
 rule(t,x+50,y,x+w*.5,y,a+.48*(b-a),b,col,3.1,1,16)
}
function bag(t,x=483,y=461,sz=1,opts={}){
 const {a=0,b=.1,pile=-2,include=false,flip=0,step=.52,focus=-100,back,skip=-1}=opts
 local(x,y,sz,()=>{
  c.translate(-476,-459)
  ink(sack,R,5.8,smooth(t,a,b))
  for(let i=0;i<slips.length;i++){
   if(i===skip)continue
   const [X,Y0,s,r]=slips[i],p=E(t,pile+i*step,pile+1.52+i*step)
   if(p<=.001)continue
   const face=typeof flip==='function'?flip(i):flip
   const f=win(t,focus+.29*i,focus+.29*i+1.7,.7)
   const sx=mix(484+32*Math.sin(2*i),X,p),sy=mix(129,Y0,p)-7*f
   scope(Math.min(1,p*6),()=>ticket(t,sx,sy,s*(.62+.38*p+.08*f),r*p+.38*(1-p),face,i+1,{outline:f>.4?Y:null,back}))
  }
  if(include)ticket(t,459,272,.365,-.16,flip,0,{back})
 })
}
function count(t,x,y,s=1,a=1722.96){
 local(x,y,s,()=>{
  // Axis based positions maintain the exponent while appending its correction.
  let p=E(t,a+5.52,a+7.78)
  let old=layout(0,0,102,'tkT tkAp tkTwo',.19,1)
  let expo=layout(3,-56,66,'tkN tkH tkPlus tkR',.079,0)
  c.translate((-old[0].l-mix(expo[1].r,expo[3].r,p))*.5,0)
  const timings=[[0,1.08],[1.11,1.87],[2,2.85],[2.88,3.68],[3.65,5.54],[5.63,6.04],[6.10,7.89]]
  paint(t,old.concat(expo).map((d,j)=>({...d,a:a+timings[j][0],b:a+timings[j][1]})))
 })
}
function first(t){
 if(t<1678)scope(1-E(t,1674,1677.73),()=>B0.large(1673))
 const bye=1-E(t,1747.53,1750.75)
 scope(bye,()=>{
  bag(t,472,457,.98,{a:1674.43,b:1681.05,pile:1685.87,step:.97,focus:1699.73})
  const y=113
  letters('bent coin lottery',1314,y,77,G,t,1678.87,1683.78,1-E(t,1698.08,1700.64))
  scope(win(t,1686.12,1703.33,1.7),()=>{
   const k=E(t,1693.4,1703.77)
   ticket(t,1312,336,.89,.07*(1-k),0,0,{at:1688.02,draw:smooth(t,1686.72,1689.55)})
   dot('tkP',1309,540,99,t,1692.64,1695.53)
   letters('chance of winning',1310,658,62,W,t,1694.28,1698.25)
  })
  const p=E(t,1703.15,1706.81),q=E(t,1718.68,1722.33)
  letters('typical set',1312,mix(113,174,E(t,1719.48,1722.22)),69,G,t,1699.47,1702.3)
  if(t>1703&&t<1723){
   let [X,Y0]=arc([454,268],[1316,394],p,-85)
   X=mix(X,461,q);Y0=mix(Y0,266,q)-82*Math.sin(Math.PI*q)
   ticket(t,X,Y0,mix(.348,.98,p-q),-.143*(1-p+q),0,0,{light:win(t,1714.76,1719.32,.86),outline:G})
   scope(1-E(t,1717.92,1719.36),()=>{
    ribbons(t,1316,269,791,'tkN',1709.65,1711.75,V)
    row(t,1312,588,80,[['tkRate',1712.21,1714.54],['heq',1714.71,1715.41],['tkF',1715.86,1717.51]],.17)
   })
  }
  if(t>=1723)ticket(t,459,266,.348,-.143,0,0,{outline:G})
  count(t,1322,404,.985)
  scope(win(t,1731.1,1737.19,1.37),()=>row(t,1321,603,62,[['tkR',1731.04,1732.23],['tkq',1732.23,1732.84],['tkN',1732.87,1733.35]]))
  letters('noisy-channel',1317,610,62,C,t,1739.31,1742.02)
  letters('coding theorem',1317,689,62,W,t,1741.47,1744.36)
 })
}
module.exports={init,first,ticket,bag,ribbons,count,slips}
