// pp. 16–22. Board order is sometimes the reverse of the spoken order.
// In particular, MacKay fills the BSC by ROWS, then reads out COLUMNS.
const {W,G,C,V,Y,B,clamp,E,win,ramp,mix,M,mark,at,row,load,ink,along,scope,slant,letters,brace,fly,ring}=require('./ink.cjs')
const {signal}=require('./a-network.cjs')
async function init(){
 await load({
   qij:M`Q_{j\mid i}`, qprob:'P(', qy:['y=b_j',G], qx:['x=a_i',V],
   qbar:M`\mid`,qr:')',q3:[M`\tfrac13`,C],
 })
}
// Each array is column-major except the time stamps, which follow the chalk exactly.
const clock={
 bsc:{q:[550.88,551.85],eq:[551.94,552.40],square:[[553.33,554.12],[554.34,555.08]],
   yAxis:[557.21,557.74],xAxis:[555.22,556.16],xs:[[563.70,564.21],[564.65,565.32]],ys:[[569.18,569.81],[570.26,570.83]],
   items:[[['nrf',558.81,560.69],['nf',565.74,566.50]],[['nf',561.55,562.41],['nrf',566.94,568.59]]]},
 bec:{q:[631.38,632.29],eq:[632.34,632.82],square:[[633.0,633.92],[634.12,635.06]],
   yAxis:[631,631.74],xAxis:[630.2,631.4],xs:[[632.75,633.43],[633.26,633.97]],
   ys:[[634.14,634.80],[634.71,635.45],[635.51,636.12]],
   items:[[['nrf',635.42,637.08],['nf',637.35,638.18],['nzero',638.60,639.18]],
     [['nzero',639.53,640.10],['nf',640.43,641.08],['nrf',641.17,642.94]]]},
 z:{q:[664.22,665.11],eq:[665.14,665.38],square:[[665.50,666.30],[670.80,671.29]],
   yAxis:[664.44,665.14],xAxis:[663.57,664.28],xs:[[664.83,665.46],[665.26,665.95]],ys:[[665.28,665.99],[666.20,666.91]],
   items:[[['nfull',666.62,667.12],['nzero',667.38,667.88]],
     [['nf',668.12,668.83],['nrf',669.13,670.73]]]}
}
function matrix(t,type='bsc',permutation=0,pick=[],k=1,lift=0){
 const {q,eq,square,xAxis,yAxis,xs,ys,items}=clock[type]
 const cx=1491-114*lift,cy=475-167*lift,h=(type==='bec'?243:190)*k
 const col=[cx-144*k,cx+144*k],rows=ys.length
 const values=rows===3?['nO0','nOq','nO1']:['nO0','nO1']
 mark('nQ',cx-594*k,cy,82*k,t,...q)
 mark('nq',cx-504*k,cy,66*k,t,...eq)
 for(let v=0;v<2;v++){
  const x=cx+(v?1:-1)*281*k,d=v?-1:1
  ink('M '+(x+d*32*k)+' '+(cy-h)+' H '+x+' V '+(cy+h)+' H '+(x+d*32*k),W,4*k,ramp(t,...square[v]))
 }
 mark('nx',cx,cy-h-153*k,56*k,t,...xAxis)
 mark('ny',cx-342*k,cy-h-60*k,59*k,t,...yAxis)
 for(let j=0;j<rows;j++){
  const y=cy+(j-(rows-1)/2)*(rows===3?165:208)*k
  const yy=mix(y,2*cy-y,permutation),xx=cx-343*k+(j?-1:1)*29*Math.sin(Math.PI*permutation)*k
  mark(values[j],xx,yy,55*k,t,...ys[j])
  for(let i=0;i<2;i++){
    const [key,a,b]=items[i][j],z=pick[i*rows+j]||0
    if(j===0)mark('n'+i,mix(col[i],col[1-i],permutation),cy-h-60*k+(i?-1:1)*38*Math.sin(Math.PI*permutation)*k,53*k,t,...xs[i])
    mark(key,col[i],y,(72+z*10)*k,t,a,b)
    slant(col[i],y+56*k,(key==='nrf'?161:63)*k,t,a,b,key==='nf'?Y:C,z,4*k)
  }
 }
}
function bsc(t){
 const finish=E(t,596.91,600.17)
 const perm=win(t,590.04,597.83,2.82)
 const guide=[win(t,558.69,561.13,.69)+win(t,571.34,573.02,.52),
              win(t,565.54,566.61,.43)+win(t,572.52,573.54,.39),
              win(t,561.5,562.97,.64)+win(t,573.28,574.01,.32),
              win(t,566.89,569.31,.91)+win(t,573.69,575.08,.44)]
 const hi=[win(t,583.99,585.81,.61),win(t,584.94,586.78,.58)]
 scope(1-finish,()=>{
  signal(t,436,444,1.01,{
    keys:[[530.03,530.94],[534.15,534.97],[532.14,532.78],[533.11,533.92]],
    strokes:[[530.94,531.71],[534.99,535.76],[535.54,536.27],[532.58,533.27]],
    rates:[[539.47,540.58],[538.45,539.42],[538.68,539.72],[539.85,541.03]],
    lettersAt:[[542.24,542.91],[542.83,543.37]],
    halo:[hi[0],hi[1],hi[0],hi[1]],pick:guide,fade:[1,1-Math.sin(perm*Math.PI)**2,1-Math.sin(perm*Math.PI)**2,1],permutation:perm,axes:1-Math.sin(perm*Math.PI)**2,
  })
  letters('BSC',436,122,60,C,t,536.48,537.96,1-E(t,595.35,596.68))
  matrix(t,'bsc',perm,guide)
  scope(1-E(t,549.69,553.89),()=>{
   mark('ncond',1360,411,91,t,527.08,529.47)
   letters('transition probabilities',1360,550,56,W,t,544.48,547.02,1-E(t,547.18,548.83))
   letters('conditional distributions',1360,601,53,W,t,547.53,550.18)
  })
  // Read the two columns in the order 0, 1. Rotate the input and output
  // labels together; the conditional numbers stay where they are.
  for(let i=0;i<2;i++){
   const k=win(t,i===0?563.19:564.98,i===0?565.48:567.28,.61)
   slant(1491-144+288*i,257,66,t,i===0?563.36:565.09,i===0?564.36:565.86,V,k)
  }
 })
}
function erasure(t){
 const e=E(t,644.26,650.38),fade=1-E(t,645.37,650)
 scope(1,()=>{
  letters('binary erasure channel',436,118,54,C,t,596.91,601.11,1-E(t,646.73,648.55))
  scope(1-E(t,629.02,633.16),()=>{
   const ask=E(t,607.34,610.08)
   // Visible ambiguity: either input can produce precisely the same '?'.
   mark('n0',1186,298,95,t,600.36,601.19)
   mark('n1',1186,593,95,t,601.20,601.96)
   mark('nOq',1606,449,105,t,611.88,613.39)
   fly([[1245,298],[1371,298],[1431,390],[1542,429]],E(t,605.2,610.01),Y,5.3,20)
   fly([[1245,593],[1371,593],[1431,503],[1542,471]],E(t,610.64,615.59),Y,5.3,20)
   letters('erasure',1606,560,49,Y,t,616.37,619.23)
  })
  scope(E(t,597.52,599.58)*(1-E(t,604.98,607.62)),()=>{
   signal(t,436,444,1.01,{rates:[false,false,false,false],alpha:[1,0,0,1]})
  })
  const gb=[636.71,637.78,638.67,639.69,640.60,642.11].map((s,i)=>win(t,s-.48,s+1.06,.61))
  signal(t,436,444,1.03,{type:'bec',
   keys:[[606.42,607.56],[608.95,609.69],[613.73,614.65],[617.38,618.20],[612.65,613.63]],
   strokes:[[610.13,611.01],[611.31,612.46],[614.84,616.14],[616.48,617.26]],
   rates:[[624.55,625.89],[622.84,623.58],[623.57,624.51],[626.81,628.29]],
   lettersAt:[[626.71,627.42],[627.39,628.06]],
   halo:[0,0,0,0,win(t,618.18,621.49,.74)],
   pick:[gb[0],gb[1],gb[4],gb[5]],nodesAlpha:[1,1,1,1,fade],alpha:[1,fade,fade,1],fade:[fade,fade,fade,fade]
  })
  scope(1-e,()=>matrix(t,'bec',0,gb))
 })
}
function z(t){
 const lift=E(t,673.02,679.39)
 const k=1-.29*lift
 const hot=[666.62,667.37,668.17,669.81].map(a=>win(t,a-.26,a+1.16,.39))
 scope(1-E(t,695.4,699.22),()=>{
  const show=win(t,650,665.20,4.31)
  const x=436+485*show+84*lift
  letters('Z channel',x,118,55,C,t,648.59,651.04,1-E(t,673.81,677.32))
  const g0=win(t,652.16,656.12,.88),g1=win(t,656.11,659.27,.92)
  const arrive=win(t,654.42,658.12,.90),bad=win(t,660.65,663.40,.58)
  if(t>=650)signal(t,x,444-146*lift,1.03*k,{type:'z',
    strokes:[null,false,[660.18,661.19],null],
    rates:[false,false,[661.66,662.43],[662.63,663.94]],
    lettersAt:[],pick:[hot[0]+g0,0,hot[2]+bad,hot[3]+g1],
    halo:[g0,arrive+bad,g1,win(t,659,661.12,.46)],
  })
  matrix(t,'z',0,hot,k,lift)
 })
 scope(1-E(t,701.24,705.47),()=>{
   const sub=E(t,695.22,698.72)
   const r=row(t,960-425*sub,693,89-22*sub,[['qij',679.67,682.25],['nq',682.24,682.73],['qprob',682.81,684.24],['qy',684.19,687.01,1,.01],['qbar',687.10,688.48],['qx',688.61,691.23],['qr',691.31,692.31,1,.01]],.18)
   slant(r[3].x,770,r[3].w,t,685.63,687.87,G,win(t,685.44,689.84,.78))
   slant(r[5].x,770,r[5].w,t,690.35,692.61,V,win(t,690.24,696.54,.85))
 })
}
function draw(t){
 if(t>526&&t<601)bsc(t)
 if(t>596&&t<650)erasure(t)
 if(t>647&&t<706)z(t)
}
module.exports={init,draw,matrix}
