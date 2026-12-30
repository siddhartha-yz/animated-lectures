// A genuine Kraft tree in the order of MacKay's 11 code words (board 22).
// The array starts in alphabetic order as it did on the blackboard.
// After the bars retract, the large c travels outside the moving column.
const S=require('./ink.cjs'),B=require('./b-board.cjs')
const {E,mix,scope,win,slant,along,mark,letters,writeBits,slip,local,W,C,Y,G,B:blue,R,V,O,disk,box,row,hand,brace,layout,paint,move,ink,line,c}=S
const alphabet='abcdefghijk'
const code={a:'00000',b:'00001',c:'1',d:'00010',e:'00011',f:'0100',g:'0101',h:'0110',i:'0111',j:'0010',k:'0011'}
const ordered=Object.keys(code).sort((a,b)=>code[a]<code[b]?-1:1)
const p=[1300.21,1302.72,1291.36,1304.63,1306.62,1308.72,1310.61,1311.12,1311.90,1312.51,1313.10]
const when=[1286.49,1287.78,1289.03,1295.80,1296.31,1296.91,1297.47,1297.74,1298.11,1298.46,1298.97]
async function init(){
 const data={cPro:['0.990',Y],cRare:['0.001',C],cLL:['1.034',G],cHH:['0.11',V],cLLT:['\\ll',W],cHOne:['1',Y],c16:['16',C],c6:['6',C],c50:['50^{16}',Y],cRun:['0',G]}
 for(let a of alphabet)data['prob'+a]=[a,a==='c'?Y:W]
 await S.load(data)
}
function last(t){
  const u=E(t,1268.80,1272.31)
  scope(1-E(t,1270.30,1272.31),()=>slip(960,440-172*u,1-.43*u,()=>{
   B.game(1267,{first:105,width:52.5,y:184,gap:58,size:48.825,counts:true})
   for(let j=0;j<33;j++)if(!B.no[j])slant(105+52.5*j,254,45.5,1,-1,0,G)
  }))
}
function intro(t){
 if(t<1272.31)last(t)
 const lift=E(t,1281.06,1286.74)
 const u=1-E(t,1295.08,1297.72)
 scope(u,()=>slip(960,582-447*lift,1-.16*lift,()=>{
   letters('Typical',339,440,83,W,t,1270.64,1272.89)
   letters('context-dependent',846,440,83,C,t,1272.98,1278.88)
   letters('prediction',1399,440,83,W,t,1278.99,1283.69)
 }))
}
function bars(t){
 const s=E(t,1294.74,1300.65)
 const x=662-256*s
 const h=win(t,1316.69,1326.36,1.1)
 const o=E(t,1328.06,1330.74)
 const side=E(t,1332.39,1333.75)
 const growth=E(t,1328.95,1332.32)
 const gap=65+23*(1-s)
 for(let j=0;j<11;j++){
   if(t<when[j])continue
   const ch=alphabet[j],large=ch==='c'
   const active=large?Y:C
   const a=large?1326.48:1318.55+(j>2?j-1:j)*.39
   const z=win(t,a,large?1329.38:1326.03,.63)
   const start=large?1328.94:j>8?1330.10:1329.18
   const end=large?1331.27:j>8?1332.91:1332.13
   const y=336-229*s+gap*mix(j,ordered.indexOf(ch),E(t,start,end))
   let ex=0
   if(large)ex=-322*win(t,1328.42,1332.23,.92)
   if(j>8)ex=327*win(t,1329.32,1333.43,.83)
   const x1=x+ex, x2=x1+162
   const accent=win(t,1337.31+(large?0:1.35),1342.52,.68)
   const xbar=x+289
   const q=E(t,p[j],p[j]+(j<6?1.47:.73))
   mark('prob'+ch,x1,y,63+4*z-10*growth,t,when[j],when[j]+.57)
   mark(large?'cPro':'cRare',x2,y,58-11*growth,t,p[j],p[j]+(large?2.87:j<6?1.90:.88))
   const width=(large?.99:.001)*894*q*(1-o)
   if(width>0)box(xbar,y-12,width,24,active)
   if(q*(1-o)>.002)along(xbar,y-14,xbar,y+14,q,active,3.2,1-o)
   if(z>0)slant(x2,y+25,152,t,a,a+.42,G,z,3.5)
   if(accent>0)slant(x1,y+23,42,t,1337.41+(large?0:1.35),1338.06+(large?0:1.35),G,accent)
   const n=ordered.indexOf(ch)
   const b=1342.14+n*.154
   writeBits(t,code[ch],112,y,49,b,b+(large?.40:1.22),.78,0)
 }
}
// The first bit of the short code is 1. Each merge of two rare symbols
// gets an upstroke and a downstroke in the rhythm of the spoken sound effect.
function tree(t){
 const when={'0000':1333.63,'0001':1334.14,'001':1334.60,'010':1335.01,'011':1335.26,'000':1335.39,'01':1335.57,'00':1335.77,'0':1336.00,'':1337.91}
 const maps={}
 ordered.forEach((ch,j)=>{maps[code[ch]]=[689,107+65*j]})
 for(const prefix of ['0000','0001','001','010','011','000','01','00','0','']){
   const top=maps[prefix+'0'],bottom=maps[prefix+'1']
   const y=.5*(top[1]+bottom[1]),x=1778-219*prefix.length
   maps[prefix]=[x,y]
   let a=when[prefix]
   for(const [j,[xx,yy]] of [top,bottom].entries()){
     const co=j?Y:C
     let b=a+.46
     if(!prefix){
       a=j?1337.58:1339.54
       b=j?1339.46:1341.34
     }
     const h=win(t,1350.72,1355.92,1.05)
     const active=(!prefix?1:0)*h
     along(xx,yy,x,y,E(t,a,b),co,4.4+2.5*active)
     if(!prefix){
       const bit=j?'bit1':'bit0'
       const xx0=j?1191:1637
       const pivot=(xx0-xx)/(x-xx)
       mark(bit,xx0,mix(yy,y,pivot)+(j?53:-51),62,t,1341.25+j*.38,1342.10+j*.38)
     }
   }
   disk(x,y,(prefix?5.7:8.9)*E(t,prefix?a+.34:1341.19,prefix?a+.59:1341.46),W)
 }
}
function dist(t){
 if(t<1286.43)return
 const pull=E(t,1344.50,1348.37),off=E(t,1365.91,1369.78)
 scope(1-off,()=>slip(960-371*pull-203*off,444,1-.37*pull-.31*off,()=>{
   bars(t);if(t>1333.48)tree(t)
 }))
}
const entropy=-(.99*Math.log2(.99)+.01*Math.log2(.001))
function compare(t){
 if(t<=1346.21)return
 const x=1472-991*E(t,1367.34,1371.26)
 const shift=E(t,1364.72,1367.57)
 const top=330-93*shift
 for(const j of [0,1]){
  const y=top+219*j,a=j?1356.71:1346.52,b=j?1358.29:1347.87
  const start=j?1359.70:1348.42
  const u=j?1364.72:1355.83
  const h=E(t,u,u+2.41)
  mark(j?'H':'L',x-209,y,78,t,a,b)
  mark('eq',x-111,y,64,t,b,b+.67)
  mark(j?'cHH':'cLL',x+43-20*j,y,77,t,start,j?1362.48:1352.13)
  letters('bits',x+226-43*j,y,62,W,t,j?1362.79:1353.02,j?1364.44:1355.86)
  if(h>0)box(x-285,y+86,570*h*(j?entropy/1.034:1),22,j?V:G)
 }
 const lift=E(t,1370.21,1371.79)
 if(lift>0){
   const center=1306
   letters('If we use a symbol code,',center,204,73,W,t,1371.72,1376.74)
   letters('we’re obliged to',center,335,71,W,t,1378.12,1381.62)
   letters('emit',center-246,452,72,W,t,1381.81,1383.32)
   mark('ge',center-90,446,72,t,1383.83,1384.68)
   mark('cHOne',center+15,445,84,t,1384.72,1385.19)
   letters('bit per',center+175,452,70,Y,t,1385.29,1388.11)
   letters('source character',center,553,68,Y,t,1388.50,1392.84)
   letters('even if',center-135,735,70,W,t,1399.88,1402.66)
   row(t,center+137,734,73,[['H',1402.85,1403.87],['cLLT',1403.99,1405.10],['one',1405.14,1405.78]],.19)
 }
}
function draw(t){
 if(t<1301)intro(t)
 dist(t)
 if(t>=1346.21&&t<=1417.58){
   const p=E(t,1412.87,1416.93)
   scope(1-E(t,1415.02,1416.84),()=>slip(960+502*p,440,1-.53*p,()=>compare(t)))
 }
}
module.exports={init,draw,tree,bars,compare}
