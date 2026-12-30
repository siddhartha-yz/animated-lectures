// 48:38–50:37. The live program never sends an entire pangram here.
// Its selected prefix ends at b. Seven spoken bits leave the rest open.
// Compare the encoder and receiver in reverse, keeping the oracle common.
const S=require('./ink.cjs'),Z=require('./d-zoom.cjs'),Q=require('./c-oracle.cjs')
const {W,C,Y,G,V,R,O,B,E,mix,win,scope,row,mark,along,box,letters,writeBits,slant,line,local,slip,ink,c}=S
const edge='#89AAC4'
const prefix='the_quick_b'
const code='11001110010111010000101101000'+'1110101'
const started=[2937.85,2938.22,2938.56,2939.82,2942.97,2974.08,2977.83,2982.14,2984.17,2985.54,2988.87]
const bitsAt=[2938.01,2938.17,2938.30,2938.45,2938.62,2938.79,2940.26,2940.59,2940.82,2941.31,2941.60,2941.90,2975.71,2976.07,2976.41,2976.75,2977.09,2977.50,2978.03,2979.16,2980.16,2981.77,2982.02,2982.35,2982.71,2983.01,2983.31,2983.61,2984.36,2985.31,2986.13,2987.48,2987.89,2988.35,2988.67,2989.05]
function text(t,str,x,y,size,a,col=W,d=.44,delay=.16,adjust){
 const w=size*.58
 for(let j=0;j<str.length;j++){
   const obj={x:x+(j-(str.length-1)*.5)*w,y,a:Array.isArray(a)?a[j]:a+delay*j,col:Array.isArray(col)?col[j]:col,p:1}
   if(adjust)adjust(obj,j)
   const b=obj.a+d
   if(str[j]==='_')along(obj.x-w*.43,obj.y+size*.29,obj.x+w*.43,obj.y+size*.29,E(t,obj.a,b),obj.col,Math.max(2.5,size*.054),obj.p)
   else letters(str[j],obj.x,obj.y,size,obj.col,t,obj.a,b,obj.p)
 }
}
function binary(t,str,x,y,size,a,opts={}){
 let {spacing=.65,align=.5,delay=.19,d=.41,light=null}=opts
 for(let j=0;j<str.length;j++){
   let xx=x+size*spacing*(j-(str.length-1)*align)
   let f=Array.isArray(a)?a[j]:a+j*delay
   mark('dBit'+str[j],xx,y,size,t,f,f+d,light?light(j):1)
 }
}
function entry(t){
 const old=1-E(t,2923.61,2925.54)
 scope(old,()=>{
   const v=E(t,2919.96,2922.59)
   mark('task3',648,198-47*v,72,t,2917.31,2918.27)
   letters('English language model',1092,198-47*v,64,W,t,2918.82,2921.10)
   scope(E(t,2918.28,2919.65),()=>slip(960,430+163*v,1-.38*v,()=>Q.oracleRow(2013,1349,459,69),1349,459))
 })
 const lift=E(t,2930.43,2933.15)
 const q=1-E(t,2936.08,2938.31)
 scope(q,()=>{
   const shift=E(t,2926.37,2929.97)
   const x=960-451*shift
   const y=389+62*shift+56*lift
   const alphabet='abcdefghijklmnopqrstuvwxyz_'
   for(let j=0;j<27;j++){
     const yy=y+113*(Math.floor(j/9)-1)
     const xx=x+81*(j%9-4)
     const a=2924.27+j*.069
     const col=j===19?C:(j===26?Y:W)
     text(t,alphabet[j],xx,yy,80,a,col,.45)
     const v=win(t,2927.45+j*.039,2930.47+j*.021,.52)
     slant(xx,yy+55,50,t,a+1.71+j*.046,a+2.13+j*.046,G,v)
   }
   if(t>2929.01){
     const a=2929.31,b=2930.55
     const col=307*shift
     const x=1414
     const h=428
     const top=y-h/2
     for(let j=0;j<2;j++){
       const u=E(t,a,a+.69)
       along(x-318,top+h*j,x+318,top+h*j,u,edge,3)
       along(x-318+636*j,top,x-318+636*j,top+h,u,edge,3)
       const k=E(t,b,b+.75)
       const xx=x+158*k
       const v=top+h*(.25+.5*j)
       binary(t,String(j),xx,v,80,a+.17+.26*j)
       if(k>0){
        for(let i=0;i<2;i++){
          const p=top+h*(j*.5+.25*i)
          along(x-318,p,x,p,k,edge,2.6)
          binary(t,String(j)+i,x-156,p+h/8,60,b+.45+.13*(j*2+i))
        }
       }
     }
     along(x-318,y,x+318,y,E(t,a+.22,a+.98),edge,3)
     along(x,top,x,top+h,E(t,b,b+.78),edge,3)
   }
 })
}
function phrase(t){
 const end=1-E(t,2991.22,2993.41)
 const y=113
 if(end<=0)return
 scope(end,()=>{
   letters('the quick brown fox',607,y,67,C,t,2933.22,2934.92)
   letters('jumps over the lazy dog',1256,y,67,W,t,2934.87,2936.32)
   if(t>=2938.11){
     c.font=S.textFont(67);const widths=prefix.split('').map((_,j)=>c.measureText(prefix.slice(0,j+1).replaceAll('_',' ')).width)
     for(let i=0;i<widths.length;i++)along(318+(i?widths[i-1]:0),y+54,318+widths[i],y+54,E(t,started[i],started[i]+.39),G,4)
   }
 })
}
function pressed(t,x,y){
 const p=E(t,2943.47,2947.15)
 const q=E(t,2973.24,2975.00)
 const r=E(t,2983.88,2986.06)
 const s=E(t,2986.19,2989.13)
 const size=81
 const central=mix(x,x-117,p*(1-q))
 const off=1-E(t,2990.84,2993.25)
 if(t<2937.51||off<=0)return
 scope(off,()=>{
   const lead=E(t,2937.64,2943.01)
   const count=4+E(t,2941.14,2943.13)+E(t,2973.75,2975.01)+E(t,2977.12,2978.04)+E(t,2981.26,2982.64)+E(t,2983.78,2984.84)+E(t,2985.18,2986.42)+E(t,2988.26,2989.38)
   const cx=central+(11-count)*size*.29
   const y0=y+139*E(t,2940.05,2943.00)-119*E(t,2973.60,2975.86)
   const xc=prefix.split('').map((v,j)=>j<4?W:(j<6?C:G))
   text(t,prefix,cx,y0,size,started,xc,.50)
   if(t<2975.32){
    const a=E(t,2943.11,2946.34)*(1-q)
    const ht=459,xx=595,l=211,yt=261
    const top=yt+ht*11/249,mid=yt+ht*150/249,bottom=yt+ht
    const guide=win(t,2950.18,2958.99,1.06)
    const faq=win(t,2959.83,2974.88,1.23)
    scope(a,()=>{
      const split=E(t,2944.38,2948.37)
      const drag=E(t,2958.97,2962.91)
      const u=E(t,2943.17,2945.66)
      const xEnd=xx+244
      const xEdge=xx-30
      // The two large intervals are measured directly in the 2948.8 s
      // projection: ~139/249 of the q interval for u, ~99/249 for space.
      for(let [y1,y2,col,k,lit] of [[top,mid,C,'u',guide],[mid,bottom,Y,'_',faq]]){
         box(xx,y1+2,244*split,y2-y1-4,col,.18+.18*lit)
         along(xx,y1,xEnd,y1,split,col,3.4)
         along(xEnd,y1,xEnd,y2,split,col,3.4)
         text(t,k,xx+119,(y1+y2)/2,91,k==='u'?2947.29:2948.43,col,.58)
      }
      along(xx,yt,xx,bottom,u,edge,3)
      along(l,yt,xEnd,yt,u,edge,3)
      along(l,bottom,xEnd,bottom,u,edge,3)
      along(l,yt,l,bottom,u,edge,3)
      const cue=E(t,2950.13,2952.43)
      along(xx-17,top,xx-17,mid,cue,C,6,guide)
      along(xx-17,mid,xx-17,bottom,drag,Y,6,faq)
      if(faq>0){
        letters('Linux',387,802,56,W,t,2964.39,2965.13)
        letters('FAQ',559,802,61,Y,t,2965.20,2966.27)
        text(t,'_',662,802,61,2967.92,Y,.52)
        ink('M 700 816 Q 829 818 801 746',Y,3.8,E(t,2968.12,2969.22))
        along(801,746,788,701,E(t,2969.16,2969.59),Y,3.8,1,15)
      }
    })
   }
   if(t>=2973.94){
     const v=win(t,2973.94,2993.22,1.25)
     scope(v,()=>{
       // Retain the locations occupied by i, c, k and then b at the
       // cursor, leaving the other bands unlabelled as in the zoomed view.
       for(let j=0;j<5;j++){
          const a=started[6+j]
          const col=j===3?Y:G
          const xx=314+j*106
          const y=607
          along(xx-46,y,xx+46,y,E(t,a-.49,a+.12),col,4)
          text(t,'ick_b'[j],xx,y+72,79,a-.23,col,.44)
          const under=win(t,a-.36,j===4?2993.53:started[7+j]+.26,.36)
          along(xx,y+130,xx,y+177,E(t,a,a+.39),col,5,under)
       }
     })
   }
 })
}
function binaryView(t){
 // The large right-hand cell in the projection is 001100. Subdivision
 // of the last two bits puts 110000 next to 110001 and so forth.
 const hold=win(t,2938.47,2973.75,1.36)
const x0=1002,w=251,y0=249,H=395
 scope(hold,()=>{
   const cells=[
      [0,0,'001011',2940.34],[0,1,'001100',2940.80],
      [1,0,'011000',2941.34],[1,1,'011001',2941.70],
      [2,0,'110000',2942.32],[2,1,'110001',2942.74]
   ]
   for(let [i,j,s,a] of cells){
     const x=x0+i*w
     const h=H/(2<<i)
     const y=y0+(i?H*.5:0)+j*h
     const p=E(t,a-.17,a+.54)
     const active=i?j===0:j===1
     if(!p)continue
     box(x+2,y+2,(w-4)*p,h-4,active?G:V,active?.19:.11)
     for(let y1 of [y,y+h])along(x,y1,x+w,y1,p,edge,2.7)
     along(x,y,x,y+h,p,edge,2.6)
     along(x+w,y,x+w,y+h,p,edge,2.6)
     binary(t,s,x+w/2,y+h/2,Math.min(55,h*.82),a+.16,{delay:.085,d:.32})
   }
 })
 const slide=E(t,2974.38,2976.06)
 const send=E(t,2992.60,2995.45)
 const pull=E(t,3000.59,3003.89)
 const back=E(t,3005.11,3008.33)
 const alpha=1-back
 const xx=1410-450*send
 const yy=763-308*slide+23*send
 const p=1-E(t,2972.68,2974.49)
 if(t<2975.07){
   scope(p,()=>{
     const read='110011100110000'
     binary(t,read,1412,759,65,[2938.06,2938.19,2938.44,2938.65,2938.87,2939.12,2940.35,2940.68,2940.98,2941.30,2941.57,2941.83,2942.12,2942.53,2942.91],{d:.33})
   })
 }
 if(slide>0){
   const size=59+16*send
   const color=j=>j<7?1:1-.68*pull
   scope(alpha*slide,()=>{
      for(let i=0;i<2;i++){
       const lo=i*18
       const bits=code.slice(lo,lo+18)
       const starts=bitsAt.slice(lo,lo+18)
       binary(t,bits,xx,yy+(i-.5)*118,size,starts,{light:j=>color(lo+j),spacing:.63})
      }
      if(send>0){
        text(t,prefix,960,198,89,0,W,.3,.16,(o,j)=>{o.p=send})
        along(960,273,960,321,E(t,2994.48,2995.93),G,4,1,16)
        const a=3001.94
        const start=xx-size*.63*8.5
        slant(start+size*.63*3,yy,7*size*.63,t,a,a+1.91,C)
      }
   })
 }
}
function receiver(t){
 const first=E(t,3005.76,3009.07)
 const shift=E(t,3016.11,3020.89)
 const feed=E(t,3021.36,3025.23)
 const back=E(t,3027.71,3030.80)
 const right=1449
 const v=win(t,3007.40,3024.26,.95)
 if(v>0){
    for(let j=0;j<2;j++){
      const x=j?right:471
      const y=425+132*shift
      scope(v,()=>{
         slip(x,y,.80,()=>Q.oracleRow(2013,1349,459,70),1349,459)
      })
    }
 }
 const centres=[3018.11,3018.42,3018.78,3019.01,3019.25,3019.52,3019.73]
 const pos=[3021.52,3022.11,3022.72,3023.17,3024.12,3024.59,3025.00]
 const x=471
 if(t>=3017.78){
   const y=198
   binary(t,'1100111',x,y,90,centres,{d:.31,spacing:.70})
   mark('dots',737,y+27,61,t,3025.24,3026.15)
   for(let j=0;j<7;j++){
      const xx=x+(j-3)*63
      const blink=win(t,pos[j],pos[j]+1.09,.23)
      slant(xx,y+68,54,t,pos[j],pos[j]+.27,C,blink)
   }
   along(867,y,1031,y,E(t,3021.19,3024.31),W,4,1,18)
   text(t,'th',right-78,y,90,[3022.73,3023.83],C,.52)
   mark('dots',right+41,y+23,63,t,3026.13,3026.72)
 }
 if(t>3025.8){
   letters('the quick brown fox',right,382,67,C,t,3026.97,3029.04)
 }
 if(t>3029.29){
   const west=E(t,3029.97,3033.53)
   for(let j=0;j<2;j++){
      const x=j?right:471
      scope(west,()=>slip(x,661,.60,()=>Q.oracleRow(2013,1349,459,70),1349,459))
   }
 }
}
function draw(t){
 if(t>=2917.20&&t<2939.33)entry(t)
 if(t>=2932.81&&t<2995.55)phrase(t)
 if(t>=2937.43&&t<2995.49)pressed(t,500,345)
 if(t>=2938.36&&t<3008.41)binaryView(t)
 if(t>=3005.73)receiver(t)
}
module.exports={draw,receiver,binary,text,code}
