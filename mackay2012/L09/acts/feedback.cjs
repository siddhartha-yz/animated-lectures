// Lecture 9. Timing from the source, especially the two examples at 512–609.
// The fourth and eighth *uses* are erased. After the first retransmission,
// outgoing use no. 8 corresponds to source position 7, not position 8.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,writeBits}=S
const {chain}=require('./erasure.cjs')
const data={bitE:['?',R],rYes:['R',C],bitOk:['\\checkmark',G]}
function pipeline(t){
 const m=E(t,507.06,511.99),f=E(t,553.25,557.73),j=E(t,685.87,688.39)
 const hi=[win(t,448.41,451.71),win(t,446.23,448.81),win(t,451.78,456.29)]
 scope(E(t,440.04,441.22)*(1-j),()=>{
    chain(t,960,423-149*m,.95-.20*m,{strong:hi,flabel:483.91,notesAlpha:1-f})
    // The teacher adds the word "Achievable" after writing the equality.
    scope(1-m,()=>{
      const a=E(t,474.01,476.59)
      letters('Achievable',531+185*a,745,63,W,t,474.34,477.28)
      letters('Rate',763+185*a,745,63,W,t,465.84,467.46)
      row(t,1024+181*a,746,72,[['eq',467.48,468.07],['ok',468.09,470.36]],.18)
      slant(1064+181*a,805,216,t,471.36,472.54,G,1-E(t,475.82,477.65))
    })
    if(t>499.25){
     const u=E(t,501.13,504.61)
     const k=win(t,500.20,507.51)
     along(1205,421,1205,202,E(t,500.42,501.22),R,9,k)
     along(1205,202,467,202,u,R,9,k)
     along(467,202,467,341,E(t,504.62,505.67),R,9,k,18)
    }
 })
 if(t>511.87&&t<559.44){
   scope(1-E(t,555.48,559.16),()=>{
    const scale=82,gap=1.05
    const x=960,y=557
    const a=[512.16,512.52,512.87,513.25,513.70,514.12,514.55,514.92]
    const b=[521.23,521.78,522.17,522.69,523.75,524.43,524.89,525.34]
    const top=writeBits(t,'10010111',x,y,scale,a,.31,gap)
    const bot=writeBits(t,'100E011E',x,y+166,scale,b,.37,gap)
    const alpha=win(t,536.26,555.38)
    for(let i of [3,7]){
      const p=top[i],q=bot[i]
      const start=544.83+(i===7?1.05:0)
      const v=win(t,518.94+(i===7?5.57:3.52),528.44)
      along(p.x,p.y+43,q.x,q.y-46,E(t,b[i]-.42,b[i]+.12),R,3.2,v,14)
      slant(q.x,781,65,t,start,start+.53,R,1,5)
      slant(p.x,504,63,t,546.66+(i===7?.87:0),547.19+(i===7?.87:0),Y,alpha,4)
    }
    // His curved chalk arrow beside the far-right erasure.
    const d=[top[7].x+54,y]
    ink('M '+d[0]+' '+d[1]+' c 120 0 122 168 12 163',R,4.4,E(t,554.03,554.92))
    ink('M '+(d[0]+38)+' '+(y+142)+' l -27 21 29 16',R,4.4,E(t,554.81,555.23))
   })
 }
 if(t>559.16&&t<691.83)scope(1-E(t,685.59,688.11),()=>retransmit(t))
 if(t>=614.87&&t<=750)rate(t)
}
function retransmit(t){
 const x0=663,step=101,y=458,gap=155,bits='10010111'
 const from=[559.86,560.16,560.48,560.83,561.16,561.45,561.80,562.06]
 const send=[586.55,587.29,587.87,588.40,589.32,591.70,592.14,597.49,603.73]
 const origins=[0,1,2,3,3,4,5,6,6]
 const success=win(t,645.64,652.58)
 const fail=Math.max(win(t,652.65,660.90),win(t,674.49,684.97))
 letters('source',493,y-1,55,W,t,567.76,570.89)
 letters('transmit',473,y+gap,55,W,t,572.21,575.77)
 for(let i=0;i<bits.length;i++){
   let p=0
   for(let j=0;j<origins.length;j++){
     if(i===origins[j])p=Math.max(p,win(t,send[j]-.29,send[j]+.69,.26))
   }
   const x=x0+i*step+(i>=4?step*E(t,589.25,590.40):0)+(i===7?step*E(t,602.94,604.41):0)
   mark('bit'+bits[i],x,y,77+15*p,t,from[i],from[i]+.33)
   if(p>0)slant(x,y-50,54,t,-1,0,W,p)
 }
 for(let j=0;j<origins.length;j++){
   const x=x0+j*step,src=origins[j]
   const lost=(j===3||j===7),retried=(j===4||j===8)
   const level=lost?fail:success
   const a=send[j]
   if(lost){
     const first=j===3
     mark('bitQ',x,y+gap*.5,55+15*level,t,first?579.36:600.59,first?580.47:601.53)
     slant(x,y+gap+59,63,t,first?652.94:653.51,first?653.37:653.98,R,level)
   }
   if(!lost){
     slant(x,y+gap+52,61,t,646.44+.36*j,646.84+.36*j,G,success,5)
   }
   if(retried){
    const u=E(t,a-.28,a+.34)
    const px=x-step
    ink('M '+(px+27)+' '+(y+gap*.5)+' Q '+x+' '+(y+46)+' '+x+' '+(y+gap-42),R,4.2,u)
    ink('M '+(x-11)+' '+(y+gap-56)+' l 11 15 10 -15',R,4.4,E(t,a+.18,a+.38))
   }
   if(j===7)slant(x,y+gap+56,75,t,595.16,595.83,Y,win(t,595.12,598.45))
   mark('bit'+bits[src],x,y+gap,77+10*level,t,a,a+.36)
 }
}
function rate(t){
 const shift=E(t,688.13,692.10)
 const x=960+654*E(t,742.77,745.08),y=785-599*shift+33*E(t,743.39,745.26)
 const u=E(t,663.06,665.49)
 const a=1-E(t,745.45,746.81)
 scope(a,()=>{
    letters('Rate',x-151,y,60,W,t,615.29,616.67)
    mark('eq',x-25,y,68,t,616.61,617.41)
    mark('Q',x+69,y,71,t,617.44,618.36,1-u)
    mark('ok',x+131,y,74,t,665.43,667.96)
    slant(x+132,y+57,202,t,735.01,736.54,G)
 })
}
function hatching(t){
 const u=E(t,738.93,744.64)
 const y=427-73*u,x=216,w=1496
 const part=[0,.195,.308,.401,.447,.521,.563,.735,.778,.836,.878,1]
 const start=[699.52,700.10,700.70,701.35,702.06,702.60]
 const erased=[.225,.274,.424,.542,.756,.857]
 const edge=[705.93,706.35,706.74,707.06,707.46,708.07,708.59,708.89,709.55,709.88]
 const shade=[710.44,711.94,712.68,713.38,714.69,715.47]
 scope(1-E(t,743.97,745.26),()=>{
    along(x,y-128,x,y+36,E(t,693.53,694.12),W,4.5)
    along(x-44,y,x+w+50,y,E(t,693.86,695.03),W,4.5,1,18)
    letters('time',x+w-4,y-108,45,W,t,694.03,694.77,1-E(t,742.24,743.71))
    // No numerical time ticks. These are the same runs of symbols and erasures
    // as on the board, with a pair of adjacent erasures followed by four singles.
    for(let i=0;i<11;i++){
      const l=x+part[i]*w,r=x+part[i+1]*w
      along(l+10,y-53,r-10,y-53,E(t,694.82+i*.17,695.14+i*.17),C,6)
      if(i>0)along(l,y-13,l,y+192,E(t,edge[i-1],edge[i-1]+.25),W,3)
      if(i%2===1)continue
      const a=shade[i/2],n=Math.max(2,Math.floor((r-l-12)/21))
      const hi=win(t,718.64+i*.22,721.89+i*.21,.39)
      const progress=E(t,a,a+(i===0?.91:.56))
      if(progress){
        const pad=13,span=r-l-2*pad
        for(let j=0;j<n;j++){
          const x1=l+pad+(j+.05)*span/n,x2=l+pad+(j+.92)*span/n
          const v=S.clamp(progress*n-j)
          along(x1,y+149,x2,y+70,v,G,5.4+2*hi)
        }
        along(l+10,y+171,r-10,y+171,E(t,726.23+i*.2,726.88+i*.24),G,4.3,win(t,725.89,732.23))
      }
    }
    for(let i=0;i<6;i++){
      let v=win(t,722.64,726.21)*(i<2)
      mark('bitQ',x+w*erased[i],y+94,65+20*v,t,start[i],start[i]+.40)
    }
    letters('bits per use of the channel',960,732,53,W,t,739.31,742.44)
 })
}
module.exports={pipeline,hatching,data}
// "Pah!" is MacKay's delivery of his own imagined line (PDF 16). Letter the
// sound in one live stroke rather than animating a portrait of Shannon.
function pah(x,y,s,t,start){
  local(x,y,s,()=>{
   c.translate(-138,-41)
   ink('M 23 1 Q 10 50 9 89 M 9 12 C 100 -26 119 54 14 48',Y,6.6,E(t,start,start+.27))
   S.hand('ah',142,41,1.10,t,start+.18,start+.45,Y,6.1)
   ink('M 237 3 L 226 61 M 224 78 L 223 82',Y,7.1,E(t,start+.41,start+.58))
  },-.07)
}
function end(t){
 if(t<759.46){
  const enter=E(t,744.96,746.13)
  // Two copies of his original diagram, differing only by the red link.
  scope(enter*(1-E(t,756.49,758.43)),()=>{
   for(let i=0;i<2;i++){
     const y=219+445*i
     chain(t,717,y,.716,{feedback:i,notesAlpha:1-E(t,755.84,757.49)})
     const a=i?746.08:747.71
     const q=row(t,1602,y,72,[[i?'rate':'cap',a,a+.51],['eq',a+.38,a+.68],['ok',a+.63,a+1.35]],.17)
     slant(q[2].x,q[2].y+63,q[2].w+19,t,749.01+i*.59,749.62+i*.67,G)
   }
   slant(624,492,238,t,750.19,751.51,R,win(t,749.39,752.89))
  })
 }
 const replace=E(t,771.17,772.94)
 if(t<774.18)scope(1-E(t,770.37,771.83),()=>{
    letters('Claude Shannon',960,385-120*E(t,759.8,761.89)-90*replace,87,W,t,756.79,758.55)
    letters('Feedback?',960,514,77,R,t,762.82,765.51)
    pah(960,693,1.11,t,768.86)
 })
 if(t>=770.08&&t<790.17){
   scope(1-E(t,787.89,790.09),()=>{
     letters('Just use a random code!',960,338,79,Y,t,771.08,772.72,1-E(t,787.20,788.72))
     scope(replace,()=>{
      chain(t,960,580,.91,{strong:[win(t,773.11,775.56),0,win(t,775.43,777.19)],feedback:0})
     })
   })
 }
 if(t>=787.39)closing(t)
}
function closing(t){
 const u=E(t,803.83,805.02),v=E(t,823.90,826.43),z=E(t,828.88,830.62)
 const alpha=1-z
 scope(alpha,()=>{
   scope(1-E(t,803.43,805.03),()=>{
     letters('Fountain codes',960,237,84,C,t,788.76,791.15)
     letters('Chapter 50',960,655,57,W,t,796.80,799.26,1-E(t,803.37,804.64))
     const q=layout(960,444,83,[['rate',791.50,792.66],['approx',793.14,793.79],['cap',793.89,794.57],['eq',794.67,795.02],['ok',795.01,795.86]],.21)
     scope(1-E(t,803.01,804.14),()=>paint(t,q))
     slant(q[0].x,508,70,t,796.17,796.74,Y,win(t,795.32,798.39))
   })
   scope(u,()=>{
     const f=t<819.09?1-E(t,817.46,818.82):E(t,820.03,821.46)
     chain(t,960,423,.95,{feedback:f*(1-v)*E(t,804.67,805.83),notesAlpha:1})
     const m=win(t,805.63,817.01)
     scope(Math.max(m,win(t,821.11,825.75)),()=>{
       S.hand('errors',1421,153,.77,t,805.84,807.65,R)
       mark('bitQ',1574,157,69,t,807.55,808.08)
       ink('M 1348 193 Q 1322 251 1236 258 m 22 -14 l -25 14 28 11',R,4,E(t,807.03,808.57))
     })
     scope(win(t,817.73,820.67,.43),()=>pah(960,742,1.03,t,817.91))
     if(t>827.35)pah(960,742,1.03,t,827.67)
   })
 })
}
module.exports.end=end
module.exports.closing=closing
