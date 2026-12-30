// pp.17–21. The orientation is MacKay's: top, lower right, lower left.
// Intersections 1=(1,3), 2=(1,2), 3=(1,2,3), 4=(2,3).
const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box}=S
const colors=[C,Y,V]
const pos=[[-102,-55],[102,-55],[0,0],[0,131],[0,-209],[197,110],[-197,110]]
const cc=[[0,-115],[107,67],[-107,67]]
const H=['1110100','0111010','1011001']
async function init(){
 const d={one74:[math`\tfrac47`,C],ord74:[math`\sim f^2`,G],rate1:math`1`,hm74:[math`(7,4)`,C],bsy:['f',Y],bRc:['R',C]}
 for(let j=0;j<7;j++){
  d['bc'+j]=[(j<4?'s_':'t_')+(j+1),j<4?W:colors[j-4]]
  d['br'+j]=['r_'+(j+1),W]
 }
 for(let j=0;j<3;j++)d['bracket'+j]=[String(j+1),colors[j]]
 await load(d)
}
function venn(t,x,y,s,kind=0,highlight=[],nums=0){
 local(x,y,s,()=>{
  for(let i=0;i<3;i++){
   const a=(kind?1161.61:1131.08)+1.02*i
   const [u,v]=cc[i]
   const f=highlight[i]||0
   if(f)disk(u,v,187,colors[i],.14*f)
   ring(u,v,187,colors[i],4.6+f*3,1,smooth(t,a,a+1.06),i*.7-1.15)
   if(nums){
    const [xx,yy]=[[-193,-284],[335,244],[-323,242]][i]
    dot('bracket'+i,xx,yy,49,t,[1296.15,1299.14,1300.69][i],[1298.18,1300.43,1301.86][i])
    ring(xx,yy,39,colors[i],3,1,E(t,1297.21+1.92*i,1298.5+1.92*i))
   }
  }
  for(let j=0;j<7;j++){
   const a=kind?[1165.83,1168.25,1169.63,1170.33,1171.24,1171.86,1172.47][j]:[1140.01,1141.28,1142.17,1143.17,1153.74,1155.54,1157.01][j]
   const [u,v]=pos[j]
   dot((kind?'br':'bc')+j,u,v,57,t,a,a+(j>=2&&kind?.54:1.11))
  }
 })
}
function face(x,y,col,t,a,smile){
 local(x,y,1,()=>{
  const v=smooth(t,a,a+.65)
  ring(0,0,42,col,3.8,1,v,-1.42)
  for(let i=-1;i<=1;i+=2)disk(i*14,-11,3.8*E(t,a+.42,a+.72),col)
  ink('M-20 '+(smile?6:20)+' Q-4 '+(smile?39:-13)+' 21 '+(smile?6:20),col,4,smooth(t,a+.64,a+1.14))
 })
}
function rate(t){
 const x=985,y=695,w=684,h=408
 const x1=x+w,x2=x+w*4/7
 const y1=y-h,y2=y-h*.43
 rule(t,x,y,x,y1-128,1218.59,1219.85,W,4,1,21)
 rule(t,x,y,x+w+122,y,1219.91,1221.48,W,4,1,21)
 dot('bRc',x+w+113,y+68,66,t,1222.02,1223.61)
 dot('rate1',x1,y+68,62,t,1224.23,1225.57)
 rule(t,x1,y-7,x1,y1,1225.65,1226.69,Y,3)
 rule(t,x1,y1,x,y1,1226.74,1227.76,Y,3)
 dot('bsy',912,y1,74,t,1227.74,1228.84)
 ring(x1,y1,10,Y,4,1,E(t,1227.53,1228.12))
 dot('ord74',864,y2,59,t,1230.38,1233.24)
 rule(t,x,y2,x2,y2,1230.21,1232.54,G,3)
 disk(x2,y2,10*E(t,1232.41,1233.35),G)
 dot('hm74',x2-44,y2-76,65,t,1234.32,1236.24)
 rule(t,x2,y2,x2,y,1236.36,1237.84,G,3)
 dot('one74',x2,y+74,64,t,1237.59,1239.92)
}
function draw(t){
 const a=E(t,1107.88,1108.73)
 const zoom=E(t,1132.76,1139.85),left=E(t,1158.42,1164.55),grow=E(t,1212.8,1220.04)
 const last=E(t,1246.71,1254.91)
 const x=970-456*left-122*grow+53*last
 const y=421-69*zoom+34*grow+65*last
 const s=1.08-.12*left-.07*grow+.11*last
 const v=E(t,1125.23,1131.03)
 scope(a,()=>{
  local(x,440+305*v,1+.26*(1-v),()=>{
   dot('hm74',-185*(1-v),0,76,t,1108.01,1109.98,1-last)
   letters('Hamming code',125,0,62,W,t,1110.14,1113.51,1-v)
  })
  if(t>1130)venn(t,x,y,s,0,[0,1,2].map(i=>win(t,1149.02+.54*i,1152.51+.56*i,.58)))
 })
 const sm=E(t,1172.72,1178.51)
 const back=E(t,1203.06,1207.86)
 if(t>1160&&t<1221)scope(1-grow,()=>{
  const u=1439,v=389-140*sm+114*back
  venn(t,u,v,.95-.28*sm+.17*back,1)
  const ypos=527+191*back
  letters('syndrome',u,ypos,64,W,t,1177.54,1180.61)
  scope(1-E(t,1200,1203.12),()=>{
   face(u-82,622,R,t,1180.56,false)
   face(u+82,622,G,t,1182.14,true)
   rule(t,u,614,u,724,1184.73,1186.24,W,3.8,1,16)
   letters('most probable explanation',u,787,57,T,t,1187.02,1194.32)
  })
  const k=win(t,1197.57,1204.64,1.6)
  rule(t,1097,355,862,355,1198.25,1200.78,T,4,k,19)
 })
 scope(1-E(t,1218.7,1221.6),()=>{
  rule(t,736,836,988,836,1213.79,1216.23,Y,3.6,1,15)
  letters('one error',500,836,57,Y,t,1208.94,1212.57)
  letters('detected and corrected',1425,836,57,G,t,1215.94,1217.24)
 })
 if(t>1218.5)scope(1-E(t,1244.14,1248.41),()=>rate(t))
}
module.exports={init,draw,venn,pos,cc,H,colors,face}
