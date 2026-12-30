const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S

const forms=require('./d-forms.cjs')
const {plane}=require('./c-screen.cjs')
const {scene,plot,locate,runs,state,marker,cv,cols}=require('./d-screen.cjs')
const {data}=require('./b-data.cjs')
async function init(){
 await load({
  dneg:math`-2`, d5:'5',d7:'7',d4:'4',d2:'2',
  dmu:[math`\mathbf m^{(k)}`,R], dxn:[math`\mathbf x^{(n)}`,C],
  dsx:[math`\sigma_1^{(k)}`,Y],dsy:[math`\sigma_2^{(k)}`,C],
  dlimit:[math`\to 0`,W],dbeta:[math`\sigma`,Y],dz:[math`0`,W],
  dvar:[math`\sigma_i^{(k)}\to 0`,Y], dprior:[math`\pi_k`,O],
  dcond:[math`r_k^{(n)} \to 1`,G], dtarget:[math`\mathbf m^{(k)}\to\mathbf x^{(n)}`,C]
 })
}
function val(t,k,x=1395,y=211,q=1,a=-9999,b=-9998,s=78){
 scope(q,()=>row(t,x,y,s,[['bK',a,a+.46*(b-a)],['beq',a+.38*(b-a),a+.69*(b-a)],['d'+k,a+.62*(b-a),b]],.22))
}
function fit(t,x,y,q=1){
 const id=locate(t)
 const a=E(t,2953.69,2956.37)
 // Horizontal and vertical bars follow the projected components, with the
 // same screen coordinates used by the scatter plot. No evaluation of a
 // fresh random sample on the viewer's clock.
 const f=state(t,id)
 const scale=f.m.length<3?.98:.959
 if(!f.m.length||f.out>.2)return
 scope(q,()=>frame(x,y,scale,()=>{
  const cy=470
  const area=f.m.length
  const v=area<3?128:68
  const top=cy-(area-1)*v*.5-76
  at('dsx',821,top,55);at('dsy',1155,top,55)
  for(let k=0;k<area;k++){
   const y=cy+(k-(area-1)*.5)*v
   const [a,b]=f.sd[k].map(a=>a*81)
   marker(k,605,y,1,12.3)
   for(let j=0;j<2;j++){
    const L=685+337*j
    line(L,y,L+278,y,'#62788F',1.9)
    line(L,y,L+(j?b:a),y,cols[k],8.3)
   }
  }
 },942,441))
}
function first(t){
 const intro=E(t,2766.87,2769.81)
 if(t<2867.65){
  const fade=1-E(t,2861.37,2866.59)
  scope(fade*intro,()=>{
   if(t<2776.52)plane(2536.71,'lozenge',1-E(t,2774.66,2776.52))
   else scene(t)
  })
 }
 if(t<=2767)return
 if(t<2800.11){
  const v=win(t,2769.12,2798.88,2.1)
  scope(v,()=>{
    frame(1412,505,.714,()=>plane(2536.71,'lozenge'),500,413)
    letters('I',1212,122,61,C,t,2769.89,2771.09)
    val(t,2,1448,122,1,2770.71,2773.57,61)
    letters('II',714,104,56,G,t,2776.16,2777.36,win(t,2776.06,2798.79,1.06))
  })
 }
 if(t>2798.54&&t<2837.62){
  const leave=1-E(t,2831.82,2836.58)
  const k=t<2806.89?4:t<2820?7:4
  const a=t<2806.89?2798.79:t<2820?2806.89:2820
  val(t,k,1388,149,leave,a,a+1.14)
  const p=win(t,2800.31,2807.24,.65)+win(t,2807.64,2812.45,.67)+win(t,2820.66,2831.57,1.11)
  fit(t,1388,548,p)
  if(t>2811.48&&t<2820.74){
   // Singular run. The lecturer says "maybe". Place the conditional
   // picture beside his screen, and leave the actual estimate on it.
   hypothesis(t,1399,489,win(t,2812.61,2820.74,1.06),2813.12)
  }
 }
 if(t>=2831.16&&t<2866){
  scope(E(t,2831.57,2833.74)*(1-E(t,2858.32,2863.21)),()=>{
   const f=E(t,2833.36,2838.93)
   frame(1396,mix(506,661,f),.701-.101*f,()=>forms.form(2746.16),960,434)
   letters('variational methods',1393,145,71,C,t,2837.51,2840.39)
   letters('EM',1395,304,87,Y,t,2844.36,2846.23)
   val(t,4,1391,437,1,2849.44,2851.12,55)
   for(const [i,[px,py]] of state(2835,9).m.entries()){
    const [x,y]=cv([px,py])
    if(t>=2850.19)ring(x,y,27,cols[i],3.4,win(t,2850.19,2855.77,1.02),E(t,2850.19+i*.27,2851.31+i*.27))
   }
  })
 }
}
function hypothesis(t,x,y,v,a){
 scope(v,()=>{
  const h=E(t,a+1.33,a+4.83),z=E(t,a+3.53,a+5.16)
  // The limit is a conditional drawing, not a second Octave run.
  const xx=x-73+73*h,yy=y-55+55*h
  c.beginPath();c.ellipse(xx,yy,186-179*z,128-121*z,0,0,Math.PI*2);stroke(G,4.2)
  ring(xx,yy,14,R,4.3)
  marker(-1,x,y,E(t,a+.19,a+1.2),8.3)
  at('cask',x+222,y-182,89,t,a+.81,a+2.46)
 })
}
function sideReplay(t){
 const p=win(t,2889.82,2904.09,1.44)
 if(!p)return
 // Match the lecture's three stages to the actual horizontal stretch
 // (state 32), the broad intermediate solution, and the final contraction.
 const sec=2885.88+2.58*smooth(t,2891.01,2896.73)+.33*smooth(t,2896.73,2900.48)+1.64*smooth(t,2900.48,2903.43)
 const F=state(sec,12)
 scope(p,()=>frame(1400,418,.9,()=>{
  plot(F)
  const [x,y]=cv(F.m[1])
  const u=F.sd[1][0]*72.8
  if(u>72)rule(t,x,y-11,x+u,y-11,2894.21,2896.12,cols[1],4.4,win(t,2894.18,2900.8,1),12)
 },500,417))
}
function second(t){
 if(t<2861.3||t>=2978.89)return
 if(t<2877.68)scope(E(t,2865.12,2866.99),()=>scene(t,{run:10,intro:t-2865.27}))
 else scene(t)
 if(t<2891.91){
   letters('little and large',1394,389,77,T,t,2861.62,2865.37,1-E(t,2877.1,2879.34))
   val(t,2,1396,mix(551,198,E(t,2877.14,2880.48)),1-E(t,2889.4,2891.45),2870.21,2872.15)
   fit(t,1396,471,win(t,2878.58,2890.64,1.21))
 }
 sideReplay(t)
 if(t>=2903.5&&t<2964.38){
  // Last successful fit remains at right, for the lecturer's comparison.
  const v=win(t,2905.21,2932.67,1.65)
  scope(v,()=>frame(1399,416,.91,()=>scene(2891.14),500,413))
  const h=win(t,2932.32,2961.97,1.48)
  const a=t<2945.16?2932.27:2945.16
  const k=a===2932.27?5:4
  val(t,k,1397,193,h,a,a+1.14)
  fit(t,1398,472,win(t,2933.87,2954.81,1.63))
  scope(1-E(t,2960.43,2963.53),()=>{
    row(t,1402,511,83,[['dprior',2954.9,2955.65],['dsi',2955.4,2956.21,.81],['dmu',2956.02,2956.98,.71]],.61)
  })
 }
 if(t>=2962)scope(win(t,2962.25,2978.87,2.21),()=>{
  frame(1399,424,.89,()=>scene(2811.36+.47*E(t,2962.57,2964.3),{run:8}),500,417)
  const [x,y]=cv(runs[8].frames.at(-1)[1][3])
  ring(1399+(x-500)*.89,424+(y-417)*.89,47,Y,3.2,win(t,2967.98,2976.73,1.59),E(t,2968.06,2970.36))
  at('cask',1695,269,97,t,2965.17,2966.68)
 })
}



