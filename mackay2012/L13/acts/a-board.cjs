// First board: the three representations are written from left to right.
// The board's large hat is added AFTER the bracket; it is not part of phi.
const S=require('./ink.cjs'),O=require('./a-open.cjs')
const {W,C,G,B,V,Y,T,R,c,E,mix,scope,slip,letters,slant,mark,line,along,stroke,win,ink,row,layout,paint,under}=S
const data={
  aExp:'e',aEx:['E(x)',Y],aPhi:['\\phi',C],aPhix:['\\phi(x)',C],
  aSx:['x^{(r)}',G],aTilde:'\\sim',aPr:['P',R],
  aL:'\\langle',aR:'\\rangle',aRsub:['{}_{P}',R],aSum:'\\sum_x',aSig:'\\sum',
  aCount:['R',G],aLS:['\\phi\\big(',C],aRS:['\\big)',C],
}
function moustache(x,h,w,t,a,b,col){
 const r=w/2,d=w*.13
 const path=`M `+(x-r)+' '+h+' q 5 '+d*.61+' '+r*.6+' '+d*.61+
   ' q '+r*.31+' '+(-.5)+' '+r*.4+' '+d*.39+
   ' q '+r*.09+' '+(-d*.39)+' '+r*.4+' '+(-d*.39)+
   ' q '+r*.56+' 0 '+r*.6+' '+(-d*.61)
 ink(path,col,3.5,E(t,a,b))
}
function definition(t){
  mark('aP',444,197,98,t,94.93,96.24)
  mark('eq',651,197,94,t,96.95,97.59)
  mark('aPstar',872,116,84,t,97.70,100.33)
  along(733,197,1011,197,E(t,100.96,101.64),W,4.7)
  mark('aZ',872,266,85,t,101.72,102.74)
  mark('eq',1093,197,94,t,104.42,104.89)
  mark('aExp',1210,140,104,t,105.03,105.54)
  mark('minus',1265,83,65,t,105.68,105.99)
  mark('aEx',1381,83,66,t,106.10,107.69)
  along(1170,197,1492,197,E(t,107.95,108.28),W,4.7)
  mark('aZ',1331,266,85,t,108.39,109.14)
  moustache(1381,131,134,t,111.23,112.41,Y)
  ink('M1366 167 l8 8 l22 -18',G,4.8,E(t,112.41,113.14))
  scope(win(t,114.33,118.9),()=>slant(480,262,70,t,114.33,115.15,C))
}
function first(t){
 const small=E(t,137.1,141.49)
 scope(1-E(t,138.13,140.64),()=>{
  O.introMethods(t)
  letters('Can evaluate',1459,504,66,W,t,122.25,126.88,1,{align:'right'})
  mark('aE',1573,504,86,t,127.35,128.49)
  S.hand('not',1395,664,.95,t,130.31,131.62,R)
  mark('aZ',1573,664,86,t,131.81,133.16)
  slant(1573,733,84,t,134.11,135.05,V,win(t,134.11,137.59))
 })
 const u=E(t,184.09,187.91)
 scope(1-u,()=>slip(960,197-52*small-19*u,1-.22*small,()=>definition(t),960,197))
}
function tasks(t){
 const u=E(t,185.75,189.38),v=E(t,219.72,223.54)
 const a=1-E(t,217.81,221.74)
 const y1=407-259*u,y2=650-277*u
 scope(a,()=>{
   letters('Problem 1',416,y1,65,Y,t,140.89,143.39)
   letters('Problem 2',416,y2,65,Y,t,143.65,146.48)
   letters('Samples',861,y1,59,W,t,148.07,149.97)
   const one=row(t,1251,y1,84,[['aSx',150.51,152.61],['aTilde',152.73,153.33],['aPr',153.49,154.59]],.255)
   mark('aL',755,y2,102,t,156.39,157.47)
   mark('aPhi',815,y2,84,t,160.59,162.54)
   mark('aR',875,y2,102,t,163.12,164.60)
   mark('aRsub',919,y2+40,78,t,164.71,165.80)
   mark('eq',1047,y2,80,t,167.51,168.19)
   const values=row(t,1403,y2,81,[['aSum',168.46,171.26],['aP',171.40,173.14],['aPhix',173.32,175.54]],.212)
   moustache(values[1].x,y2+58,values[1].w,t,177.22,178.18,R)
   slant(values[2].x,y2+66,values[2].w,t,179.44,180.59,C,win(t,179.38,183.82))
   under(one[0],t,185.12,189.19,G,.82)
   under(one[0],t,206.09,211.52,G,.82)
   slant(416,y1+63,307,t,215.58,216.45,Y,win(t,215.58,218.43))
   slant(416,y2+63,307,t,216.59,217.42,Y,win(t,216.59,219.88))
 })
 scope(1-E(t,225.42,229.81),()=>slip(1135-667*v,673-229*v,1-.24*v,()=>{
   mark('aL',755,678,102,t,197.60,198.07)
   mark('aPhi',815,678,84,t,198.12,198.62)
   mark('aR',875,678,102,t,198.57,199.19)
   ink('M724 599 L815 542 L906 599',Y,5.3,E(t,199.31,200.10))
   mark('eq',1047,678,80,t,201.52,202.09)
   const sum=row(t,1330,592,75,[['aSig',202.90,204.11],['aLS',204.54,205.65,1,.22],['aSx',205.76,207.21],['aRS',207.25,207.76]],.075)
   along(sum[0].l-32,678,sum.at(-1).r+32,678,E(t,207.95,208.68),W,4.9)
   mark('aCount',1330,760,81,t,208.88,209.73)
   slant(1330,818,92,t,210.04,211.24,G,win(t,210.01,213.34))
 },1135,673))
}
module.exports={data,first,tasks}
