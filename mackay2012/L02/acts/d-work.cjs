'use strict'
// Lecture 2, slide 37, Exercise 1.9. Copy only the two board figures from the opening.
const {c,W,K,E,mix,win,scope,load,mark,label,line,trace,say,ink,hand,ring,green,gold,aqua,sky,red,lav,teal}=require('./a-pen.cjs')
const {assignment}=require('./d-lottery.cjs')
const {block}=require('./a-chain.cjs')
async function init(){
 await load({
  Hcode:['H(7,4)',lav],no:['1-f',green],flip:['f',red],x:['x',aqua],y:['y',green],
  w0:'0',w1:'1',v0:['0',lav],v1:['1',lav],
  err:['P_{\\mathrm{error}}',gold],newcode:['?',gold],ex19:['1.9',aqua],
  pg:'14',more:['1.3,\\;1.5\\text{–}7,\\;1.11',aqua],
  ch1:['1',green],ch2:['2',green],ch4:['4',green],
  h:['h(x)',aqua],equal:'=',lg:'\\log_2',p:['\\frac1{P(x)}',green]
 })
}
const angular=2*Math.PI/3
function venn(t,x,y,s){
 const r=132*s
 for(let i=0;i<3;i++){
  const a=i*angular-Math.PI/2
  ring(x+93*s*Math.cos(a),y+93*s*Math.sin(a),r,[aqua,sky,teal][i],4.9*s,1,E(t,46.55+i*.33,47.48+i*.33))
 }
 // L01 pilot: positions 1,2,3,4,5,6,7 map to 1000 101.
 for(const [i,[dx,dy]] of [[-88,-51],[88,-51],[0,0],[0,104],[0,-161],[149,94],[-149,94]].entries()){
  const at=47.18+.17*i
  mark((i<4?'w':'v')+'1000101'[i],x+s*dx,y+s*dy,53*s,t,at,at+.55)
 }
}
function bsc(t,x,y,s,clock){
 const a=332*s,h=179*s
 for(const j of [0,1]){
  const u=y+(2*j-1)*h
  const l=x-a,r=x+a
  const p=E(t,clock+1.28+j*.18,clock+2.72+j*.18)
  mark('w'+j,l,u,98*s,t,clock+j*.33,clock+.75+j*.33)
  mark('w'+j,r,u,98*s,t,clock+.72+j*.32,clock+1.5+j*.32)
  trace(l+59*s,u,r-59*s,u,green,p,5*s,19*s)
  const z=(j?-1:1)*52*s
  const w=E(t,clock+2.68+j*.18,clock+3.79+j*.18)
  trace(l+52*s,u+z,r-52*s,2*y-u-z,red,w,5*s,19*s)
  mark('no',x,u+(j?86:-86)*s,74*s,t,clock+3.52,clock+4.7)
  mark('flip',x+(j?149:-149)*s,y+7*s,78*s,t,clock+4.41,clock+5.56)
 }
 mark('x',x-a,y,74*s,t,clock+1.03,clock+2.18)
 mark('y',x+a,y,74*s,t,clock+1.37,clock+2.28)
}
function methods(t){


 scope(E(t,43.31,45.31),()=>{
  mark('w1',1103,218,80,t,43.64,44.78)
  trace(1171,218,1325,218,W,E(t,44.54,45.38),4,16)
  for(let i=0;i<3;i++)mark(i?'v1':'w1',1399+89*i,218,80,t,44.71+i*.26,45.36+i*.26)
  label('Repetition codes',1368,102,61,aqua,E(t,44.58,45.67))
 })
 if(t>46.5){
  mark('Hcode',1141,541,69,t,47.12,48.69)
  label('Hamming code',1136,642,51,W,E(t,48.1,49.26))
  venn(t,1571,563,1.14)
 }
}
function work(t){
 const a=E(t,2976.43,2980.63)
 if(a<1)scope(1-E(a,.06,.88),()=>{
   c.beginPath();c.rect(0,0,1012,895);c.clip();assignment(2976.43)
 })
 if(a<.4)scope(1-E(a,0,.36),()=>{
   c.beginPath();c.rect(1012,0,906,895);c.clip();assignment(2976.43)
 })
 const m=E(t,2992.51,2995.71),r=E(t,3031.96,3034.54)
 scope(E(a,.29,.61),()=>{
   const x=mix(mix(1423,960,E(a,.66,1)),517,m*(1-r)),y=mix(mix(423,171,m),141,r)
   const size=mix(mix(.88,1.22,E(a,.63,1)),.9,m)
   say('Exercise',x-151*size,y,70*size,W,t,2977.75,2979.32)
   mark('ex19',x+45*size,y,74*size,t,2979.63,2981.73)
   say('p.',x+205*size,y,54*size,W,t,2983.93,2984.44)
   mark('pg',x+278*size,y,55*size,t,2984.84,2986.63)
   scope(1-E(r,0,.66),()=>{
     say('Invent your own code',517,343,61,aqua,t,2993.29,2995.85,1-win(t,2998.62,3008.88,1.14))
     const q=E(t,2999.41,3001.53)-E(t,3006.45,3008.25)
     const will=E(t,3021.78,3025.86)
     const ax=mix(1402,473,q),ay=mix(471,484,q)
     scope(1-will,()=>bsc(t,ax,ay,.91,2995.78))
     scope(E(t,3001.14,3001.87)*(1-E(t,3005.4,3006.68)),()=>methods(43.2+1.64*(t-3001.15)))
     say('decoding algorithm',517,493,60,green,t,3011.47,3014.84)
     mark('err',517,677,83,t,3015.58,3018.71)
     scope(will,()=>{
       block(1402,447,teal,'your own channel',t,3024.32,3026.53,1,566,57)
       trace(988,447,1090,447,aqua,E(t,3025.78,3026.8),5,18)
       trace(1715,447,1820,447,red,E(t,3026.71,3028.03),5,18)
       mark('newcode',1402,623,97,t,3026.98,3028.24)
     })
   })
   const cap=E(t,3033.71,3034.81)
   scope(cap,()=>{
    say('Exercises',621,329,59,W,t,3032.42,3033.85)
    mark('more',1141,329,65,t,3033.94,3037.39)
    say('Chapters',619,491,59,W,t,3037.64,3039.85)
    for(let [j,b] of [3040.21,3043.08,3044.05].entries())mark('ch'+[1,2,4][j],969+151*j,490,72,t,b,b+.8)
    mark('h',674,701,83,t,3052.61,3053.76)
    mark('equal',836,701,83,t,3053.8,3054.31)
    mark('lg',1011,700,83,t,3054.34,3055.71)
    mark('p',1228,697,77,t,3055.72,3057.96)
   })
 })
}
module.exports={init,work}
