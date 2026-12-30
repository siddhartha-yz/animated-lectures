// Exact sampling for the Ising model. Two sides of a square lattice
// in place of another title page. The introductory snapshots are
// selected from the subsequent run of MacKay's 32 × 32 applet.
const S=require('./ink.cjs'),H=require('./h-squares.cjs'),Ice=require('./g-ice.cjs')
const {c,C,Y,G,R,W,K,V,E,mix,clamp,scope,letters,label,mark,win,along,stroke,slant,ring,disk,rgb,hand,ink,line,box,slip}=S
function pair(x,y,t,p,up,showMark=true){
 const color=up?H.blue:H.white
 const d=92*p
 if(d<1)return
 box(x-d/2,y-d/2,d,d,color)
 along(x,y+(up?1:-1)*26,x,y+(up?-1:1)*26,p,up?W:K,5.34,1,16)
 if(showMark)mark(up?'sUp':'sDown',x,y+116,51,t,5704.91,5706.08,p)
}
function early(t){
 const u=E(t,5696.55,5699.04)
 if(t<5702.43)scope(1-E(t,5699.29,5702.42),()=>{
   c.beginPath();c.rect(64,7,1792,871);c.clip()
   slip(960-496*E(t,5698.12,5701.02),440+475*u,1+1.06*u,()=>Ice.ending(5696.10))
 })
 if(t<5699.51)return
 const close=E(t,5758.97,5761.58),words=1-E(t,5757.06,5759.16)
 scope(1-close,()=>{
   const X=1408
   const glow=E(t,5701.35,5704.20)
   const v=E(t,5707.86,5710.18)
   const pause=E(t,5726.68,5729.38)
   const slide=E(t,5715.31,5718.74)*(1-pause)
   const s0=687-59*slide
   const q=E(t,5717.12,5719.37)
   const L=H.get(5828.69),A=H.initial,B=H.get(5857.17)
   if(pause>0)H.grid(608-70*slide-114*close,440,s0,L,H.get(5914.54),pause,glow)
   else H.grid(608-70*slide-114*close,440,s0,A,L,q,glow)
   const d=1-E(t,5714.04,5716.18)
   letters('Ising model',X,270-101*v,78,C,t,5700.62,5702.26,d)
   scope(1-v,()=>{
     pair(X-101,479,t,E(t,5702.88,5704.46),true)
     pair(X+101,479,t,E(t,5703.35,5704.92),false)
   })
   H.numeral(t,d*v+E(t,5748.53,5751.41)*words)
   if(slide>0){
      const stage=E(t,5721.86,5725.87)
      const s=628*slide
      H.grid(1379,440,s,A,B,stage,E(t,5715.55,5718.26))
      along(884,440,1034,440,E(t,5717.00,5718.59),Y,4.85,slide*(1-E(t,5726.67,5727.42)),18)
   }
   if(t<5727.53)return
   const shift=E(t,5746.04,5750.91)
   const height=392+shift*165
   const ask=1-E(t,5752.34,5753.72)
   letters('How long?',X,height,76,W,t,5730.15,5732.22,ask)
   const sag=win(t,5736.36,5741.66,.89)
   if(sag>0){
     const path='M'+Array.from({length:100},(_,j)=>{
       const d=j/99,dy=28*Math.sin(Math.PI*d)*Math.sin(6*Math.PI*d)
       return [X-184+368*d,height+81+sag*dy].join(' ')
     }).join(' L')
     ink(path,Y,4.83,E(t,5736.36,5737.51),sag)
   }
   letters('critical slowing down',X,612,58,Y,t,5741.27,5744.26,1-shift)
   letters('exact sampling',X,height,63,G,t,5754.19,5755.73,words)
 })
}
function disk3(x,y,z,r,d,top,front,side,edge){
 // Orthographic circular ends and the front half of a cylindrical side.
 const ry=.295*r,cy=y-z
 c.beginPath()
 c.moveTo(x-r,cy)
 c.lineTo(x-r,cy+d)
 c.ellipse(x,cy+d,r,ry,0,Math.PI,0,true)
 c.lineTo(x+r,cy)
 c.ellipse(x,cy,r,ry,0,0,Math.PI)
 c.closePath()
 c.fillStyle=front;c.fill()
 c.beginPath()
 c.ellipse(x,cy+d,r,ry,0,Math.PI*.28,0,true)
 c.lineTo(x+r,cy)
 c.ellipse(x,cy,r,ry,0,0,Math.PI*.28)
 c.closePath()
 c.fillStyle=side;c.fill()
 c.beginPath();c.ellipse(x,cy,r,ry,0,0,2*Math.PI)
 c.fillStyle=top;c.fill()
 stroke(edge,2.4)
}
function experiment(t,cx,y,number){
 const open=E(t,number?5770.51:5759.18,number?5772.72:5761.77)
 if(!open)return
 const off=E(t,5767.28,5769.49)
 const lift=E(t,number?5774.38:5765.50,number?5775.96:5767.01)
 const step=E(t,number?5773.55:5764.23,number?5774.59:5765.54)
 const fluid=number?G:C
 scope(open,()=>{
   slip(cx,y,open*.2+.8,()=>{
     const x=960
     const y0=582
     // No invented temperatures or measurements. Just the round object
     // he says he saw float, then the same motion with the other liquid.
     disk3(x,y0,-31,238,72,'#192741','#314669','#1D345B','#80A5CB')
     if(step>0){
       const r=224*Math.sqrt(step),y1=y0+28
       disk3(x,y1,14*step,r,9,number?'#16BB98':'#229BDB',fluid,fluid,fluid)
     }
     disk3(x,y0,19,155,42,'#B0C2D4','#647C99','#384F76',W)
     const a=lift*204
     disk3(x,y0,39+a,63,20,'#FFDF54','#F9A036','#BA551C','#FFE4A6')
     letters(number?'liquid nitrogen':'liquid helium',x,782,55,fluid,t,number?5773.46:5764.04,number?5774.91:5765.50)
   })
 })
}
function superconductivity(t){
 const later=E(t,5767.24,5770.08)
 const end=E(t,5778.11,5781.35)
 scope(1-end,()=>{
   const x0=960-403*later+335*(1-E(t,5760.58,5762.63))
   const x1=1363+140*end
   scope(1-E(t,5778.0,5779.66),()=>experiment(t,x0,440,0))
   experiment(t,x1,440,1)
   letters('superconductivity',x0,178,64,C,t,5759.34,5761.61,(1-later)*(1-E(t,5778,5779.66)))
   letters('two years later',x1,161,51,W,t,5767.78,5769.75,1-E(t,5770.33,5771.61))
   const d=E(t,5768.27,5770.13)
   along(x0+292,458,1072,458,d,Y,4.86,d*(1-E(t,5778.03,5779.8)),19)
   letters('high-temperature',x1,158,53,G,t,5772.18,5773.25)
   letters('superconductors',x1,224,54,G,t,5773.25,5774.14)
 })
}
function intro(t){
 const s=H.initial
 const enter=E(t,5779.09,5781.46)
 const x=665,y=439
 const d=E(t,5797.44,5800.07)
 const pre=E(t,5786.77,5789.90)
 const phase=E(t,5797.42,5801.87)
 const z=E(t,5816.65,5819.09)*(1-E(t,5819.34,5820.33))
 const pair=E(t,5801.31,5804.83)*(1-E(t,5815.69,5818.37))
 const right=1408+pair*13
 const w=660+86*phase
 if(enter>.001)scope(enter,()=>{
   if(d<1)scope(1-d,()=>require('./h-square-source.cjs').paint(x,y,w*(.72+.28*enter)))
   if(d>0)H.grid(x,y,w,s,s,0,E(t,5797.62,5800.09))
   letters('Ising model',right,333-96*phase,71,C,t,5781.74,5783.06,1-E(t,5800.09,5802.57))
   letters('perfect sample',right,490,66,G,t,5791.41,5793.09,1-d)
   mark('sTc',right,655,77,t,5793.63,5795.55,1-d)
   if(z>0)H.grid(x,y,w,s,H.get(5856.34),z)
 })
 if(t<5800.16)return
 const step=746/32,u=x+step*.5,v=y+step*1.5
 const p=E(t,5800.50,5803.77)*(1-E(t,5816.76,5818.84))
 if(p>.001)scope(p,()=>{
    const from=2.5*step
    outline(u,v,from,Y,5.38)
    const r=2.5*102
    const y0=441,q=E(t,5801.06,5803.91)
    const cx=mix(u,1415,q),cy=mix(v,y0,q)
    const sc=mix(step,102,q)
    const neigh=win(t,5805.12,5813.24,1.17)
    const up=E(t,5804.22,5805.11)
    box(cx-2.5*sc,cy-2.5*sc,5*sc,5*sc,'#080B13')
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
      const w0=s[(17+j)*32+(16+i)],x0=cx+sc*i,y1=cy+sc*j
      const col=w0?H.blue:H.white
      const a=E(t,(w0?5803.04:5804.04)+.07*(2+j),(w0?5804.15:5805.04)+.07*(2+j))
      const e=E(t,5813.29,5815.54)
      const fade=(i===0&&j===0)||Math.abs(i)+Math.abs(j)===1
      box(x0-sc*.47,y1-sc*.47,sc*.94,sc*.94,col)
      const len=sc*.269,dir=w0?1:-1
      along(x0,y1+dir*len,x0,y1-dir*len,a,w0?W:K,4.38,1,14.5)
      if(fade&&neigh>0){
         const alpha=i===0&&j===0?E(t,5804.84,5805.31):E(t,5805.27+.26*(2+i+j),5806.31+.26*(2+i+j))
         scope(neigh*alpha,()=>outline(x0,y1,sc*.44,Y,5.96))
      }
    }
    outline(cx,cy,sc*2.5,Y,4.7)
 })
 if(t>5811.46){
    const slide=E(t,5818.86,5820.24)
    H.bar(1760-579*slide,417+2*slide,594+4*slide,326-88*z,t,5811.62,E(t,5811.51,5812.91))
 }
}
function outline(x,y,r,col,w){
 c.beginPath();c.rect(x-r,y-r,2*r,2*r);stroke(col,w)
}
function scene(t){
 if(t<5761.61)early(t)
 if(t>=5758.05&&t<5781.39)superconductivity(t)
 if(t>=5779.01&&t<5820.24)intro(t)
 if(t>=5820.24)H.sampling(t)
}
module.exports={scene}
