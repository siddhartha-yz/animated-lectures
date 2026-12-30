// pp.13–16. The step and tanh use the same coordinates. No rule for
// the tie at zero has yet been specified by MacKay.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move}=require('./ink.cjs')
const wiring=require('./b-wiring.cjs'),{clause}=require('./script.cjs')
const {pixels,mem,col}=require('./pixels.cjs')
async function init(){
 await wiring.init()
 await load({r25:['25',Y],r24:['24',Y],r2:'2',r3:['3',G],r300:['300',G],rHash:M`\#`})
}
function activation(t,x=1382,y=306,s=70,a=817.07){
 return row(t,x,y,s,[
   ['hbA',a+1.74,a+2.83],['hbEq',a+2,a+3.14],['hbSum',a+2.59,a+4.13],
   ['hbW',a+3.59,a+4.32],['hbJ',a+4.07,a+4.87],['hbP',a+4.64,a+5.33],['hbH',a+5.07,a+6.48]
 ],.219)
}
function tanh(t){
 const x=1389,y=679
 const coords=z=>[x+111*z,y-111*Math.tanh(z)]
 const r=E(t,852.53,853.99),p=ramp(t,853.3,855.61)
 along(x-340,y,x+341,y,r,W,3.67,1,19)
 const up=win(t,866.52,869.66,.6)+win(t,873.71,874.94,.47)
 const down=win(t,869.65,871.58,.58)+win(t,874.93,876.33,.57)
 if(p>0){
   let q=coords(2.89);c.beginPath();c.moveTo(q[0],q[1])
   for(let i=1;i<=96;i++){q=coords(2.89-5.78*i*p/96);c.lineTo(q[0],q[1])}
   stroke(B,5.41)
 }
 // The upper horizontal is put down first on the blackboard. Dashes
 // indicate the discontinuity; they are not part of the response.
 along(x+3,y-111,x+321,y-111,E(t,858.6,859.97),G,5+3.74*up)
 along(x-3,y+111,x-321,y+111,E(t,860.02,861.37),R,5+3.74*down)
 scope(1,()=>{
   c.setLineDash([10,12])
   along(x,y-111,x,y+111,E(t,861.43,863.93),W,3.26)
 })
 mark('hbA',x+389,y,51,t,854.38,855.9)
 mark('hbUp',x-76,y-111,51,t,864.63,865.71)
 mark('hbDown',x+73,y+111,51,t,865.46,866.64)
}
function activity(t){
 scope(1-E(t,888.14,893.34),()=>{
   if(t<813.2)wiring.first(t)
   else{
    const shrink=win(t,874.67,895.35,3.33)
    local(123*shrink,4*shrink,1-.26*shrink,()=>wiring.first(t))
   }
 })
 if(t>=773)scope(1-E(t,917.4,921.57),()=>wiring.weight(t))
 if(t<816.9)return
 const leaving=1-E(t,888.14,891.34)
 scope(leaving,()=>{
   const arr=activation(t)
   const h=win(t,824.85,833.66,.77)
   const q=arr[6]
   slant(q.x,369,73,t,824.95,825.85,'#FFA16D',h,4.2)
   const u=E(t,847.51,849.12)
   const f=layout(1382,469,73,['hbX','hbEq','hbTanh','hbA'],.2)
   const i=f[0]
   row(t,mix(1382,i.x,u),469,73,[['hbX',840.64,842.49]])
   paint(t,f.slice(1).map((j,k)=>({...j,a:[849.2,849.85,851.22][k],b:[850.13,851.58,852.93][k]})))
   if(t>852.32)tanh(t)
 })
 letters('John Hopfield',497,701,58,Y,t,876.47,878.45,1-E(t,886.38,889.09))
 letters('Princeton',497,788,52,W,t,879.63,881.75,1-E(t,886.38,889.09))
}
function weightGrid(t){
 const exit=1-E(t,928.48,932.57)
 const x=449,y=474
 const spacing=24.72
 // The main diagonal is removed before transposed pairs are superposed.
 scope(exit,()=>{
   const remove=E(t,909.72,912.49),fold=E(t,913.55,916.91)
   const diagonal=win(t,909.55,912.69,.95)
   const p=E(t,904.71,909.51)
   for(let i=0;i<25;i++)for(let j=0;j<25;j++){
     const a=E(p,.017*i+.018*j,.16+.017*i+.018*j)
     if(a<=.001)continue
     let u=x+spacing*(j-12),v=y+spacing*(i-12),s=16.4*a
     if(i===j){
       s*=1-remove
       box(u-s/2,v-s/2,s,s,rgb(Y,R,diagonal))
     }else if(i<j){
       box(u-s/2,v-s/2,s,s,rgb(B,G,fold))
     }
   }
   if(fold<1){
    // Turn the lower triangle on its diagonal. Transform each cell
    // as well as its centre, so the grid has no ghosts at half a turn.
    const angle=Math.PI*fold,co=Math.cos(angle)
    c.save();c.translate(x,y);c.rotate(Math.PI/4)
    c.scale(1,Math.abs(co)>.002?co:.002)
    c.rotate(-Math.PI/4)
    if(co<0){
      c.fillStyle=K;c.beginPath();c.moveTo(-12.5*spacing,-12.5*spacing)
      c.lineTo(-12.5*spacing,12.5*spacing);c.lineTo(12.5*spacing,12.5*spacing);c.closePath();c.fill()
    }
    for(let i=1;i<25;i++)for(let j=0;j<i;j++){
     const u=spacing*(j-12),v=spacing*(i-12),s=16.4*E(p,.017*i+.018*j,.16+.017*i+.018*j)
     if(s>0)box(u-s/2,v-s/2,s,s,rgb(V,G,fold))
    }
    c.restore()
   }
 })
}
function count(t){
 const end=1-E(t,928.88,932.59)
 const p=E(t,901.63,904.87)
 scope(end,()=>{
  for(let i=0;i<3;i++)pixels(mem[i],443+251*(i-1),434,37,col[i],{p:ramp(t,893.17+i*.91,895.09+i*.91),alpha:1-E(t,900.03,901.95)})
  row(t,mix(1357,447,p),mix(392,87,p),68,[['hbI',896.12,897.14],['hbEq',897.21,898.06],['r25',898.12,899.41]],.29)
 })
 if(t>=904.2)weightGrid(t)
 if(t>=905.41){
  const a=E(t,912.96,914.22),slide=E(t,915.22,918.19)
  const x=1337-247*slide,y=374
  const q=1-E(t,933.44,938.66)
  scope(q,()=>{
   row(t,x,y-75*a,70,[['r25',907.19,908.32],['hbT',908.42,909.18],['r24',909.23,910.1]],.18)
   along(x-158,y,x+158,y,E(t,913.31,913.94),W,3.96)
   mark('r2',x,y+63,66,t,913.92,914.68)
   clause(t,1304,y,53,[['@hbEq',917.62,918.21],['@rHash',918.3,919.24],['parameters',919.26,922.86,W]],1,0)
  })
 }
 // The open equality is left by the lecturer while he returns to the challenge.
 const u=E(t,930.17,939.52)
 const x=mix(1227,204,u),y=mix(677,373,u)
 row(t,x,y,84,[['hbW',923.11,925.19],['hbEq',925.36,926.14]],.24)
 clause(t,1398,303,55,[['@r300',940.02,941.37],['parameters',940.74,942.05]],1-E(t,942.39,946.44))
}
function draw(t){
 if(t<922.5)activity(t)
 if(t>=893.17)count(t)
}
module.exports={init,draw,activation,tanh,count}
