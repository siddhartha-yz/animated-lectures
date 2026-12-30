// MacKay, 09 · 5.20–829.10. All times are on the original audio clock.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under}=S
const {data,open,channel,chain}=require('./erasure.cjs')
const F=require('./feedback.cjs')
const D={...F.data,
 ...data,cap:['C',G],max:'\\max_{P(x)}',I:['I(X;Y)',G],Perr:['P_{\\mathrm{error}}',R],rate:['R',Y],
 Hxy:['H(X\\mid Y)',O],HY:['H(Y)',V],Hyx:['H(Y\\mid X)',O],
 MQ:'\\mathbf{Q}',check:['\\checkmark',G],hp:['H_2(p_0)',V],hf:['H_2(f)',O],
 pHalf:['p_0=\\tfrac12',C],half:['\\tfrac12',C],
 hOp:['H\\big(',V],hCl:['\\big)',V], y0:['p(y=0)',C],y1:['p(y=1)',Y],yq:['p(y={?})',R],
 pLog:['p\\log\\tfrac 1p',W],qC:['?',G],sym:['\\{0,\\,{?},\\,1\\}',V],
 zG:['0',G],PG:['1',G], hB:['H_2',V], hZ:['H=0',W],
}
async function init(){await S.init(D)}
function lead(t){
 if(t<=23.7)open(t)
 const p=E(t,31.66,36.63),q=E(t,38.45,42.4),r=E(t,47.87,50.80),s=E(t,65.92,68.65)
 const j=E(t,82.91,86.27)
 const alpha=1-p
 scope(alpha,()=>{
   letters('A noisy-channel',487,315,81,W,t,22.90,24.91)
   letters('coding',409,493,83,W,t,24.31,25.75)
   S.hand('gem',665,483,1.06,t,25.61,26.94,Y,5.9)
   slant(661,559,188,t,27.45,28.37,Y)
 })
 const cx=1380-420*p+423*q-857*s-128*j,cy=432-171*r+123*s+50*j
 channel(t,cx,cy,1.03+.11*p-.30*q-.27*r+.53*s-.21*j,{born:22.70})
 scope(p*(1-q),()=>letters('Binary erasure channel',960,821,56,W,t,34.54,37.91))
 scope(1-E(t,65.45,66.82),()=>{
  letters('Shannon',567,288-184*r,56,Y,t,40.82,42.61)
  letters('Noisy channel coding theorem',567,369-184*r,55,W,t,42.03,44.67)
  row(t,567,522-181*r,78,[['cap',45.31,46.06],['eq',45.95,46.54],['max',46.69,47.93],['I',47.53,48.89]],.21)
  chain(t,960,560,.91)
  row(t,571,764,63,[['Perr',58.32,59.71],['to',60.10,60.89],['zero',61.14,61.92]],.22)
  row(t,1391,764,63,[['rate',62.49,63.41],['le',63.44,64.23],['cap',64.36,65.32]],.21)
 })
 const u=1-E(t,82.49,84.88)
 scope(u,()=>{
  // Column-major as in p.10. Entries visibly correspond to the branch colours.
  row(t,1146,367,85,[['MQ',68.05,68.96],['eq',68.80,69.25]],.21)
  for(let i=0;i<2;i++){
    let x=1289+398*i,v=1-2*i
    ink('M '+(x+30*v)+' 194 h '+(-30*v)+' v 346 h '+30*v,W,4.8,E(t,68.86+i*.35,70.16+i*.35))
    for(let k=0;k<3;k++){
      let a=69.65+i*1.66+k*.53
      mark(k===1?'n1':2*i===k?'n9':'zero',1398+180*i,253+114*k,75,t,a,a+.61)
    }
  }
  row(t,1362,718,94,[['cap',72.96,73.70],['eq',73.84,74.31],['Q',74.44,75.21]],.24)
 })
}
function heads(t){
 const u=E(t,106.82,110.62)
 const x=1215-20*u,y=305-121*u
 const pos=layout(x,y,72,['I','eq','HX','minus','Hxy'],.228)
 // First line is partly on the board when the teacher turns. Follow the chalk
 // contacts for H(X), H(X|Y), and then for the alternative H(Y)-H(Y|X).
 const a=layout(x,y,72,[['I',83.70,85.24],['eq',85.16,85.62],['HX',85.78,88.80],['minus',88.97,89.62],['Hxy',89.80,93.03]],.228)
 paint(t,a)
 under(a[2],t,130.62,136.62,V)
 under(a[4],t,136.83,152.38,O)
 under(a[4],t,206.22,214.18,O)
 scope(1-u,()=>{
  const b=layout(pos[1].x-pos[1].w/2,548,72,[['eq',94.18,94.84],['HY',95.02,97.94],['minus',98,98.41],['Hyx',98.55,102.02]],.228,0)
  paint(t,b)
  under(a[2],t,102.18,104.53,V)
  under(b[1],t,103.17,105.96,V)
 })
 return a[1].x
}
function method1(t){
 let a1=win(t,151.71,159.51),b1=win(t,159.56,164.8),q1=win(t,164.75,181.89),z=E(t,192.04,194.31)
 const leaves=[win(t,141.22,143.47),win(t,143.21,145.30),win(t,142.24,144.31)]
 if(t>86.27)scope(1-E(t,191.74,192.88),()=>{
   channel(t,398,434,.89,{
    inputs:1,focus:[Math.max(a1,leaves[0]),Math.max(q1,leaves[1]),Math.max(b1,leaves[2]),Math.max(q1,leaves[1])],
    retrace:[E(t,153.34,154.62)*a1,E(t,160.97,162.30)*b1]})
   for(let [i,v] of [a1,b1].entries()){
     if(v>0)mark('hZ',397,98+682*i,55,t,i?162.05:156.40,i?163.90:158.08,v)
   }
   scope(q1,()=>{
    slant(131,279,56,t,174.55,175.32,C)
    slant(131,663,56,t,175.33,176.06,Y)
    mark('hp',397,787,60,t,177.08,180.29)
   })
 })
 const x=heads(t)
 const b=layout(x-28,349,72,[['eq',132.74,133.20],['hp',133.35,135.83],['minus',136.01,136.74],['f',168.34,169.37],['hp',182.33,185.04]],.20,0);paint(t,b)
 const d=row(t,x-28,504,72,[['eq',185.52,186.18],['hp',186.76,189.04],['parenOK',189.13,191.68]],.20,0)
 const f=row(t,x-28,669,72,[['eq',196.45,197.31],['PG',197.36,198.53],['parenOK',199.09,202.30,1,.72]],.20,0)
 if(t>=191){
   under(d[1],t,192.08,196.52,V)
   const u=E(t,192.15,194.26)
   const x0=141,x1=626,y0=605,y1=260
   const p=E(t,192.72,195.41)
   scope(z,()=>{
     along(x0,y0,x1+37,y0,u,W,3.8,1,16)
     along(x0,y0,x0,y1-73,u,W,3.8,1,16)
     mark('p0',x1+29,y0+58,51,t,193.66,194.52)
     mark('hp',x0+146,171,60,t,192.98,194.67)
     if(p>0){
       c.beginPath()
       for(let i=0;i<=192;i++){
        const v=p*i/192,h=v===0||v===1?0:-v*Math.log2(v)-(1-v)*Math.log2(1-v)
        c[i?'lineTo':'moveTo'](mix(x0,x1,v),mix(y0,y1,h))
       }
       S.stroke(V,5.6)
     }
     const m=(x0+x1)/2
     const k=E(t,195.14,196.18)
     along(m,y0,m,y1,k,C,4.3)
     mark('half',m,y0+67,71,t,195.94,196.86)
     along(m,y1,x0,y1,E(t,197.16,198.46),G,4.0)
     mark('PG',x0-51,y1,65,t,197.75,198.67)
     S.disk(m,y1,9*k,G)
   })
   under(f[2],t,202.22,205.87,G)
   mark('check',f[2].r+98,666,82,t,215.29,216.74)
 }
}
function draw(t){
 if(t<=86.27)lead(t)
 if(t>=83.45&&t<219.32)scope(1-E(t,217.94,218.90),()=>method1(t))
 if(t>218.21&&t<441.94)method2(t)
 if(t>217.91&&t<219.71)scope(win(t,217.91,219.71,.47),()=>{
   const parts=layout(1195,184,72,['I','eq','HX','minus','Hxy'],.228)
   paint(t,parts.slice(0,2))
 })
 if(t>=439.81&&t<750)F.pipeline(t)
 if(t>=692.72&&t<745.74)F.hatching(t)
 if(t>=744.06)F.end(t)
}
module.exports={draw,init}
// Method 2. Bring the output symbols out of their parentheses and regroup them.
// No new trial distribution is introduced. Branch lengths are not probabilities.
function method2(t){
 const entry=E(t,218.41,219.59),z=E(t,298.67,302.51),k=E(t,402.19,405.41),out=E(t,439.98,441.42)
 let first=layout(1195-235*z,184-55*z,72,['I','eq','HY','minus','Hyx'],.228)
 scope(entry*(1-out),()=>{
  paint(t,first)
  under(first[2],t,219.35,240.5,V)
  under(first[4],t,264.09,283.41,O)
  under(first[2],t,284.15,291.72,V)
  if(t<302.54)scope(1-E(t,298.06,299.74),()=>{
   const u=win(t,238.60,249.68),a=win(t,269.01,277.32),b=win(t,277.19,281.21)
   channel(t,398,434,.89,{inputs:1,focus:[Math.max(u,a),a,b,b]})
   slant(133,283,62,t,244.01,244.62,C,u)
   slant(418,231,126,t,248.16,249.06,G,u)
   const left=layout(1253,337,55,[['hOp',222.73,224.61],['y0',224.61,229.06],['comma',229.07,229.31],
    ['yq',229.32,231.63],['comma',231.79,232.11],['y1',232.13,234.60],['hCl',234.64,235.25],['minus',264.12,264.88,1,.43],['hf',281.09,283.66]],.10)
   paint(t,left)
   for(const [i,a,b] of [[1,235.22,236.72],[3,236.43,237.41],[5,237.36,238.88]])under(left[i],t,a,b,Y,.65)
   const x=left[1].x
   along(x,501,x,401,E(t,241.1,243.28),C,4.3,1,17)
   row(t,x,553,54,[['p0',243.87,245.29],['times',245.70,246.66],['parenOK',247.27,249.7]],.10)
   scope(win(t,256.17,264.47,.68),()=>{
     for(let i=0;i<3;i++){
       const col=[C,R,Y][i]
       const j=left[1+i*2]
       slant(j.x,390,j.w,t,256.47+i*.98,257.39+i*.98,col)
     }
     row(t,1232,748,55,[['pLog',256.47,258.03],['plus',258.03,258.29],['pLog',258.27,259.21],['plus',259.20,259.51],['pLog',259.47,260.63]],.20)
   })
   mark('check',left[8].x,427,53,t,283.66,284.44)
   under(left[3],t,284.80,288.71,R,.78)
  })
  scope(1-k,()=>{
   letters('Decomposability of entropy',1193-233*z,732-490*z,63,W,t,288.12,297.77)
   if(t>301.33)tree(t)
  })
  // Board 346–386. Keep the completed identity on the page while the
  // second copy is written out during substitution, then cancel the two terms.
  const eq=layout(960,769,74,[['HY',346.01,348.53],['eq',348.56,349.31],['hf',352.15,356.51],['plus',361.5,362.38],['parenOK',362.76,365.41],['times',365.87,366.64],['hp',382.43,386.41]],.17)
  if(t>=346.01)scope(1-E(t,419.01,421.83),()=>{
    paint(t,eq)
    under(eq[2],t,356.63,360.23,O)
    under(eq[4],t,365.63,368.70,G)
    under(eq[6],t,386.66,392.38,V)
    under(eq[2],t,409.01,413.47,O)
    under(eq[4],t,414.06,416.42,G)
    under(eq[6],t,416.27,418.82,V)
  })
  if(t>=404.4)cancels(t,first)
 })
}
function tree(t){
 const branch=E(t,313.64,318.49),second=E(t,340.97,344.08)
 const posA=[[754,492],[960,492],[1166,492]]
 const posB=[[1362,417],[843,573],[1514,417]]
 const posC=[[1555,387],[843,573],[1555,588]]
 const start=[304.79,306.50,308.11]
 for(let i=0;i<3;i++){
  const x=mix(mix(posA[i][0],posB[i][0],branch),posC[i][0],second)
  const y=mix(mix(posA[i][1],posB[i][1],branch),posC[i][1],second)+(i===1?208:0)*branch*(1-branch)
  const hi=win(t,322.61,328.12)*(i===1)+win(t,369.06,371.52)*(i!==1)
  mark(['bit0','bitQ','bit1'][i],x,y,87+14*hi,t,start[i],start[i]+1.16)
 }
 mark('y',334,492,91,t,313.21,314.95)
 along(408,486,770,407,E(t,314.84,317.42),W,4.6,1,18)
 along(408,493,770,566,E(t,316.22,318.38),R,5,1,18)
 mark('f',593,598,64,t,329.68,331.16)
 letters('if not',888,405,55,W,t,341.03,342.16)
 along(770,407,1297,417,E(t,317.43,318.87)*(1-E(t,339.11,341.06)),W,4.5,1,17)
 scope(second,()=>{
  along(992,405,1484,387,E(t,342.10,343.27),C,4.8,1,17)
  along(992,414,1484,585,E(t,342.24,343.68),Y,4.8,1,17)
 })
 mark('ok',551,401,58,t,362.93,364.52)
 mark('p0',1214,332,56,t,378.41,379.83)
 mark('p1',1214,554,56,t,379.78,380.73)
 scope(win(t,352.58,360.73),()=>{
    slant(588,651,70,t,353.67,354.68,R)
    slant(841,630,104,t,356.90,358.35,R)
 })
 const v=win(t,380.33,386.51)
 slant(1213,372,77,t,380.59,381.25,C,v)
 slant(1213,598,77,t,381.12,381.78,Y,v)
}
function cancels(t,heads){
 let arr=layout(960,439,71,[['I',404.71,407.81],['eq',407.9,408.83],['hf',411.43,413.88],['plus',414.02,414.63],['parenOK',414.63,416.13],['hp',416.14,418.69],['minus',419.49,420.62],['hf',420.86,422.38]],.20)
 const m=E(t,425.03,427.84),u=E(t,429.1,431.32)
 const target=layout(960,407,82,['I','eq','parenOK','hp'],.20)
 for(let i=0;i<4;i++){
   const j=[0,1,4,5][i]
   const slot=S.move(arr[j],target[i],m)
   paint(t,[{...slot,y:slot.y-93*u-89*E(t,439.23,440.47)}])
 }
 scope(1-E(t,425.00,426.20),()=>{
    paint(t,[arr[2],arr[3],arr[6],arr[7]])
    for(let [slot,start] of [[arr[7],422.83],[arr[2],423.48]]){
      along(slot.l-9,slot.y+52,slot.r+10,slot.y-50,E(t,start,start+.62),R,5.5)
    }
 })
 under(heads[2],t,408.99,411.19,V)
 under(heads[4],t,419.41,422.61,O)
 if(t>=428.57){
   under({...target[3],y:target[3].y-93*u},t,428.82,432.07,V)
   const x=row(t,960,586,87,[['cap',430.82,432.25],['eq',432.36,433.38],['PG',432.85,433.53],['parenOK',433.41,434.18,1,.28]],.19)
   slant(x[3].x,669,x[3].w+32,t,435.22,436.17,G)
 }
}
