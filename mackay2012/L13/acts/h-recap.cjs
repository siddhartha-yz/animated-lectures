// MacKay's own short recap, p.104. The graph reappears exactly as it
// was at 668s. Only the last three entries carry Neal's name on p.104.
const S=require('./ink.cjs'),A=require('./a-gibbs.cjs'),B=require('./f-board.cjs'),M=require('./h-random.cjs')
const {W,G,C,R,Y,K,V,c,mix,clamp,scope,E,win,line,along,letters,mark,ring,disk,slant,slip,stroke,ink}=S
const data={...A.data,...B.data,fP:['P^*(x)',R],fX:['x_t',V],aPstar:['P^{*}(x)',R],aP:['P(x)',R],aZ:['Z',V]}
function recall(t){
 const cut=E(t,6148.61,6151.49)
 const close=1-E(t,6164.51,6166.21)
 scope(close*(1-E(t,6140.43,6141.94)+E(t,6149.67,6151.04)),()=>{
   const w=668.21+17.09*clamp((t-6130.49)/5.88)
   slip(449,457,.979,()=>A.walk(w),454,468)
   letters('Gibbs sampling',449,74,52,C,t,6130.68,6132.33)
   const a=win(t,6137.22,6141.12,1.04)
   along(406,411,621,181,E(t,6137.22,6139.12),Y,4.92,a,17)
 })
 scope(E(t,6141.67,6142.79)*(1-E(t,6144.06,6145.40)),()=>slip(449,446,.469,()=>B.scene(4514.62)))
 scope(E(t,6145.08,6146.19)*(1-E(t,6148.76,6149.89)),()=>M.graph(6096.46,449,445,633))
 const rows=[
   ['Random walk behaviour','Efficient methods',6132.97,6135.13,6137.01,6139.76],
   ['Sensitivity to step size','Slice sampling',6140.10,6142.89,6142.89,6144.61],
   ['When to stop','Exact sampling',6144.88,6146.23,6146.25,6147.93]
 ]
 scope(1-cut,()=>{
   for(let [i,[topic,method,a,b,d,e]] of rows.entries()){
      const y=235+203*i
      letters(topic,1094,y,47,R,t,a,b)
      along(1377,y,1453,y,E(t,d-.47,d+.38),Y,3.67,1,15)
      letters(method,1657,y,49,G,t,d,e)
   }
 })
}
function equation(t){
 const q=E(t,6164.91,6168.47)
 const x=mix(1349,446,q)
 const h=E(t,6159.85,6162.56)
 const y=444-91*h
 const finish=E(t,6190.36,6193.59)
 const show=1-E(t,6190.72,6192.63)
 const a=1-E(t,6157.97,6160.62)
 letters('normalising constant',x,244,64,W,t,6153.49,6155.18,a)
 mark('Q',x+91,458,84,t,6154.76,6155.77,a)
 const zx=x-30+239*h,zy=y+108*h
 const zu=mix(zx,492,finish)
 mark('aZ',zu,zy+8*finish,113-15*h+47*finish,t,6156.12,6157.38)
 slant(zu,zy+76,108,t,6158.07,6158.84,V,win(t,6158.04,6160.44,.7))
 if(h<.001)return
 scope(show,()=>{
   mark('aP',x-213,y,99,t,6160.68,6161.96)
   mark('eq',x-7,y,96,t,6162.17,6162.83)
   mark('aPstar',x+209,y-97,88,t,6162.85,6164.65)
   along(x+62,y,x+356,y,E(t,6163.99,6164.81),W,4.66)
   letters('normalising constant',x+8,654,58,V,t,6164.77,6167.19)
 })
}
const words=[
 ['Thermodynamic integration',6171.74,6174.13],
 ['Reversible-jump Markov chain Monte Carlo',6177.94,6180.26],
 ['The acceptance ratio method',6180.45,6181.79],
 ['Umbrella sampling',6181.65,6182.96],
 ['Simulated tempering',6182.58,6183.86],
 ['Tempered transitions',6183.26,6184.83],
 ['Annealed importance sampling',6184.42,6185.84],
 ['Linked importance sampling',6185.71,6186.99]
]
function reading(t){
 scope(1-E(t,6190.27,6192.75),()=>{
   for(let [i,[s,a,b]] of words.entries()){
      const x=940,y=106+94*i
      const co=i===0?C:i<5?W:G
      letters(s,x,y,i===1?46:i?48:54,co,t,a,b,1,{align:'left'})
   }
   slant(1264,151,648,t,6174.67,6176.38,C,win(t,6174.54,6177.99,.65))
   const path='M904 540 Q880 540 880 557 L880 635 Q880 664 856 664 Q880 664 880 696 L880 771 Q880 790 904 790'
   ink(path,G,4.48,E(t,6186.82,6188.43))
   const u=E(t,6188.32,6188.97)
   // The group is a brace, not an attribution of every method to Neal.
   letters('Radford Neal',1329,841,49,G,t,6188.06,6189.42)
   ink('M904 790 Q936 841 965 841 L1148 841',G,3.21,u)
 })
}
function scene(t){
 if(t<6167.51)recall(t)
 if(t>=6151.43)equation(t)
 if(t>=6171.08)reading(t)
}
function returnToSlide(t){
 const in0=E(t,6306.10,6307.76)
 scope(in0*(1-E(t,6319.67,6321.41)),()=>equation(6189.77))
 scope(E(t,6306.94,6308.38)*(1-E(t,6317.94,6319.36)),()=>reading(6189.77))
}
module.exports={data,scene,recall,returnToSlide}
