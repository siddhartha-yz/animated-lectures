'use strict'
const S=require('./a-pen.cjs')
const {W,E,aqua:A,green:G,red:R,sky:B,gold:Y,lav:L,teal:T,copper:O,mark,row,load,ink,smooth,line,scope}=S
const k=s=>'b3_'+s
const put=(id,x,y,s,t=1,a=-1,b=0,u=1)=>mark(k(id),x,y,s,t,a,b,u)
function write(t,x,y,s,arr,gap=.085,align=.5){
 return row(t,x,y,s,arr.map(u=>typeof u==='string'?k(u):[k(u[0]),...u.slice(1)]),gap,align)
}
function swipe(x,y,w,col,p=1,o=1,d=4){
 ink('M'+(x-w/2)+' '+y+' q'+w*.52+' -4 '+w+' 0',col,d,p,o)
}
function frac(t,x,y,s,num,den,a=-2,b=-1,w=1.22){
 const d=b-a,p=smooth(t,a+.31*d,a+.52*d)
 put(num,x,y-.665*s,s,t,a,a+.345*d)
 if(p>0)line(x-w*s/2,y,x-w*s/2+w*s*p,y,W,s*.053)
 put(den,x,y+.665*s,s,t,a+.52*d,b)
}
async function ready(list){
 for(const [key,v] of Object.entries(list))await load({[k(key)]:v})
}
async function init(){
 let list={P:'P',h:['h',B],ht:['h_{\\rm TOT}',B],H:['H',B],pp:['p',T],r1:['r_1',A],r2:['r_2',A],yy:['y',R],nn:['n',G],lp:'(',rp:')',eq:'=',app:'\\approx',plus:'+',log:'\\log_2',dots:'\\cdots',q:'?',le:'\\leqslant',x:['x',A],low:'0.0227',almost:'0.045',sec:'0.023',jump:['4.3',R],one:['1',Y],six:['6',Y],
 odds:['0.116115',Y],od2:['0.117594',Y],third:'\\frac{1}{3}',half:'\\frac12'}
 for(let i=0;i<65;i++)list['d'+i]=String(i)
 for(let i=0;i<10;i++){list['s'+i]=[String(i),A];list['z'+i]=[String(i),Y]}
 list['s.']=['.',A];list['z.']=['.',Y]
 for(let j of 'ABCDEFGH')list['g'+j]=['\\mathrm{'+j+'}',T]
 await ready(list)
}
function digits(txt,x,y,s,col='s',t=1,a=-1,b=0){
 const w=.565*s
 for(let j=0;j<txt.length;j++)put(col+txt[j],x+(j-(txt.length-1)*.5)*w,y+(txt[j]==='.'?.249*s:0),s,t,a+(b-a)*j/txt.length,a+(b-a)*(j+1)/txt.length)
}
module.exports={...S,A,G,R,B,Y,L,T,O,put,write,frac,ready,init,swipe,digits}
