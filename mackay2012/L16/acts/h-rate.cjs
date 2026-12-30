// p.78 is a chalk sketch, not a set of labelled numerical data.
// Preserve the two families of chalk dashes separately from p.80's log plot.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom,local,hand}=require('./ink.cjs')
const {orange,chalk}=require('./g-law.cjs')
const {cursive}=require('./h-board.cjs')
const upper=[[283,396,285,391],[289,376,292,367],[296,355,303,341],[312,326,324,309],[334,295,340,286],[358,266,365,260],[388,235,397,225],[429,195,443,185],[477,185,480,184],[505,160,513,157]]
const lower=[[289,430,308,402],[301,385,331,354],[331,353,334,340],[334,340,347,330],[359,313,364,309],[382,296,397,289],[386,279,390,275],[401,257,402,256],[406,268,410,265],[416,261,426,259],[415,234,442,236],[443,222,450,218],[453,204,457,198]]
async function init(){await load({hrC:['C',Y],hr1:'1',hr74:[M`(7,4)`,V]})}
function draw(t){
 if(t<5487.87||t>5527.29)return
 const exit=1-E(t,5523.94,5525.53)
 const xx=451,yy=711,dx=1072,dy=551
 const X=x=>xx+dx*(x-260)/324,U=y=>yy-dy*(434-y)/298
 const A=X(452)
 const ach=E(t,5510.31,5514.33)
 const near=E(t,5515.55,5518.83)
 const show=E(t,5506.51,5511.94)
 const stroke='M '+A+' '+yy+' C '+(A-12)+' '+U(361)+' '+X(508)+' '+U(200)+' '+X(581)+' '+U(139)
 scope(exit,()=>{
   if(ach>.001){
     const {Path2D}=require('@napi-rs/canvas')
     const path=new Path2D(stroke+' L '+xx+' '+U(139)+' V '+yy+' Z')
     scope(ach,()=>{
      c.beginPath();c.rect(xx,yy-dy*ach,dx,dy*ach);c.clip()
      c.fillStyle='#083B2A';c.fill(path)
     })
   }
   along(xx-44,yy,1747,yy,E(t,5487.88,5490.93),W,4.6,1,22)
   along(xx,yy+46,xx,73,E(t,5490.05,5493.01),W,4.69,1,22)
   letters('Rate',1552,819,74,C,t,5493.39,5495.12)
   letters('Error',239,146,66,W,t,5495.22,5495.96)
   letters('probability',239,229,65,W,t,5495.86,5497.45)
   mark('hr1',xx+dx,yy+46,51,t,5494.21,5494.88)
   along(xx+dx,yy,xx+dx,181,E(t,5496.28,5498.08),chalk,3.61,.84)
   for(let j=0;j<3;j++){
    const a=Math.PI*j/3
    const [x,y]=[xx+dx,U(136)]
    along(x-21*Math.cos(a),y-21*Math.sin(a),x+21*Math.cos(a),y+21*Math.sin(a),
      E(t,5496.89+j*.223,5497.22+j*.223),W,4.88)
   }
   const fade=1-E(t,5505.43,5509.19)
   for(let [j,dots]of [upper,lower].entries()){
     for(let [i,[x0,y0,x1,y1]]of dots.entries()){
       const a=(j?5501.46:5497.93)+i*(j?.207:.269)
       along(X(x0),U(y0),X(x1),U(y1),E(t,a,a+.514),j?V:C,4.7)
     }
   }
   scope(fade,()=>{
    letters('repetition',234,410,59,C,t,5497.93,5499.31)
    letters('codes',234,481,59,C,t,5499.14,5499.85)
    mark('hr74',234,583,58,t,5502.11,5502.81)
    letters('Hamming code',234,653,50,V,t,5502.51,5504.39)
   })
   ink(stroke,Y,6.08,show)
   mark('hrC',A,yy+66,75,t,5511.18,5512.74)
   letters('Achievable',846,602,63,G,t,5510.62,5513.8)
   along(xx+123,yy-18,A-13,yy-18,E(t,5513.61,5515.69),G,4.59,1-E(t,5516.36,5518.14),18)
   const err=win(t,5515.41,5520.88,.938)
   along(A-48,366,A-48,yy-18,near,G,4.83,err,21)
   slant(A,yy+122,76,t,5519.16,5520.33,Y,win(t,5519.06,5523.9,1))
 })
}
module.exports={init,draw}
