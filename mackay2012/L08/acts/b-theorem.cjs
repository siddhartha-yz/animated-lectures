// Projection 15 and the exact board statement on 16. C is a boundary,
// R<C a requested rate. Avoid giving the sketch fabricated simulation points.
const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box}=S
const ext=require('./a-ext.cjs')
async function init(){
 await ext.init()
 await load({Cap:['C',G],R:['R',C],eq:'=',Le:math`\leq`,b0:[math`0`,C],b1:['1',C],b0y:['0',G],b1y:['1',G],bf:['f',Y],bff:[math`1-f`,T],bOne:math`1-`,bH:[math`H_2(f)`,Y],eps:[math`\epsilon`,Y],bg:math`>0`,bl:'<',bgq:math`\geq`,bN:['N',V],ex:[math`\exists`,G],bTheq:[math`(7,4)`,C],bP:[math`P(\text{block error})`,W]})
}
function channel(t){
 const reduce=E(t,973.12,987.89)
 const show=E(t,952.51,956.3)
 for(let i=0;i<2;i++){
  const y=i?162:-162
  dot('b'+i,-246,y,87,t,945.93+i*.42,947.18+i*.42)
  dot('b'+i+'y',246,y,87,t,947.06+i*.59,948.4+i*.59)
  rule(t,-199,y,197,y,947.1+i*.41,948.81+i*.41,T,4.5,1,18)
  dot('bff',0,y+(i?65:-65),70,t,953.61+i*.25,955.64+i*.25)
  rule(t,-198,y*.91,199,-y*.91,949.21+i*.96,951.48+i*.96,Y,4.5,1,18)
  dot('bf',i?-129:129,0,71,t,954.21+i*.81,955.72+i*.81)
 }
}
function diagram(t){
 const x=1137,y=733,w=603,h=438,xc=1509
 const q=E(t,1035.62,1038.84)
 box(x+4,y-h+3,(xc-x-10)*q,h-6,Y,.22)
 rule(t,x,y,x,y-h-58,1024.43,1026.22,W,4,1,16)
 rule(t,x,y,x+w,y,1026.17,1027.93,W,4,1,16)
 dot('eps',1084,249,82,t,1027.52,1029.05)
 dot('R',1717,797,69,t,1029.06,1030.65)
 dot('Cap',xc,797,69,t,1034.04,1035.45)
 rule(t,xc,y,xc,y-h,1034.08,1035.33,G,4.5)
 ink('M1509 733 Q 1533 543 1710 342',R,4.4,E(t,1033.6,1035.06))
 rule(t,x+4,y-5,xc-5,y-5,1035.83,1037.16,Y,5.4)
 rule(t,xc-5,y-5,xc-5,y-h,1037.14,1038.31,Y,5.4)
 rule(t,xc-6,y-h,x+5,y-h,1038.23,1039.37,Y,5.4)
}
function draw(t){
 const onset=E(t,944.96,947.33)
 if(t<948.39)scope(1-onset,()=>frame(960,440,1-.07*onset,()=>ext.question(943.5)))
 const shrink=E(t,973.76,983.85),down=E(t,1001.68,1008.14)
 const late=E(t,1013.13,1016.82)
 scope(1-late,()=>local(476+14*shrink,430-62*shrink,1.08-.13*shrink,()=>channel(t)))
 scope(1-E(t,974.08,980.26),()=>{
  letters('Reliable communication',1333,238,71,G,t,946.38,950.08)
  letters('virtually error-free',1333,343,60,W,t,949.75,952.38)
  row(t,1333,481,85,[['R',952.31,953.17],['Le',953.17,953.97],['Cap',954,954.88]],.23)
  letters('binary symmetric channel',1333,653,62,C,t,956.95,961.21)
 })
 const slide=E(t,1015.03,1018.72),x=1320-785*slide,y=304-198*slide
 const shift=E(t,1106.35,1108.07)
 scope(1-E(t,1107.71,1109.24),()=>diagram(t))
 scope(1-shift,()=>{
  letters('BSC',x-284,y,67,C,t,980.08,983.7)
  letters('flip probability',x+27,y,61,W,t,984.12,987.37)
  dot('bf',x+287,y,71,t,987.42,989.53)
  const h=y+119
  row(t,x,h,68,[['Cap',1002.02,1004.94],['eq',1004.95,1007.29],['bOne',1007.47,1008.94],['bH',1008.96,1011.81]],.18)
  letters('For any',x-269,353,64,W,t,1017.31,1019.74)
  const first=row(t,x-21,353,68,[['eps',1019.75,1021.06],['bg',1021.11,1023.76]],.17)
  letters('and',x+167,353,61,W,t,1031.37,1032.71)
  const cond=row(t,x+331,353,68,[['R',1032.72,1033.92],['bl',1033.95,1034.62],['Cap',1034.63,1035.49]],.15)
  letters('for large enough',x-87,456,62,W,t,1047.83,1051.51)
  dot('bN',x+184,456,67,t,1051.52,1053.38)
  under(t,first[0],1059.98,1060.66,Y,.65,1-E(t,1063.7,1066))
  under(t,cond[0],1061.08,1061.82,C,.65,1-E(t,1063.7,1066))
  dot('ex',x-421,568,67,t,1060.28,1062.24)
  letters('a code',x-283,568,59,W,t,1063.3,1066.49)
  letters('of length',x-71,568,58,W,t,1066.6,1069.28)
  dot('bN',x+80,568,64,t,1069.32,1070.54)
  letters('rate',x+225,568,58,W,t,1070.59,1072.42)
  row(t,x+381,568,62,[['bgq',1072.55,1073.72],['R',1073.74,1075.8]],.17)
  letters('and a decoder',x-164,678,61,W,t,1077.03,1081.77)
  letters('such that',x+171,678,61,W,t,1082.06,1084.22)
  row(t,x,795,68,[['bP',1085.32,1096.23],['bl',1097.23,1098.12],['eps',1098.13,1100.02]],.19)
 })
}
module.exports={init,draw,diagram}
