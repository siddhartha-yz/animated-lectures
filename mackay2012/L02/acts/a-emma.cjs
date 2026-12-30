// MacKay L02 projected pp.5,6. The original spaces, punctuation and erasures are data.
const printed=[
 ['Emma Woodhouse, handsome, clever, and rich, with a', 'Emma Woodh*use, hands*me, clever* and rich,*with a'],
 ['comfortable home and happy disposition, seemed to unite some', 'comfortab*e home an* happy di*position,*seemed to*unite som*'],
 ['of the best blessings of existence; and had lived nearly', 'of the b*st bless*ngs of e*istence;*and had *ived nea*ly'],
 ['twenty one years in the world with very little to distress', 'twenty *ne year* in the*world w*th very*little *o distr*ss'],
 ['or vex her.  She was the youngest of the two daughters of a', 'or vex*her.  *he was*the yo*ngest *f the *wo dau*hters *f a'],
 ['most affectionate, indulgent father; and had, in consequence', 'most *ffect*onate* indu*gent *ather* and *ad, i* cons*quenc*'],
 ["of her sister's marriage, been mistress of his house from a", "of h*r si*ter'* mar*iage* bee* mis*ress*of h*s ho*se f*om a"],
 ['very early period. Her mother had died too long ago for her', 'ver* ea*ly *eri*d. *er *oth*r h*d d*ed *oo *ong*ago*for*her'],
 ['to have more than an indistinct remembrance of her caresses;', 'to*ha*e *or* t*an*an*in*is*in*t *em*mb*an*e *f *er*ca*es*es*'],
 ['and her place had been supplied by an excellent woman as', 'a*d*h*r*p*a*e*h*d*b*e* *u*p*i*d*b* *n*e*c*l*e*t*w*m*n*a*'],
 ['governess, who had fallen little short of a mother in', 'g**e**e**,**h**h** **l**n**i**l**s**r**o**a**o**e**i*'],
 ['affection.  Sixteen years had Miss Taylor been in Mr', 'a***c***n***S***e***y***s***d***s***a***r***e***n***'],
 ["Woodhouse's family, less as a governess than a friend, very", 'W****o****s****i****l****a****g****n****t****a****e****v***'],
]
const {c,K,W,E,win,pulse,mix,scope,local,label,textFont,line,green,red,aqua,gold,ink,clamp,load,mark}=require('./a-pen.cjs')
const {createCanvas}=require('@napi-rs/canvas')
// The first reader stops after "to have". No automatic restoration of subsequent words.
const clock=[
 [203.62,204.01,204.7,205.12,205.54,205.71,206,206.15],
 [206.29,206.86,207.14,207.42,207.72,208.31,208.5,208.69,208.98],
 [209.08,209.19,209.28,209.56,209.93,210.05,211.03,211.22,211.47,211.86],
 [212.5,213.34,213.55,213.87,214.12,214.28,214.64,214.79,215.14,215.96,216.81],
 [217.33,217.47,217.84,220.37,220.78,221.06,221.2,221.86,222.04,222.26,222.6,222.93,223.13],
 [224.26,224.62,225.36,226.01,226.52,226.82,227.83,228.31],
 [229.01,229.67,229.91,230.64,231.72,232.49,232.93,233.18,233.47,233.97,234.15],
 [234.34,234.96,237.34,238.54,238.75,239.08,239.35,239.7,240.49,240.84,241.32,241.56],
 [242.08,242.52,260.71,261.64,262.21,262.91,264.18,265.66,266.33,267.04],
 [270.23]
]
const repeats=[[256.45,256.75,257.11,257.55,257.88,258.26,258.46,258.69,259.01,259.25,259.49,259.76],[260.15,260.45]]
const dy=62.2,L=109,top=75
const chars=[]
let masked,clear
async function init(){
 if(masked)return
 await load({third:'\\dfrac13'})
 for(let j=0;j<printed.length;j++){
  const [full,txt]=printed[j]
  if(full.length!==txt.length)throw Error([full,txt])
  const words=[...full.matchAll(/\S+/g)]
  if(j<9&&words.length!==clock[j].length)throw Error([j,words.length,clock[j].length])
  // Retain the original masked spacing exactly as information. Widths depend only on
  // visible characters, so a masked word break cannot be read from the typography.
  c.font=textFont(46)
  const widths=Array.from(txt,ch=>ch===' '?32:ch==='*'?27:Math.max(14,4+c.measureText(ch).width))
  const scale=Math.min(1.12,1690/widths.reduce((a,b)=>a+b))
  let col=L
  for(let i=0;i<txt.length;i++){
   if(txt[i]!=='*'&&txt[i]!==full[i])throw Error(j+':'+i)
   let word=words.findLastIndex(m=>m.index<=i)
   const t=clock[j]?.[word]||1e4
   const again=repeats[j-7]?.[word]||1e4
   const dt=widths[i]*scale
   chars.push({i,j,x:col+dt/2,dt,y:top+j*dy,ch:full[i],masked:txt[i]==='*',t,again})
   col+=dt
  }
 }
 if(chars.filter(g=>g.j===8&&g.masked).length!==20||printed[8][1].length!==60)throw Error('one third')
 masked=createCanvas(1920,880)
 clear=createCanvas(1920,880)
 for(const [cv,isClear] of [[masked,false],[clear,true]]){
  const g=cv.getContext('2d');g.font=textFont(46);g.textAlign='center';g.textBaseline='alphabetic'
  for(const {x,y,ch,masked,dt} of chars){
   g.fillStyle=masked?(isClear?green:gold):W;g.fillText(masked&&!isClear?'*':ch,x,y+12,dt)
  }
 }
}
function emma(t){
 const spread=.116+.884*E(t,166.64,171.13),third=win(t,250.33,255.97,.71)

 // Retain the paragraph's line breaks. The eyes can follow reading without page flips.
 if(t<202.24){
  scope(E(t,166.59,167.42),()=>{
   c.beginPath();c.rect(0,0,1920,875*spread);c.clip();c.drawImage(masked,0,0)
  })
  return
 }
 if(t>=296.67){c.drawImage(clear,0,0);return}
 c.drawImage(masked,0,0)
 const focus=win(t,203.17,245,.52)+win(t,256.36,272.47,.62)
 c.save();c.font=textFont(46);c.textAlign='center';c.textBaseline='alphabetic'
 for(const g of chars){
  const {i,j,x,y,ch,t:start,again,dt}=g
  const hot=focus*Math.max(win(t,start-.16,start+.59,.16),win(t,again-.12,again+.47,.12))
  const follow=E(t,start+.04,start+.32)
  const solved=E(t,292.11+j*.207,292.59+j*.207)
  const show=Math.max(follow*(1-E(t,245,248.9)+E(t,276.29,281.6)),g.j>=7&&g.j<=9?Math.max(E(t,again+.01,again+.25),start>=256?follow:0):0,solved)
  const tint=j===8&&g.masked?third:0
  if(!hot&&!tint&&(!g.masked||!show))continue
  if(g.masked&&(show||tint)){
   c.fillStyle=K;c.fillRect(x-dt*.5,y-29,dt,52)
   c.fillStyle=tint?red:gold
   scope(1-show,()=>c.fillText('*',x,y+12,dt))
   c.fillStyle=hot?aqua:green
   if(ch!==' ')scope(show,()=>c.fillText(ch,x,y+12,dt))
  }else if(hot){
    c.fillStyle=aqua;scope(hot,()=>c.fillText(ch,x,y+12,dt))
  }
 }
 c.restore()
 if(third>0){
  const y=top+dy*8
  line(104,y+27,1801,y+27,red,3.1,third)
  mark('third',1840,y,38,t,252.28,253.64,third)
 }
}
module.exports={init,emma,printed,chars}
