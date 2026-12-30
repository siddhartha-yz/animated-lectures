'use strict'
const S=require('./c-kit.cjs')
const noise=require('./c-noise.cjs')
const cards=require('./c-cards.cjs')
const arg=require('./c-arguments.cjs')
const joint=require('./c-joint.cjs')
const same=require('./c-same.cjs')
const monty=require('./c-monty.cjs')
async function init(){await S.init();await monty.init()}
function draw(t){
 if(t<1658.30)S.scope(1-S.E(t,1655.43,1658.14),()=>noise.intro(t))
 if(t>1656.52&&t<1804.95)cards.draw(t)
 if(t>=1804.95&&t<1962.83){
   if(t<1958.90)arg.draw(t)
   else for(let j=0;j<2;j++)S.scope(1-S.E(t,1958.90+j*1.1,1961.13+1.69*j),()=>{
     S.c.beginPath();S.c.rect(0,304*j,1920,j?580:304);S.c.clip();arg.draw(t)
   })
 }
 if(t>1960.70&&t<2117.93)S.scope(1-S.E(t,2114.88,2116.65),()=>joint.draw(t))
 if(t>2115.68&&t<2210.71){
   if(t<2206.56)same.draw(t)
   else for(let j=0;j<2;j++)S.scope(1-S.E(t,2206.56+j*1.1,2208.31+2.32*j),()=>{
     S.c.beginPath()
     if(j)S.c.rect(958,423,951,467)
     else{S.c.rect(0,0,958,890);S.c.rect(958,0,960,423)}
     S.c.clip();same.draw(t)
   })
 }
 if(t>2207.10&&t<2263.12)noise.reprise(t)
 if(t>2261.25)monty.draw(t)
}
module.exports={init,draw}
