// The three lines, after the lecturer's actual chalk strokes (p.64).
const S=require('./ink.cjs'),J=require('./d-joint.cjs')
const {W,K,G,C,Y,V,R,O,c,mark,row,E,win,mix,clamp,scope,slip,stroke,curve,tip,letters,slant,along,disk,line,ring,ink,hand}=S
const data={dOne:['1',Y],dTwoMark:['2',Y],dThree:['3',Y],dmT:['t',Y]}
const L={align:'left'}
function recipe(t){
 const x=309+708*(1-E(t,2986.79,2992.54))
 mark('dOne',x,155,84,t,2976.77,2977.56)
 letters('Simulate Newton’s law',x+85,155,70,W,t,2977.81,2984.97,1,L)
 letters('(approximately)',902,252,58,O,t,2992.63,2998.66)
 letters('(for a time)',1490,155,66,Y,t,3047.47,3051.97)
 mark('dTwoMark',309,444,84,t,2999.95,3000.79)
 letters('reject',518,494,61,R,t,3001.06,3003.47)
 letters('accept',518,392,61,G,t,3003.61,3005.96)
 along(622,432,652,393,E(t,3005.95,3006.39),W,4.1)
 letters('based on change in',735,444,56,W,t,3009.77,3014.14,1,L)
 letters('total energy',1208,444,56,Y,t,3014.15,3018.26,1,L)
 mark('dThree',309,706,84,t,3020.83,3021.78)
 letters('randomise the momentum',395,706,62,W,t,3023.14,3029.54,1,L)
 mark('dMom',1214,706,91,t,3029.98,3030.66)
 mark('dLink',1316,706,72,t,3030.81,3031.66)
 J.momentumLaw(t,1561,706,.85,[3032.06,3032.75,3034.21,3036.43,4000,4001,4002])
 if(t>3038.62){
    ink('M315 804 Q165 847 159 766 L159 77 Q159 58 180 58 L300 58',W,4.5,E(t,3038.67,3040.61))
    along(259,58,306,58,E(t,3040.43,3040.73),W,4.5,1,17)
 }
 for(let [a,b,k] of [[3042.19,3043.46,1],[3043.47,3044.73,3],[3044.74,3045.59,1],[3045.62,3046.61,3],[3046.74,3054.49,1],[3055.79,3073.66,1],[3076.11,3100.05,2]]){
    if(t<=a||t>=b)continue
    const y=k===1?155:k===2?444:706
    slant(309,y+52,64,t,a,a+.38,Y,win(t,a,b,.28),4.32)
 }
 const h=win(t,3051.79,3058.77,.91)
 slant(1490,218,340,t,3051.81,3053.42,Y,h)
 slant(1351,511,299,t,3081.21,3083.47,Y,win(t,3081.16,3086.04,.62))
 for(let [a,b,x,y,k] of [[3090.01,3093.63,521,541,R],[3096.63,3100.25,521,437,G]]){
   if(t>=a&&t<=b)slant(x,y,163,t,a,a+.52,k,win(t,a,b,.52))
 }
}
function strobe(t){
 const x=1555,y=400,r=198
 const m=E(t,3056.51,3059.73)
 along(1302,697,1814,697,m,W,3.24,1,16)
 const n=E(t,3058.14,3064.27)*10
 for(let i=0;i<=10;i++){
   const u=clamp(n-i+.87),a=i*.502
   if(u<=.001)break
   along(1313+i*46,685,1313+i*46,709,u,C,3.58)
   const p=[x+r*Math.cos(a),y+r*Math.sin(a)]
   if(i>0){
     const s=[x+r*Math.cos(a-.502),y+r*Math.sin(a-.502)]
     along(...s,...p,u,Y,3.36)
   }
   disk(...p,8.78*u,C)
 }
 mark('dmT',1831,750,61,t,3058.11,3058.84)
 letters('leapfrog',x,114,63,C,t,3060.85,3063.18)
 // His "moving a long way" compares a whole trajectory to one small step.
 const u=E(t,3069.21,3072.61)
 if(u>.001){
    const v=u*10,i=Math.floor(v),a=.502*i
    const X=mix(Math.cos(a),Math.cos(a+.502),v-i),Y0=mix(Math.sin(a),Math.sin(a+.502),v-i)
    disk(1313+v*46,697,10.86,Y)
    disk(x+r*X,y+r*Y0,14.22,Y)
 }
}
function flip(t,x,y){
 const v=E(t,3091.18,3093.44)
 const a=v*5*Math.PI+.33
 const h=37*Math.cos(a),w=36
 const r=win(t,3091.11,3093.67,.38)
 scope(r,()=>{
    y-=91*4*v*(1-v)
    c.save();c.translate(x,y);c.rotate(-.23+.46*v)
    c.beginPath();c.ellipse(0,0,w,Math.max(2.1,Math.abs(h)),0,0,Math.PI*2)
    c.fillStyle=h>0?Y:O;c.fill()
    c.beginPath();c.ellipse(0,0,w*.77,Math.max(.2,Math.abs(h))*.78,0,0,Math.PI*2)
    stroke(K,2.29)
    c.restore()
 })
}
function rule(t){
 const x=1561,y=367
 const q=E(t,3078.06,3081.49)
 letters('total energy',x,159,59,Y,t,3078.86,3082.18)
 along(x-243,y,x+231,y,q,W,3.31)
 const v=E(t,3084.38,3086.64),w=E(t,3093.61,3095.34)
 const dy=-118*v+236*w
 disk(x-192,y,10.8*q,Y)
 const col=w<.5?R:G
 if(v>.001){
    const z=E(t,3085.2,3086.89)
    along(x-192,y,x+182,y+dy,v,col,4.71)
    disk(x+182,y+dy,10.8*z,col)
    along(x+182,y,x+182,y+dy,E(t,3086.19,3087.85),col,3.7,clamp(Math.abs(dy)/37),14)
    letters('reject',x,608,71,R,t,3090.01,3091.14,1-E(t,3093.13,3094.06))
    mark('Q',x+132,608,71,t,3090.94,3091.56,1-E(t,3093.07,3094.06))
    flip(t,x,776)
    letters('accept',x,608,71,G,t,3096.82,3097.89)
 }
}
function scene(t){
 const h=E(t,3052.94,3056.47)
 scope(1-E(t,3104.43,3107.15),()=>slip(960-h*306,440,1-.315*h,()=>recipe(t)))
 scope(win(t,3056.29,3075.42,1.98),()=>strobe(t))
 scope(win(t,3077.21,3099.63,1.78),()=>rule(t))
}
module.exports={scene,data,recipe}
