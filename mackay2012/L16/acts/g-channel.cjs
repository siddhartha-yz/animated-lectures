// pp.66–69. Retain the three named vectors as the board becomes Bayes' rule.
// The normalisers are deliberately added last, at the two audible chalk strokes.
const {W,C,T,Y,G,V,R,B,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom}=require('./ink.cjs')
const L=require('./g-law.cjs')
const {orange,chalk}=L
async function init(){
 await load({
   gcS:[M`\underline{s}`,C],gcT:[M`\underline{t}`,V],gcR:[M`\underline{r}`,G],
   gcN:[M`\underline{n}`,R],gcX:M`\oplus`,gcP:'P',gcP0:['P_0',R],gcCond:M`\mid`,
   gcPr:M`\prod`,gc1:'1',gcU:'N',gcZ:'Z',gcNsub:'n',
   gcRsub:['r_n',G],gcTsub:['t_n',V],gcZtilde:M`\tilde Z`,
   gcPlus:['+2.7',orange],gcMinus:['-2.7',orange],gcEither:[M`\pm 2.7`,orange],
   gcOut1:['1',G],gcOut0:['0',G]
 })
}
// Only the two subscripts change when returning from the posterior to the prior.
const {book,c}=require('./ink.cjs'),{drawWrite}=require('../../core/write.cjs')
function subscript(t,a,b,k){
 const q=move(a,b,k)
 if(t<=5106.52||t>=5108.61){paint(t,[{...q,k:t<5107.5?a.k:b.k}]);return}
 const old=book.get('k16_'+a.k),next=book.get('k16_'+b.k)
 const i=next.shapes.findIndex(m=>m.code==='30')
 if(i<0||old.shapes[i].code!=='31')throw Error('changed index '+a.k)
 function part(h,key,items,p){
  const {dx,dy}=geom[key]
  drawWrite(c,{...h,shapes:items},q.x+q.size*dx,q.y+q.size*dy,q.size,p,1)
 }
 part(next,b.k,next.shapes.filter((_,j)=>j!==i),1)
 if(t<5107.35)part(old,a.k,[{...old.shapes[i],start:0,span:1}],1-ramp(t,5106.52,5107.35))
 if(t>=5107.35)part(next,b.k,[{...next.shapes[i],start:0,span:1}],ramp(t,5107.35,5108.61))
}
function prior(t){
 const u=E(t,5104.72,5109.37)
 const top=E(t,5130.53,5133.21)
 if(top>=1)return
 scope(1-top,()=>{
   const x=960,y=171-42*u,w=1722-202*u
   const target=L.plan(0,x,y,w)
   const a=L.plan(1,960,171,1722)
   // Preserve all three products and their colours in the reverse transition.
   const remove=1-E(t,5104.72,5106.73)
   const active=win(t,5107.5,5113.43,.878)
   if(remove>.001)scope(remove,()=>paint(t,a.e.slice(a.tail)))
   const k=E(t,5106.02,5109.45)
   for(let i of [0,2]){
     subscript(t,a.h[i],target.h[i],k)
     const q=move(a.h[i],target.h[i],k)
     if(i===0)slant(q.x,q.y+q.size*.637,target.h[0].w,t,5108.88,5109.51,R,active)
   }
   for(let i of [1,3])paint(t,[move(a.h[i],target.h[i],k)])
   for(let [i,q]of target.e.entries())paint(t,[move(a.e[i],q,k)])
 })
}
function arrows(t,up){
 const lift=E(t,5131.71,5135.12)
 const s=mix(1,.716,up)
 const y=483-142*lift-218*up
 const z=103*s,x=960,dx=676*s
 const src=win(t,5100.58,5102.15,.35)+win(t,5117.36,5120.76,.62)
 const tx=win(t,5098.51,5100.87,.48)+win(t,5106.68,5109.18,.611)+win(t,5123.57,5127.22,.643)+win(t,5132.23,5133.52,.441)
 const rx=win(t,5092.64,5098.95,.682)+win(t,5127.63,5132.57,.581)
 const hi=win(t,5104.14,5106.56,.458)+win(t,5120.54,5123.48,.579)
 const bsc=win(t,5202.53,5206.97,.582)+win(t,5213.21,5218.19,1)
 const other=win(t,5206.61,5213.54,.676)+E(t,5230.21,5230.83)
 for(let [i,[key,a,b,h]]of [
    ['gcS',5073.82,5074.95,src],['gcT',5076.38,5077.43,tx],['gcR',5082.32,5083.58,rx]
 ].entries()){
   const pos=x+dx*(i-1)
   mark(key,pos,y,z*(1+.184*h),t,a,b)
 }
 const w1=4.96*s
 along(x-dx+.856*z,y,x-.922*z,y,E(t,5075.37,5076.22),rgb(W,C,hi),w1+hi,1,z*.233)
 along(x+.968*z,y,x+dx-.887*z,y,E(t,5077.52,5078.89),rgb(W,G,bsc),w1+bsc,1,z*.233)
 letters('Encode',x-.5*dx,y-.771*z,71*s,rgb(W,C,hi),t,5070.88,5073.26)
 letters('BSC',x+.5*dx,y-.771*z,72*s,rgb(W,G,bsc),t,5079.13,5082.03,1-other)
 letters('channel',x+.5*dx,y-.771*z,68*s,W,t,5207.23,5208.85,other*(1-E(t,5230.63,5231.54)))
 letters('Gaussian',x+.5*dx,y-.771*z,67*s,G,t,5231.44,5232.87)
 scope(1-E(t,5132.51,5134.81),()=>{
  const H=702-142*lift
  const m=row(t,1348,H,82,[['gcR',5085.16,5085.97],['gEq',5086.01,5086.43],
    ['gcT',5087.55,5088.26],['gcX',5088.32,5089.63],['gcN',5089.68,5091.04]],.173)
  const u=win(t,5131.55,5133.77,.527)
  slant(m[4].x,H+52,m[4].w+7,t,-1,0,R,u)
  const r=row(t,588,H,86,[['gcP0',5113.69,5114.76],['gLP',5114.81,5115.19],
         ['gcT',5115.11,5115.94],['gRP',5115.9,5116.31]],.063)
  const p=r[0]
  slant(p.x,H+58,p.w,t,5124.21,5125.02,R,win(t,5124.21,5127.29,.638))
  fly([[r[3].r+19,H-29],[761,H-107],[856,H-72],[911,H-151]],E(t,5116.37,5117.24),chalk,4.15,19)
 })
 if(t<5133.29)return
 scope(1-E(t,5139.23,5141.54),()=>{
  for(let j=6;j>=0;j--){
    const a=5134.99+.337*(6-j)
    const xx=960+(j-3)*172
    const p=E(t,a,a+1)
    if(p<.002)continue
    const v=win(t,a+.72,a+2.54,.584)
    const x0=xx+31
    const x1=xx-31
    mark('gmX'+(j+1),x0,685,64,t,a,a+.54)
    const d=E(t,a+.16,a+1.04)
    mark('gB'+(j+1),mix(1567,x1,E(d,0,.727)),mix(425,685,d*d),57+7*d+v*3,t,a+.23,a+.83)
    slant(xx,734,119,t,a+.83,a+1.19,orange,v,4)
  }
 })
}
function draw(t){
 if(t<5134)prior(t)
 arrows(t,E(t,5140.48,5145.82))
}
module.exports={init,draw}
