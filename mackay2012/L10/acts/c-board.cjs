'use strict'
// L10 pp.24–29. The small textbook formula, chalk equations and later
// return to the product all refer to the same symbols and colour roles.
const {E,mix,scope,win,math,load,layout,at,row,paint,rule,line,ink,curve,tip,under,underline,hand,letters,box,disk,stroke,c,C,G,Y,W,O,L}=require('./chalk.cjs')
const M=require('./window.cjs')
async function init(){
 await M.init()
 await load({
  'cb.(':math`P(`,'cb.)':')','cb.|':math`\mid`,'cb.H':['H',L],'cb.h':['{,}H',L],
  'cb.set':[math`\{x\}`,C],'cb.nset':[math`\{x_n\}_{n=1}^N`,C],'cb.xn':['x_n',C],'cb.x':['x',C],
  'cb.λ':[math`\lambda`,Y],'cb.eq':'=','cb.times':math`\times`,'cb.d':math`\mathrm{d}x`,
  'cb.one':'1','cb.int':math`\displaystyle\int`,'cb.Z':['Z',Y],'cb.args':[math`(\lambda,a,b)`,Y],
  'cb.e':['e',G],'cb.-':['-',G],'cb.a':['a',Y],'cb.b':['b',Y],'cb./λ':[math`/\lambda`,Y],
  'cb.[':math`\big[`,'cb.]':math`\big]`,'cb.minus':'-',
  'cb.star':[math`\ast`,L],'cb.inside':[math`a<x_n<b`,C],
  'cb.prod':math`\prod`,'cb.N':['N',C],'cb.base':['n=1',C],
  'cb.sum':[math`\sum`,C],'cb.nb':[math`n=1`,C],'cb.mean':[math`\bar x`,C],
  'cb.xt':[math`\sum_{n=1}^N x_n`,C],
 })
}
function cond(t,x,y,s,kind,a,b,opt={}){
 const values={
  post:['cb.λ','cb.set','cb.h'],single:['cb.xn','cb.λ','cb.h'],
  like:['cb.set','cb.λ','cb.h'],evi:['cb.set','cb.H'],prior:['cb.λ','cb.H'],
  plot:['cb.x','cb.λ']
 }[kind]
 const keys=['cb.(',values[0],'cb.|',values[1],...(values[2]?[values[2]]:[]),'cb.)']
 // H never swallows the right parenthesis during a change of scale.
 const pads=[0,.018,.115,.12,.045,.03]
 if(opt.full)keys.forEach((k,i)=>{if(k==='cb.set')keys[i]='cb.nset'})
 const d=b-a, ends=opt.times||[a,a+d*.19,a+d*.44,a+d*.52,a+d*.8,b]
 if(values[2])ends.splice(-1,0,mix(ends[4],b,.74))
 const pieces=keys.map((k,i)=>[k,ends[i],ends[i+1],pads[i]])
 const p=row(t,x,y,s,pieces,0,opt.align??.5)
 return p
}
// Write the e, exponent sign, letter, then slash and lambda, with their
// independent timings. This is also used for the two boundary values.
function power(t,x,y,s,base,ends){
 const [a,b,d,e,f]=ends
 const size=s*.72
 const ps=layout(0,0,size,['cb.-','cb.'+base,'cb./λ'],.032,0)
 const tw=s*.59+ps.at(-1).r
 at('cb.e',x-tw/2+.265*s,y,s*1.15,t,a,b)
 return row(t,x+.295*s,y-.527*s,size,[['cb.-',b,d],['cb.'+base,d,e],['cb./λ',e,f]],.032)
}
function intro(t,q){
 const r=E(t,1598.79,1599.87)
 const settle=E(t,1533.68,1538.87)
 const align=1-E(t,1507.71,1511.34)
 const x=mix(mix(612+348*align,960,settle),493,r),y=mix(q+149*align,312,r),s=mix(82+9*align,59,r)
 const data=cond(t,x,y,s,'post',1501.7,1506.88)
 under(t,data[3],1511.47,1512.98,C,.77,1-E(t,1516.25,1518.2))
 if(t<1599)return
 at('cb.eq',783,y,64,t,1599.79,1600.29)
 rule(t,858,y,1657,y,1599.78,1600.46,W,3.5)
 cond(t,1071,y-94,55,'like',1599.61,1600.99)
 cond(t,1496,y-94,55,'prior',1600.15,1601.54)
 cond(t,1258,y+89,55,'evi',1600.6,1602.02)
}
function density(t,shift=0){
 const y=298-159*shift
 const s=mix(74,64,shift),x=mix(701,626,shift)
 cond(t,x,y,s,'single',1603.42,1611.27,{times:[1603.44,1604.55,1605.69,1606.37,1608.85,1611.37]})
 const eq=x+s*3.66
 at('cb.eq',eq,y,s,t,1612.46,1613.37)
 const m=eq+s*2.45
 power(t,m,y-s*.83,s*.94,'xn',[1613.43,1614.57,1615.12,1615.83,1617.04])
 rule(t,m-1.65*s,y,m+1.65*s,y,1617.67,1618.9,W,3.8)
 at('cb.Z',m,y+s*.88,s,t,1620.36,1621.94)
 const z=win(t,1657.4,1660.66,.57)
 underline(t,m,y+s*1.49,s*.91,1657.48,1658.56,Y,3.4,z)
 at('cb.star',m+2.65*s,y,s*.89,t,1653.38,1654.42,1-shift)
}
function integral(t){
 const y=525,s=65,x=725
 at('cb.Z',x-91,y,s*1.12,t,1621.94,1622.71)
 at('cb.eq',x,y,s,t,1622.6,1623.29)
 at('cb.int',x+109,y,s,t,1623.07,1624.15)
 power(t,x+283,y+13,s,'x',[1624.14,1624.9,1625.18,1625.71,1630.14])
 at('cb.d',x+451,y,s,t,1625.88,1626.82)
 at('cb.a',x+107,y+84,47,t,1626.84,1627.61)
 at('cb.b',x+166,y-78,47,t,1627.69,1628.19)
 const v=716
 at('cb.eq',x,v,s,t,1630.47,1631.18)
 at('cb.λ',x+91,v,s*1.09,t,1635.25,1636.43)
 at('cb.[',x+158,v,s*1.04,t,1636.38,1636.97)
 power(t,x+267,v+6,s,'a',[1636.89,1637.64,1637.94,1638.4,1639.6])
 at('cb.minus',x+389,v,s,t,1639.59,1640.09)
 power(t,x+514,v+6,s,'b',[1640.1,1640.65,1641.01,1641.46,1642.14])
 at('cb.]',x+623,v,s*1.04,t,1642.1,1642.72)
 at('cb.star',x+732,v,s*.9,t,1659.53,1660.54)
}
function first(t){
 if(t<1603)return
 const shift=E(t,1661.92,1665.4)
 scope(1-E(t,1698.78,1701.75),()=>density(t,shift))
 scope(1-E(t,1662.98,1666.38),()=>integral(t))
}
function zed(t,x,y,s,time,expand,n=0){
 const [a,b,d,e]=time
 const q=expand,dx=q*s*.84
 const center=x-(n?s*.14:0)
 at('cb.one',center,y-s*.87,s*.99,t,a,b)
 const w=s*(.56+q*1.13)
 rule(t,center-w,y,center+w,y,b,d,W,3.4)
 const z=center-dx
 at('cb.Z',z,y+s*.784,s*.987,t,d,e)
 at('cb.args',z+s*1.47,y+s*1.04,s*.554,t,1689.19,1691.59,expand)
 if(n>0)at('cb.N',center+s*1.53,y+s*.414,s*.567,t,2018.82,2019.64,n)
 return {z,l:center-w,r:center+w}
}
function prod(t,x,y,s){
 at('cb.prod',x,y,s,t,1672.82,1674.56)
 at('cb.base',x,y+s*1.27,s*.56,t,1674.44,1675.2)
 at('cb.N',x,y-s*1.27,s*.65,t,1675.19,1675.96)
}
function factor(t,x,y,s){
 const expand=E(t,1688.51,1689.87)
 const z=zed(t,x,y,s,[1676.68,1677.44,1678.02,1679.07],expand)
 const u=win(t,1694.7,1697.18,.4)
 underline(t,z.z+1.46*s,y+1.456*s,s*2.03,1694.76,1695.92,Y,3.5,u)
 const m=x+s*(1.06+expand*1.04)
 at('cb.e',m+.27*s,y,s*1.14,t,1680.99,1681.76)
 const v=m+1.7*s, size=.67*s
 at('cb.-',v-.82*s,y-s*.79,size,t,1681.83,1682.41)
 at('cb.xn',v+.11*s,y-s*1.27,size,t,1682.41,1683.21)
 rule(t,v-.47*s,y-.79*s,v+.72*s,y-.79*s,1683.33,1683.99,W,2.87)
 at('cb.λ',v+.121*s,y-.31*s,size,t,1684.02,1685.05)
 underline(t,v+.12*s,y+.153*s,.68*s,1696.54,1697.43,Y,3.4,win(t,1696.44,1698.47,.38))
 underline(t,v+.13*s,y-.91*s,.69*s,1693.31,1693.86,C,3.28,win(t,1693.21,1694.9,.31))
 return {m,v}
}
function brace(t,x,y,w,col){
 const x0=x-w/2,x1=x+w/2
 ink(`M`+x0+` `+y+` Q `+x0+` `+(y-17)+` `+(x0+w*.19)+` `+(y-17)+` C `+(x-w*.047)+` `+(y-17)+` `+(x-w*.028)+` `+(y-21)+` `+x+` `+(y-34)+` C `+(x+w*.028)+` `+(y-21)+` `+(x+w*.047)+` `+(y-17)+` `+(x1-w*.19)+` `+(y-17)+` Q `+x1+` `+(y-17)+` `+x1+` `+y,col,3.76,E(t,1699.86,1702.61))
}
// The denominator is written last. The upper baseline lifts to make room.
// On p.38 he reuses the same board at a reduced scale.
function posterior(t,compact=0){
 const zoom=1-compact*.28
 const q=E(t,1712.06,1714.05)
 const x0=960-compact*150
 c.save()
 c.translate(x0,compact*-39)
 c.scale(zoom,zoom);c.translate(-960,0)
 const y=477+q*49,top=477-q*102,s=65
 cond(t,465,y,s,'post',1665.22,1671.56,{times:[1665.19,1666.13,1667.33,1667.89,1669.33,1671.39]})
 at('cb.eq',726,y,s,t,1671.32,1672.05)
 prod(t,881,top,s*1.03)
 factor(t,1068,top,s)
 brace(t,1081,top-135,554,G)
 cond(t,1081,top-226,53,'like',1702.61,1707.28)
 at('cb.times',1432,top,s*.86,t,1708.26,1709.22)
 cond(t,1624,top,s*.94,'prior',1709.27,1712.94)
 rule(t,789,y,1805,y,1713.82,1715.31,W,3.54)
 const ps=cond(t,1297,y+99,s,'evi',1716.46,1720.59)
 underline(t,1297,y+159,ps.at(-1).r-ps[0].l,1721.38,1723.21,L,3.9,1-E(t,1726.49,1729.96))
 underline(t,1080,top+127,574,1728.71,1731.84,G,3.38,1-E(t,1739.3,1742.21))
 c.restore()
}
function draw(t){
 if(t<1703)first(t)
 if(t>=1664)scope(1-E(t,1744.67,1747.21),()=>posterior(t))
}
module.exports={init,cond,intro,density,power,posterior,zed,prod,factor,draw}
