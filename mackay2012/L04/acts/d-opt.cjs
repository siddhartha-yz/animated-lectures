// Boards 50–53. Revisit only the three English symbols MacKay read aloud at 369–376.
const {E,mix,win,slip,scope,paint,row,layout,mark,at,move,ink,hand,under,along,formal,say,slant,W,C,G,Y,V,O,disk,line,rgb,pulse}=require('./d-board.cjs')
const {timed}=require('./d-expand.cjs')
const {claim}=require('./d-bound.cjs')
const B=require('./b-ink.cjs')
const A=require('./a-pen.cjs')
const examples=[['a','0575','0000'],['z','0007','1101000001'],[' ','1928','01']]
async function init(){
 await B.init()
 const list={symEn:['a_i',C],codeEn:['c(a_i)',G]}
 for(const [letter,p] of examples){
  if(letter!==' ')list['charEn'+letter]=[letter,C]
  list['probEn'+p]=['0.'+p,Y]
 }
 await A.load(list)
}
function recall(t){
 const u=E(t,2966.6,2972.17)-E(t,3000.50,3005.62),z=E(t,3005.02,3010.68)
 scope(1-E(t,3013.31,3016.69),()=>slip(960-457*u,442,1-.227*u,()=>{
  if(z<.99999)scope(1-z,()=>claim(t))
  scope(z,()=>row(t,960,171,124,['len','ge','H'],.24))
 }))
 if(t<2971.50)return
 scope(win(t,2972.15,3000.38,2.04),()=>{
   A.mark('symEn',982,227,65,t,2972.42,2973.0)
   mark('p',1191,227,65,t,2973.0,2973.56)
   A.mark('codeEn',1565,227,65,t,2973.21,2974.12)
   along(923,294,1806,294,E(t,2973.46,2974.56),C,3)
   examples.forEach(([ch,p,w],i)=>{
    const a=2974.42+i*.86,y=374+130*i
    if(i!==2)A.mark('charEn'+ch,982,y,76,t,a,a+.43)
    else{
     line(951,y-8,951,y+15,C,4,E(t,a,a+.22))
     along(951,y+15,1013,y+15,E(t,a+.09,a+.33),C,4)
     line(1013,y+15,1013,y-8,C,4,E(t,a+.27,a+.46))
    }
    A.mark('probEn'+p,1191,y,60,t,a+.21,a+1.12)
    B.bits(t,w,1565,y,64,a+1.22,a+2.26,.655)
    const e=2978.53+.23*i
    slant(1191,y+50,208,t,e,e+.62,Y,win(t,e,2982.62,.54))
   })
 })
}
function band(t,x,y,s){
 const p=layout(x,y,s,['H','le','l','lt','H','plus','one'],.24)
 return timed(t,p,[[3026.41,3028.48],[3028.67,3029.12],[3029.15,3029.67],[3029.86,3030.53],[3030.62,3032.59],[3032.71,3033.27],[3033.32,3034.00]])
}
function best(t){
 const v=E(t,3037.44,3041.04),up=E(t,3066.55,3075.75)
 const y=642+41*v-332*up
 const f=1-E(t,3066.16,3070.5)
 scope(f,()=>{
   // A piece of blank board and a new "If" in the recording.
   const yr=194+276*(1-E(t,3015.33,3018.90))
   say('If',563,yr,87,W,t,3011.40,3012.6)
   formal(t,1047,yr,108,[[3012.92,3014.56],[3014.80,3015.29],[3015.35,3016.77],[3016.88,3018.41]],false)
   say('not integers',1048,421,80,Y,t,3018.78,3022.35)
 })
 const a=1-E(t,3081.65,3085.08)
 scope(a,()=>{
   const r=band(t,960+344*v-344*up,y,104-22*v+29*up)
   under(t,r[6],3034.06,3037.78,Y)
   under(t,r[6],3053.44,3056.84,Y)
   scope(1-E(t,3066.93,3070.45),()=>{
    mark('there',173,y-45,87,t,3039.96,3041.28)
    say('an',281,y-45,67,W,t,3041.38,3042.52)
    hand('optimal',489,y-49,.79,t,3042.84,3045.00,G)
    say('symbol',753,y-45,66,W,t,3045.15,3047.74)
    say('code for which',495,y+68,68,W,t,3047.86,3052.02)
   })
 })
}
function practical(t){
 const leave=1-E(t,3090.28,3094.33)
 scope(leave,()=>{
  say('How to make',494,596,76,W,t,3075.73,3076.87)
  hand('optimal',929,598,.96,t,3077.00,3079.68,G)
  say('symbol codes?',1403,596,76,W,t,3079.67,3082.92)
 })
}
// Same 1,01,001,000 tree as the prefix-code board, reversed stroke order only.
function recallTree(t,x,y,s){
 const r=[0,143],n1=[191,-31],n2=[384,-200]
 const leaves=[[198,322],[380,142],[591,-72],[591,-313]]
 const start=E(t,3140.03,3143.33)
 const order=[[r,n1,0,2],[r,leaves[0],1,2],[n1,n2,0,1],[n1,leaves[1],1,1],[n2,leaves[3],0,0],[n2,leaves[2],1,0]]
 const u=win(t,3147.01,3163.50,.64)
 const timings=[[3157.09,3158.65],[3158.63,3160.11],[3160.08,3161.71]]
 const eye=win(t,3138.18,3146.78,.57)
 const x0=565,y0=436
 slip(x,y,s,()=>{
   for(const [from,to,d,j] of order){
    const dx=to[0]-from[0],dy=to[1]-from[1],ss=d?1:-1
    const a0=3132.17+(2-j)*.62
    const o=E(t,a0,a0+.65)
    const fade=o*(1-.49*u)
    const h=Math.hypot(dx,dy),size=53
    const k=E(t,...timings[j])
    const alpha=t<3145?0:.94*u
    const tx=x0+from[0],ty=y0+from[1]
    disk(tx,ty,6.7,W,fade)
    along(tx,ty,tx+dx,ty+dy,o,W,4.6,fade)
    along(tx+dx,ty+dy,tx,ty,k,G,6.1,alpha)
    B.put('d'+d,tx+dx*.46-ss*43*dy/h,ty+dy*.46+ss*43*dx/h,54,t,a0+.18,a0+.78)
   }
   for(let i=0;i<4;i++){
    const [xx,yy]=leaves[i]
    const a0=3131.25+.38*i,s=1+eye*(i>=2?.18:.04)
    const cx=x0+xx+41,cy=y0+yy
    B.put(B.letter(i),cx,cy,69*s,t,a0,a0+.59)
    A.ellipse(cx,cy,42*s,44*s,i>=2?rgb(C,G,eye*start):C,3.7,E(t,a0+.26,a0+.99))
    if(t>3132)B.bits(t,B.words[6][i],cx+111,cy,59,a0+1.02,a0+1.92,.68,0)
   }
 })
}
function name(t,x,y,s){
 say('Huffman algorithm',x,y,s,G,t,3105.44,3112.40)
}
function method(t){
 // Reproduce the question on the board once, during the ten seconds MacKay writes it.
 const u=E(t,3117.73,3126.33)
 const end=E(t,3190.88,3195.46)
 const shift=E(t,3129.74,3134.79)
 scope(1-E(t,3115.62,3121.26),()=>{
  hand('optimal',541,229,1.15,t,3089.93,3093.11,G)
  say('symbol',1024,228,108,W,t,3093.22,3096.57)
  say('codes!',1377,228,108,W,t,3096.61,3099.11)
  slant(940,332,1369,t,3099.16,3100.03,G)
 })
 scope(1-end,()=>{
  name(t,960-474*shift,571-365*u,102-18*shift)
  const v=win(t,3118.31,3131.39,1.35)
  if(v>0){
   slant(960,302,868,t,3126.16,3126.65,Y,win(t,3126.15,3130.08,.81))
  }
  scope(1-E(t,3168.52,3174.84),()=>recallTree(t,1381,442,.948))
  say('build a binary tree',490,413,73,W,t,3144.25,3149.47)
  say('starting from the',490,541,73,W,t,3150.04,3155.27)
  hand('furthest',390,678,.98,t,3155.31,3159.22,Y)
  say('leaves',706,678,76,W,t,3159.27,3161.23)
 })
}
function draw(t){
 if(t<3016.74)recall(t)
 if(t>=2994.50&&t<3090.31)best(t)
 if(t>=3075.56&&t<3094.40)practical(t)
 if(t>3089.68)method(t)
}
module.exports={draw,init,examples,band,recallTree,name}