function collapse(t){
 // Reuse the chalked variance equation rather than asking the reader to
 // recall it. Draw only the hypothetical centre and its single datum.
 const z=E(t,2977.69,2981.38)
 scope(1-E(t,2977.69,2979.6),()=>scene(2977.79))
 scope(z,()=>{
   scope(E(t,2979.49,2981.57),()=>frame(548,438,.787,()=>forms.variance(2673.06),960,294))
   const r=win(t,2981.68,2986.73,1.11)
   underline(t,651,408,139,2981.87,2983.99,G,4.6,r)
   const f=win(t,2985.44,2993.69,1.53)+win(t,3008.98,3015.09,1.23)
   underline(t,248,512,138,2985.62,2987.73,Y,4.8,f)
   row(t,540,700,66,[['dcond',2981.87,2985.11]],.2)
   at('dtarget',543,132,62,t,2994.11,2997.72)
   const u=E(t,2984.67,2993.3),v=E(t,2994.11,2997.81)
   const r0=E(t,3008.84,3012.97)
   const x=1459,y=430
   const mx=x-131+97*u+34*v,my=y-84+72*u+12*v
   const dx=(258-184*u-38*v)*(1-r0),dy=(195-141*u-29*v)*(1-r0)
   if(dx>.4){
     c.beginPath();c.ellipse(mx,my,dx,dy,0,0,Math.PI*2);stroke(Y,5.2)
   }
   line(mx,my,x,y,W,3.2,1-v)
   ring(mx,my,18.1,R,5.1)
   marker(-1,x,y,1,8.5)
   if(t<2999)at('dmu',mx-6,my-dy-67,59,t,2984.71,2987.69,1-E(t,2996.12,2998.73))
   at('dxn',x+126,y+87,59,t,2981.88,2984.28)
   row(t,1461,691,70,[['dsi2',3008.97,3010.17],['dlimit',3011.1,3012.84]],.27)
 })
}
function last(t){
 if(t<3024.83&&t>=2977.65){
   scope(1-E(t,3020.87,3024.79),()=>collapse(t))
 }
 if(t<3020.89)return
 const w=win(t,3030.67,3037.94,2.73)
 const size=1-.034*w
 if(t>3023.21){
   const k=locate(t)
   // Original viewport first. As MacKay explains, open the negative side
   // of x without renormalising the data or dropping the green centre.
   scope(E(t,3023.69,3024.82),()=>frame(500+219*w,413,size,()=>{
     scene(t,{run:Math.max(20,k),widen:w})
   },500,413))
 }
 scope(1-E(t,3040.17,3043.96),()=>{
  val(t,7,mix(1402,1501,w),338,1,3021.1,3023.51)
  if(t>3026.12&&t<3035.01){
    const f=state(t,20),[u,v]=cv(f.m[3])
    const x=500+219*w+size*(u-500),y=413+size*(v-413)
    const view=win(t,3029.13,3035.01,1.02)
    if(u>=136-218.4*w&&view>0){
     ring(x,y,41,G,3.3,view,E(t,3032.43,3033.86))
    }
    if(t<3036.91){
      const z=win(t,3031.08,3035.01,1.02)
      scope(z,()=>{
       for(const [id,p] of data[1].entries()){
         if(p[0]>=0)continue
         const [xx,yy]=cv(p)
         if(xx<136-218.4*w)continue
         const i=500+219*w+size*(xx-500),j=413+size*(yy-413)
         const dist=Math.hypot(i-x,j-y)
         if(dist>41&&f.z[id]===3)line(i+(x-i)*.17,j+(y-j)*.17,x+(i-x)*.21,y+(j-y)*.21,G,2.9,.78)
       }
      })
    }
  }
 })
 if(t>3040.13){
  const q=win(t,3040.78,3063.25,2.21)
  scope(q,()=>{
   const h=E(t,3043.81,3046.96),z=E(t,3046.94,3049.44)
   const a=1421+74*(1-h),b=298-58*(1-h)
   const sx=221*(1-z),sy=171*(1-z)
   if(sx>.1){c.beginPath();c.ellipse(a,b,sx,sy,0,0,Math.PI*2);stroke(Y,5)}
   marker(-1,1421,298,1,8.8);ring(a,b,17.8,R,4.8)
   at('dtarget',1419,555,66,t,3043.92,3046.81)
   row(t,1419,689,66,[['dsi2',3046.34,3047.47],['dlimit',3047.44,3049.16]],.25)
  })
 }
 if(t>3061.84){
  const fade=E(t,3069.58,3073.27)*(1-E(t,3091.18,3096.61))
  const y=437-161*fade
  scope(1-E(t,3112.28,3117.28),()=>{
    hand('soft',1158,y,.96,t,3064.31,3065.02,C)
    at('bK',1332,y,81,t,3065.01,3065.71)
    letters('means',1510,y,81,W,t,3065.38,3066.23)
    letters('II',1709,y,73,Y,t,3066.04,3066.98)
    letters('AutoClass',1413,533,90,G,t,3070.79,3073.26,fade)
    underline(t,1414,614,421,3077.79,3079.66,G,4.9,fade)
  })
 }
}
function draw(t){
 if(t<2869)first(t)
 if(t>2861&&t<2977.65)second(t)
 if(t>=2977.65)last(t)
}
module.exports={init,draw,collapse}
