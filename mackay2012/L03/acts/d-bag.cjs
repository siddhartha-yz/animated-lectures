// The strings are excerpts from the lecturer's chalk sketch, slides 48–50, not invented codewords.
// An actual rotation of the same strip makes it explicit that the lookup is reversible.
'use strict'
const {c,W,C,Y,R,V,G,T,B,K,E,win,mix,scope,arc,ink,load,at,row,mark,along,line,slant,box,brace,label,stroke,hand,rgb}=require('./cInk.cjs')
const {say,local,fill}=require('./a-pen.cjs')
const {number,wipe}=require('./d-general.cjs')
const {Path2D}=require('@napi-rs/canvas')
const M=String.raw
const faces=['00000010000.01','01100.0.001.','001.010']
const short='001001011'
const gold='#FFBE59',orange='#FF9A48'
async function init(){
 await load({d0:['0',C],d1:['1',Y],d0n:['0',G],d1n:['1',Y],dname:['L',G],dfile:[M`\mathbf{x}`,C],dten:[M`10\%`,Y],
  d500:['500',Y],d530:['530',G],dS:['S',Y],dceil:[M`\lceil`,G],dfloor:[M`\rceil`,G],dlog:M`\log_2`,
  dPow500:[M`2^{500}`,Y],dPow530:[M`2^{530}`,G],dlength:['1000',C],dW:['1',W]
 })
}
function digits(s,x,y,space,t,a=-1,b=0,back=false){
 let w=0;const slots=[]
 for(const ch of s){
   const v=space*(ch==='.'?2.24:1)
   slots.push([ch,w+v/2]);w+=v
 }
 const span=b-a,dt=span/(s.length+2)
 slots.forEach(([ch,pos],i)=>{
   const k=ch==='.'?'dots':'d'+ch+(back?'n':'')
   const u=a+i*dt,v=a+Math.min(i+2.89,s.length+2)*dt
   // Local coordinate system centred at (960,440), so math stays measured against a 1080p canvas.
   mark(k,960-w/2+pos+x,440+y,space*(ch==='.'?1.06:1.27),t,u,v)
 })
}
const edge='M-357 -62 H357 v34 a28 28 0 0 0 0 56 v34 H-357 v-34 a28 28 0 0 0 0 -56 Z'
function card(t,x,y,w,turn=0,s=faces[0],name=short,opt={}){
 const {rotate=0,shape=1,fa=-1,fb=0,ba=-1,bb=0,blank=false,tag=1,col=C}=opt
 if(w<1||shape<=0)return
 const co=Math.cos(Math.PI*turn),v=Math.abs(co),back=co<0,depth=4.3*Math.abs(Math.sin(Math.PI*turn))
 const scale=w/714
 c.save();c.translate(x,y);c.rotate(rotate);c.scale(scale,scale)
 const border=back?G:col
 if(depth>.01)box(-354,-depth/2,708,depth,border)
 if(v>.007){
   c.scale(1,v)
   if(shape>=.95)fill(edge,back?'#061C16':'#051721',E(shape,.95,1))
   ink(edge,border,4.6,shape)
   scope(E(shape,.7,1),()=>{
    c.setLineDash([6,11])
    line(-312,-57,-312,57,border,2.6)
    line(312,-57,312,57,border,2.6)
   })
   if(back&&!blank)ink('M -205 -43 H205 V43 H-205 Z',W,3.3,tag)
   if(!blank){
    c.translate(-960,-440)
    if(!back&&s)digits(s,0,0,Math.min(43,563/(s.length+(s.split('.').length-1)*1.24)),t,fa,fb)
    if(back&&name)digits(name,0,0,36.8,t,ba,bb,true)
   }
 }
 c.restore()
}
// A knot and three folds around the outline on p.48. There is no texture, gradient or light effect.
const outline='M -60 -245 C -96 -271 -143 -305 -106 -309 C -12 -293 55 -335 107 -312 Q133 -294 61 -244 C103 -190 262 -175 347 -87 C443 14 467 213 353 282 C272 327 -283 332 -368 260 C-456 183 -423 6 -330 -78 C-268 -144 -130 -155 -60 -245 Z'
function sack(t,x,y,scale=1,progress=1){
 const z=progress
 if(z<=0)return
 local(x,y,scale,()=>{
   if(z>=.91)fill(outline,'#081632',E(z,.91,1))
   ink(outline,'#74ADFF',6,z)
   ink('M-59 -247 Q3 -235 60 -247 M-60 -235 Q0 -223 63 -237',Y,6,E(z,.86,1))
   ink('M-68 -238 q-82 -57 -91 -14 q-4 25 91 14 q-60 3 -94 37 M-68 -236 q-59 27 -47 87',Y,4.7,E(z,.93,1))
   ink('M-17 -224 Q-38 -175 -106 -153 M23 -222 Q25 -180 106 -158 M-344 193 Q-333 228 -250 250 M 344 181 Q346 217 278 239',B,4,E(z,.95,1))
 })
}
const WIDTHS=[624,663,534],angle=[-.074,.034,-.067]
// Three strokes and the number of chalk marks in the original pause after ten per cent.
const facesReady=[[2639.28,2646.45],[2646.44,2649.85],[2650.10,2652.89]]
function inBag(t,x,y,size=1,active=-1,shift=0,reverse=0){
 const z=E(t,2630.01,2635.19)
 sack(t,x,y,size,z)
 for(let i=2;i>=0;i--){
   if(active===i)continue
   const [a,b]=facesReady[i],k=[2635.38,2636.36,2649.13][i],shape=E(t,k,k+1.14)
   card(t,x+[-6,6,-13][i]*size,y+size*(-74+120*i),size*WIDTHS[i],reverse,faces[i],i===1?'0000.':short,{rotate:angle[i],shape,fa:a,fb:b,blank:reverse>.5&&i!==1})
 }
}
function draw(t){
 const place=E(t,2664.63,2668.99),s=mix(1,.89,place),x=mix(955,517,place),y=mix(515,493,place)
 const take=E(t,2665.61,2671.87),turn=E(t,2668.08,2669.48)
 const right=E(t,2712,2716.76),Ytop=353-115*right
 if(t<2667)number(t,1-E(t,2662.71,2666.32))
 if(t<2664.84){
   // Move the remark about density into the margin only after the first few digits have appeared.
   scope(win(t,2641.01,2663.62,1.47),()=>{
    row(t,1580,391,61,[['approx',2641.39,2642.51],['dten',2642.45,2644.77]],.26)
    say('ones',1582,485,58,Y,t,2643.61,2645.02)
    ink('M1469 516 Q1399 551 1251 510',Y,3.8,E(t,2644.7,2646.2))
   })
 }
 const flip=E(t,2698.34,2700.74)-E(t,2704.16,2706.46)
 inBag(t,x,y,s,t>=2665.61?0:-1,0,flip)
 // The first card is lifted *out* of the bag. The original drawing stays visible on the left.
 if(t>=2665.61){
   const [X0,Y0]=arc([x-6*s,y-74*s],[1397,Ytop],take,-118,31)
   const W0=mix(WIDTHS[0]*s,783,take)
   const lift=E(t,2676.05,2678.08)
   const showcase=win(t,2682.36,2686.14,.85)
   card(t,X0,Y0,W0,turn-showcase,faces[0],short,{rotate:mix(angle[0],0,take),tag:lift,ba:2678.31,bb:2683.39})
 }
 // "The first one you might call zero zero zero zero" is separate from the chalk example.
 scope(win(t,2678.34,2684.85,.9),()=>{
    card(t,558,318,603,1,'','0000.',{ba:2679.55,bb:2682.32})
 })
 if(t>=2687){
   const dy=Ytop+144
   along(1397,dy,1176,dy,E(t,2687.46,2688.6),G,4,1,15)
   along(1397,dy,1618,dy,E(t,2688.58,2689.94),G,4,1,15)
   mark('dname',1397,dy+94,78,t,2690.3,2691.92)
 }
 // Same garment and label as in the drawer at 667 s. One brief return, on the lecturer's joke.
 scope(win(t,2695.27,2697.94,.44),()=>{
   local(1302,690,.55,()=>{
    ink('M 7 7 Q152 3 326 8 M11 21 Q146 17 318 21 M5 10 L-3 103 Q76 114 125 226 Q161 220 194 225 Q214 151 319 104 L316 8',C,7,1)
    ink('M192 55h90v38h-90Z',W,5,1)
    for(let k=0;k<6;k++)ink('M'+(203+13*k)+' 65 l'+(k%2?-2:1)+' 19',Y,4.3,1)
   })
 })
 const f=win(t,2704.4,2716.52,1)
 if(f>0)scope(f,()=>{
   say('the winning ticket',1397,746,60,W,t,2704.81,2707.52)
   slant(1397,423,403,t,2709.02,2710.53,G,1-E(t,2711.81,2712.9))
 })
}
module.exports={init,draw,card,faces,short,inBag,sack,digits}
