// MacKay, L02 board 542–643, slides 10–12. Capital I is the size of the alphabet,
// lowercase i indexes one outcome. Keep the three callouts attached as the board shifts.
const {c,W,E,mix,scope,load,row,mark,local,label,say,gold,aqua,green,trace,ink,smooth}=require('./a-pen.cjs')
async function init(){
 await load({
  capX:['X',W],smallX:['x',aqua],AX:['A_X',gold],PX:['P_X',green],
  braceL:'\\{',braceR:'\\}',comma:',',dots:'\\ldots',eq:'=',zero:'0',one:'1',
  a1:['a_1',gold],a2:['a_2',gold],a3:['a_3',gold],aI:['a_I',gold],ai:['a_i',gold],
  p1:['p_1',green],p2:['p_2',green],pI:['p_I',green],pi:['p_i',green],
  prob:'P(',parenR:')',sum:'\\sum_i',ge:'\\geq',
 })
}
function tail(t,alpha=1){
 scope(alpha,()=>{
  const slide=E(t,545,552.42),shrink=E(t,617.94,621.58)
  const scale=1-.22*shrink
  const left=960-345*shrink
  const x=left+350-355*slide,y=146-22*shrink
  // Each fragment is clocked to the chalk, including the strokes after the voice stops.
  say('An ensemble',x-443*scale,y,74*scale,W,t,542.86,547.84)
  mark('capX',x-150*scale,y,89*scale,t,548.69,549.83)
  say('is',x-18*scale,y,68*scale,W,t,552.74,553.66)
  const a=row(t,x+394*scale,y,91*scale,[
   ['braceL',554.04,554.8],['smallX',554.83,555.43],['comma',555.43,555.7],
   ['AX',555.8,556.98],['comma',556.99,557.21],['PX',557.32,558.72],['braceR',558.74,559.57]
  ],.16)
  const centres=[a[1].x,a[3].x,a[5].x]
  const leftCol=x-291*scale
  const xList=x+181*scale
  const variableY=319,setY=443,alphabetY=542,prY=674,probsY=778
  function curved(i,X,Y,dy,col,start,end){
   const u=centres[i],v=y+68*scale
   const ym=Y-dy
   ink('M'+X+' '+Y+' C'+X+' '+ym+' '+u+' '+(v+dy)+' '+u+' '+v+' M'+(u-11)+' '+(v+17)+' L'+u+' '+v+' L'+(u+11)+' '+(v+17),col,4,smooth(t,start,end))
  }
  curved(0,leftCol,variableY-48,55,aqua,560.84,562.29)
  say('a random variable',leftCol,variableY,59*scale,aqua,t,562.35,567.16)
  curved(1,xList+24*scale,setY-49,120,gold,570.59,572.44)
  say('a set of possible outcomes',xList,setY,58*scale,gold,t,572.38,579.19)
  row(t,xList,alphabetY,74*scale,[
   ['AX',580.43,581.91],['eq',582.32,583.42],['braceL',583.51,584.39],
   ['a1',584.48,585.51],['comma',585.66,585.88],['a2',585.93,586.62],['comma',586.69,586.91],
   ['a3',586.99,587.96],['comma',588.02,588.2],['dots',588.25,588.93],['comma',588.95,589.1],
   ['aI',589.15,590.42],['braceR',590.49,591.63]
  ],.065)
  const u=centres[2],v=y+68*scale,X=x+682*scale
  const d='M'+(x+476*scale)+' 675 Q'+(X-10*scale)+' 675 '+X+' 649 C'+(X+53*scale)+' 566 '+(X+135*scale)+' 286 '+(u+51*scale)+' 263 Q'+u+' 251 '+u+' '+v+' M'+(u-11)+' '+(v+17)+' L'+u+' '+v+' L'+(u+11)+' '+(v+17)
  ink(d,green,4,smooth(t,594,597.43))
  say('a set of probabilities',xList,prY,58*scale,green,t,598.15,607.74)
  row(t,xList,probsY,74*scale,[
   ['PX',608.55,610.87],['eq',611.28,612.03],['braceL',612.05,612.75],
   ['p1',612.87,613.78],['comma',613.81,614.01],['p2',614.09,614.77],['comma',614.9,615.18],
   ['dots',615.28,616.19],['comma',616.22,616.48],['pI',616.49,618.37],['braceR',618.47,619.13]
  ],.07)
  say('such that',1505,188,55,W,t,620.53,623.64)
  row(t,1505,348,75,[['prob',624.14,625.35],['smallX',625.34,626.28],['eq',626.32,626.71],['ai',626.75,627.78],['parenR',627.84,628.14],['eq',628.3,629.28],['pi',629.32,631.2]],.09)
  row(t,1505,538,76,[['sum',633.25,634.84],['pi',634.84,635.92],['eq',635.94,636.39],['one',636.45,637.32]],.14)
  row(t,1505,734,74,[['pi',638.31,639.13],['ge',639.24,640.21],['zero',640.36,641.37]],.14)
 })
}
module.exports={tail,init}
