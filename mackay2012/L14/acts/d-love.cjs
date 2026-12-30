const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const tree=require('./tree.cjs')
async function init(){
 await load({dl1:'1.',dl2:'2.',dl3:'3.',dlZ:[math`Z`,Y],dlQ:[math`Q`,G],dlF:[math`\widetilde F`,C]})
}
function strokeAt(t,a,b,d,col,w=4.95){
 ink(d,col,w,smooth(t,a,b))
}
// Three hand-drawn capitals, two words and a heart. The heart is on
// pp.58–59, starting at the bottom point and going up its left edge.
function handwriting(t){
 const up=E(t,2683.16,2687.11),zoom=1.34-.409*up
 local(960,431-up*249,zoom,()=>{
  c.translate(-490,-150)
  strokeAt(t,2672.53,2673.29,'M88 106 Q108 142 130 183 L151 99',C)
  strokeAt(t,2673.21,2673.94,'M174 180 L166 102 L215 97 M171 137 L205 132',C)
  strokeAt(t,2673.88,2674.77,'M281 99 C213 76 222 204 278 178 M221 145 Q244 143 269 140',C)
  // The pen leaves the board between “view” and “of”.
  strokeAt(t,2674.75,2675.08,'M407 144 Q411 161 422 182 L441 143',W,4.1)
  hand('iew',508,151,.97,t,2675.01,2675.93,W,4.22)
  hand('of',664,145,1.00,t,2676.27,2677.26,W,4.27)
  strokeAt(t,2677.18,2678.32,'M776 176 L786 88 Q804 128 827 163 Q835 155 851 82 L865 175',Y,4.7)
  strokeAt(t,2678.38,2679.03,'M899 168 L888 85 L940 78 M893 125 L931 121',Y,4.9)
  strokeAt(t,2679.07,2679.87,'M952 78 Q986 78 1022 74 M986 77 Q991 115 994 168',Y,4.8)
  // Separately timed left and right lobes join at the notch as he says “love”.
  strokeAt(t,2680.76,2682.04,'M195 314 C144 288 18 155 26 85 C34 -9 146 -41 189 65',R,5.8)
  strokeAt(t,2682.04,2683.51,'M189 65 C205 -27 344 -36 348 62 C356 158 282 256 204 315',R,5.8)
 })
}
function notes(t){
 // The beginning of each phrase is timed to the change in chalk sound.
 const x=360,idx=249,y=415,dx=141
 dot('dl1',idx,y,63,t,2684.35,2685.21)
 letters('Clear objective function',x,y,66,W,t,2685.36,2691.39,1,{align:'left'})
 rule(t,1076,y,1193,y,2691.48,2692.54,C,4.54,1,19)
 letters('derivation',1245,y,66,C,t,2692.51,2696.69,1,{align:'left'})
 underline(t,704,y+54,663,2700.17,2701.99,Y,4.17,1-E(t,2703.42,2705.11))
 dot('dl2',idx,y+dx,63,t,2703.75,2705.19)
 letters('Could choose more complex',x,y+dx,63,W,t,2705.61,2713.27,1,{align:'left'})
 dot('dlQ',1199,y+dx,68,t,2713.22,2714.67)
 rule(t,1273,y+dx,1364,y+dx,2716.37,2717.71,G,4.43,1,17)
 letters('generalise',1416,y+dx,60,G,t,2717.89,2723.88,1,{align:'left'})
 dot('dl3',idx,y+2*dx,63,t,2733.73,2735.98)
 letters('Shows that',x,y+2*dx,64,W,t,2736.41,2739.62,1,{align:'left'})
 letters('MFT',701,y+2*dx,64,Y,t,2739.77,2743.1,1,{align:'left'})
 letters('gives a bound on',902,y+2*dx,64,W,t,2743.21,2748.47,1,{align:'left'})
 dot('dlZ',1431,y+2*dx,69,t,2748.39,2749.33)
}
function closing(t){
 const k=E(t,2765.28,2766.15)
 scope(k,()=>{
  local(468,438,.975,()=>tree(3.5+Math.min(8.65,Math.max(0,t-2764.21)*.88)))
  const left={align:'left'}
  letters('Variational methods',919,241,70,C,t,2764.75,2767.23,1,left)
  letters('Neural networks',919,415,78,G,t,2767.29,2770.12,1,left)
  letters('State-of-the-art',919,591,65,W,t,2777.37,2779.62,1,left)
  letters('error-correcting codes',919,682,65,W,t,2779.59,2781.88,1,left)
 })
}
function draw(t){
 // Do not invent words during the long erasing pause.
 scope(1-E(t,2764.37,2766.12),()=>{
  if(t>=2668.73&&t<2674.35)scope(1-E(t,2671.18,2674.18),()=>{
   dot('cfA',960,439,104)
  })
  handwriting(t);notes(t)
 })
 if(t>=2764.36)scope(1-E(t,2789.03,2790.66),()=>closing(t))
}
module.exports={init,draw}
