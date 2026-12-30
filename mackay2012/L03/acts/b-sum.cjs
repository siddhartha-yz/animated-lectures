'use strict'
const S=require('./b-pen.cjs')
const {W,E,scope,local,c,K,smooth,ink,disk,ring,mix,line,swipe,put,write,win,box,label,trace,stroke,poly,fill,A,G,B,L,Y,O,T,R,frac,digits,say,brace}=S
function cross(x,y,s,t,a){
 const k=smooth(t,a,a+.34)
 if(k)ink('M'+(x-.58*s)+' '+(y+.47*s)+' l'+(1.17*s)+' '+(-.97*s),R,s*.073,k)
}
function term(t,x,y,s,m,a,b,u=5e3,v=5e3){
 put('log',x-.84*s,y,s,t,a,a+.36*(b-a))
 frac(t,x+.88*s,y,s,'d'+m,'d'+(m-1),a+.36*(b-a),b)
 cross(x+.88*s,y-.665*s,s,t,u);cross(x+.88*s,y+.665*s,s,t,v)
}
function first(t){
 const slide=E(t,1146.38,1147.76),small=E(t,1057.82,1063.87)
 const x=1365-300*slide,s=86-19*small+3*slide,y=348-64*small-62*slide
 const u=(n)=>x+n*s
 put('ht',u(-4.85+small*.05),y,s,t,1007.18,1009.69)
 put('eq',u(-3.16),y,s,t,1009.72,1010.51)

 term(t,u(-.79-.06*small),y,s,64,1010.63,1013.57,5e3,1220.84)
 put('plus',u(1.40),y,s,t,1013.8,1014.32)
 term(t,u(3.75),y,s,63,1014.34,1019.21,1221.35,1221.85)
 // Board reappears after film cutaway. The first four logs now fit on one row.
 const q=slide
 if(t>=1061.78){
  scope(1-q,()=>{
   write(t,x-213,y+230,s,[['plus',1062.11,1062.84],['dots',1062.96,1064.65],['plus',1064.68,1065.41]],.19)
   term(t,x+91,y+230,s,33,1065.81,1072.41)
  })
  // Reflow when moving onto the last 20 candidate squares.
  scope(q,()=>{
   write(t,x+442,y,s*.64,['plus','dots','plus'],.136)
   term(t,x+640,y,64,33,1065.81,1072.41,1225.13,1225.75)
   cross(x+442,y,46,t,1223)
  })
 }
 const bits=E(t,1078.22,1080.55)
 scope(bits,()=>{
  const fade=E(t,1083.89,1087.84)-E(t,1120.45,1123.87)
  const move=E(t,1123.71,1127.23)
  const yy=121-62*q,xx=x+157*q
  const p=smooth(t,1124.21,1126.51)
  if(p)brace(xx,y-94,741+360*q,-31,Y,p)
  scope(1-fade,()=>{
   scope(1-E(t,1123.5,1124.63),()=>{put('one',xx-64,727,71);label('bit',xx+25,727,63,Y)})
   scope(move,()=>{put('one',xx-64,yy,54);label('bit',xx+25,yy,48,Y)})
  })
 })
 const highlight=win(t,1109.43,1118.83,.86)
 scope(highlight,()=>{
  write(t,1301,732,70,[['x',1110.59,1111.03],['le',1111.09,1111.86],['d31',1111.87,1113.13],['q',1113.12,1113.68]],.17)
  put('one',1571,732,63,t,1114.71,1115.6)
  say('bit',1645,732,53,Y,t,1115.59,1116.03)
 })
}
function second(t){
 const y=452,s=63
 put('plus',728,y,s,t,1150.53,1151.14)
 term(t,889,y,s,32,1151.16,1154.16,1226.06,1226.58)
 write(t,1121,y,s,[['plus',1154.16,1154.48],['dots',1154.49,1155.08],['plus',1155.08,1155.38]],.09)
 cross(1120,y,43,t,1227.18)
 term(t,1353,y,s,21,1171.26,1176.68,1229.64,1230.41)
 put('plus',1496,y,s,t,1177.41,1178.21)
 put('log',1601,y,s,t,1179.29,1181.36)
 put('d20',1725,y,s,t,1181.52,1183.61)
 cross(1725,y,66,t,1231.57)
 const draw=smooth(t,1189.39,1190.88)
 if(draw)brace(1665,405,255*draw,-21,R,draw)
 put('jump',1623,340,57,t,1190.9,1192.59)
 say('bits',1731,340,46,R,t,1192.63,1193.97)
 scope(win(t,1160.68,1170.03,1.17),()=>{
  write(t,249,622,67,['P','lp','nn','rp','eq'],.07)
  frac(t,471,622,62,'d19','d20',1165.6,1168.07)
 })
}
function finish(t){
 const collapse=E(t,1235.78,1239.21)
 const yy=707-287*collapse
 const x=1191+136*collapse
 put('eq',x-246,yy,84,t,1195.82,1196.51)
 put('six',x-118,yy,88,t,1197.48,1198.33)
 say('bits',x+21,yy,72,Y,t,1198.37,1199.85)
 swipe(x-32,yy+69,263,Y,smooth(t,1199.86,1200.86))
 swipe(x-34,yy+82,251,Y,smooth(t,1200.86,1201.47))
 const a=1
 // Return to the hit square when MacKay says the submarine has been located.
 scope(a,()=>{
   const pack=E(t,1236.75,1239.60)
   const px=358+68*pack,py=445,ss=.723+.136*pack
   require('./b-sea.cjs').sea(t,px,py,ss)
 })
 const k=E(t,1236.03,1238.63)
 scope(k,()=>{
   put('ht',1058,221,77)
   put('eq',1197,221,81,t,1234.12,1235.46)
   put('log',1366,221,89,t,1236.71,1239.63)
   put('d64',1548,221,94,t,1239.67,1241.33)
 })
 scope(E(t,1248.96,1251.71),()=>{
  put('log',1194,685,74)
  frac(t,1350,685,68,'d1','pp',1249.64,1251.91)
 })
}
function draw(t){
 if(t<1135)scope(win(t,1006,1133.94,1.28)*(1-win(t,1022.17,1058.96,1.12)),()=>first(t))
 if(t>1147.83&&t<1237)scope(win(t,1148.85,1236.74,1.62),()=>{first(t);second(t)})
 if(t>=1192.81&&t<1273)scope(1-E(t,1267.54,1272.94),()=>finish(t))
}
module.exports={init:S.init,draw}
