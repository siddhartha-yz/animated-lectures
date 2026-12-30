// p.28: the ordinate of the estimate has its own scale above the density.
const {W,C,G,Y,V,R,T,B,K,c,scope,load,mark,M,row,layout,paint,move,at,E,win,mix,clamp,slant,letters,geom,
    ramp,pulse,ink,hand,fly,line,along,disk,local,stroke,ring,tip,underline}=require('./ink.cjs')
const {extend}=require('./extend.cjs')
const chart=require('./c-chart.cjs')
const {box,P,Q,phi,trace,axis,stem}=require('./density.cjs')
const {marks,estimates}=require('./c-samples.cjs')
const weight=require('./c-weight.cjs')
async function init(){
 await weight.init()
 await load({
  cExpect:[M`\langle\phi\rangle_{P}`,V]
 })
}
function run(t){
 const a=E(t,2018.16,2022.46),b=E(t,2051.74,2056.47)
 const k=a*(1-b)
 const m=box(997-k*410,756-k*84-6*b,1467-575*k,563-129*k-239*b)
 const up=box(997,291,1467,213,3,[0,50])
 const split=E(t,2080.93,2085.01)
 scope(1-split,()=>{
   chart.scale(t,m,{step:.5+.5*(b>.63),yOffset:48+17*b,ySize:38-5*b})
   trace(m,P,R,1,7.6)
   trace(m,phi,C,1,6)
   mark('pLab',1514-673*k,100+312*b,65-11*b)
   mark('phiLab',1300-673*k,100+312*b,65-11*b)
   const l=m.X(-5),r=m.X(5)
   const show=win(t,2036.98,2046.86,.73)
   scope(show,()=>{
     const y=m.y+104
     along(l,y,r,y,E(t,2037.11,2041.18),G,4.1)
     for(const x of [l,r])along(x,y-16,x,y+16,E(t,2037.11+(x===r?3.37:0),2037.51+(x===r?3.37:0)),G,4.8)
     mark('wQ',m.x,y+52,53,t,2039.98,2042.35)
   })
   scope(win(t,2019.27,2025.06,1.18),()=>letters('proposal distribution',1454,215,59,G,t,2019.33,2021.89))
   weight.uniform(t,1454,317,1,1-E(t,2051.55,2053.47))
   letters('Problem 2',1454,634,60,G,t,2046.04,2048.75,1-E(t,2052.1,2053.89))
   row(t,1454,751,62,[['wPhiBig',2049.03,2050.11,1-E(t,2052.28,2053.86)],
     ['wEq',2050.04,2051.18,1-E(t,2052.28,2053.86)],['cExpect',2051.09,2052.64,1-E(t,2052.28,2053.86)]],.27)
   const p=(3*ramp(t,2056.64,2056.86)+3*ramp(t,2056.86,2057.01)+44*ramp(t,2057.12,2057.46))/50
   for(const {time,x} of marks){
     chart.asterisk(m.X(x),m.y+27,10.7,Y,E(t,time-.014,time+.072),3.15)
   }
   scope(1-E(t,2079.18,2081.82),()=>{if(t>2055.72){
     chart.estimates(t,up,estimates,{a:2055.76,b:2056.84,p,name:false,xLabel:false})
     letters('number of samples',764,96,41,W,t,2056.13,2057.49)
     mark('eLab',1535,108,58,t,2056.45,2057.54)
     slant(1535,165,67,t,2071.43,2074.64,V,1-E(t,2077.27,2078.94))
   }})
 })
}
function draw(t){if(t>=2018.16&&t<2085)run(t)}
module.exports={init,draw}
