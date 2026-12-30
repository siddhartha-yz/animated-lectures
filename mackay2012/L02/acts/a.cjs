const recap=require("./a-review.cjs")
const {c,E,scope}=require('./a-pen.cjs')
const chain=require('./a-chain.cjs'),toss=require('./a-toss.cjs'),tail=require('./a-tail.cjs'),english=require('./a-emma.cjs')
async function init(){for(const s of [recap,chain,tail,english,toss])await s.init()}
function draw(t){
 if(t<169)recap.review(t)
 if(t>165.81&&t<306.88)scope(1-E(t,304.17,306.88),()=>{
  // The restored paragraph occupies the space above the channel as a single source.
  const k=E(t,299.13,302.25),s=1-.79*k
  c.translate(960*(1-s)+138*k,440*(1-s)-139*k);c.scale(s,s)
  english.emma(t)
 })
 if(t>=301.38&&t<434.14)scope(1-E(t,430.57,433.03),()=>chain.full(t))
 if(t>431&&t<547)toss.toss(t)
 if(t>542)tail.tail(t)
}
module.exports={init,draw}
