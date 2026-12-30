const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// The chalk caption on p.1, course map on p.3, original addresses on p.4.
const tree=require('./tree.cjs')
const left={align:'left'}
async function init(){
 await load({lec11:['11',C],lec12:['12',Y],lec13:['13',V]})
}
function opening(t){
 const exit=E(t,19.65,22.03)
 local(464-65*exit,438,1-.095*exit,()=>tree(3.5+Math.min((t-2.25)*1.26,8.7-8.7*exit)))
 const move=E(t,9.15,12.64),gone=1-E(t,20.6,23.38)
 scope(1-move,()=>{
  letters('David MacKay',865,205,58,C,t,2.31,4.56,1,left)
  letters('Lecture',864,331,64,W,t,4.10,5.89,1,left)
  dot('lec11',1135,331,73,t,5.44,6.95)
  letters('Clustering',862,492,106,G,t,5.58,8.42,1,left)
 })
 scope(gone,()=>{
  const labels=['Information theory','Inference','Probabilistic modelling']
  for(const [i,word] of labels.entries()){
   const y=245+i*188,a=[11.10,14.05,17.61][i],col=[C,G,Y][i]
   if(i)rule(t,923,y-142,923,y-56,a-.89,a+.411,col,3.6,1,14)
   letters(word,885,y,71,col,t,a,a+2.15,1,left)
  }
 })
}
function links(t){
 scope(1-E(t,34.55,37.93),()=>{
  for(const [i,item] of ['The course','The book'].entries()){
   const start=i?26.25:21.61,y=i?524:238
   letters(item,359,y,59,i?G:C,t,start,start+1.49,1,left)
   letters('www.inference.phy.cam.ac.uk/'+(i?'itila/':'itprnn/'),359,y+105,71,W,t,start+.86,start+3.77,1,left)
   underline(t,i?1347:1388,y+161,i?145:202,start+3.61,start+4.38,i?G:C)
  }
 })
}
const families=[
 ['Simple Monte Carlo methods',['Importance sampling','Rejection sampling'],C,143],
 ['Markov-chain Monte Carlo methods',['Metropolis method','Gibbs sampling','Slice sampling'],G,335],
 ['Reducing random-walk behaviour',['Hamiltonian Monte Carlo','Overrelaxation'],Y,590],
 ['Exact sampling',[],V,789]
]
function later(t){
 const collapse=E(t,45.83,48.79),up=E(t,52.11,58.57)
 const x2=727
 // Split the same branch into lectures 12 and 13.
 const fade=E(t,66.33,70.21)
 if(t<50.2)scope(1-E(t,45.06,47.26),()=>{
   for(const [i,[word,kids,col,y]] of families.entries()){
    const beg=37.89+i*.73
    ink('M251 449 C465 449 429 '+y+' 689 '+y,col,4.9,E(t,beg,beg+1.41))
    ring(x2-36,y,10,col,4,1,E(t,beg+1.21,beg+1.82))
    letters(word,x2,y,51,col,t,beg+1,beg+2.16,1,left)
    kids.forEach((s,j)=>{
     const q=beg+1.47+j*.28,z=y+59+j*48
     rule(t,x2+22,z,x2+58,z,q,q+.41,col,2.7)
     letters(s,x2+77,z,40,W,t,q+.22,q+1.44,1,left)
    })
   }
 })
 const hubx=mix(230,515,collapse),huby=mix(449,431,collapse)
 scope(1-E(t,46.23,49.87),()=>{
   local(205,450,1-.10*collapse,()=>{
    letters('Monte',0,-111,58,G,t,35.54,37.25)
    letters('Carlo',0,-40,58,G,t,36.79,38.16)
    letters('methods',0,96,56,W,t,38.01,39.51)
   })
 })
 scope(E(t,35.42,38.87)*(1-fade),()=>ring(hubx,huby,19-3*up,G,5,1,E(t,37.73,39.26)))
 for(let i=0;i<2;i++){
  const y=i?601:261,colour=i?V:Y,start=i?48.33:46.98
  const l=E(t,start,start+1.86)*(1-fade)
  const X=818
  if(l<=0)continue
  scope(1-fade,()=>{
   ink('M'+(hubx+20)+' '+huby+' C754 '+huby+' 550 '+y+' '+(X-87)+' '+y,colour,4.1,l)
   dot(i?'lec13':'lec12',X,y,69,t,start+.74,start+1.95)
   letters(i?'Advanced Monte Carlo methods':'Monte Carlo methods',891,y,58,W,t,start+1.43,start+3.80,1,{...left,maxWidth:923})
  })
 }
 const shift=E(t,69.5,77.51)
 const ab=E(t,77.81,83.42)
 const ox=mix(285,960,shift)+411*ab
 const s=mix(1,1.27,shift)-.21*ab
 scope(up,()=>{
  local(ox,431,s,()=>{
   dot('lec11',0,-110,74,t,54.1,56.17,1-E(t,69.69,71.74))
   letters('Clustering',0,0,74,G,t,58.05,61.84)
   letters('Inference',0,114,59,C,t,62.40,65.68)
  })
 })
}
function draw(t){
 if(t<24.3)opening(t)
 if(t>22&&t<37.93)links(t)
 if(t>=34.75&&t<85.6)scope(1-E(t,82.21,85.6),()=>later(t))
}
module.exports={init,draw}
