// L04. Introduce counts before prices; the 2 next to "length" is first
// rubbed out, then placed on a row of its own, as in the 36:21 shot.
'use strict'
const S=require('./b-ink.cjs')
const {c,load,mark,row,ink,line,label,trace,scope,local,mix,E,win,say,stroke,swipe,rect,box,bits,words,A,B,G,Y,R,W,T,L}=S
const key=k=>'cl_'+k,put=(k,...a)=>mark(key(k),...a)
async function init(){
 let list={power:['2^\\ell',Y],ell:['\\ell',G],count:'\\#',zero:['0',A],one:['1',Y]}
 for(let i of [1,2,3])list[i]=[String(i),G]
 for(let i of [2,4,8])list['n'+i]=[String(i),Y]
 await load(Object.fromEntries(Object.entries(list).map(([k,v])=>[key(k),v])))
}
function short(t){
 // First a couple of familiar words. Once MacKay starts writing, keep
 // the table open for the order in which he actually fills it: 2,3,1,l.
 const a=E(t,2180.67,2184.64)
 scope(1-E(t,2188.76,2190.81),()=>{
  for(let i=0;i<4;i++){
   const s=words[5][i]
   const xx=mix(960+(i%2-.5)*240,966+(i-1.5)*167,a)
   const y=mix(451+Math.floor(i/2)*131,738,E(a,.61,1))
   bits(t,s,xx,y,mix(84,61,a),2163.16+i*.45,2163.82+i*.45)
  }
  let p=E(t,2185.16,2187.27)
  if(p)local(966,662,1,()=>S.brace(0,0,611*p,44,Y,p),Math.PI)
 })
}
function grid(t){
 const off=E(t,2238.26,2241.43)

 scope(1-off,()=>{
  short(t)
  // Short phrase actually written on the blackboard.
  say('If all codewords have',960,121,72,W,t,2168.39,2173.44)
  say('length',960-40*win(t,2177.89,2182.38,.7),219,68,W,t,2173.62,2176.19)
  put('2',1070,218,74,t,2178.91,2179.69,1-E(t,2181.35,2181.95))
  const yy=369
  const group=[480,714,966,1218,1485]
  put('ell',group[0],yy,79,t,2182.35,2182.93)
  put('count',group[0],yy+147,74,t,2185.34,2186.19)
  let intro=E(t,2184.75,2187.57)
  trace(587,yy+75,1577,yy+75,W,intro,2,0,.9)
  const rows=[
   ['1','n2',2192.05,2192.99,2194.41,2195.61],
   ['2','n4',2183.13,2183.87,2186.46,2187.34],
   ['3','n8',2189.26,2190.11,2190.67,2191.64],
   ['ell','power',2195.92,2196.73,2197.08,2199.29]]
  for(let i=0;i<4;i++){
   let xx=group[i+1], [k,h,a,b,d,e]=rows[i]
   put(k,xx,yy,80,t,a,b)
   put(h,xx,yy+147,83,t,d,e)
   const p=i===3?win(t,2207.93,2212.87,.74):win(t,2201.9+1.63*i,2204.46+1.63*i,.66)
   swipe(xx,yy+218,i===3?147:76,Y,E(p,0,.94),p)
  }
  scope(win(t,2193.04,2197.87,.62),()=>{
   put('zero',group[1]-47,682,62,t,2193.97,2194.38)
   put('one',group[1]+47,682,62,t,2194.49,2194.97)
  })
  say('Each codeword of length',907,667,64,W,t,2222.97,2227.01)
  put('ell',1278,667,71,t,2227.04,2227.88)
  say('has a',692,798,66,W,t,2228.18,2229.99)
 })
 // Carry just the price into the supermarket.
 const v=E(t,2240.31,2243.27)
 say('cost',mix(930,252,v),mix(798,324,E(t,2240.28,2242.61)),mix(66,73,v),W,t,2230.3,2232.3,1)
 mark('cm_cost',mix(1163,252,v),mix(789,452,E(t,2240.61,2243.24)),mix(88,102,v),t,2233.12,2235.47,1)
}
module.exports={init,draw:grid}
