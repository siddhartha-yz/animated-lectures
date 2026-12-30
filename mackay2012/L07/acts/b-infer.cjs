// Board 27–30. Align the verbal “upstairs/downstairs” with a single
// fraction bar. Matching branch colours identify every numerical factor.
const {W,K,Y,C,V,G,T,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,
       scope,slant,ink,hand,letters,underline,fly,arc,local}=require('./ink.cjs')
const {prior,chan,tally,rate}=require('./b-input.cjs')
async function init(){
 await load({
  bl1:[M`P(y=1\mid x=1)`,C],bl0:[M`P(y=0\mid x=1)`,Y],
  by0:['P(y=0)',G],by1:['P(y=1)',G],bu0:['0.82',G],bu1:['0.18',G],
  bsum:'\\sum',bindex:['x',V],bprim:[M`\prime`,V],bxp:[M`P(x')`,V],
  bleft:[M`P(y=1\mid x`,C],bright:[')',C],bprimC:[M`\prime`,C],
  bcorr:['0.9',C],bflip:['0.1',Y],btimes:M`\times`,bplus:'+',bone:'1',b0:['0.01',Y],b81:['0.81',C],
  bres1:[M`\dfrac12`,Y],bres0:[M`\dfrac1{82}`,Y],blow:['{<}\\,0.1',T],
  bguess:[M`\tfrac12\,?`,T]
 })
}
function highlight(t,k,d=1){return Math.max(0,...k.map(([a,b])=>win(t,a,b,Math.min(d,(b-a)/2))))}
function board(t){
 const shift=E(t,1178.47,1183.65)
 const x=mix(415,960,shift),y=mix(396,267,shift),z=mix(.92,.83,shift)
 const swap=E(t,1064.11,1068.02),all=E(t,1173.17,1178.76),on=.28+.72*all
 const a=mix(on,1,swap),b=mix(1,on,swap)
 const stay1=highlight(t,[[946.7,952.1],[982.3,993.3],[1006.55,1012.95],[1035,1038.2]])
 const flip0=highlight(t,[[1012.62,1021.57],[1024.92,1029],[1035.41,1039.3]])
 const flip1=highlight(t,[[1103.58,1107.61],[1112.97,1116.29],[1121.35,1124.16],[1129.69,1133.85],[1135,1138.51]])
 const stay0=highlight(t,[[1140.73,1152.82]])
 const back=highlight(t,[[1216.13,1224.72]],1.77)
 chan(t,x,y,z,{edges:[stay0,flip0,Math.max(flip1,back),stay1],alpha:[a,b*(1-.71*back),a,b*(1-.71*back)]})
 scope(1-E(t,1173.42,1176.64),()=>{
  rate(t,415,86,59)
  const p0=prior(t,415,709,53,0),p1=prior(t,415,812,53,1)
  const h0=highlight(t,[[1018.23,1025.43],[1143.81,1147.43]])
  const h1=highlight(t,[[943.95,946.78],[993.29,998.71],[1006.41,1010.81],[1108.24,1113.31],[1126.5,1129.94]])
  slant(415,750,315,t,1018.22,1018.87,V,h0)
  slant(415,852,315,t,944,944.62,V,h1)
 })
}
function chalkBar(x,y,w,t,a,b){along(x-w/2,y,x+w/2,y,E(t,a,b),W,3.3)}
function brace(x,y,w,t,a,b){
 const u=w/100
 // Draw on the full-size canvas to keep line weight constant.
 ink('M '+(x-w/2)+' '+y+' c '+[u,17,3*u,17,21*u,17].join(' ')+
 ' c '+[22*u,0,27*u,-1,29*u,18].join(' ')+' c '+[2*u,-19,7*u,-18,29*u,-18].join(' ')+
 ' c '+[18*u,0,20*u,0,21*u,-17].join(' '),G,3.6,ramp(t,a,b))
}
function full(t,i){
 const pts=i?[[933.62,934.61],[935.97,940.91],[941.14,943.84],[951.12,951.86],[952.18,956.58]]:
 [[1078.76,1079.58],[1102.86,1107.48],[1107.65,1110.29],[1112.6,1113.75],[1114.68,1118.98]]
 const [eq,l,p,b,y]=pts
 const x=1496,h=178,s=50

 const v=row(t,x,h-55,s,[['bl'+i,...l],['bx1',...p]],.21)
 chalkBar(x,h,583,t,...b)
 const d=row(t,x,h+55,s,[['by'+i,...y]])[0]
 if(i){
  hand('prior',v[1].x,57,.5,t,944.01,946.25,V,6.1)
  letters('likelihood',v[0].x,57,44,C,t,947.01,950.69)
  underline(v[0],t,981.87,983.05,993.14,C,3,8)
  underline(v[1],t,993.51,994.51,998.93,V,3,8)
 }else{
  underline(v[1],t,1109.78,1111.08,1113.57,V,3,6)
  underline(v[0],t,1113.21,1113.97,1116.28,Y,3,6)
  underline(d,t,1117.93,1118.99,1122.24,G,3,6)
 }
}
function denom(t){
 scope(1-E(t,978.46,982.32),()=>{
  fly([[1369,237],[1271,263],[1032,318],[1139,375]],E(t,957.78,959.62),G,4.1,18)
  const x=1202,y=368
  mark('bsum',x,y,69,t,959.91,962.33)
  mark('bindex',x-2,y+78,43,t,962.39,963.58)
  mark('bprim',x+18,y+62,30,t,974.31,974.62)
  const dx=E(t,972.32,973.64)*.24
  const v=row(t,x+61,y,49,[['bleft',964.58,971.87],['bright',971.99,972.41,1,dx],['bxp',974.7,977.31,1,.21]],0,0)
  mark('bprimC',v[0].r+7,y-24,36,t,973.03,973.84)
 })
}
function numbers(t,i){
 // In the first case MacKay writes products. In the second he writes 0.01 and 0.81 directly.
 const x=1217,h=i?529:428,w=i?635:391,s=i?59:62
 const dates=i?[[979.29,980.44],[989.47,992.06],[992.12,992.98],[996.35,999.03],[999.45,1000.34]]:
 [[1120.21,1121.04],[1121.12,1122.94],[1122.97,1123.51],[1123.56,1125.28],[1125.33,1126.16]]
 const [e,l,m,p,k]=dates
 mark('nq',x-w/2-56,h,s,t,...e)
 const num=row(t,x,h-59,s,[[i?'bcorr':'bflip',...l],['btimes',...m],['bv1',...p]],.12)
 chalkBar(x,h,w,t,...k)
 if(i){
  const d=row(t,x,h+59,s,[['bcorr',1005.88,1007.37],['btimes',1007.38,1007.95],['bv1',1007.96,1009.87],
   ['bplus',1013.47,1014.38,1,.19],['bflip',1016.21,1018.18,1,.19],['btimes',1018.18,1018.78],['bv0',1018.86,1020.69]],.12)
  underline(d[6],t,1023.58,1024.31,1025.91,V,4,13)
  underline(d[4],t,1025.67,1026.46,1029.12,Y,4,13)
  for(let u of [0,4])underline({l:d[u].l,r:d[u+2].r,y:d[u].y,size:s},t,1034.92+(u?.84:0),1035.87+(u?.84:0),1038.48,u?Y:C,4,11)
  brace(x,h+114,w,t,1038.15,1039.89)
  mark('nq',1607,h,s,t,1050.61,1051.21)
  // Recall exactly the B row from the poll; the check is drawn when it is chalked.
  local(0,-70,1,()=>tally(t,1,win(t,1053.98,1063.15,1.39)))
  ink('M 1243 341 L 1258 358 L 1289 312',G,6,E(t,1056.13,1057.15))
 }else{
  const d=row(t,x,h+59,s,[['b0',1134.82,1137.33],['bplus',1137.62,1138.59],['b81',1149.26,1152.09]],.19)
  underline(num[2],t,1126.45,1127.82,1130.09,V,4,4)
  underline(num[0],t,1129.58,1130.67,1133.08,Y,4,4)
  brace(x,h+91,w,t,1152.72,1154.09)
  mark('nq',1480,h,s,t,1168.24,1169.16)
  for(let j=0;j<2;j++)slant(1599,h+85+j*13,97,t,1171.85+j*.54,1172.37+j*.54,Y)
 }
}
function marginal(t,i,x,y,s){
 const stamps=i?[[1040.13,1043.98],[1044.21,1044.72],[1044.74,1047.72]]:
 [[1154.33,1157.08],[1157.12,1157.83],[1157.88,1161.47]]
 return row(t,x,y,s,[['by'+i,...stamps[0]],['nq',...stamps[1]],['bu'+i,...stamps[2]]],.21)
}
function answer(t,i){
 const moveAgain=E(t,1174.57,1178.97),start=E(t,1063.14,1069.52)
 const toFinal=i?moveAgain:E(t,1176.47,1180.76),u=i?start:toFinal
 const x=i?446:1474
 const center=i?mix(1252,x,toFinal):x,y=i?mix(710,664,toFinal):664
 const z=mix(51,59,toFinal)
 const v=layout(center,y,z,['bp'+i,'nq','bres'+i],.25)
 const post=i?[934,178,50,0,1]:[934,178,50,1071.91,1078.65]
 const eq=i?[1158,178,50,933.62,934.61]:[1158,178,50,1078.76,1079.58]
 const result=i?[1712,529,68,1051.38,1053.73]:[1599,428,68,1169.31,1171.83]
 for(let n=0;n<3;n++){
  const [x0,y0,s,a,b]=[post,eq,result][n],dst=v[n]
  const alpha=n===1&&!i?1-win(t,1097.11,1102.94,.62):1
  const s1=mix(s,z,u)
  mark(dst.k,mix(x0,dst.x,u),mix(y0,dst.y,u),s1,t,a,b,alpha)
 }
 const xx=i?mix(1217,mix(1252,x,toFinal),u):mix(1217,x,toFinal)
 const yy=i?mix(743,834-24*toFinal,u):mix(595,810,u)
 const r=marginal(t,i,xx,yy,mix(54,59,toFinal))
 const pick=highlight(t,i?[[1184.13,1188.64]]:[[1185.17,1189.43],[1217.59,1224.53]],1.21)
 const probs=highlight(t,i?[[1190.16,1195.91],[1201.75,1204.66]]:[[1195.22,1198.22],[1199.84,1202.25]],.73)
 slant(center,741,565,t,1183.57,1185.13,Y,pick)
 slant(r[2].x,852,110,t,1190.15,1191.22,G,probs)
}
function sum(t){
 const h=win(t,1197.98,1216.32,2.09)
 scope(h,()=>{
  const s=55
  const slots=layout(960,790,s,['bu1',['bplus',1199.37,1200.68],'bu0',['nq',1203.64,1204.37],['bone',1204.45,1205.15]],.22)
  for(let j of [0,2])slots[j]={...slots[j],a:j?1199.88:1201.68,b:j?1201.23:1203.23}
  paint(t,slots)
 })
}
function draw(t){
 board(t)
 scope(1-E(t,1062.25,1064.45),()=>{
  full(t,1);denom(t);numbers(t,1)
 })
 if(t>=1070){
  scope(1-E(t,1173.74,1176.18),()=>{
   full(t,0);numbers(t,0)
   mark('bguess',1342,187,63,t,1090.16,1091.75,1-E(t,1093.55,1095.24))
   mark('blow',1227,179,63,t,1097.83,1099.75,1-E(t,1101.09,1102.73))
  })
  answer(t,0)
 }
 answer(t,1)
 if(t>=1197.98)sum(t)
}
module.exports={init,draw,answer,marginal}
