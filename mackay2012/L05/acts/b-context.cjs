// The words and alternatives remain attached to the actual guessing record.
// No fitted probabilities or synthetic counts are added to his examples.
const S=require('./ink.cjs'),B=require('./b-board.cjs'),A=require('./a-symbol.cjs')
const {c,E,mix,scope,win,W,C,Y,G,V,O,R,B:blue,mark,load,along,disk,letters,slip,local,slant,ink,brace,line,row,writeBits}=S
const first0=105,dx=52.5
async function init(){
 await A.init()
 await load({bOne:['1',G],bTwo:['2',G],bThree:['3',G],bb1:['1',Y],bb2:['2',Y],bb3:['3',Y],keyK:['\\mathrm K',Y]})
}
function top(t){
 const start=E(t,898.21,903.41)
 const drop=E(t,917.39,921.64)
 const shrink=E(t,923.60,926.71)
 const answer=E(t,920.37,924.23)
 const bits=win(t,883.96,900.26,1.91)
 const yb=184-16*start
 function high(j,i){
   if(i>=0)return 0
   return win(t,884.57+j*.132,888.43+j*.119,1.23)
 }
 if(t<924){
   scope(1-E(t,919.65,924.00),()=>B.game(t,{first:first0,width:dx,y:yb,gap:58,size:48.825,high,miss:1-E(t,892.61,898.91)}))
 }
}
function note1(t){
 const q=E(t,922.59,925.39)
 const v=E(t,1036.28,1040.46)
 const w=E(t,1114.67,1118.79)
 const k=E(t,1119.86,1124.90)
 const x=960,y=493-313*q+71*v-117*w
 const s=1-.21*q-.075*w
 slip(x,y,s,()=>{
   mark('bOne',316,448,78,t,900.59,901.58)
   letters('Predictive distribution',1037,378,78,W,t,909.70,917.89)
   letters('changes with',828,517,78,W,t,918.22,921.16)
   letters('context',1208,517,78,C,t,921.22,923.72)
 },960,448)
}
function first(t){
 const v=E(t,936.81,940.61),p=E(t,956.71,961.36)
 const section=E(t,940.70,943.54)
 const all=E(t,949.15,953.68)
 const vowels=win(t,926.24,935.84,.95)
 const consonant=win(t,941.67,948.00,.85)
 const y=398+182*p+126*(1-E(t,925.14,926.28))
 const x=960
 const options={first:first0,width:dx,y,gap:45,size:49.75,miss:1-p,
  high:(j,i)=>{
   if(j===1)return vowels
   if(j===20&&i===-1)return consonant
   return 0
  }}
 if(t>=923){
   const alpha=E(t,925.28,926.84)
   const compact=win(t,922.47,952.62,2.74)
   const xx=mix(1206,531,v)
   const size=1+.46*compact
   const left=960+(960-xx)*(size-1)
   const camx=left
   const lift=E(t,925.91,927.10)
   scope(alpha,()=>{
    // Pan the row through the actual context, dropping irrelevant stacks.
    const w=dx*size
    const u=camx+(first0-960)*size
    const ar=E(t,924.71,926.18),o=1-E(t,950.10,952.03)
    const bw=E(t,922.42,925.30)
    const start=mix(105,mix(685,-930,v),compact),width=mix(dx,102,compact)
    const above=options.y
    const a=win(t,924.42,956.18,1.03)
    const trial=(j)=>mix(.12,.99,(j===1?1-E(t,936.49,938.34):0))
    const paint=E(t,944.94,946.40)
    const gap=68
    for(let j=0;j<33;j++){
      let k=(j===1?1-E(t,936.44,938.52):0)
      if(j===0)k=Math.max(k,win(t,944.72,950.14,.71))
      if(j===1)k=Math.max(k,win(t,948.48,950.14,.62))
      const show=j<6?1-v:j>=17&&j<=20?v:0
      const active=1-compact+compact*show
      B.stack(t,j,start+j*width,above,gap,size*49.14,{...options,width,yes:active,miss:k*active})
    }
    const underline=(j,n,h,col)=>{const x=start+j*width
      if(h>.001&&x>90&&x+(n-1)*width<1800)slant(x+width*(n-1)*.5,above+54,width*(n-.06),t,-1,0,col,h)
    }
    underline(0,1,win(t,924.95,936.35,.63),Y)
    underline(17,3,win(t,940.04,945.65,.57),Y)
    if(t>949.66){
      const groups=[[0,6],[7,6],[14,2],[17,4],[22,5],[28,5]]
      groups.forEach(([start,n],j)=>underline(start,n,win(t,951+j*.83,962.39,.62),C))
    }
    const col=win(t,927.11,936.87,.74)
    const pin=start+width
    if(col>0){
     const yy=above+size*49.14*.72
     const x=pin+69
     const kk=E(t,936.04,937.19)
     local(x,yy+146,1,()=>brace(0,0,267,23,G,col),-Math.PI*.5)
     letters('vowels',x+159,yy+146,64,G,t,927.25,928.32,col)
    }
    if(t>=945){
     const a=win(t,945.29,950.37,.77)
     letters('T, A, E',960,687,82,C,t,947.03,949.29,a)
    }
   })
 }
}
function bothSides(t){
 const reset=E(t,979.94,985.62)
 const part=1-E(t,961.90,965.22)
 // The seven-bit k is what the static English Huffman tree on p. 9 yields.
 const q=E(t,971.56,974.42)
 const letter=E(t,975.97,978.86)
 const drop=E(t,987.74,991.39)
 const m=E(t,963.88,969.48)
 const v=1-E(t,982.68,984.98)
 if(t<988){
  scope(v,()=>{
    if(t>966.37){
     const x=563
     slip(x,577,.59,()=>A.english(t,960,440,1,966.77,'',970.80,0))
    }
    letters('Huffman algorithm',1378,394,66,G,t,972.97,975.53)
    letters('k',1143,559,85,W,t,976.41,976.96)
    along(1195,565,1275,565,E(t,977.02,977.59),W,4.3,1,18)
    writeBits(t,'1010000',1351,563,71,977.47,978.92,.69,0)
    const one=win(t,979.17,984.34,.72)
    letters('once',1377,718,68,Y,t,979.32,980.01,one)
   })
 }
 const c=E(t,984.26,988.31)
 const mirror=E(t,1006.71,1010.79)
 const off=1-E(t,1019.52,1025.34)
 if(t>984.13&&t<1025.39){
  scope(off,()=>{
   for(let side=0;side<=1;side++){
     const k=side?E(t,1009.09,1010.94):1
     if(!k)continue
     const x=side?1472:960-512*mirror
     const shift=side?15.65:0
     const at=t-shift
     const size=1-.23*mirror
     scope(k,()=>slip(x,513,size,()=>{
      letters('Huffman algorithm',960,329,64,G,at,984.91,986.39)
      const cue=1-E(at,990.36,992.38)
      letters('every time',960,500,68,Y,at,986.82,987.85,cue)
      const layer=E(at,990.91,992.89)
      const lettersA='WOR'
      for(let j=0;j<3;j++){
       B.letter(at,lettersA[j],801+99*j,515,94,991.08+.33*j,991.54+.33*j,Y)
      }
      mark('hQuestion',1119,518,95,at,992.39,992.95,1-E(t,1013.42,1015.68))
      mark('keyK',1119,518,85,t,1015.60,1016.41)
      const h=win(at,993.08,1002.89,.80)
      slant(901,587,286,at,993.35,994.69,C,h)
      letters('context',900,683,60,C,at,996.14,997.28,h)
     },960,443))
   }
   const k=E(t,1006.53,1008.71)
   scope(1-E(t,1006.36,1007.82),()=>{
    const a=[1003.42,1004.31,1005.31]
    for(let i=0;i<3;i++){
      const x=682+i*285
      mark(['bb3','bb2','bb1'][i],x-66,774,65,t,a[i],a[i]+.35)
      letters(i===2?'bit':'bits',x+34,774,60,W,t,a[i]+.16,a[i]+.57)
    }
   })
   if(t>1008){
    along(835,502,1087,502,E(t,1008.74,1011.16),C,4,1,18)
    letters('receiving end',1472,778,54,C,t,1008.51,1010.52)
    const m=win(t,1017.30,1021.71,.75)
    letters('“a bit of a faff”',960,681,63,W,t,1018.29,1019.89,m)
   }
  })
 }
 if(t>1022.39){
   const k=1-E(t,1035.56,1039.07)
   scope(k,()=>{
     letters('very precise',966,443,72,C,t,1029.52,1031.77)
     mark('bb1',666,605,80,t,1032.21,1032.74)
     letters('bit per character',1009,605,72,W,t,1032.75,1034.67)
   })
 }
}
function note2(t){
 const up=E(t,1112.88,1118.88)
 const shrink=E(t,1128.12,1132.94)
 const x=960,y=547-124*up-22*shrink
 const size=.89-.12*shrink
 slip(x,y,size,()=>{
    mark('bTwo',208-115*(1-E(t,1025.37,1027.29)),443,76,t,1020.33,1021.41)
    letters('These context-dependent predictions',1041,384,70,W,t,1045.01,1060.08)
    letters('change as',851,508,70,W,t,1060.58,1063.98)
    letters('data arrive',1199,508,70,C,t,1063.99,1068.39)
    ink('M930 565 Q932 632 984 632 l16 0 m-13 -11 l15 11 -15 11',G,4,E(t,1117.19,1118.63))
    letters('become more',1213,636,54,W,t,1118.63,1121.31)
    letters('precise',1497,636,57,G,t,1121.30,1123.25)
    letters('and refined',1404,716,56,G,t,1123.41,1127.40)
 },960,443)
}
function language(t){
 const z=E(t,1093.31,1097.43)
 const f=1-E(t,1112.76,1116.82)
 const o=E(t,1085.42,1090.83)
 scope(f,()=>{
   const y=734
   letters('MINERS',960,y,61,Y,t,1073.83,1075.03,1-E(t,1078.66,1080.73))
   letters('Nimefurahi',568,y,64,C,t,1080.71,1081.66)
   letters('kukutana na wewe',1086,y,64,W,t,1081.82,1083.55)
   const m=win(t,1086.61,1104.45,.84)
   letters('Swahili',1551,y,62,G,t,1091.35,1092.66,m)
   const h=win(t,1105.03,1114.18,.83)
   slant(568,y+54,308,t,1108.57,1109.39,G,h)
 })
}
function note3(t){
 mark('bThree',385,743,62,t,1130.67,1132.15)
 letters('Often, the predictive distribution',1031,703,62,W,t,1136.83,1150.32)
 letters('is very certain',1031,801,64,G,t,1150.41,1155.86)
}
function board(t){
 if(t<924)top(t)
 const end=1-E(t,1158.02,1159.46)
 const out=E(t,1155.89,1158.24)
 if(t>=898&&end>0){
   scope(end,()=>slip(960+460*out,439,1-.54*out,()=>{
    note1(t)
    if(t>=1020.19)note2(t)
    if(t>=1073.67&&t<=1116.84)language(t)
    if(t>=1129)note3(t)
   }))
 }
 if(t>=923&&t<965.37)scope(1-E(t,961.46,965.28),()=>first(t))
 if(t>=963.87&&t<=1039.12)bothSides(t)
}
function count(t){
 const v=E(t,1157.86,1159.04),incoming=E(t,1159.03,1162.01)
 const x=first0,y=184
 scope(v,()=>slip(475+485*incoming,440,.49+.51*incoming,()=>{
   B.game(t,{first:x,width:dx,y,gap:58,size:48.825,counts:true})
   const first=win(t,1186.49,1194.98,.47)
   if(first)slant(x+dx,256,dx*3,t,1187.11,1188.67,G,first)
   const j=9
   const show=win(t,1209.17,1213.84,.46)
   if(show){
     const xx=x+dx*j
     local(xx+27,718,1,()=>brace(0,0,173,19,Y,show),-Math.PI*.5)
   }
   if(t>1240){
     const weight=E(t,1241.20,1244.34)
     for(let j=0;j<33;j++){
       if(B.no[j])continue
       const a=1241.82+j*.074
       slant(x+dx*j,254,dx-7,t,a,a+.36,G,weight)
     }
   }
 }))
}
function draw(t){
 if(t<1161.1)board(t)
 if(t>=1157.44)count(t)
}
module.exports={init,draw,count,board}
