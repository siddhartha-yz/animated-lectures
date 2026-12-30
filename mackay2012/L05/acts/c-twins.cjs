// The transmission through the wall contains only the integers.
// Each theatre's 27 locations correspond to the alphabet on the first board.
// The student question singles out the repeated fifth choice M at 1777 s.
const S=require('./ink.cjs'),U=require('./c-counts.cjs'),B=require('./b-board.cjs')
const {E,mix,scope,win,slant,along,mark,letters,writeBits,slip,local,W,C,Y,G,B:blue,R,V,O,disk,box,row,hand,brace,layout,paint,move,ink,line,c,ring}=S
const read=[1652.38,1653.91,1655.00,1655.96,1656.35,1656.77,1657.21,1658.13,1658.90,1659.67,1660.76,1661.58,1661.96,1662.26,1662.54]
const xAt=j=>112+53*j
const travel=j=>read[j]??1662.96+(j-15)*.229
function transmit(t){
 const up=E(t,1643.40,1647.20),q=E(t,1664.19,1668.89)
 const appear=E(t,1636.94,1638.93)
 const grow=E(t,1638.72,1642.16)
 const back=E(t,1672.88,1675.45)
 scope(appear,()=>slip(472+488*grow,440,.47+.53*grow,()=>{
  for(let j=0;j<33;j++){
    const x=xAt(j)
    const yy=183+91*up
    const ct=travel(j)
    const shift=E(t,ct-.08,ct+(j<=10?.80:.52))
    const collapse=E(t,1667.15+j*.13,1668.53+j*.13)
    const size=50
    const alpha=1-collapse
    const at=win(t,ct-.31,ct+(j<=2?1.2:.66),.43)
    U.guess(t,j,x,yy,size,-1,0,S.rgb(Y,W,at),alpha)
    U.number(t,j,x,yy-69,42,-1,0,alpha)
    const wrong=B.no[j]?.[0]||''
    if(j!==0&&wrong&&t<1644.56){
       for(let i=0;i<wrong.length;i++){
         const y=243+i*57
         B.letter(t,wrong[i],x,y,42,-1,0,C,1-E(t,1643.21,1644.56))
       }
    }
    if(up>0&&up<1)slant(x,yy-37,38,t,1643.80+j*.06,1644.08+j*.06,G,win(t,1643.62+j*.06,1646.71,.52))
    if(shift>0&&shift<1){
       const a=Math.sin(Math.PI*shift)
       const y=mix(yy+49,482,shift)
       along(x,y-42*shift,x,y,1,G,3.2,a)
    }
    const y=525+76*back
    U.number(t,j,x,y,46,ct,ct+(j<4?.78:.40),1)
    if(at>0)slant(x,y+42,49,t,ct,ct+.42,G,at)
  }
  const a=win(t,1645.63,1674.90,1.91)
  if(a>0)along(79,584,1841,584,E(t,1646.20,1648.78),G,3.65,a)
  const lift=E(t,1677.70,1680.03)
  mark('hQuestion',960,335,91,t,1677.88,1678.57,1-lift)
 }))
}
const left=481,right=1439
const symbols='ABCDEFGHIJKLMNOPQRSTUVWXYZ '
function seat(i){
 const ri=i<6?0:i<15?1:2, n=ri===0?6:ri===1?9:12
 const j=i-(ri===0?0:ri===1?6:15)
 const theta=(j/(n-1)-.5)*2.11
 const r=219+ri*109
 return [Math.sin(theta)*r,Math.cos(theta)*r*.704+ri*28]
}
function hall(t,X,focus=0,bold='',live=1){
 const a=1688.71
 const y=406
 scope(live,()=>{
   const sh=E(t,1689.06,1695.22),v=E(t,1713.64,1716.97)
   for(let r=0;r<3;r++){
     const rad=219+r*109
     const center=y+r*28
     const line=[]
     for(let j=0;j<=60;j++){
       const theta=(-1+j/30)*1.135
       line.push((j===0?'M':' L')+(X+rad*Math.sin(theta))+' '+(center+.704*rad*Math.cos(theta)))
     }
     ink(line.join(''),W,2.4,E(t,1681.45+r*.48,1683.31+r*.48),.89)
   }
   const u=1-E(t,1716.46,1718.83)
   mark('hYes',X,y-27,74,t,1684.93,1686.47,u)
   const twin=win(t,1687.54,1689.72,.58)
   if(twin)slant(X,y+21,76,t,1687.79,1688.44,Y,twin)
   for(let i=0;i<27;i++){
     const [x,yy]=seat(i)
     const at=1689.21+i*.115
     const p=E(t,at,at+.49),u=E(t,1713.20+i*.073,1713.53+i*.073)
     if(!p)continue
     const xx=X+x
     const ch=symbols[i]
     const h=ch===bold?focus:0
     const a=win(t,1693.18+i*.033,1695.33+i*.032,.57)
     const col=h>0?Y:S.rgb(C,G,a)
     disk(xx,y+yy,26*p,'#000000')
     if(u<1)ring(xx,y+yy,12+4.3*a,col,4,1-u,p)
     B.letter(t,ch,xx,y+yy,40+6*h,1713.04+i*.073,1713.40+i*.073,col,u)
     if(h>0)ring(xx,y+yy,31,G,3.8,h)
   }
 })
}
function wall(t,u=1){
 const q=E(t,1679.53,1681.91)
 const gate=win(t,1695.44,1701.63,1.13)
 const gap=298*gate
 const x=960
 // The opening travels with the chalk packet, exposing no letters.
 const grow=E(t,1681.46,1683.25)
 along(x,54,x,323-gap*.78,grow,W,4.5,u)
 along(x,323+gap*.28,x,827,grow,W,4.5,u)
}
function channel(t){
 const shrink=E(t,1680.21,1682.70)
 const rise=E(t,1679.33,1680.65)
 const through=E(t,1696.32,1700.39)
 const z=E(t,1700.39,1704.85)
 const focus=E(t,1710.24,1713.06)
 const expand=E(t,1718.09,1719.88)
 const pair=E(t,1733.33,1735.82)
 const world=mix(left,right,through)
 const center=mix(world,960,z)
 const previous=1-E(t,1679.34,1680.90)
 mark('hQuestion',960,335-240*rise,91,t,1677.88,1678.57,previous)
 const shiftX=-479*z
 if(t<1705){
   scope(1-z,()=>{
    slip(left+.49*shiftX,440,1-.60*z,()=>hall(t,left),left,440)
    if(t>1679.53)slip(960+shiftX,440,1,()=>wall(t))
   })
 }
 const send=1-E(t,1716.84,1718.28)
 const tick=win(t,1707.81,1712.28,1.38)
 const cue=[1719.90,1722.68,1724.26,1725.32,1729.35]
 const order='TASRM'
 const position=cue.reduce((m,a,j)=>a<=t?j:m,-1)
 const cur=position>=0?order[position]:''
 const now=position>=0?win(t,cue[position]-.07,cue[position]+1.03,.32):0
 if(t>=1681.41&&t<1736.56){
  const xx=right-479*z
  slip(xx,440+31*z,1+.10*z,()=>hall(t,right,now,cur,1-pair),right,440)
 }
 for(let j=0;j<33;j++){
   const row=Math.floor(j/11),col=j%11
   const X=mix(xAt(j),center+(col-5)*(58-7*focus),shrink)
   const Yp=mix(601,145+row*69+13*tick-32*focus,rise)
   if(j!==0){
     U.number(t,j,X,Yp,46,-1,0,send)
   }else{
     const x=mix(X,960,expand)
     const y=mix(Yp,134,expand)
     U.number(t,j,x,y,mix(46,92,expand),-1,0,1-E(t,1732.62,1733.56))
     slant(x,y+53*expand+29*(1-expand),61,t,1717.57,1718.26,G,1-E(t,1720.01,1721.01))
   }
 }
 if(t<=1717.02)return
 for(let j=0;j<5;j++){
    const a=cue[j],ch=order[j],positive=j===4
    if(t<a-.07)continue
    const [dx,dy]=seat(symbols.indexOf(ch))
    const p=E(t,a-.04,a+(j===0?.69:.48))
    const l=1-E(t,1732.93,1734.04)
    const x=mix(960+dx*1.10,960+(j-2)*148,p)
    const y=mix(471+(406+dy-440)*1.1,294,p)-29*p*(1-p)
    letters(ch,x,y,43+49*p,positive?G:C,t,a-.05,a+.33,l)
    if(!positive){
       const start=[1720.88,1723.30,1724.76,1725.85][j]
       along(x-41,351,x+41,351,E(t,start,start+.34),R,5.2,l)
    }else{
       const yes=E(t,1730.33,1731.29)
       ring(x,y,67,G,5,l,yes,-.70)
       const connect=E(t,1727.77,1729.00)
       if(connect>0)ink('M1026 134 Q1199 123 1255 218',G,4,connect,l)
    }
 }
}
const stops=[1732.96,1734.11,1736.14,1737.62,1738.17,1738.53,1738.84,1739.17,1739.93,1740.50,1741.43]
const at=j=>stops[j]??1742.06+(j-11)*.29
function headline(t){
 const lift=E(t,1733.13,1734.47)
 const clear=E(t,1747.81,1751.27)
 const emphasis=E(t,1749.01,1751.12)
 const off=E(t,1757.13,1762.24)
 scope(lift*(1-off),()=>{
  for(let j=0;j<33;j++){
   const x=xAt(j)
   const a=at(j)
   const y=267-38*clear
   const p=1733.13+j*.078
   if(j<1||t>=p)U.number(t,j,x,153,47,j===0?-1:p,j===0?0:p+.49,1-clear)
   const known=win(t,p+.23,a+.13,.18)
   if(known>0)slant(x,y+35,44,t,p+.24,p+.48,G,known)
   U.guess(t,j,x,y,50,a,a+.46,S.rgb(C,Y,emphasis))
   const prompt=win(t,a,a+1.43,.43)
   if(prompt>0)slant(x,y+45,46,t,a,a+.32,G,prompt)
   const pin=1738.94+j*.061
   U.number(t,j,x,544,47,pin,pin+.53,1-clear)
   U.guess(t,j,x,655-13*clear,50,pin+.71,pin+1.36,Y)
   if(clear>0){
     const q=E(t,1747.45+j*.11,1748.96+j*.11)
     along(x,306,x,466+105*clear,q,G,2.5,1-E(t,1753.87,1757.20))
   }else if(t>pin+1&&prompt>0)slant(x,699,46,t,a,a+.32,G,prompt)
  }
 })
}
const firstFive='TASRM'
function parallel(t){
 const emerge=E(t,1757.31,1761.05)
 const low=E(t,1769.03,1772.63)
 const answer=E(t,1776.41,1779.62)
 const again=E(t,1797.80,1801.55)
 const x=960
 const y=444
 const stagger=E(t,1813.87,1816.94)
 const first=E(t,1807.28,1810.83)
 const next=E(t,1819.83,1822.86)
 const together=E(t,1822.58,1825.47)
 const release=E(t,1835.98,1838.51)
 if(t<1757.30)return
 scope(emerge*(1-release),()=>{
  letters('identical twins',x,420-279*E(t,1762.08,1766.48),84,Y,t,1758.17,1761.34,1-E(t,1783.19,1786.26))
  const h=1-E(t,1797.62,1800.58)
  if(h>0){
    letters('deterministic',960,140,82,G,t,1785.57,1786.99,h)
    letters('universe',960,259,69,W,t,1787.01,1787.87,h)
  }
  letters('deterministic computers',960,140,76,G,t,1803.21,1805.38,1-E(t,1808.96,1811.41))
  const v=E(t,1805.65,1807.53)
  if(v>0){
    letters('adaptive probabilistic model',960+(-480*stagger),361-162*stagger,68-14*stagger,C,t,1806.55,1809.04)
    letters('computer program',960+(-480*stagger),549-222*stagger,68-14*stagger,W,t,1810.20,1811.27)
  }
  for(let k=0;k<2;k++){
    const x=k?right:left
    const y=461+85*low
    const p=win(t,1765.12,1779.47,2.94)
    const h=win(t,1776.19,1806.38,1.45)
    if(t<1779.46){
      scope(p,()=>{
       letters('context-dependent',x,y-71,63,C,t,1771.41,1772.73,1-answer)
       letters('adaptive',x,y+27,63,G,t,1772.76,1773.54,1-answer)
       letters('probabilistic model',x,y+128,63,W,t,1773.65,1774.83,1-answer)
       letters('software',x,y+235,58,Y,t,1775.10,1775.87,1-answer)
       const ruler=1-E(t,1770.53,1772.02)
       const q=E(t,1765.86+k*.79,1767.06+k*.79)
       U.number(t,0,x,y+21-104*low,82,1765.89+k*.79,1766.72+k*.79,ruler)
       if(q>0)slant(x,y+76-104*low,61,t,1766.28+k*.79,1766.73+k*.79,G,ruler)
      })
    }
    if(h>0){
      const q=E(t,1783.78,1786.41)
      const offset=173*again
      const base=510-offset
      scope(h,()=>{
        for(let j=0;j<5;j++){
          const x1=x+(j-2)*128
          const m=j===4
          const a=1778.55+j*.54
          const o=E(t,1784.18,1785.85)
          const yes=E(t,1790.21,1791.31)
          const show=m?1-o+yes:1
          const shade=m?S.rgb(Y,G,yes):C
          letters(firstFive[j],x1,base,86,shade,t,a,a+.54,show)
          if(m)mark('Q',x1,base,86,t,1785.86,1786.38,1-E(t,1789.86,1790.25))
          if(m)U.number(t,0,x1,base-103,62,1781.53,1782.21)
          if(m)slant(x1,base+64,69,t,1790.22,1791.06,G)
          else along(x1-27,base+59,x1+27,base+59,E(t,a+.29,a+.69),R,4.5)
        }
      })
    }
    if(t>1814.33){
      const q=k?next:stagger
      const shown=k?next:E(t,1817.00,1817.24)
      if(shown<=0)continue
      scope(shown,()=>{
        if(k)letters('computer program',x,326,54,W,t,k?1819.83:0,k?1822.43:1)
        if(k)letters('adaptive probabilistic model',x,198,54,C,t,k?1819.02:1816.94,k?1821.32:1817.81)
        const a=1824.12
        for(let j=0;j<5;j++){
          const sx=x+(j-2)*128
          const v=E(t,a+j*.39,a+j*.39+.57)
          const hot=j===4
          letters(firstFive[j],sx,525,86,hot?G:C,t,a+j*.39,a+j*.39+.57)
          if(hot)slant(sx,599,80,t,1826.71,1827.27,G)
          else along(sx-31,590,sx+31,590,E(t,a+j*.39+.36,a+j*.39+.68),R,4.6)
        }
        U.number(t,0,x,721,71,1827.35,1828.38)
      })
    }
  }
  if(t>1767&&t<1773){
     along(607,452,1301,452,E(t,1767.27,1768.74),G,4,1-E(t,1769.80,1771.73),17)
  }
 })
}
function wipe(t){
 const a=E(t,1833.94,1838.40)
 const rise=E(t,1837.51,1840.09)
 const down=E(t,1865.98,1869.26)
 letters('arithmetic coding',960,428-265*rise,89-17*rise,C,t,1836.39,1838.41,1-down)
 if(t<1837.48||t>1863.64)return
 const ys=[365,540,715]
 const gap=101
 const start=[1841.05,1846.19,1855.39]
 for(let j=0;j<33;j++){
   const r=Math.floor(j/11)
   const q=j%11
   const x=960+(q-5)*gap
   const y=ys[r]
   const s=start[r]+q*(r===2?.56:.39)
   const k=rise*(1-E(t,s,s+1.33))
   if(k<.001)continue
   const at=1839.67+j*.041
   U.number(t,j,x,y-81,47,at,at+.56,k)
   U.guess(t,j,x,y,62,at+.11,at+.73,Y,k)
 }
}
function draw(t){
 if(t<1679.33)transmit(t)
 if(t>=1679.33&&t<1736.56)channel(t)
 if(t>=1733.13&&t<1761.90)headline(t)
 if(t>=1757.30&&t<1838.51)parallel(t)
 if(t>=1833.94)wipe(t)
}
module.exports={draw}
