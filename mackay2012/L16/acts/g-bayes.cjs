// p.67–68: MacKay writes the single-bit factor above the numerator
// and takes a long sweep round the prior before adding the exponential.
const {W,C,T,Y,G,V,R,B,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom}=require('./ink.cjs')
const L=require('./g-law.cjs')
const {orange,chalk}=L
const channel=require('./g-channel.cjs')
function cond(t,x,y,size,a,b,xKey,yKey){
 const d=b-a
 const token=(key,u,v,gap)=>[key,a+u*d,a+v*d,1,gap]
 return row(t,x,y,size,[
   token('gcP',.0,.224),token('gLP',.203,.315,.005),token(xKey,.299,.503,.014),
   token('gcCond',.495,.636,.109),token(yKey,.614,.905,.098),token('gRP',.882,1,.025)
 ],.018)
}
function prior(t,x,y,s,k=0){
 if(k===0){
  row(t,x,y,s,[['gcP',5154.19,5154.98],['gLP',5154.91,5155.34],
       ['gcT',5155.36,5156.39],['gRP',5156.39,5156.86]],.028)
 }else{
  row(t,x,y,s,[['gcP0',5162.92,5163.68],['gLP',5163.6,5164.02],
       ['gcT',5163.94,5164.64],['gRP',5164.56,5165.14]],.035)
 }
}
function result(t,a){
 const y=389
 scope(1,()=>{
   along(1191,530,1191,452,E(t,5161.69,5162.58),chalk,4.72,1,21)
   prior(t,1191,y,80,1)
 })
 const focus=win(t,5210.48,5213.69,.654)
 const read=win(t,5167.55,5172.96,.683)+focus
 const s=78
 along(835,531,835,474,E(t,5165.52,5166.39),chalk,4.72,1,21)
 mark('gcPr',584,y,s+6*read,t,5166.61,5168.86)
 mark('gc1',584,y+90,45,t,5170.13,5170.53)
 mark('gcU',584,y-83,45,t,5170.93,5171.51)
 let q=cond(t,833,y,s,5172.62,5177.06,'gcRsub','gcTsub')
 slant(837,y+66,332,t,-1,0,G,focus,4.42)
 const k=E(t,5192.38,5195.11)
 ink('M 982 337 C 1104 188 1375 188 1429 402 C 1458 530 1462 '+(584-45*k)+' 1538 '+(585-45*k),chalk,4.46,E(t,5177.08,5181.96))
 const x=1617,h=590-45*k
 mark('gE',x,h,108,t,5182.16,5183.26)
 const group=row(t,x+124,h-69,68,[['gBN',5183.42,5184.69],['gcTsub',5184.67,5185.94]],.059)
 along(x-55,h+46,x+152,h+46,E(t,5188.21,5188.63),W,4.46)
 mark('gcZtilde',x+40,h+129,94,t,5188.81,5189.91)
 mark('gcNsub',x+88,h+168,51,t,5190.03,5190.57)
 slant(x+119,h-26,118,t,-1,0,orange,win(t,5199.16,5202.42,.542)+win(t,5213.88,5215.9,.521),4.35)
}
function posterior(t){
 const end=1-E(t,5213.69,5216.21)
 if(end<=0)return
 const rise=E(t,5192.39,5195.77)
 const {c}=require('./ink.cjs')
 c.save();c.translate(960-29*rise,482-124*rise);c.scale(1-.245*rise,1-.245*rise);c.translate(-960,-482)
 // A second, independent expression will grow under the board, from left to right.
 scope(end,()=>{
   mark('gEq',562,668,90,t,5150.61,5151.27)
   cond(t,835,597,100,5151.29,5154.34,'gcR','gcT')
   prior(t,1191,597,100)
   along(641,672,1347,672,E(t,5157.06,5158.04),W,4.92)
   mark('gcZ',992,764,98,t,5159.01,5159.76)
 })
 scope(end,()=>{
   const x=291,y=668
   let q=cond(t,x,y,109,5147.02,5150.57,'gcT','gcR')
   const u=win(t,5197.18,5206.63,.656)
   const r=win(t,5202.37,5206.31,.683)
   const h=win(t,5199.81,5202.31,.635)
   slant(x,y+73,316,t,-1,0,R,u,4.12)
   slant(q[2].x,y+58,47,t,-1,0,V,h,4.12)
   slant(q[4].x,y+58,47,t,-1,0,G,r,4.12)
   result(t)
 })
 c.restore()
}
function magnitude(t){
 if(t<5214.18)return
 const split=E(t,5221.54,5223.84)
 const close=E(t,5230.61,5232.49)
 const show=1-E(t,5221.14,5222.49)
 scope(show,()=>{
   mark('gBN',604,391,91,t,5216.1,5217.52)
   mark('gEq',751,391,75,t,5217.49,5218.36)
   mark('gcPlus',957,391,83,t,5218.82,5219.86)
   letters('or',1139,394,66,W,t,5219.75,5220.14)
   mark('gcMinus',1310,391,83,t,5220.04,5221.22)
 })
 for(let i=0;i<7;i++){
    const a=5221.84+i*.268
    const center=960+(i-3)*208
    const y=369+61*close
    const u=win(t,5233.01+i*.188,5234.19+i*.22,.431)
    mark('gB'+(i+1),center,y,69+15*close+u*6,t,a,a+.736)
    mark('gcEither',center,y+111,61,t,a+.291,a+1.06,1-close)
    slant(center,y+61,91,t,-1,0,orange,u,4.32)
 }
 scope(1-close,()=>{
  mark('gcRsub',752,249,65,t,5225.88,5226.97)
  mark('gEq',853,249,57,t,5226.79,5227.22)
  mark('gcOut1',953,249,66,t,5227.42,5228.12)
  letters('or',1058,255,53,W,t,5228.08,5228.54)
  mark('gcOut0',1166,249,66,t,5228.77,5229.48)
 })
}
function draw(t){
 channel.draw(t)
 if(t<=5146.92)return
 posterior(t)
 if(t>5193.33){
  const n=win(t,5196.41,5206.07,.643)
  const tailFocus=win(t,5207.11,5212.92,1.11)+win(t,5215.67,5222.32,.68)+win(t,5232.67,5235.91,.65)
  L.law(t,1,960,761,1708,{name:n,tailFocus,start:5194.79,end:5197.29})
  magnitude(t)
 }
}
module.exports={draw}
