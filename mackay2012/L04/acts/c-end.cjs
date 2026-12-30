// The lecturer writes the sum first and adds its index after the inequality.
'use strict'
const {load,mark,say,scope,trace,line,ink,W,E,green:G,aqua:A,lav:L,gold:Y,win}=require('./a-pen.cjs')
async function init(){
 await load({ceSum:'\\displaystyle\\sum',ceI:'i',ceCost:['2^{-\\ell_i}',G],
  ceLe:'\\leq',ceEq:'=',ceOne:['1',Y]})
}
function formula(t,x,complete=false){
 const time=complete?[2494.93,2496.01,2496.11,2496.53,2496.61,2498.38,2498.69,2499.34,2499.88,2500.78]:
                     [2324.13,2325.16,2332.04,2332.51,2327.75,2329.87,2330.24,2331.07,2331.36,2332.06]
 mark('ceSum',x-247,441,112,t,time[0],time[1])
 mark('ceI',x-247,562,68,t,time[2],time[3])
 mark('ceCost',x-29,430,114,t,time[4],time[5])
 mark(complete?'ceEq':'ceLe',x+156,441,107,t,time[6],time[7])
 mark('ceOne',x+300,441,115,t,time[8],time[9])
}
function kraft(t=2527.5,alpha=1,x=517){
 scope(alpha,()=>{
  say('If a code is',x,153,73,W,t,2318.81,2321.82)
  say('UD,',x-101,254,72,A,t,2321.91,2322.69)
  say('then',x+78,254,72,W,t,2322.74,2323.71)
  formula(t,x)
  const a=win(t,2332.55,2335.31,.43),b=win(t,2335.15,2336.98,.4)
  trace(x-34,595,x-34,510,G,E(t,2332.66,2333.35),5,21,a)
  trace(x+302,595,x+302,510,Y,E(t,2335.17,2335.65),5,21,b)
  say('Kraft inequality',x,701,78,L,t,2338.02,2344.37)
 })
}
function complete(t=2527.5,alpha=1,x=1403){
 scope(alpha,()=>{
  say('A',x-274,153,73,W,t,2483.88,2484.48)
  say('complete',x-63,153,73,A,t,2484.52,2487.36)
  say('code is',x+224,153,73,W,t,2487.41,2489.75)
  ink('M '+(x-207)+' 201 q 128 3 285 -2',A,3.7,E(t,2489.74,2490.29))
  say('one that has',x,254,72,W,t,2490.57,2494.19)
  formula(t,x,true)
 })
}
function end(t=2527.5,alpha=1){kraft(t,alpha);complete(t,alpha)}
module.exports={init,end,kraft,complete,draw:end}
