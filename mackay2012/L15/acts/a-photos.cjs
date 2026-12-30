'use strict'
// Four small bicolour sketches of his examples as they appear *before*
// the pigeon enters, t=253–303. Do not reveal the animal via the
// citation title. The right pair shows the person with the boots.
const {c,E,clamp,ramp,mix,scope,local,shape,face,ink,disk,line,box,letters,win,load,at,row,rect,rule,underline,W,C,G,T,B,L,O,Y,R}=require('./ink.cjs')
const {pigeon}=require('./a-pigeon.cjs'),{cray}=require('./a-cray.cjs')
const paper='#EAF5FB',fog='#B4C7D4',grey='#8096A9',dark='#223141',night='#10151F'
async function init(){
 await load({
  'a.725':['725',C],'a.100':['100',G],'a.625':['625',R],
  'a.positive':['+',G],'a.negative':['-',R],'a.12':['12',Y]
 })
}
function street(){
 box(0,66,180,64,grey)
 shape('M0 39 Q10 56 28 48 Q87 60 119 45 H180 V60 H0Z',dark)
 shape('M81 130 L141 61 H180 V130 Z',fog)
 for(let i=0;i<3;i++)line(180-i*16,128,172-i*14,65,dark,1.4)
 line(122,23,119,94,dark,2);line(122,24,148,22,grey,1.4)
 shape('M9 105 L12 83 Q15 80 18 75 Q19 55 39 54 L65 57 L72 75 L69 108 Q28 117 9 105 Z',night)
 shape('M22 73 Q24 57 40 57 Q56 57 58 74Z',fog)
 shape('M30 73 V59 H34 V73 Z M9 90 L22 83 H57 L69 91 H61 L53 86 H23 L15 91 Z',grey)
 line(13,100,65,100,fog,2.7);box(26,91,13,6,paper);disk(17,92,3.1,fog)
 shape('M0 84 V68 L10 61 L24 63 L13 81 Z',dark)
 shape('M135 101 L146 73 L167 69 L180 78 V103Z',grey)
 line(105,0,102,114,grey,4.7);line(100,0,98,112,paper,1.4)
 shape('M65 130 L70 96 L52 92 Q48 82 72 70 L72 58 Q67 46 82 46 Q88 46 90 56 Q89 64 84 64 Q98 71 96 94 L86 93 L79 130 Z',night)
 disk(82,57,4,grey);line(69,76,53,86,grey,2.5);line(43,130,66,111,paper,2.14)
 shape('M159 49 L173 0 H180 V54 Z',night)
}
function boots(){
 for(let i=0;i<3;i++){
   const x=[-6,86,142][i],y=[43,40,34][i]
   shape('M'+x+' '+y+' l18 -9 h22 l11 9 h13 v15 h-69 Z',fog,dark,1.16)
   for(let j=0;j<2;j++)disk(x+7+j*37,y+15,4,dark)
 }
 shape('M123 21 L148 5 L177 20 V38 H123Z',fog,dark,2)
 box(137,24,7,13,dark);box(153,23,10,10,dark);line(0,69,180,95,grey,1.7)
 shape('M0 85 L180 122 V130 H135 L0 97 Z',grey)
 shape('M53 87 L65 94 L61 121 L68 129 H51 Z M82 70 L91 73 L83 87 L91 95 L89 98 L72 88 Z',night)
 shape('M49 87 L56 60 L67 44 L85 54 L75 68 L93 68 L78 76 L67 96 Z',fog,dark,1.88)
 shape('M68 29 Q64 2 84 3 Q95 4 95 15 Q93 24 85 24 Q82 53 93 62 L82 66 L64 82 L66 57 Q50 58 45 52 Z',night)
 shape('M74 32 Q81 43 76 48 L68 45 L73 66 L64 68 L66 52 Z',dark,grey,1)
 line(61,52,47,86,dark,2.1);line(65,49,54,94,grey,1.65)
}
function desk(){
 box(0,30,180,100,dark);box(84,37,91,69,night)
 line(18,7,118,3,grey,2.3)
 shape('M8 130 L13 65 Q20 49 34 42 L51 40 Q72 46 76 83 L92 115 L61 130Z',paper)
 shape('M29 51 Q20 26 27 16 Q40 2 57 15 Q65 19 66 37 L58 39 L56 29 Q44 33 41 40 L35 48 Z',night)
 shape('M35 39 L35 46 L46 52 Q57 50 58 43 L61 40 Q59 31 57 28 Q53 34 43 34 Z',fog)
 shape('M30 100 L179 100 V130 H32 Z',night)
 shape('M38 62 C38 88 48 93 80 95 L82 106 L55 109 Q29 106 28 87 Z',fog)
 box(95,91,11,12,grey);shape('M121 84 L144 83 L144 104 L118 106 Z',paper)
 line(123,97,139,92,grey,2.8)
}
function wall(){
 box(0,0,180,130,night)
 for(let i=0;i<6;i++)line(10,5+i*16,180,18+i*12,dark,2.46)
 shape('M0 112 L180 80 V130 H0 Z',paper)
 shape('M39 103 L47 68 H53 L48 103 L55 106 H35 Z M52 98 L57 66 L61 68 L57 98 L62 101 L51 102 Z',grey)
 shape('M50 25 Q57 20 63 30 L62 52 L47 50 L43 31Z',dark,grey,1.54)
 disk(54,33,6,fog)
 shape('M35 75 L38 48 L47 32 L56 45 L68 51 L65 56 L56 53 L57 75 Z',fog)
 line(41,48,56,54,grey,2.24)
 line(84,57,82,99,grey,3.18);line(89,55,99,96,grey,3)
 disk(89,17,7.1,paper)
 shape('M81 30 L68 15 L65 17 L76 35 L62 33 L64 38 L78 42 L77 67 H99 L94 28 L72 13 L69 14 Z',paper)
 line(65,13,63,68,grey,1.71)
}
const drawPhoto=[street,boots,desk,wall]
function panel(t,j,x,y,w,a,opt={}){
 const {dur=1.2,sign=277,highlight=0}=opt
 const h=w*130/180
 local(x,y,w/180,()=>{
   c.translate(-90,-65)
   const f=E(t,a,a+dur)
   if(f>.001){
    c.save();c.beginPath();c.rect(0,0,180*f,130);c.clip()
    c.fillStyle=paper;c.fillRect(0,0,180,130)
    drawPhoto[j]()
    c.restore()
   }
   if(highlight>0){
    c.beginPath();c.rect(-4,-4,188,138);c.strokeStyle=Y;c.lineWidth=2.52;c.stroke()
   }
 })
}
function examples(t,x,y,z,sp=1){
 for(let i=0;i<4;i++){
   const xx=x+205*z*((i%2)*2-1), yy=y+180*z*(i<2?-1:1)
   const a=253.11+i*.856
   const plus=i%2===1
   panel(t,i,xx,yy,365*z,a)
   at(plus?'a.positive':'a.negative',xx,yy+177*z,55*z,t,277.85+i*.61,278.49+i*.61,sp)
   const k=win(t,317.76,328.8,1.57)
   if(plus&&k>.001){
    rect(t,xx-196*z,yy-145*z,392*z,290*z,i===1?319.13:320.24,i===1?320.72:322.34,Y,4,k)
   }
 }
}
function labels(t){
 const a=E(t,254.44,260.58)
 const b=win(t,285.58,301.64,3.21)
 const c1=E(t,268.32,271.55)
 const c2=E(t,271.49,275.92)
 const x=1365,y=464
 at('a.725',x-96,93,76,t,259.44,262.58)
 letters('images',x+97,95,65,C,t,261.89,263.86)
 // 29 columns of 25. At first every mark is a neutral point. Four
 // columns acquire plus signs, the other 25 acquire minus signs.
 for(let j=0;j<29;j++){
  const plus=j<4
  for(let i=0;i<25;i++){
    const start=258.86+((j*25+i)*291%725)/725*6.86
    const u=E(t,start,start+.52)
    if(u<.001)continue
    const xx=x+(j-14)*22,yy=y+(i-12)*20.72
    const q=plus?E(c1,j*.13,j*.13+.52):E(c2,(j-4)*.029,(j-4)*.029+.295)
    const level=q*(1-b*(1-E(t,287.05+j*.21,288.36+j*.21)))
    if(level<.997)disk(xx,yy,3.67*u,C,1-level)
    if(level>.001){
     const col=plus?G:R
     line(xx-6.11*level,yy,xx+6.11*level,yy,col,3.63,level)
     if(plus)line(xx,yy-6.05*level,xx,yy+6.05*level,col,3.63,level)
    }
  }
 }
 row(t,x-204,803,54,[['a.positive',268.47,269.28],['a.100',269.04,270.53]],.46)
 row(t,x+164,803,54,[['a.negative',271.63,272.56],['a.625',272.31,274.09]],.46)
}
function show(t){
 const v=E(t,302.95,305.9)
 examples(t,533,411,.991,1-E(t,322.87,326.13))
 if(t<305.9)scope(1-v,()=>labels(t))
 scope(win(t,251.96,284.51,1.41),()=>{
  letters('1989',526,834,47,W,t,256.39,258.52)
 })
 if(t>284){
  letters('months later',524,836,49,Y,t,285.55,287.52,win(t,285.53,295.52,.87))
  const vis=win(t,295.1,303.56,.96)
  at('a.12',363,838,58,t,295.58,296.78,vis)
  letters('months later',548,835,49,Y,t,296.18,297.53,vis)
 }
 const u=E(t,326.37,330.38)
 pigeon(t,1385,459,763,304.75,309.15)
 letters('Fersen & Delius   (1989)',1387,785,45,W,t,306.8,311.2,1-u)
 const note=win(t,328.37,338.16,1.69)
 letters('random',348,775,48,C,t,329.07,330.96,note)
 letters('meaningful',713,775,48,G,t,330.33,331.82,note)
}
function together(t){
 const v=E(t,346.65,351.62)
 if(v<1)scope(1-E(t,344.63,348.51),()=>examples(t,533,411,.991,0))
 const z=E(t,371.47,382.84)
 const px=mix(1385,532,v)-36*z
 const py=459-421*z+69*v
 const width=mix(763,765,v)-564*z
 const cx=1367-83*z
 const cy=527-412*z
 const cw=572-430*z
 pigeon(t,px,py,width,0,1)
 cray(t,cx,cy,cw)
}
function draw(t){
 if(t<344.61)return show(t)
 together(t)
}
module.exports={init,panel,show,together,draw}
