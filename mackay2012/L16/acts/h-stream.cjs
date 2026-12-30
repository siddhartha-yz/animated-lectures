// pp.79–80. The original clip repeats the same 13 updates. The first
// two steps are outside the camera view in pass one. Their images are
// available in full in pass two. Leave out the interlaced reset artefacts.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom,local,hand,brace}=require('./ink.cjs')
const {register}=require('./h-grid.cjs')
const {cursive}=require('./h-board.cjs')
const {clause}=require('./script.cjs')
const timing=[
 [5633.68,5634.68,5635.68,5636.68,5637.68,5638.68,5639.68,5640.68,5641.68,5642.68,5643.68,5644.68,5645.68],
 [5647.92,5648.88,5649.88,5650.88,5651.88,5652.88,5653.88,5654.88,5655.88,5656.88,5657.88,5658.88,5659.88],
 [5662.12,5663.08,5664.08,5665.08,5666.08,5667.08,5668.08,5669.08,5670.08,5671.08,5672.08,5673.08,5674.08]
]
const resets=[5627.81,5647.68,5661.88]
function state(t){
 const p=t>=resets[2]?2:t>=resets[1]?1:0
 const a=timing[p],j=a.filter(d=>t>d-.076).length
 const last=j?j-1:(p?13:0)
 const frac=j?E(t,a[j-1]-.076,a[j-1]+.084):E(t,resets[p],resets[p]+.126)
 const done=(last===13?1-frac:0)+(j===13?frac:0)
 return {last,i:j,frac,done,noise:1,contrast:.51+.49*(j===0?done:j/13)}
}
async function init(){
 await load({
   hsFlip:[M`f=7.5\%`,R],hsThirteen:['13',G],hsRate:[M`\frac{1}{2}`,Y]
 })
}
function draw(t){
 if(t<5607.73||t>5676.59)return
 const leave=1-E(t,5624.16,5626.82)
 const shift=E(t,5626.12,5630.37)
 const pair=E(t,5648.63,5654.02)
 const finish=1-E(t,5674.14,5676.51)
 const x=1465-1013*shift-229*pair,y=455-39*pair,w=287-43*pair
 const xt=1465-851*pair
 scope(leave,()=>{
   along(638,455,1275,455,E(t,5609.01,5614.89),W,5,1,22)
   letters('channel',959,364,60,W,t,5608.27,5609.89)
   letters('binary symmetric',959,277,57,C,t,5620.93,5622.62)
 })
 scope(finish,()=>{
   const feed=E(t,5611.67,5618.21)
   if(t>5611.67)register(x,y,w,{noise:E(t,5612.68,5619.13),fill:feed,contrast:.51})
   letters('received',x,87,54,C,t,5615.02,5617.67)
   const rate=E(t,5625.32,5629.68)
   mark('hsFlip',960-508*rate-227*pair,555+265*E(t,5624.6,5627.63)-62*pair,67-11*rate-7*pair,t,5622.57,5624.82)
   if(t>5629.91){
     const step=state(t)
     register(xt,y,w,{...step,fill:E(t,5629.91,5633.38)})
     letters('decoding',xt,87,54,rgb(W,G,step.done),t,5630.55,5632.91)
     const u=E(t,5630.28,5633.15)
     along(x+w*.5+41-13*pair,y,xt-w*.5-41+13*pair,y,u,G,5,1,22-5*pair)
     scope(1-E(t,5646.33,5649.58),()=>{
       clause(t,960,559,57,[['@hsThirteen',5637.65,5638.18],['iterations',5638.1,5639.34,W]])
       cursive(t,'sum-product algorithm',960,347,.607,5639.16,5641.62,G)
     })
   }
   scope(E(t,5658.22,5658.81),()=>{
    clause(t,xt,757,49,[['rate',5658.24,5659.08],['@hsRate',5659.06,5660.22]])
   })
   slant(225,814,202,t,5662.31,5664.19,R,win(t,5662.16,5666.85,.76))
 })
}
module.exports={init,draw}
