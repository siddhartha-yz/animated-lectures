const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// The first four slides, plus the two spoken sources of a difficult distribution.
const tree=require('./tree.cjs')
const {target,laplace,bandwidth,trace,axis}=require('./a-curve.cjs')
const left={align:'left'}
async function init(){
 await load({lec14:['14',C],lev29:['29',C],lev33:['33',G],lev27:['27',Y],lev31:['31',V]})
}
function draw(t){
 const start=E(t,12.67,15.08)
 if(start<1)scope(1-start,()=>{
  local(452-90*start,440,1-.098*start,()=>tree(3.5+Math.min(8.62,(t-5.4)*1.46)))
  letters('David MacKay',865,204,57,C,t,5.46,7.57,1,left)
  letters('Lecture',864,340,64,W,t,6.83,8.73,1,left)
  dot('lec14',1135,340,73,t,8.02,9.11)
  letters('Variational',860,515,104,G,t,8.89,10.76,1,left)
  letters('methods',861,640,104,G,t,10.22,11.89,1,left)
 })
 const open=E(t,12.74,15.93)
 if(t<15.93){
  const X=1114-126*open,r=(501+491*open)*.5,h=731-104*open
  const u=E(t,11.58,12.39)
  if(u)arrow(X-r,h,X-r+u*(2*r+12*open),h,rgb(G,W,open),4.2+1.97*open-2.97*E(t,15.6,15.93),Math.min(1,30*u),14*E(t,14.98,15.93))
 }
 const r=E(t,17.33,20.82),turn=E(t,28.62,32.71),shift=E(t,41.82,46.15)
 const end=E(t,71.87,74.34)
 if(t>=12.4&&t<74.3)scope(1-end,()=>{
  const z=bandwidth(mix(988,636,turn)-122*shift,mix(627,575,r)+65*shift,992-145*turn-96*shift,489-61*shift)
  if(t>=15.93)axis(t,z,14.93,15.24)
  trace(target,z,R,E(t,15.25,17.41))
  scope(1-shift,()=>{
    const x=mix(950,630,turn)
    letters('Inference',x-266,729,58,C,t,19.65,21.38)
    letters('Posterior',x-266,798,49,W,t,21.85,23.75)
    ink('M'+(x-266)+' 680 Q '+(x-268)+' 624 '+(x-167)+' 601',C,3.8,E(t,21.71,23.88))
    letters('Physics',x+248,729,58,V,t,27.35,29.14)
    ink('M'+(x+248)+' 680 Q '+(x+249)+' 624 '+(x+166)+' 601',V,3.8,E(t,27.89,29.66))
  })
  for(let i=0;i<2;i++){
   const a=i?33.79:30.17,y=(i?540:319)-(i?183:131)*shift,X=mix(1182,1285,shift),col=i?G:C
   ink('M1052 421 Q1063 '+y+' 1143 '+y,col,4,E(t,a-.55,a+1.1),1-E(shift,0,.33))
   letters(i?'Variational methods':'Monte Carlo methods',X,y,62,col,t,a,a+2.24,1,{...left,maxWidth:572})
   if(shift)scope(E(shift,.56,1),()=>{
    letters('Ch.',1082,y,54,W,t,42.29+i*.55,44.12+i*.55,1,left)
    dot(i?'lev33':'lev29',1206,y,60,t,43.11+i*.55,45.65+i*.55)
   })
   const b=i?64.21:52.65,y2=i?742:599,co=i?V:Y
   letters('Ch.',1082,y2,54,W,t,b,b+1.12,1,left)
   dot(i?'lev31':'lev27',1206,y2,60,t,b+.59,b+1.66)
   letters(i?'Ising models':"Laplace’s method",1285,y2,60,co,t,b+.84,b+2.79,1,left)
  }
  letters('Additional reading',1080,487,48,W,t,49.34,51.69,1,left)
  underline(t,1290,524,417,51.3,52.29,W,3.3)
  if(t>57.5)trace(laplace,z,Y,E(t,57.84,61.22),1-E(t,64.58,67.56),5.7)
 })
 if(t>=72.62)scope(1-E(t,77.63,80.49),()=>{
  for(let i=0;i<2;i++){
   const a=i?74.46:72.88,y=i?533:260,col=i?G:C
   letters(i?'The book':'The course',352,y,56,col,t,a,a+1.25,1,left)
   letters('www.inference.phy.cam.ac.uk/'+(i?'itila/':'itprnn/'),352,y+111,71,W,t,a+.45,a+2.63,1,left)
   underline(t,i?1340:1381,y+165,i?145:206,a+2.13,a+2.84,col,4)
  }
 })
}
module.exports={init,draw}
