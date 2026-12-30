// The inset at the right of p.21; the walk at bottom left on pp.22–23.
// Paths are read from the source *pictures*, not a new random simulation.
const S=require('./ink.cjs')
const {W,K,G,C,Y,V,R,O,c,E,mix,clamp,scope,slip,letters,slant,mark,along,ink,disk,stroke,hand,win,rgb}=S
const data={gLow:'-1',gNegHalf:'-0.5',gHalf:'0.5',gInf:['\\infty',Y]}
const contours=[
 'M737 327.5 C726 327.5 706.8 298 706.8 289 C706.8 276 719.5 270 737 270 S767 275 767 289 C767 301 748 327.5 737 327.5 Z',
 'M737 322 C728 322 716.6 304 716.6 297 C716.6 286 723 280 737 280 S758 286 758 297 C758 304 746 322 737 322 Z',
 'M737 317 C730 317 723 307 723 301 C723 292 728 288 737 288 S751 292 751 301 C751 307 744 317 737 317 Z',
 'M737 311.5 C728 311.5 726 295.5 737 295.5 C748 295.5 746 311.5 737 311.5 Z'
]
// The endpoints and the horizontal/vertical segments are visible; crossings
// in this still do not determine a unique update order. Write by direction.
const track=[[670,263],[729,263],[729,312.5],[739,312.5],[739,292.5],[729,292.5],[729,320.5],[735.5,320.5],[735.5,262.5],[722.5,262.5],[722.5,296.5],[718.5,296.5],[718.5,255.5],[710.5,255.5],[710.5,267.5],[784,267.5],[784,270.5],[759,270.5],[759,272.5],[738.5,272.5],[738.5,282.5]]
function GibbsInset(t){
 const X=x=>1048+3.39*(x-625),fy=y=>175+3*(y-234)
 const u=E(t,615.87,618.4)
 along(1048,fy(350),1827,fy(350),u,W,3,1,15)
 along(1048,fy(350),1048,181,u,W,3,1,15)
 for(let [z,k] of [[662,'zero'],[736,'one'],[810,'two']]){
   along(X(z),fy(350),X(z),fy(350)+10,E(t,617.1,618.89),W,3)
   mark(k,X(z),fy(350)+36,34,t,617.56,618.91)
 }
 along(1048,fy(263),1037,fy(263),E(t,617.45,618.83),W,3)
 mark('one',1015,fy(263),34,t,617.67,618.94)
 c.save()
 c.translate(1048,175);c.scale(3.39,3);c.translate(-625,-234)
 for(let i=0;i<4;i++)ink(contours[i],Y,1.39,E(t,617.61+i*.46,619.14+i*.46))
 c.restore()
 const p=E(t,618.48,619.92)
 const x=z=>1048+(z-626)*3.232
 along(1048,679,1827,679,p,W,3.2,1,15)
 for(const z of [688.5,725,744,766,789])disk(x(z),699,6.8*p,C)
 const a=E(t,619.69,621.64)
 if(a>0){
   c.beginPath()
   for(let j=0;j<=180;j++){
     const z=626+j*a*234/180,y=679-76*Math.exp(-.5*((z-744)/53.5)**2)
     if(j)c.lineTo(x(z),y);else c.moveTo(x(z),y)
   }
   stroke(Y,4.2)
   along(x(744),679,x(744),603,E(t,621.05,621.93),Y,3.1)
 }
 const purple='#ED65ED'
 for(let i=0;i<track.length-1;i++){
    const [x,y]=track[i],[a,b]=track[i+1]
    const t0=i%2?624.94:622.39
    const p=E(t,t0+i*.028,t0+1.88+i*.028)
    along(X(x),fy(y),X(a),fy(b),p,purple,4.31)
 }
 for(let i=0;i<track.length;i+=2){
    const [x,y]=track[i],v=E(t,i?626.85:622.18,i?627.79:622.64)
    disk(X(x),fy(y),5.82*v,Y)
 }
}
function gibbs(t){
 scope(1-E(t,666,669.81),()=>{
    GibbsInset(t)
    hand('no parameters',1426,778,.81,t,632.01,634.14,Y,5.59)
    slant(1426,829,477,t,646.68,648.66,Y,win(t,646.6,652.77))
 })
}
// Traced orange segments inside the narrow green ellipse at p.22.
// Dense crossings near the middle are a sketch of the visible ink only.
const orange=[
 'M176 539 L177 520 L184 504 L203 503 L208 496 L188 506 L189 494 L199 498 L207 494 L221 494',
 'M176 539 L190 523 L191 506 L201 501 L189 506 L202 510 L199 502 L206 495',
 'M184 512 L198 502 L188 508 L205 497 L198 498 L204 487 L225 478',
 'M211 485 L219 501 L222 484 L208 480 L223 481 L221 494 L218 479 L228 477',
 'M218 489 L226 474 L222 488 L212 471 L227 481 L219 482 L228 471 L215 484 L219 494',
 'M212 471 L221 479 L226 475 L217 485 L219 479 L225 481 L219 483 L224 476'
]
function walk(t){
 const X=x=>454+(x-184.5)*2.38,fy=y=>468+(y-516.5)*2.38
 const l=X(50),b=fy(657)
 along(l,b,X(319),b,E(t,668.23,670.04),W,3,1,15)
 along(l,b,l,fy(373),E(t,668.31,670.16),W,3,1,15)
 for(let i=-2;i<=2;i++){
   const x=X(184.5+61.3*i),y=fy(516.5-i*63.93)
   along(x,b,x,b+9,E(t,669.52,670.44),W,3)
   along(l,y,l-10,y,E(t,669.52,670.46),W,3)
   mark(['gLow','gNegHalf','zero','gHalf','one'][i+2],l-46,y,34,t,669.72,670.99)
 }
 c.save();c.translate(454,468);c.scale(2.38,2.38);c.translate(-184.5,-516.5)
 ink('M62 644.5 C65 632 288 400 307 388.5 C303 405 76 638 62 644.5 Z',G,1.97,E(t,670.21,674.29))
 for(let i=0;i<orange.length;i++){
   const s=[673.2,675.4,676.99,678.52,680.55,682.72][i]
   ink(orange[i],O,1.74,E(t,s,s+2.33))
 }
 c.restore()
}
const reasons=['Random walk behaviour','Sensitivity to step size','When to stop']
const methods=['Efficient methods','Slice sampling','Exact sampling']
const causes=[[680.43,682.63],[689.17,693.41],[716.87,720.15]]
const answers=[[733.28,735.63],[736.99,738.77],[750.85,753.68]]
function bridge(t){
 const p=E(t,667.68,671.59)
 letters('Gibbs sampling',mix(1426,454,p),mix(115,76,p),63-8*p,C,t,615.36,617.61)
 if(t<=668.2)return
 if(t<670)scope(E(t,668.23,670),()=>walk(t));else walk(t)
 const slim=E(t,729.07,733.12)
 for(let i=0;i<3;i++){
   const y=236+i*203
   const [a,b]=answers[i]
   const x=mix(1323,1094,slim)
   letters(reasons[i],x,y,mix(65,48,slim),R,t,...causes[i])
   along(1377,y,1453,y,E(t,a-.34,a+.39),Y,3.6,1,14)
   letters(methods[i],1657,y,49,G,t,a,b)
 }
 const s=win(t,696.48,710.44,1.19)
 const w=235-133*E(t,696.48,698.28)+245*E(t,700.72,702.68)-112*E(t,706.31,708.47)
 for(let d of [-1,1])along(1497,499,1497+d*w/2,499,s,Y,3.61,s,15)
 mark('Q',1568,642,64,t,723.26,724.45,1-E(t,727.33,729.54))
 mark('gInf',1657,748,91,t,757.17,759.71)
 slant(1094,678,281,t,762.52,763.67,Y,win(t,762.46,766.96))
}
module.exports={data,gibbs,bridge,walk}
