const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const {data,runs}=require('./b-data.cjs')
const cols=[O,G,B,'#DAE5EE',C,R,Y]
const left={align:'left'}
async function init(){
 const d={bn1:math`n=1`,bN:'N',bsum:math`\displaystyle\sum`,b00:'0',bj:[math`\mathbf{m}^{(k)}`,R],
  bsmall:[math`\underset{k'}{\min}\ d(\mathbf{m}^{(k')},\mathbf{x}^{(n)})`,V],
  bmember:'\\in',bcases:'\\{0,1\\}'}
 for(const j of [0,2,4,6,7,8,10])d['bn'+j]=String(j)
 await load(d)
}
const x0=136,y0=777,U=72.8
const cv=([x,y])=>[x0+x*U,y0-y*U]
function scale(t){
 if(t>=1012){
  line(x0,y0,x0+10*U,y0,W,3.8)
  line(x0,y0,x0,y0-10*U,W,3.8)
 }
 for(let j=0;j<=10;j+=2){
  const x=x0+j*U,y=y0-j*U,a=1011.9+.113*j
  rule(t,x,y0,x,y0+10,a,a+.47,W,2.7)
  at('bn'+j,x,y0+44,36,t,a+.12,a+.81)
  if(!j)continue
  rule(t,x0,y,x0-10,y,a,a+.46,W,2.7)
  at('bn'+j,x0-43,y,36,t,a+.14,a+.87)
 }
}
function marker(j,x,y,col,q=1,r=8.8){
 if(q<.002)return
 const hr=r*Math.sqrt(.5)
 local(x,y,1,()=>{
  if(j<0||j===3){
   if(q>=.998){c.strokeStyle=col;c.lineWidth=3.7;c.strokeRect(-r,-r,2*r,2*r)}
   else ink('M '+(-r)+' '+(-r)+' h '+(2*r)+' v '+(2*r)+' h '+(-2*r)+' Z',col,3.7,q)
  }else if(j===0||j===1||j===2){
   if(j===0||j===2){
    line(-r,0,mix(-r,r,clamp(q*1.75)),0,col,3.75)
    if(q>.34)line(0,-r,0,mix(-r,r,clamp((q-.34)*1.54)),col,3.75)
   }
   if(j===1||j===2){
    line(-hr,-hr,mix(-hr,hr,clamp(q*1.75)),mix(-hr,hr,clamp(q*1.75)),col,3.8)
    if(q>.34)line(hr,-hr,mix(hr,-hr,clamp((q-.34)*1.54)),mix(-hr,hr,clamp((q-.34)*1.54)),col,3.8)
   }
  }else if(j===4)disk(0,0,.9*r*q,col)
  else if(j===5)box(-r*q,-r*q,2*r*q,2*r*q,col)
  else ring(0,0,r,col,3.5,1,q)
 })
}
function mid(t,m,k,q=1){
 const [x,y]=cv(m)
 if(q<.002)return
 ring(x,y,18.2,cols[k],4.2,1,q)
 disk(x,y,7.4,'#000000',q)
 ring(x,y,7.2,W,3.3,1,clamp(2*q-.85))
}
function arrowAt(t,pos,angle,a,b,col,len=103){
 const u=win(t,a,b,Math.min(.75,(b-a)/3))
 if(u<.001)return
 const [x,y]=cv(pos)
 local(x,y,1,()=>{
   const d=Math.min(1,u*1.65)
   arrow(len+18,0,mix(len+18,24,d),0,col,4.1,u,15)
 },angle)
}
function divider(t,means,a=1){
 if(a<.001||means.length!==2)return
 const [x,y]=cv(means[0]),[X,Q]=cv(means[1])
 const ang=Math.atan2(Q-y,X-x)
 scope(a,()=>{
  c.beginPath();c.rect(x0+2,y0-10*U,10*U,10*U-2);c.clip()
  local((x+X)/2,(y+Q)/2,1,()=>{
   c.setLineDash([9,12])
   line(0,-1070,0,1070,'#ADC7DF',2.5,.94)
  },ang)
 })
}
// Keep assignments while centres move, keep centres while the marks change.
// Distinct fills are used for red squares and open grey squares, as in Octave.
function graph(t,i,div=0){
 const run=runs[i],{steps,values,dataset}=run,pts=data[dataset]
 if(i>0&&t<steps[0]&&runs[i-1].dataset===dataset)return graph(t,i-1,div)
 const first=[1012.31,1315.41,1432.9][dataset]
 let j=steps.findLastIndex(a=>t>=a)
 const dt=j<0?1:steps[j+1]===undefined?.39:Math.min(.72,(steps[j+1]-steps[j])*.82)
 const u=j<0?1:smooth(t,steps[j],steps[j]+dt)
 const iv=j-j%2
 const m=j<0?[]:values[iv].map((p,h)=>j>0&&!(j%2)?p.map((v,z)=>mix(values[j-2][h][z],v,u)):p)
 if(div&&m.length)divider(t,m,div)
 const z=j<1?null:values[j%2?j:j-1]
 const last=j<3?null:values[j%2?j-2:j-3]
 const radius=dataset===0?9.6:dataset===1?8.3:7.35
 const older=i>0&&dataset===runs[i-1].dataset?runs[i-1]:null
 const spin=j===0&&older
 const prev=spin?older.values.at(-2):null
 const showprev=E(t,steps[0]-.29,steps[0]+dt*.43)
 for(const [n,p] of pts.entries()){
   if(p[0]<0||p[1]<0||p[0]>10||p[1]>10)continue
   const [x,y]=cv(p)
   const a=first+.006*n
   const v=E(t,a,a+.53)
   const k=z?z[n]:-1
   const old=prev?prev[n]:last?last[n]:-1
   const prog=spin?showprev:j%2===1?u:1
   if(old!==k&&prog<1)scope(1-prog,()=>marker(old,x,y,cols[old]||G,v,radius))
   scope(k===old?1:prog,()=>marker(k,x,y,cols[k]||G,v,radius))
 }
 if(spin)scope(1-showprev,()=>older.values.at(-1).forEach((p,h)=>mid(t,p,h)))
 if(!m.length&&dataset>0){
  const x=pts.reduce((s,p)=>s+p[0]/pts.length,0),y=pts.reduce((s,p)=>s+p[1]/pts.length,0)
  ring(...cv([x,y]),9.6,'#CBD7E3',3.5,1,E(t,first+.31,first+1.06))
 }
 for(const [k,p] of m.entries())mid(t,p,k,j?1:u)
}
function rise(t,a,b,d=.55){return win(t,a,b,Math.min((b-a)*.45,d))}
function markAt(t,coord,a,b,col){
 const [x,y]=cv(coord)
 const v=rise(t,a,b,.96)
 if(v>0)ring(x,y,17.8,col,3.1,v,E(t,a,a+.99))
}
function pulseStep(t,h){
 let u=0
 for(let k=0;k<6;k++){
  const {steps}=runs[k]
  for(let j=h;j<steps.length;j+=2){
   const q=steps[j],e=Math.min(q+3.1,steps[j+1]||steps[j]+1.45)
   if(t>q&&t<e)u=Math.max(u,rise(t,q,e,.4))
  }
 }
 if(h===1)u=Math.max(u,rise(t,1119.83,1128.78,1.3))
 return u
}
function formula(t){
 // Initialisation and allocation are recalled in the same screen positions.
 const h=E(t,1010.26,1014.66),v=E(t,1044.9,1050.82)
 const z=E(t,1116.4,1119.21)
 const w=win(t,1025.46,1031.36,1.13)
 const x=1078
 const y=268-v*171
 scope(h*(1-E(t,1114.63,1116.94)),()=>{
   at('b1',1006,y,52,t,1012.16,1013)
   letters('Initialise',1197,y,60,W,t,1012.38,1015.21)
   at('binit',1483,y,62,t,1014.96,1017.23)
   letters('at random',1304,y+103,52,Y,t,1018.57,1021.96)
   row(t,1687,y+103,63,[['bK',1023.51,1024.32],['beq',1024.41,1025.37],['bn2',1025.58,1026.57]],.24)
   underline(t,1688,y+45+103,161,1026.59,1027.87,Y,4,w)
 })
 const y1=482-v*180-z*151
 at('b2',1006,y1,52,t,1027.8,1029.22)
 letters('Assign',1170,y1,61,W,t,1029.02,1032.21)
 at('bx',1361,y1,63,t,1031.96,1033.43)
 letters('to nearest',1567,y1,55,W,t,1033.12,1035.25)
 at('bm',1764,y1,63,t,1035.02,1036.38)
 const z0=1-E(t,1044.7,1046.37)+E(t,1118.19,1119.93)
 if(z0>.001)scope(z0,()=>{
   row(t,1386,y1+119,56,[['bresp',1035.61,1036.87],['bmember',1036.5,1037.34],['bcases',1037.34,1038.11]],.19)
   underline(t,1385,y1+164,304,1038.46,1039.34,G,3.9,win(t,1038.37,1044.87,.75))
 })
 const p=pulseStep(t,1),q=pulseStep(t,2)
 line(1082,y1+49,1258,y1+49,C,4.6,p)
 const y2=440-z*39+182*(1-v)
 at('b3',1006,y2,52,t,1045.65,1046.76)
 letters('Update',1174,y2,61,W,t,1048.31,1051.84)
 line(1077,y2+51,1276,y2+51,R,4.6,q)
 const iterate=E(t,1120.35,1126.51)
 ink('M 979 401 C 904 401 904 151 979 151',G,4.1,iterate)
 ink('M 960 138 L 979 151 L 960 164',G,4.1,E(t,1125.61,1126.88))
 // First a particular mean, then k. He writes the sum signs before r.
 const g=E(t,1064.16,1066.46)
 const x2=1137
 const y3=645
 at('bm1',x2,y3,75,t,1062.14,1064.21,1-g)
 at('bmk',x2,y3,75,t,1064.38,1066.11,g)
 at('beq',1279,y3,65,t,1065.97,1066.8)
 const lx=1351,rx=1801,mx=1575
 rule(t,lx,y3,rx,y3,1072.07,1073.87,W,4.2)
 for(let j=0;j<2;j++){
  const y=y3+(j?1:-1)*119, x=1448+61*j
  at('bsum',x,y,62,t,j?1073.21:1066.71,j?1075.32:1068.52)
  at('bresp',x+126,y,68,t,j?1080.93:1077.05,j?1084.63:1080.45)
  if(!j)at('bx',x+265,y,68,t,1068.83,1071.98)
  at('bn1',x,y+76,33,t,j?1089.74:1085.21,j?1091.72:1087.86)
  at('bN',x,y-76,34,t,j?1088.96:1088.02,j?1089.92:1089.02)
 }
 const say=win(t,1094.87,1102.41,1.3)
 underline(t,x2,y3+58,147,1094.92,1096.13,R,4,say)
 underline(t,mx,y3+211,381,1096.39,1098.76,G,4,say)
}
module.exports={init,graph,scale,arrowAt,markAt,formula,cv}
