// MacKay's two empty chalk rectangles, completed at the end of Q1.
// The ± sign is the anchor. b can move the pair away without re-typesetting.
const {c,W,E,scope,prep,book,label,write,textFont}=require('../../core/stage.cjs')
const {ink,hand}=require('../../core/hand.cjs')
const aqua='#57D8F5',green='#45E697',yell='#FFDC48'
async function init(){
 for(const [k,m,col] of [['a1000','1000',aqua],['a30','30',green],['apm','\\pm',W]])
  if(!book.has(k))await prep(k,m,col)
}
function question(t){
 const words=['Roughly','how','many','bits','are']
 const at=[[761,764.4],[764.4,766.3],[766.4,769.6],[770.2,774.9],[774.9,776.35]]
 c.font=textFont(85)
 const x0=-c.measureText(words.join(' ')).width/2
 let x=x0
 words.forEach((w,i)=>{
  c.font=textFont(85)
  const wx=c.measureText(w).width
  const [a,b]=at[i]
  for(const [j,l] of [...w].entries()){
   const q=j/w.length,d=(b-a)/w.length
   const start=a+q*(b-a)
   const u=E(t,start,start+Math.min(.36,d*1.2))
   if(u)label(l,x+c.measureText(w.slice(0,j+1)).width-c.measureText(l).width,-340+3*(1-u),85,W,u,{align:'left'})
  }
  x+=wx+c.measureText(' ').width
 })
 hand('flipped',-14,-228,1.34,t,776.5,780.54,yell)
 ink('M201 -247 C206 -287 278 -267 250 -239 Q228 -224 228 -207 M227 -189 L228 -187',W,6,E(t,801.6,802.3))
}
function tail(t,alpha=1,x=960,y=536,s=1,boxes=1){
 c.save();c.translate(x,y);c.scale(s,s)
 scope(alpha,()=>question(t))
 scope(boxes,()=>{
  ink('M-544 101 Q-548 -27 -548 -112 Q-317 -119 -120 -114 Q-115 6 -118 106 Q-313 104 -544 110',aqua,5,E(t,781.24,783.95))
  ink('M123 109 Q117 -19 117 -111 Q244 -114 411 -117 Q415 4 414 108 Q271 102 125 111',green,5,E(t,786.16,788.48))
 })
 c.restore()
 write('apm',x,y,121*s,t,784.39,785.84)
 write('a1000',x-332*s,y,136*s,t,974.98,976.93)
 write('a30',x+266*s,y,136*s,t,977.01,978.19)
}
module.exports={init,tail,question}
