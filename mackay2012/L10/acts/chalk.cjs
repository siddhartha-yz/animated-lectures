'use strict'
// The same ink may occupy several chalk positions. Coordinates refer to the
// math axis, including for sums, tall fractions, subscripts and descenders.
const S = require('../../core/stage.cjs')
const {render} = require('../../core/base.cjs')
const H = require('../../core/hand.cjs')
const {letters} = require('../../core/letters.cjs')
const {c,E,mix,W,book,prep,write,line,arrow,scope}=S
const C='#5CE2F5', G='#56E59F', Y='#FFDB44', R='#FF6763', V='#C795FF'
const B='#61B6FF', T='#50E8CD', O='#FFAA5A', L='#BFABFF', P='#FF75B6'
const math=String.raw, geometry=new Map()
function key(k){return 'js10.'+k}
async function load(dict){
  for(const [k,source] of Object.entries(dict)){
    const [s,col=W]=Array.isArray(source)?source:[source]
    if(geometry.has(k)){
      const old=geometry.get(k)
      if(old.s!==s||old.col!==col)throw Error('Ambiguous key '+k)
      continue
    }
    await prep(key(k),s,col)
    const [,top,w,h]=render(s).match(/viewBox="(.*?)"/)[1].split(' ').map(Number)
    const {ox,oy}=book.get(key(k))
    geometry.set(k,{s,col,dx:ox,dy:oy+(top+h*.5+250)*.001,w:w*.001})
  }
}
function glyph(k){
  const m=geometry.get(k)
  if(!m)throw Error('Missing chalk '+k)
  return m
}
const dot=(k,x,y,s,t=1,a=-1,b=0,u=1)=>write(key(k),x,y,s,t,a,b,u)
function at(k,x,y,s,t=1,a=-1,b=0,u=1){
  const {dx,dy}=glyph(k)
  dot(k,x+s*dx,y+s*dy,s,t,a,b,u)
}
function list(src){return typeof src==='string'?src.split(' '):src}
function layout(x,y,s,src,gap=.14,align=.5){
  let cursor=0
  const out=list(src).map((entry,i)=>{
    const [k,a=-1,b=0,pad=gap,u=1]=Array.isArray(entry)?entry:[entry]
    const w=glyph(k).w*s
    if(i)cursor+=pad*s
    const p={k,l:cursor,r:cursor+w,x:cursor+w/2,y,w,s,a,b,u}
    cursor+=w
    return p
  })
  const dx=x-cursor*align
  return out.map(p=>({...p,x:p.x+dx,l:p.l+dx,r:p.r+dx}))
}
function slide(p,q,u){
  const x=mix(p.x,q.x,u),y=mix(p.y,q.y,u),s=mix(p.s,q.s,u),w=glyph(p.k).w*s
  return {...p,x,y,s,w,l:x-w/2,r:x+w/2}
}
function paint(t,array){
  for(const p of array)at(p.k,p.x,p.y,p.s,t,p.a,p.b,p.u)
  return array
}
function row(t,...args){return paint(t,layout(...args))}
function chalk(src,a,b){
  const arr=list(src),d=(b-a)/arr.length
  return arr.map((k,i)=>[k,a+d*i,a+d*(i+1)])
}
function rule(t,x,y,X,Y,a,b,col=W,w=4,u=1,size=0){
  const v=E(t,a,b)
  if(v<.001||u<.001)return
  const args=[x,y,mix(x,X,v),mix(y,Y,v),col,w,u*Math.min(1,v*9)]
  if(size)arrow(...args,size*Math.min(1,v*6));else line(...args)
}
function underline(t,x,y,length,a,b,col=Y,w=4,u=1){
  H.ink('M '+(x-length/2)+' '+y+' q '+(length*.45)+' 3.8 '+length+' -1.6',col,w,E(t,a,b),u)
}
function under(t,p,a,b,col=Y,dy=.65,u=1){
  underline(t,p.x,p.y+p.s*dy,p.w+p.s*.08,a,b,col,4,u)
}
function wrap(t,x,y,w,h,a,b,col=Y,u=1,size=4){
  const l=x-w/2,r=x+w/2,p=y-h/2,q=y+h/2
  H.ink(`M`+l+` `+p+` Q `+x+` `+(p-3)+` `+r+` `+p+` L `+(r+2)+` `+q+` Q `+x+` `+(q+4)+` `+(l-1)+` `+q+` Z`,col,size,E(t,a,b),u)
}
module.exports={...S,...H,letters,math,C,G,Y,R,V,B,T,O,L,P,load,dot,at,layout,paint,row,slide,rule,underline,under,wrap,chalk}
