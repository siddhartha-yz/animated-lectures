'use strict'
// pp.7–10. Show the printed clues without portraits. Keep the original
// A and OF visible even though he casually says "two letters".
const {c,E,mix,scope,shape,face,local,disk,ring,ink,box,clamp,rule,stroke,line,letters,at,load,win,underline,arrowPath,math,hand,Y,C,G,T,O,W,L,R,B}=require('./ink.cjs')
const {brain,network}=require('./a-brain.cjs')
const green='#9DF2A7',dark='#192970'
function actress(t){
 const x=960,y=405
 const col=G
 letters('Oscar-nominated actress',x,243,68,W,t,163.13,166.07)
 letters('Natalie P',x-52,y,94,C,t,165.54,167.91,1,{align:'right'})
 // Replace each obscured letter in its own slot. The teacher doesn't
 // identify which clue is wrong, so none gets crossed out.
 const tail='ortman'
 for(let i=0;i<6;i++){
  const a=180.18+i*.103
  const xx=960+[-28,10,43,99,161,215][i]
  letters('*',xx,y+15,83,C,t,167.19+i*.087,168.04+i*.093,1-E(t,a-.22,a+.04))
  letters(tail[i],xx,y,82,col,t,a,a+.67)
 }
 letters('a senator',x,576,67,W,t,169.05,170.54)
 letters('an amazingly good George Lucas film',x,689,60,Y,t,170.58,173.71)
 const reveal=win(t,174.77,179.95,.77)
 if(reveal>.001){
  letters('?',x+649,y,96,L,t,174.77,176.52,reveal)
 }
}
function jacket(t,x,y,s){
 const sx=E(t,183.91,188.17)
 local(x,y,s,()=>{
  const width=536,height=731
  c.translate(-width/2,-height/2)
  const v=E(t,209.99,212.74)
  shape('M0 0 H536 V731 H0 Z','#936234','#FFCF80',4,sx)
  if(sx<.23)return
  shape('M8 0 H24 V731 H8 Z','#6B4530',null,0,sx)
  const gold='#FFE3A2'
  shape('M266 168 H514 V574 H266 Z','#091727','#FFDA7D',2.66,E(t,192.4,194.47))
  // A scatter of stars in the open rectangle is a book-cover cue.
  // Leave out the portrait itself and keep the instructor's masking bar.
  for(let i=0;i<49;i++){
    const a=193.76+(i%11)*.253
    const xx=277+((37*i*i+97*i)%225),yy=176+((17*i*i+21*i)%360)
    const r=E(t,a,a+.67)
    if(r>.001)disk(xx,yy,r*(1.67+.23*(i%5)),i%3?W:'#8DE7EE')
  }
  const q=E(t,196.41,198.81)*(1-E(t,210.33,212.72))
  if(q>0){
   shape('M302 377 L476 386 L472 437 L298 428 Z','#000000','#5469AA',2.13,q)
  }
  const bar=(x,y,w,h,a,b)=>{
   const p=E(t,a,b)*(1-E(t,209.84,211.66))
   if(p<.001)return
   box(x,y,w*p,h,dark,1,2)
  }
  bar(89,22,418,74,188.79,190.04)
  bar(30,100,350,67,189.51,190.85)
  bar(30,174,224,69,190.24,191.57)
  bar(30,258,224,316,193.03,195.34)
  bar(30,584,484,121,193.52,195.72)
  const ink='#FFF0B4'
  letters('A',55,61,75,gold,t,204.18,204.78)
  letters('OF',442,135,72,gold,t,204.64,205.54)
  letters('BRIEF',103,63,72,ink,t,210.37,211.14,1,{align:'left'})
  letters('HISTORY',33,135,72,ink,t,210.71,211.53,1,{align:'left'})
  letters('TIME',35,207,72,ink,t,211.07,211.9,1,{align:'left'})
  letters('STEPHEN',269,622,72,ink,t,211.98,212.97)
  letters('HAWKING',269,681,72,ink,t,212.38,213.52)
 })
}
function book(t){
 const z=E(t,212.52,214.37)
 const p=1-E(t,211.65,213.51)
 const sy=mix(445,342,z)
 jacket(t,960,sy,mix(1,.774,z))
 if(t>=203.65)letters('An author',424,411,62,W,t,203.77,205.76,p)
 letters('Content-addressable memory',960,789,69,C,t,213.92,216.21)
}
function how(t){
 const r=E(t,215.54,218.93)
 scope(1-r,()=>jacket(t,960,342,.774))
 const y=789
 letters('Content-addressable memory',960,y,69,C,t,213.92,216.21)
 network(t,520,381,1.035,216.65,224.68)
 brain(t,1401,357,635,218.73,225.84)
 const fade=1-E(t,234.63,239.15)
 scope(fade,()=>{
  letters('machines',520,680,60,G,t,217.49,219.86)
  letters('brains',1401,680,60,O,t,219.25,221.33)
 })
 const q=E(t,235.12,238.68)
 if(q>.001){
  const path=[[1086,417],[987,500],[1041,328],[928,389]]
  arrowPath(t,path,237.91,240.65,L,5.05,16.8)
  underline(t,520,654,354,241.89,244.98,G,4.1)
 }
}
function draw(t){
 if(t<183.56)return actress(t)
 if(t<187.21)return require('./ink.cjs').enter(t,183.56,187.21,actress,book)
 if(t<215.54)return book(t)
 return how(t)
}
module.exports={draw,jacket,actress}
