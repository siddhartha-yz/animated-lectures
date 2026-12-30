'use strict'
const S=require('./a-pen.cjs')
const {W,E,aqua:A,green:G,red:R,sky:B,gold:Y,lav:L,teal:T,copper:O,mark,row,load,ink,smooth,line,scope,c,local,brace,label,say,trace,win,mix}=S
const words=[null,['1000','0100','0010','0001'],['1','01','001','0001'],['0','1','0','1'],
 ['1','00','010','10'],['00','01','10','11'],['1','01','001','000'],['1','10','100','000']]
// Time at which MacKay's chalk starts each word on the four rows.
const headings=[0,963.48,1033.08,1248.82,1250.91,1425.45,1477.54,1718.29]
const written=[null,[[966.48,968.62],[969.76,971.39],[972.09,973.87],[975.07,976.94]],
 [[1035.22,1035.78],[1036.86,1038.08],[1038.86,1040.07],[1040.57,1042.39]],
 [[1089.18,1089.99],[1090.69,1091.26],[1091.97,1092.68],[1093.13,1093.78]],
 [[1157.26,1157.68],[1157.97,1158.81],[1159.26,1160.93],[1162.16,1163.71]],
 [[1430.12,1431.51],[1432.16,1433.15],[1433.92,1435.04],[1435.76,1436.98]],
 [[1481.18,1481.65],[1481.86,1482.77],[1483.19,1484.57],[1489.31,1491.48]],
 [[1724.46,1724.91],[1725.01,1725.78],[1725.97,1727.15],[1727.61,1729.02]]]
const key=s=>'bb_'+s
const put=(id,x,y,size,t=1,a=-1,b=0,u=1)=>mark(key(id),x,y,size,t,a,b,u)
function write(t,x,y,s,arr,gap=.11,align=.5){
 return row(t,x,y,s,arr.map(u=>typeof u==='string'?key(u):[key(u[0]),...u.slice(1)]),gap,align)
}
const letter=i=>'abcd'[i]
const rect=(x,y,w,h,co,r=13,p=1,width=4)=>{if(p<=0)return;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);S.stroke(co,width,p)}
function swipe(x,y,w,col,p=1,o=1,d=4){
 ink('M'+(x-w/2)+' '+y+' q'+w*.52+' -4 '+w+' 0',col,d,p,o)
}
function bits(t,str,x,y,s,a=-2,b=-1,gap=.66,align=.5,fn=null){
 let slots=[]
 for(let j=0;j<str.length;j++){
  const xx=x+(j-(str.length-1)*align)*gap*s
  const [t0,t1]=a instanceof Array?[a[j],a[j]+b]:[mix(a,b,j/str.length),mix(a,b,(j+1)/str.length)]
  let slot={j,ch:str[j],x:xx,y,s,a:t0,b:t1,alpha:1}
  if(fn)fn(slot)
  const g=slot.ch
  put(g==='0'||g==='1'?'d'+g:g,slot.x,slot.y,slot.s,t,slot.a,slot.b,slot.alpha)
  slots.push(slot)
 }
 return slots
}
async function init(){
 const data={d0:['0',A],d1:['1',Y],len:['\\ell_i',G],prob:['p_i',Y],sym:['a_i',A],hi:['h_i',L],H:['H',L],
 L:['L',G],eq:'=',ne:'\\ne',q:'?',plus:'+',mul:'\\times',one:'1',X:'X',C:'C',comma:',',lp:'(',rp:')',fc:'c',xr:['\\overleftarrow{\\mathbf{x}}',A],yr:['\\overleftarrow{\\mathbf{y}}',A],
 x:['\\mathbf{x}',A],y:['\\mathbf{y}',A],c4:'c_4',c6:'c_6',c7:'c_7',
 p0:['\\tfrac{1}{2}',Y],p1:['\\tfrac{1}{4}',Y],p2:['\\tfrac{1}{8}',Y],p3:['\\tfrac{1}{8}',Y],
 L2d:['1.875',G],L2:['1\\tfrac{7}{8}',G],L4:['1\\tfrac{5}{8}',G],L6:['1\\tfrac{3}{4}',G]}
 for(let k=1;k<=7;k++)data['C'+k]='C_'+k
 for(let i=1;i<=4;i++){data['l'+i]=[String(i),G];data['h'+i]=[String(i),L];data[letter(i-1)]=[letter(i-1),A]}
 for(const [id,v] of Object.entries(data))await load({[key(id)]:v})
}
const baseys=[221,348,475,602]
function table(t,k,x,o={}){
 const {ys=baseys,top=85,s=91,gap=.71,w=347,fn,plain=false,sub=0}=o
 const start=headings[k],a=written[k][0][0],end=written[k][3][1]
 const at=plain?1e4:t
 if(k!==3&&k!==4||sub)
  put('C'+k,x,top,s,at,start,start+1.23)
 // Braces follow the successive pairs of strokes on the board.
 const edge=ys.at(-1)-ys[0]+.88*s
 const q=E(at,(k===3||k===4)?end-.2:Math.min(a-.53,start+.96),(k===3||k===4)?end+.7:Math.min(a+.17,start+2))
 const z=E(at,end-.1,end+.86)
 const yc=(ys.at(-1)+ys[0])/2
 if(q)local(x-w/2,yc,1,()=>brace(0,0,edge,28,W,q),Math.PI/2)
 if(z)local(x+w/2,yc,1,()=>brace(0,0,edge,28,W,z),-Math.PI/2)
 const rows=words[k].map((str,i)=>{
  const [u,v]=written[k][i]
  return bits(at,str,x-1.5*gap*s,ys[i],s,u,v,gap,0,slot=>fn?.(slot,i))
 })
 return rows
}
function symbols(t,x,ys=baseys,s=86,a=939){
 put('sym',x,85,s*.76,t,a,a+.86)
 for(let i=0;i<4;i++)put(letter(i),x,ys[i],s,t,a+1+.33*i,a+1.47+.33*i)
}
function probs(t,x,ys=baseys,s=77,a=940){
 put('prob',x,85,s*.76,t,a,a+.86)
 for(let i=0;i<4;i++)put('p'+i,x,ys[i],s,t,a+1+.33*i,a+1.47+.33*i)
}
function lengths(t,k,x,ys=baseys,s=87,a=[0,0,0,0],first=-1){
 put('len',x,85,s*.8,t,first,first+.85)
 for(let i=0;i<4;i++)put('l'+words[k][i].length,x,ys[i],s,t,a[i],a[i]+.55)
}
function result6(t,x=480,y=770,s=78){
 write(t,x,y,s,[['L',1528.71,1529.46],['eq',1529.49,1530.1],['L6',1530.24,1531.83],['eq',1532.02,1532.76],['H',1532.77,1533.54]],.19)
}
module.exports={...S,init,put,write,swipe,bits,table,symbols,probs,lengths,result6,baseys,letter,headings,words,written,rect,A,G,Y,L,R,O,B,T}
