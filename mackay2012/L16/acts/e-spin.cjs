// L16 pp.43–44, ITILA p.508. p.43 shows the spin update without beta;
// p.44 restores beta on the inside of the activation, as in the lecture.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse,underline}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {extend}=require('./extend.cjs')
const orange='#FF9861'
async function init(){
 await load({
   esAm:['a_m',G],esAn:['a_n',G],esJ:['J_{mn}',Y],esN:M`\sum_n`,esX:[M`\bar x_n`,C],esH:['h_m',orange],
   esE:[M`E(\mathbf{x};\mathbf{J})`,R],esEt:[M`-\tfrac{1}{2}\sum_{m,n} J_{mn}x_m x_n-\sum_n h_n x_n`,R],
   esQ:[M`Q(\mathbf{x};\mathbf{a})`,G],esQt:[M`\frac{1}{Z_Q}\exp\!\left(\sum_n a_n x_n\right)`,G],
   esF:[M`\beta\tilde F(\mathbf{a})`,V],esB:[M`\beta`,V],esS:M`\sum_{\mathbf{x}}`,esMinus:'-',
   esInv:[M`\ln\frac{1}{Q(\mathbf{x};\mathbf{a})}`,G],esL:M`\left(\vphantom{\sum}\right.`,
   esR:M`\left.\vphantom{\sum}\right)`,esLP:'(',esRP:')',
   esBar:[M`-\tfrac{1}{2}\sum_{m,n} J_{mn}\bar x_m \bar x_n-\sum_n h_n\bar x_n`,R],
   esEntropy:[M`\sum_n H_2^{(e)}(q_n)`,G]
 })
}
const rules=['hbW','hbEq','hbRev',['hbSelf',0,1,1,.853],'hbEq','hb0']
const neuron=['hbA','hbEq','hbSum','hbW','hbJ','hbP','hbH']
const spin=['esAm','hbEq','esN','esJ','esX','hbP','esH']
const xn=['hbX','hbEq','hbTanh','hbA'],xs=['esX','hbEq','hbTanh','esAn']
const staged=(a,arr,d,over=1.58)=>arr.map((r,i)=>{
 const k=typeof r==='string'?[r]:r
 return [k[0],a+i*d,a+(i+over)*d,1,k[4]]
})
function strokeAt(t,slots,at,a,b,one,color,offset){
 const q=slots[at]
 const p=win(t,a,one,.44)
 if(p<=0)return
 slant(q.x,q.y+q.size*.62+offset,q.w+9,t,a,b,color,p,4.39)
}
function neurons(t){
 const spread=E(t,3372.01,3375.38)
 const x=mix(960,485,spread)
 const size=83-9*spread
 const early=1-E(t,3405.48,3407.61)
 scope(early,()=>{
  row(t,x,181,size*.859,staged(3353.25,rules,.618,1.74),.221)
  const a=row(t,x,424,size,staged(3358.23,neuron,.769,1.78),.165)
  const f=row(t,x,657,size,staged(3364.72,xn,1.118,1.66),.21)
  strokeAt(t,a,0,3360.64,3361.62,3364.38,true,G,7)
  strokeAt(t,f,2,3368.89,3369.99,3371.29,true,C,4)
  strokeAt(t,a,3,3391.83,3392.71,3395.26,true,Y,8)
  strokeAt(t,a,6,3399.78,3401.61,3405.61,true,orange,8)
 })
}
function hint(t){
 if(t<3373.12||t>=3408.88)return
 const alpha=1-E(t,3406.3,3408.84)
 scope(alpha,()=>{
  const x=1436,y=424
  letters('variational methods',x,181,57,V,t,3374.1,3376.97)
  const a=row(t,x,y,74,staged(3377.5,spin,.785,1.81),.165)
  row(t,x,657,74,staged(3384.42,xs,1.03,1.61),.21)
  strokeAt(t,a,3,3379.79,3380.91,3383.83,true,Y,8)
  strokeAt(t,a,3,3390.43,3391.31,3395.04,true,Y,8)
  strokeAt(t,a,6,3395.24,3396.07,3404.95,true,orange,8)
 })
}
const symbol=(key,a,b,space)=>[key,a,b,1,space]
function update(t){
 const a1=layout(1436,424,74,spin,.165)
 const b1=layout(708,552,52,['esAm','hbEq','esB','esL','esN','esJ','esX','hbP','esH','esR'],.136)
 const a2=layout(1436,657,74,xs,.21)
 const b2=layout(1447,552,52,['esX','hbEq','hbTanh','esLP','esAn','esRP'],.096)
 const m=E(t,3406.86,3409.94)
 const map1=[0,1,4,5,6,7,8],map2=[0,1,2,4]
 for(let [a,b,map] of [[a1,b1,map1],[a2,b2,map2]]){
  const qs=a.map((q,i)=>move(q,b[map[i]],m))
  paint(t,qs)
 }
 for(let [q,a,b]of [[b1[2],3409.49,3410.41],[b1[3],3410.03,3410.58],[b1[9],3410.54,3411.09],
   [b2[3],3410.1,3410.74],[b2[5],3410.63,3411.3]])at(q.k,q.x,q.y,q.size,t,a,b)
}
function plate(t){
 const size=49
 const top=1-E(t,3436.39,3439.47)
 scope(top,()=>{
  const first=row(t,951,67,51,[
    symbol('esE',3408.15,3409.58),symbol('hbEq',3409.39,3409.91,.213),symbol('esEt',3409.84,3412.77,.207)
  ],.111)
  const sec=row(t,951,235,49,[
    symbol('esQ',3410.28,3411.66),symbol('hbEq',3411.54,3412.13,.19),symbol('esQt',3412.08,3414.74,.181)
  ],.108)
  const f=row(t,951,391,size,[
   symbol('esF',3413.57,3414.84),symbol('hbEq',3414.66,3415.13,.238),symbol('esB',3415.01,3415.57,.246),
   symbol('esS',3415.34,3415.99),symbol('esQ',3415.82,3416.68),symbol('esE',3416.45,3417.57),
   symbol('esMinus',3417.46,3417.98,.231),symbol('esS',3417.87,3418.69,.213),symbol('esQ',3418.51,3419.54),
   symbol('esInv',3419.42,3421.43)
  ],.142)
  const l=row(t,951,717,size,[
   symbol('esF',3421.09,3422.48),symbol('hbEq',3422.3,3422.97,.238),symbol('esB',3422.71,3423.36,.246),
   symbol('esL',3423.25,3423.81),symbol('esBar',3423.69,3427.07),symbol('esR',3427.06,3427.66),
   symbol('esMinus',3427.44,3427.92,.194),symbol('esEntropy',3427.79,3429.48,.209)
  ],.107)
  strokeAt(t,sec,0,3414.91,3416.13,3419.22,true,G,16)
  strokeAt(t,first,0,3422.98,3424.09,3428.55,true,R,13)
  strokeAt(t,sec,0,3426.67,3427.61,3429.6,true,G,14)
 })
 letters('Boltzmann machine',951,843,55,Y,t,3428.52,3431.38,1-E(t,3440.71,3443.45))
}
function draw(t){
 if(t<3353.17||t>=3443.45)return
 if(t<3407.63)neurons(t)
 if(t<3406.86)hint(t)
 else{
   scope(1-E(t,3436.39,3439.47),()=>update(t))
   plate(t)
 }
}
module.exports={init,draw}
