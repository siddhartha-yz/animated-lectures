'use strict'
const S=require('../../core/stage.cjs')
const {c,E,write,tex,label,book,scope,prep,mix,stroke,arrow,textFont}=S
const H=require('../../core/hand.cjs')
const {ink}=H
const A='#57D8F5',G='#45E697',R='#FF5A62',Y='#FFDC48',L='#BF8CFF',B='#61B5FF',T='#59DDD2',N='#182A44'
async function ready(table){
 for(const [k,v] of Object.entries(table)){
  if(!book.has('b-'+k))await prep('b-'+k,...(Array.isArray(v)?v:[v,S.W]))
 }
}
const wr=(k,x,y,s,t=1,a=-2,b=-1,o=1)=>write('b-'+k,x,y,s,t,a,b,o)
const put=(k,x,y,s,o=1)=>tex('b-'+k,x,y,s,o)
const width=(k,s)=>book.get('b-'+k).w*s
function local(x,y,s,fn){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
function say(str,x,y,s,col,t,a,b,o=1){
 if(t<=a||o<.001)return
 if(t>=b)return label(str,x,y,s,col,o)
 c.save();c.font=textFont(s)
 const w=c.measureText(str).width+16
 c.beginPath();c.rect(x-w/2,y-s,w*(t-a)/(b-a),2*s);c.clip();label(str,x,y,s,col,o);c.restore()
}
function ray(x,y,u,v,p,col,w=4,a=1,h=16){
 if(!p)return
 arrow(x,y,mix(x,u,p),mix(y,v,p),col,w,a*Math.min(1,p*7),Math.min(h,Math.hypot(x-u,y-v)*p*.47))
}
function frame(x,y,w,h,col,p=1,o=1,d=3.8){
 if(!p)return
 c.save();c.translate(x-w/2,y-h/2)
 ink('M0 1 Q '+w*.62+' -2 '+w+' 0 Q '+(w-2)+' '+h*.45+' '+w+' '+h+' Q '+w*.44+' '+(h+2)+' 0 '+h+' Q 2 '+h*.4+' 0 0',col,d,p,o)
 c.restore()
}
function swipe(x,y,w,col,k=1,a=1,d=4.7){
 local(x,y,1,()=>ink('M'+(-w/2)+' 0 Q '+w*.1+' -5 '+(w/2)+' 0',col,d,k,a))
}
function smile(x,y,s,happy,p=1){
 const col=happy?G:R
 local(x,y,s,()=>{
 ink('M-4 -50 C31 -54 53 -27 50 3 C49 37 25 51 -4 50 C-35 49 -53 25 -50 -8 C-47 -36 -26 -51 1 -50',col,5.4,Math.min(1,p/.49))
 ink('M-14 -16 l-1 9 M15 -15 l1 9',col,7.5,Math.min(1,(p-.49)/.19))
 ink(happy?'M-21 10 C-10 33 12 33 21 8':'M-21 23 C-11 2 10 2 21 23',col,5.4,Math.min(1,(p-.68)/.32))
 })
}
module.exports={...S,...H,A,G,R,Y,L,B,T,N,ready,wr,put,width,local,say,ray,frame,swipe,smile}
