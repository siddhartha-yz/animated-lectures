const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const veg=require('./a-veg.cjs')
const left={align:'left'}
async function init(){
 await veg.init()
 await load({
  bK:['K',Y],b1:['1',Y],b2:['2',Y],b3:['3',Y], b01:'1',b00:'0',
  bm1:[math`\mathbf m^{(1)}`,R],bm2:[math`\mathbf m^{(2)}`,R],
  bm:[math`\mathbf m`,R],bmk:[math`\mathbf m^{(k)}`,R],
  binit:[math`\bigl\{\mathbf m^{(k)}\bigr\}_{k=1}^{K}`,R],
  bx:[math`\mathbf x^{(n)}`,C],beq:'=',bd:[math`d`,V],bmin:'-',bhalf:math`\dfrac{1}{2}`,
  bl:math`\bigl(`,br:math`\bigr)`,br2:math`\bigr)^2`,bc:',',
  bresp:[math`r_k^{(n)}`,G],bk:['k',G],bminim:[math`\underset{k'}{\mathrm{minimise}}`,G],
  bp:[math`k'`,Y],bprim:[math`\mathbf m^{(k')}`,R],blong:[math`d(\mathbf m^{(k)},\mathbf x^{(n)})`,V]
 })
}
// Positions on the chalk plane measured in the still at 906.0 seconds.
// He almost catches the top right point with the perpendicular.
const proj=([x,y])=>[(x-130)*1.78+131,(y-444)*1.74+692]
const a=proj([290,155]),b=proj([439,293])
const pts=[[247,200],[227,247],[198,282],[248,290],[276,249],[374,198],[393,280],[361,318],[361,351],[416,327]].map(proj)
const h=a.map((x,i)=>(x+b[i])/2),dir=b.map((x,i)=>x-a[i]),d=Math.hypot(...dir)
const ux=dir[0]/d,uy=dir[1]/d,ang=Math.atan2(uy,ux)
const delta=(pts[5][0]-h[0])*ux+(pts[5][1]-h[1])*uy
function scatter(t){
 const s=E(t,784.54,790.03)
 const out=E(t,1007.2,1011.99)
 const intro=1-E(t,758.62,764.81)
 const iq=E(t,745.98,752.4)
 scope(intro,()=>{
  const tx=948,ty=mix(437,118,iq)
  at('bK',tx-mix(184,134,iq),ty,mix(116,85,iq),t,739.26,741.64)
  letters('means',tx+mix(64,54,iq),ty,mix(110,84,iq),W,t,741.49,745.3)
  underline(t,tx,ty+mix(82,64,iq),mix(492,364,iq),745.37,746.88,Y)
 })
 frame(mix(mix(960,479,s),465,out),mix(mix(453,456,s),513,out),mix(mix(1.16,.98,s),1,out),()=>{
  const fade=1-out
  rule(t,131,692,mix(807,859,out),692,758.67,759.96,W,3.8,1,18*(1-out))
  rule(t,131,692,131,136-172*out,757.26,758.72,W,3.8,1,18*(1-out))
  at('vx1',795,759,60,t,760.13,761.07,1-E(t,1007.62,1009.66))
  at('vx2',82,191,58,t,759.45,760.32,1-E(t,1007.68,1009.73))
  scope(fade,()=>{
   const draw=E(t,883.2,885.62)
   line(a[0],a[1],mix(a[0],b[0],draw),mix(a[1],b[1],draw),'#B4D7E4',3.2,draw)
   const corr=E(t,891.15,893.04)
   const offset=delta*(1-corr)
   local(h[0]+ux*offset,h[1]+uy*offset,1,()=>{
     rule(t,0,317,0,-219,886.16,889.46,W,4.2)
     ink('M 0 -26 H 26 V 0',Y,3.3,E(t,888.9,889.67))
   },ang)
   for(let i=0;i<pts.length;i++){
    const [x,y]=pts[i],first=i<=5
    const t0=751.77+i*.503, enter=E(t,t0,t0+.44)
    if(!enter)continue
    const q=E(t,(first?902.76:899.87)+.153*(first?i:9-i),(first?903.85:901.02)+.153*(first?i:9-i))
    const rel=E(t,927.88,930.44)*(1-E(t,937.38,939.1))
    const ref=i===5
    const chosen=first?a:b
    const rise=win(t,875.83+i*.32,880.36+i*.17,1.09)
    if(rise)line(x,y,chosen[0],chosen[1],C,2.5,rise*.8)
    const zero=ref?win(t,934.97,938.93,1.08):0
    if(ref){
     const p=win(t,929.31,935.84,.87)
     line(a[0],a[1],x,y,G,4,p)
     line(b[0],b[1],x,y,V,3.5,zero)
     at('b01',x+21,y-54,50,t,931.82,932.7,p)
     at('b00',x+21,y-54,50,t,935.71,936.59,zero)
    }
    const hit=ref?win(t,889.54,893.76,.71):0
    disk(x,y,enter*(9.5+6*hit+(ref?rel*3:0)),C)
    if(q)disk(x,y,q*9.5,first?Y:B)
    if(hit)ring(x,y,19,R,3,hit)
   }
   for(const [j,[x,y]] of [a,b].entries()){
     const z=E(t,767.26+j*3.6,768.87+j*3.6)
     const p=E(t,j?899.59:902.66,j?900.92:904.48)
     if(z){disk(x,y,17.3*z,R);ring(x,y,24,j?B:Y,3.2,1,p)}
     at('bm'+(j+1),x+70,y-53,54,t,j?777.84:774.79,j?780.78:777.78)
   }
  })
 },460,428)
}
function steps(t){
 const shift=E(t,833.46,839.22)
 const g1=1-E(t,904.8,911.06)
 scope(g1,()=>{
  const y=293-shift*176
  at('b1',973,y,55,t,810.85,812.05)
  letters('Initialise',1152,y,59,W,t,787.14,795.2)
  at('bK',1346,y,59,t,795.62,797.43)
  letters('means',1478,y,59,W,t,797.45,800.26)
  at('binit',1706,y,53,t,800.39,806.18)
  letters('at random',1159,y+96,53,Y,t,806.29,809.38)
 })
 const q=E(t,903.91,912.54)
 const y=546-shift*206-q*255
 scope(1-E(t,966.27,970.97),()=>{
  at('b2',973,y,55,t,814.35,815.96)
  letters('Assign',1120,y,60,W,t,817.18,822.31)
  underline(t,1120,y+50,170,822.33,823.34,G,4)
  at('bx',1297,y,60,t,823.41,825.32)
  letters('to nearest',1512,y,58,W,t,825.39,829.5)
  at('bm',1718,y,61,t,829.55,831.51)
 })
}
const inside=[['bmk',851.77,854.81],['bmin',854.87,855.88,.21],['bx',855.91,857.59,.21],['br2',857.55,859.28,.06]]
function distance(t){
 const q=E(t,904.53,912.72),y=535-302*q
 const fade=1-E(t,965.09,970.01)
 scope(fade,()=>{
  const arr=row(t,1385,y,67,[['bd',841,843.41],['beq',843.47,844.27,.25],['bhalf',844.43,848.38,.22],['bl',848.48,850.11,.13],...inside])
  const x=arr[0].x
  scope(1-E(t,905.67,911.07),()=>{
  rule(t,x,y+123,x,y+49,861.92,863.38,V,3.35,1,14)
  at('blong',Math.max(1169,x),y+179,54,t,863.59,868.97)
  const fun=win(t,869.2,875.38,1.15)
  underline(t,Math.max(1169,x),y+222,364,869.21,871.7,V,4.4,fun)
  })
 })
}
function closest(t){
 const move=E(t,963.96,975.89),x=1125
 const y=584-361*move
 letters('Responsibility',x+10,y-125,58,G,t,913.25,920.88)
 at('bresp',1009,y+29,67,t,920.93,925.24)
 at('beq',1103,y+29,59,t,926.7,927.69)
 local(1155,y+29,1,()=>{
  ink('M 19 -102 Q 0 -99 0 -77 L 0 -22 Q 0 -4 -19 0 Q 0 4 0 22 L 0 77 Q 0 99 19 102',W,3.75,E(t,928.16,930.69))
 })
 at('b01',1213,y-21,55,t,932.14,934.4)
 at('b00',1213,y+73,55,t,935.39,937.48)
 letters('if',1283,y-21,48,W,t,945.35,946.82)
 at('bmk',1380,y-21,48,t,946.83,949.03)
 letters('is closest to',1586,y-21,46,W,t,949.08,953.24)
 at('bx',1771,y-21,48,t,953.34,956.44)
 letters('otherwise',1363,y+73,48,W,t,958.02,962.41)
 const curve=E(t,975.32,979.91)
 ink('M 1829 203 C 1874 318 1748 394 1542 417 Q 1451 424 1407 456',Y,4.1,curve)
 ink('M 1414 435 L 1406 457 L 1433 454',Y,4.1,E(t,979.17,980))
 const a=E(t,999.51,1002.85)
 at('bresp',1020,526,65,t,980.14,981.72)
 at('beq',1110,526,54,t,981.8,982.13)
 at('b01',1170,526,56,t,982.17,982.81)
 letters('if',1241,526,52,W,t,982.92,984.06)
 at('bk',1310,526,59,t,984.11,985.24)
 letters('minimises',1488,526,55,G,t,985.71,989.84)
 letters('w.r.t.',1453,594,43,W,t,990.04,991.75)
 const ks=layout(1546,595,44,[['bk',991.85,993.52]])
 const ds=layout(1390,728,70,[['bd',993.85,994.94],['bl',994.97,995.63,.02],['bmk',995.59,996.89,.05],['bc',996.89,997.32,.05],['bx',997.23,998.68,.13],['br',998.65,999.69,.03]])
 if(a===0){paint(t,ks);paint(t,ds)}
 else {
   morph(t,ks,layout(1546,595,44,'bp'),a,[-1])
   morph(t,ds,layout(1390,728,70,['bd',['bl',0,1,.02],['bprim',0,1,.05],['bc',0,1,.05],['bx',0,1,.13],['br',0,1,.03]]),a,[0,1,-1,3,4,5])
 }
}
function draw(t){
 const z=E(t,737.97,741.85)
 c.save();c.beginPath();c.rect(50,0,1820,885);c.clip()
 if(z<1)local(-1920*z,0,1,()=>veg.draw(t))
 if(z>0)local(1920*(1-z),0,1,()=>{
   scatter(t);steps(t);distance(t)
   if(t>912)scope(1-E(t,1007.9,1013),()=>closest(t))
 })
 c.restore()
}
module.exports={init,draw}
