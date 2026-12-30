// Board 1296–1392. The 21 entries below follow his three sets of positions.
const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box}=S
const cir=require('./b-circles.cjs')
const {H,venn,colors,pos}=cir
async function init(){
 const d={Hmat:[math`\mathbf H`,G],Ht:[math`\mathbf t`,C],Hr:[math`\mathbf r`,T],Hn:[math`\mathbf n`,Y],Hnh:[math`\hat{\mathbf n}`,O],Hz:[math`\mathbf z`,V],zeroB:[math`\mathbf 0`,W],heq:'=',hplus:'+',hopen:'(',hclose:')',hmod:math`\mathrm{mod}\ 2`,h74:[math`(7,4)`,C],hN7:[math`N=7`,C],hK4:[math`K=4`,T],hM3:[math`M=3`,Y],h0:['0',W],h1:['1',G],f1:['1',R],hzt:['1',V],hz0:['0',V],hNo:['N',V],hMo:['M',Y],hKo:['K',T],hNeg:'-',hRate:['R',C],hfrac:math`\frac KN`,hhup:math`\longrightarrow`,hID:[math`I_3`,Y],hbig:[math`H`,G],hQ:['?',Y]}
 for(let i=0;i<3;i++)d['h1c'+i]=['1',colors[i]]
 await load(d)
}
function bracket(t,x,lo,hi,dir,a,b,col=W,w=4,pad=18){
 const d=pad*dir
 ink('M '+(x+d)+' '+lo+' h '+(-d)+' v '+(hi-lo)+' h '+d,col,w,smooth(t,a,b))
}
function braces(t,x,y,w,h,a,b,col){
 const q=w*.5,dy=h*.63
 ink('M '+(x-q)+' '+y+' c 8 '+dy+' 30 '+dy+' '+(q*.6)+' '+dy+' s '+q*.32+' 0 '+q*.4+' '+(h-dy)+' c 14 '+(dy-h)+' 36 '+(dy-h)+' '+(q*.5)+' '+(dy-h)+' S '+(x+q-9)+' '+(y+dy)+' '+(x+q)+' '+y,col,4,smooth(t,a,b))
}
function mat(t,x,y,s,kind=0,col=-1,dotspot=0){
 local(x,y,s,()=>{
   const right=E(t,1289.46,1294.42)
   const l=kind?0:1247.83
   const awake=kind?1:1-E(t,1293.21,1296.2)+E(t,1306.92,1313.12)
   const entries=kind?null:[
    [1307.79,1308.12,1308.51,1308.98,1309.4,1310.47,1310.89],
    [1321.41,1318.36,1318.86,1319.52,1321.83,1320.85,1321.92],
    [1327.85,1329.79,1328.28,1328.69,1330.33,1330.77,1329.33]
   ]
   let newchalk=kind?0:win(t,1290.58,1338.35,3.82)
   const id=kind?0:win(t,1346.08,1365.09,1.64)
   const split=kind?0:win(t,1354.87,1361.41,1.36)
   const first=kind?0:win(t,1271.37,1276.78,.94)
   for(let k=0;k<3;k++){
     const y0=(k-1)*99
     const rowFocus=kind?0:win(t,1286.51+1.41*k,1288.34+1.41*k,.51)
     if(rowFocus)box(-343,y0-43,686,86,colors[k],.145*rowFocus,16)
     for(let i=0;i<7;i++){
      const times=entries?entries[k][i]:-1
      const inked=kind?1:E(t,times,times+.45)
      let opacity=1-newchalk*(1-inked)
      if(col>=0&&i!==col)opacity*=1-dotspot*.68
      if(i<4)opacity*=1-.46*id*(1-split)
      else opacity*=1-.6*split
      const value=H[k][i]==='1'
      const key=value?'h1c'+k:'h0'
      const x0=(i-3)*94
      const start=l+1.76+k*1.05+i*.15
      const begin=kind?-1:t>1295.26&&t<1345.9?times:start
      const end=kind?0:begin+(t>1295.26&&t<1345.9?.49:.83)
      dot(key,x0,y0,67,t,begin,end,opacity)
      if(col===i&&value&&dotspot>.001)ring(x0,y0,39,colors[k],3.9,dotspot)
     }
   }
   bracket(t,-349,-151,151,1,l,l+1.38,W)
   bracket(t,349,-151,151,-1,l+.95,l+2.3,W)
   if(!kind){
    for(let k=0;k<3;k++){
     const a=[1303.21,1315,1322.92][k],b=[1312.45,1322.07,1331.69][k]
     const on=win(t,a,b,.5)
     rule(t,-431,(k-1)*99,-376,(k-1)*99,a,a+.48,colors[k],4,on,17)
    }
    const m=win(t,1253,1291.43,1.2)
    scope(m,()=>dot('hM3',461,0,49,t,1253.89,1256.68))
    scope(id,()=>{
      const col=Y
      ink('M 85 -151 Q -1 -81 86 0 Q -6 77 85 151',col,4,E(t,1347.16,1350.04))
      ink('M 317 -151 Q 388 -80 323 0 Q 388 76 320 151',col,4,E(t,1348.22,1350.48))
    })
   }
 })
}
function draw(t){
 const veer=E(t,1289.46,1296.41)
 const choose=E(t,1341.35,1357.1)
 const x=1282-6*veer
 const y=410-73*E(t,1373.57,1382.88)
 const size=1.058-.034*veer
 const erase=E(t,1402.6,1405.86)
 const back=E(t,1393.9,1400.73)
 const focusTimes=[[1303.19,1312.27],[1314.7,1321.86],[1322.7,1330.47]]
 const shifted=E(t,1333.07,1340.04)*(1-E(t,1361.58,1367.26))
 if(t>=1254.89)scope(1-erase,()=>{
  venn(t,445,428,1,0,focusTimes.map(([a,b])=>win(t,a,b,.88)),1)
  for(let j=0;j<7;j++){
   const [u,v]=pos[j]
   const first=[1304.83,1305.41,1305.72,0,1306.49,0,0]
   const second=[0,1316.37,1316.78,1317.25,0,1317.62,0]
   const third=[1325.16,0,1325.73,1326.19,0,0,1327.06]
   for(let k=0;k<3;k++){
    const a=[first,second,third][k][j]
    if(!a)continue
    const u0=win(t,a,focusTimes[k][1],.49)
    ring(445+u,428+v,43,colors[k],3.5,u0,E(t,a,a+.64))
   }
   const boost=j<4?Math.max(win(t,1354.8,1359.25,.8),win(t,1399.99,1401.68,.52)):Math.max(win(t,1339.18+(j-4)*.71,1347.95,.96),win(t,1359.13,1362.52,.81),win(t,1401.82,1404.16,.5))
   ring(445+u,428+v,43,j<4?T:colors[j-4],4,boost)
  }
 })
 scope(1-erase,()=>{
   letters('Parity-check matrix',x,113,69,G,t,1255.47,1263.15)
   if(t>1247&&t<1402.6)mat(t,x,y,size)
   scope(1-win(t,1290.16,1331.06,2.08),()=>row(t,x-461,y,59,[['Hmat',1250.4,1251.94],['heq',1251.96,1252.68]],.16))
   scope(1-E(t,1289.92,1293.12),()=>{
     dot('hN7',x,624,56,t,1252.16,1254.19)
     const a=row(t,x,755,71,[['Hmat',1279.87,1281.17],['Ht',1281.21,1282.54],['heq',1283,1284.44],['zeroB',1284.63,1285.76],['hmod',1285.8,1287.49,.6]],.15)
     under(t,a[3],1287.55,1289.08,G)
   })
   const xx=x-145
   braces(t,xx,y+196,381,43,1380.22,1382.3,T)
   dot('hK4',xx,y+295,59,t,1382.66,1385.1)
   braces(t,x,y+377,685,47,1385.83,1388.37,C)
   dot('hN7',x,y+489,64,t,1388.41,1391.49)
 })
}
module.exports={init,draw,mat,bracket,braces}
