// pp.41–42, no answer yet. Keep the symbol, its probability and code
// in the same column. The lecturer explicitly leaves this until next time.
const S=require('./ink.cjs'),F=require('./d-english.cjs')
const {W,C,G,Y,V,R,B,O,E,mix,scope,win,letters,mark,row,brace,slant,along,slip,hand,ink}=S
async function init(){
 await S.load({
  eA:['\\mathcal{A}_X',C],ePX:['\\mathcal{P}_X',V],eCode:['\\mathcal C',G],ePone:['p_1',Y],
  ea:['a',C],eb:['b',C],ec:['c',C],ed:['d',C],
  e12:['\\tfrac12',V],e14:['\\tfrac14',V],e18:['\\tfrac18',V],eW12:'\\tfrac12',
  e1:['1',G],e0:['0',G],eK:['10\\,000',Y],ef:['f',G],eProp:['0.01',G],
  ePc:['P(1)',G]
 })
}
function qrow(t,x,y,size){
 const h=160
 const data=[['ea','e12','0'],['eb','e14','10'],['ec','e18','110'],['ed','e18','111']]
 const start=[3728.82,3729.12,3729.34,3729.52]
 const probs=[3730.46,3731.02,3731.56,3731.94]
 const codes=[3732.77,3733.23,3733.66,3734.22]
 const q=E(t,3729.88,3732.19)
 slip(x,y,size,()=>{
    for(let j=0;j<3;j++){
        const y=239+j*h
        const a=[3727.91,3729.72,3732.51][j]
        mark(['eA','ePX','eCode'][j],312,y,80,t,a,a+.85)
        along(454,y-80,454,y+80,E(t,a,a+.73),W,2.9,.72)
     }
     for(let k=0;k<4;k++){
        const u=672+k*286
        let [ch,p,seq]=data[k]
        mark(ch,u,239,90,t,start[k],start[k]+.58)
        mark(p,u,399,81,t,probs[k],probs[k]+.66)
        const a=codes[k]
        const vec=seq.split('').map((n,i)=>['e'+n,a+i*.21,a+.42+i*.21])
        row(t,u,559,79,vec,.055)
     }
 },960,399)
}
function quiz(t){
 const hide=1-E(t,3746.17,3749.54)
 const into=E(t,3735.63,3738.94)
 if(hide<=0||t<3720.46)return
 scope(hide,()=>{
   const x=960-378*into
   const y=421+13*into
   const q=E(t,3725.52,3728.26)
   scope(1-E(t,3733.85,3736.66),()=>letters('If we encode symbols from the ensemble',960,104+6*q,60-4*q,W,t,3721.39,3726.44))
   if(t<3726) return
   qrow(t,x,y,1-.27*into)
   if(t>=3736.01){
     const u=E(t,3736.93,3738.18)
     const xx=1461
     row(t,xx,191,76,[['ePone',3737.21,3738.34],['eq',3738.45,3738.85],['Q',3738.67,3739.39]],.15)
     for(let j=0;j<3;j++){
        const y=367+j*129
        const a=3740.74+.67*j
        letters('ABC'[j],1229,y,57,W,t,a,a+.45)
        row(t,1516,y,65,[['ePone',a+.03,a+.52],[['lt','eq','gt'][j],a+.34,a+.75],['eW12',a+.41,a+.94]],.22)
     }
     for(let i=0;i<4;i++){
       const width=[55,93,138,138][i]
       const pos=x+(-288+286*i)*.73
       const a=3739.09+i*.42
       slant(pos,y+174,width,t,a,a+.49,G,win(t,a,3742.27,.39))
     }
   }
 })
}
function end(t){
 if(t<3747.22)return
 const out=1-E(t,3762.61,3763.018)
 scope(out,()=>{
   const x=510
   letters('Invent a compressor',x,193,60,C,t,3747.76,3749.76)
   letters('and uncompressor',x,289,60,C,t,3749.66,3750.92)
   row(t,450,437,64,[['N',3750.64,3751.12],['eq',3750.96,3751.26],['eK',3751.08,3751.95]],.16)
   letters('bits',702,437,50,W,t,3751.53,3752.13)
   row(t,509,573,58,[['ef',3752.02,3752.46],['eq',3752.24,3752.52],['ePc',3752.30,3753.07],['eq',3752.98,3753.21],['eProp',3753.01,3753.71]],.15)
   letters('Implement them and/or estimate',x,697,44,W,t,3753.15,3754.83)
   letters('how well your method works.',x,760,44,W,t,3754.68,3756.32)
   const line=E(t,3749.61,3752.61)
   along(959,144,959,785,line,C,2.5,.69)
   const X=1420
   letters('Huffman programs',X,171,51,W,t,3750.35,3752.87)
   letters('huffman.p     huffman.py',X,246,49,G,t,3752.58,3754.71)
   letters('Exercises',X,365,51,W,t,3753.71,3754.85)
   letters('5.22,  5.26,  5.27',X,435,53,Y,t,3754.71,3756.24)
   letters('Reading',X,540,46,W,t,3755.50,3756.53)
   letters('Chapters 1, 2, 4, 5 and 6',X,601,47,C,t,3756.34,3757.67)
   letters('Advance reading',X,704,46,W,t,3757.53,3758.61)
   letters('Chapters 8, 9 and 10',X,769,47,C,t,3758.42,3759.91)
 })
}
function draw(t){
 if(t>3720.39)quiz(t)
 if(t>3747.11)end(t)
}
module.exports={init,draw}
