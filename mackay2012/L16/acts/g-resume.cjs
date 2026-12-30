// Original interruption notice, then MacKay's own replacement commentary.
// p.70 is a still photo. Do not suggest extra chalk noises or add a narrator.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom}=require('./ink.cjs')
const L=require('./g-law.cjs')
const {clause}=require('./script.cjs')
const {orange,chalk}=L
async function init(){
 await L.init()
 await load({
  grP:[M`P(\underline{x})`,R],grQ:[M`Q(\underline{x})`,G],grQt:[M`Q(\mathbf{x})`,G],
  grW:[M`w_{ij}`,Y],grI:['x_i',C],grJ:['x_j',C],grTheta:[M`\theta_i`,orange],
  grSum:M`\sum_{i<j}`,grSum2:M`\sum`,grZ:'Z',grMax:[M`\max_{\mathbf{x}}`,V]
 })
}
function interruption(t){
 const text=[
  'The last 10 minutes of this lecture',
  'was not recorded due to a technical problem.',
  'The missing footage has been replaced',
  'by slides and audio commentary.'
 ]
 scope(1-E(t,5244.16,5245.07),()=>{
  for(let i=0;i<4;i++){
    const a=5236.07+i*.206
    letters(text[i],960,236+123*i+(i>=2?54:0),68,i<2?W:C,t,a,a+1.077)
  }
 })
}
function hopfield(t){
 if(t<5260.34||t>=5295.59)return
 const close=E(t,5283.1,5286.89)
 const u=win(t,5269.78,5272.26,.574)
 const terms=win(t,5277.57,5282.27,.894)
 const shift=E(t,5274.73,5278.96)
 const x=425-82*shift,y=514-44*shift
 const ex=x+288
 scope(1-close,()=>{
   mark('grP',x,y,96,t,5261.31,5263.71)
   mark('gEq',x+169,y,86,t,5263.43,5264.17)
   mark('gE',ex,y-18,112+9*u,t,5264.31,5265.39)
   along(ex-71,y+35,ex+72,y+35,E(t,5265.37,5265.86),W,5.02)
   mark('grZ',ex,y+108,104,t,5265.81,5266.76)
   const v=y-111
   const q=row(t,ex+82,v,67+9*shift,[
     ['grSum',5267.86,5269.58],['grW',5269.17,5270.55],['grI',5270.48,5271.11],['grJ',5270.97,5271.62],
     ['gAdd',5271.51,5272.02,1,.254],['grSum2',5271.91,5272.54,1,.253],['grTheta',5272.42,5273.59],['grI',5273.24,5274.38]
   ],.116,0)
   for(let j=1;j<=3;j++){
     const z=q[j]
     let a=[0,5278.59,5280.35,5281.03][j]
     slant(z.x,v+56,z.w,t,a,a+.46,j===1?Y:C,1-E(t,5282.58,5284.23),4.33)
   }
   let w=q[3].r-q[1].l,h=(q[1].l+q[3].r)/2
   slant(h,v+72,w,t,5277.26,5278.28,C,terms*(1-E(t,5278.7,5279.43)))
   along(x,697,x,y+80,E(t,5265.18,5266.29),chalk,4.76,1,20)
   clause(t,x-54,773,63,[['approx this',5265.39,5266.9,W],['using a',5266.77,5267.66],
            ['VFE',5267.58,5268.65,V],['min',5268.51,5269.32]],1,0)
 })
 const m=E(t,5286.52,5293.1)
 const xx=mix(1438-82*shift,1339,m),yy=mix(767,476,m)
 if(t<5293.04)mark('grQ',xx,yy,88+7*m,t,5269.26,5270.61)
 else if(t>=5294.88)mark('grQt',xx,yy,95)
 else{
   const {book}=require('./ink.cjs'),{drawWrite}=require('../../core/write.cjs')
   const a=book.get('k16_grQ'),b=book.get('k16_grQt')
   const k=E(t,5293.04,5294.88)
   const shapes=[0,1,3].map(i=>{
     const s=a.shapes[i===3?4:i],z=b.shapes[i]
     return {...s,X:mix(s.X,z.X,k),Y:mix(s.Y,z.Y,k)}
   })
   drawWrite(c,{ox:0,oy:0,col:G,shapes,scale:mix(a.scale,b.scale,k)},xx,yy,95,1,1)
   const old=ramp(t,5293.04,5293.64),fresh=ramp(t,5293.64,5294.88)
   const d=old<1?a:b,items=(old<1?a.shapes.slice(2,4):b.shapes.slice(2,3)).map(q=>({...q,start:0,span:1}))
   drawWrite(c,{...d,ox:0,oy:0,shapes:items},xx,yy,95,old<1?1-old:fresh,1)
 }
}
function solve(t){
 if(t<5286.08)return
 const shift=E(t,5300.39,5304.24)
 const x=580+77*shift,y=476
 mark('gLaw1',x,y,95,t,5286.86,5289.12)
 fly([[1166,y],[1010,y+43],[913,y-43],[x+157,y]],E(t,5291.33,5294.92),G,5.32,23)
 if(t>=5295.59)mark('grQt',1339,y,95)
 letters('?',973,y-84,85,W,t,5295.33,5296.58,1-E(t,5314.71,5316.23))
 scope(win(t,5298.39,5303.72,.979),()=>L.code(t,960,733,66,5298.47,5300.77))
 letters('variational method',960,697,69,V,t,5315.41,5319.88)
 mark('grMax',361,y+25,91,t,5321.19,5323.89)
 slant(x,y+77,237,t,5323.73,5324.76,R,win(t,5323.61,5326.28,.631))
}
function draw(t){
 if(t<5245.41)interruption(t)
 if(t<5244.21)return
 const move=E(t,5258.12,5262.52)
 const r=E(t,5288.64,5294.14)
 const read=L.groups.map((g,j)=>win(t,5256.31+.727*j,5258.42+.728*j,.631)+win(t,5311.86+.591*j,5313.13+.601*j,.459))
 L.law(t,1,960,459-265*move+14*r,1718-65*move+28*r,{
    start:5244.22,end:5250.68,read,tailFocus:win(t,5258.92,5261.06,.49)+win(t,5313.37,5314.63,.446),
    name:win(t,5252.32,5256.36,.697)+win(t,5286.49,5291.29,.727)+win(t,5305.64,5308.93,.81)
 })
 const h=win(t,5309.14,5311.72,.578)
 if(h>.001){
   let q=L.plan(1,960,208,1681).h[3]
   slant(q.x,q.y+48,q.w+16,t,-1,0,W,h,4.76)
 }
 hopfield(t)
 solve(t)
}
module.exports={init,draw}
