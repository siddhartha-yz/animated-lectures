// The audible question after "Thank you". Return to the same N=5 data,
// same posterior denominator and same common scale for the two peaks.
const S=require('./ink.cjs'),A=require('./gauss.cjs'),I=require('./integrate.cjs'),M=require('./marginal.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={dfN:['N',Y],dfM:['N-1',V],dfMu:['\\mu',C]}
function question(t){
 scope(win(t,2812.34,2837.71,1.65),()=>{
   const lo=E(t,2824.94,2828.31)
   const x=494-113*lo
   letters('degrees of freedom',475,803,55,W,t,2815.41,2818.12)
   mark('dfM',x+218*lo,690,72,t,2813.49,2814.52)
   mark('dfN',x-82,690,72,t,2829.84,2830.47)
   along(x-26,690,x+107,690,E(t,2830.47,2831.25),W,3.8,1,16)
   slant(x+218,753,180,t,2831.35,2832.20,V,win(t,2831.19,2834.09))
   slant(733,410,111,t,2817.51,2818.89,V,win(t,2817.38,2821.09))
   slant(947,M.yML+74,97,t,2826.71,2827.80,Y,win(t,2826.60,2830.17))
   slant(733,410,111,t,2829.94,2831.04,V,win(t,2829.65,2833.35))
 })
}
function known(t){
 // The teacher describes repeated independent measurements with mu known.
 // Keep each score tied to its own x; there is no invented sixth sample.
 const x=462,y=389,ux=464
 const alpha=win(t,2849.49,2878.17,1.35)
 const free=win(t,2849.53,2860.84,1.42)
 const lift=E(t,2859.65,2861.64)
 const a=E(t,2851.78,2853.31)
 scope(alpha,()=>{
    along(124,y,810,y,a,W,3.5,1,14)
    mark('x',858,y,50,t,2853.19,2853.86)
    along(x,y+149,x,y-85,E(t,2849.82,2851.18),C,3.5,free)
    mark('dfMu',x,y-114,64,t,2850.15,2851.14,free)
    for(let [i,v] of A.samples.entries()){
       const xx=x+(v-1)*ux
       const u=E(t,2851.82+i*.26,2852.39+i*.26)
       A.star(xx,y,12.3*u,G)
       const q=E(t,2853.73+i*.44,2854.34+i*.44)
       along(xx,y+15,xx,y+40+i*26,q,G,2.6,(1-lift)*.69)
       along(x,y+40+i*26,xx,y+40+i*26,q,G,4.2,1-lift)
       disk(xx,y+40+i*26,4.5,G,q*(1-lift))
    }
 })
}
function marginalise(t){
 const move=E(t,2848.37,2850.29)
 const x=467,y=270-126*move
 const part=I.integral(t,x,y,60)
 under(part[1],t,2843.58,2845.97,C,.72)
 under(part[1],t,2860.02,2862.43,C,.72)
 under(part[2],t,2882.12,2883.93,G,.71)
 under(part[1],t,2883.84,2884.94,C,.72)
 const h=win(t,2840.65,2849.87,1.22)
 scope(h,()=>{
    mark('mLike',465,478,70,t,2840.68,2842.49)
    I.arrow([[428,343],[341,348],[361,388],[401,408]],V,2842.38,2843.63,t,h)
 })
 known(t)
 scope(win(t,2845.36,2883.04,1.46),()=>{
   const start=1-win(t,2849.18,2862.11,1.66)
   const px=463-148*start,py=687
   mark('dfN',px,py,78,t,2845.77,2846.67)
   along(px+77,py,px+186,py,E(t,2846.59,2847.51),W,4.2,start,19)
   mark('dfM',px+301,py,78,t,2847.51,2848.73,start)
   letters('degrees of freedom',471,799,53,W,t,2847.41,2849.21,1)
   slant(px+301,py+56,198,t,2870.64,2871.95,V,win(t,2870.43,2875.19))
 })
}
function draw(t) {
 const h=E(t,2809.54,2812.45)
 scope(h,()=>M.right(t))
 const inL=E(t,2809.23,2810.63),out=E(t,2835.46,2837.46)
 const again=E(t,2884.30,2885.61)
 scope(inL*(1-out+again),()=>{
   const wide=E(t,2885.76,2888.36)
   slip(457+14*wide,348+92*wide,.785+.215*wide,()=>M.left(t,{retake:true}),471,440)
 })
 if(t<2837.74)question(t)
 if(t>=2836.61&&t<2885.13)scope(win(t,2836.61,2885.13,.94),()=>marginalise(t))
 const last=win(t,2887.49,2894.82,1.42)
 if(last>0){
    const wide=E(t,2885.76,2888.36)
    const s=M.peak-.122*(1-E(t,2887.92,2889.96))
    const q=M.X(s),y=M.y(s)
    slip(457+14*wide,348+92*wide,.785+.215*wide,()=>disk(q,y,9,V,last),471,440)
    slant(M.leftX+132,M.yPeak+4,145,t,2890.33,2891.40,V,win(t,2890.22,2894.51))
 }
}
module.exports={data,draw}
