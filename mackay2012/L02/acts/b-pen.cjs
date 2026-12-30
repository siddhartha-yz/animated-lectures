'use strict'
// Geometry and LM12 strokes shared with a. Keep the TeX namespace private.
const stage=require('./a-pen.cjs')
const {c,W,E,scope,ink,smooth,line,gold:Y,red:R,green:G,aqua:A,lav:L,sky:B,teal:T,copper:O}=stage
// Atom placement on a common TeX math axis. Geometry follows the layout in L01.
const {render}=require('../../core/base.cjs')
const key=k=>'m2b_'+k,geom={}
async function load(list){
 for(let [k,v] of Object.entries(list)){
  const [s,col=W]=typeof v==='string'?[v]:v
  if(geom[k]){
    if(geom[k].s!==s||geom[k].col!==col)throw Error('conflicting glyph '+k)
    continue
  }
  await stage.prep(key(k),s,col)
  const [,y,w,h]=render(s).match(/viewBox="(.*?)"/)[1].split(' ').map(Number)
  const {ox,oy}=stage.book.get(key(k))
  geom[k]={s,col,w:w/1000,dx:ox,dy:(y+h/2+250)/1000+oy}
 }
}
function mark(k,x,y,size,t=1,a=-1,b=0,u=1){stage.write(key(k),x,y,size,t,a,b,u)}
function row(t,x,y,size,arr,gap=.12,align=.5){
 let w=0,slots=[]
 for(let m of arr){
  if(typeof m==='string')m=[m]
  const [k,a=-1,b=0,u=1,space=gap]=m,width=geom[k].w*size
  if(slots.length)w+=space*size
  slots.push({k,a,b,u,x:w+width/2});w+=width
 }
 for(let slot of slots){
  const {k,a,b,u}=slot,g=geom[k]
  slot.x+=x-align*w
  mark(k,slot.x+size*g.dx,y+size*g.dy,size,t,a,b,u)
 }
 return slots
}

function swipe(x,y,w,col,p=1,o=1,d=4){
 ink('M'+(x-w/2)+' '+y+' q'+w*.52+' -5 '+w+' 0',col,d,p,o)
}
// Math rows can be aligned at the equals sign without losing the Write stroke on each symbol.
function under(t,x,y,s,arr,gap=.12){
 const i=arr.findIndex(k=>(Array.isArray(k)?k[0]:k)==='eq')
 return [
   ...row(t,x-s*(geom.eq.w*.5+gap),y,s,arr.slice(0,i),gap,1),
   ...row(t,x-s*geom.eq.w*.5,y,s,arr.slice(i),gap,0)
 ]
}
async function init(){
 await load({
  x:['x',A],y:['y',L],X:'X',Y:'Y',a:['a_i',Y],eq:'=',comma:',',plus:'+',times:'\\times',
  h:['h',B],H:['H',B],p:['p',G],pi:['p_i',G],P:['P',G],log:'\\log_2',l:'(',r:')',approx:'\\approx',point:['\\cdot',Y],
  p9:['0.9',G],p1:['0.1',G],p5:['\\frac{1}{2}',G],one:'1',nh:['1',B],np:['1',G],nt:['0',Y],ny:['1',Y],
  z:['0',B],high:['3.3',B],low:['0.15',B],sum:'\\sum_x',px:['P(x)',G],py:['P(y)',G],
  n0:['0',T],n1:['1',T],n2:['2',T],n3:['3',T],n4:['4',T],n5:['5',T],n6:['6',T],
  n7:['7',T],n8:['8',T],n9:['9',T],n10:['10',T],n11:['11',T],n12:['12',T],n13:['13',T],
  v0:['0',Y],v1:['1',Y],v2:['2',Y],v3:['3',Y],v20:['20',Y],
 })
}
function frac(t,x,y,s,w,den,a,b,o=1){
 scope(o,()=>{
 const d=b-a
 mark('one',x,y-.72*s,s*.95,t,a,a+.19*d)
 const k=smooth(t,a+.19*d,a+.35*d)
 if(k>0)line(x-w*s/2,y,x-w*s/2+w*k*s,y,W,s*.052)
 const n=den.length
 row(t,x,y+.75*s,s*.91,den.map((g,i)=>[g,a+d*(.35+.65*i/n),a+d*(.35+.65*(i+1)/n)]),.065)
 })
}
function hp(t,x,y,s,which='p',o=1){
 scope(o,()=>row(t,x,y,s,['h','l',which,'r'],.046))
}
module.exports={...stage,A,Y,L,R,G,B,T,O,hp,under,swipe,frac,geom,load,mark,row,init}
