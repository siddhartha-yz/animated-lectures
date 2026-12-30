// L04 c. Take the actual code on the left of the b board into the
// probability ranking. The first three strings survive the change of scale.
'use strict'
const S=require('./b-ink.cjs'),prev=require('./b-end.cjs')
const {c,load,mark,row,ink,line,label,trace,scope,local,mix,E,win,say,stroke,swipe,rect,box,bits,words,A,B,G,Y,R,W,T,L}=S
const key=k=>'ct_'+k,put=(k,...a)=>mark(key(k),...a)
const eq=(t,x,y,s,list,gap=.16)=>row(t,x,y,s,list.map(q=>typeof q==='string'?key(q):[key(q[0]),...q.slice(1)]),gap)
async function init(){
 const list={p:['p',Y],p1:['p_1',Y],p2:['p_2',Y],pL:['p_{I-1}',Y],pI:['p_I',Y],
  end:['I-1',G],dots:'\\vdots',etc:'\\cdots',frac:['\\tfrac14',Y],equal:'=',approx:'\\approx',num:['\\tfrac94',G],
  ans:['2\\tfrac14',G],ep:['\\epsilon',R],tiny:['10^{-9}',R],add:['+\\epsilon',R],
  half:['+\\tfrac{\\epsilon}2',R],sub:['-\\tfrac{\\epsilon}2',R],take:['-\\epsilon',R],len:['L',G],
  arg:'(C_5,X)',two:['2',G]}
 await load(Object.fromEntries(Object.entries(list).map(([k,v])=>[key(k),v])))
}
const fy=[170,260,350,440,523,612,699]
const pad=[1,2,3,4,0,5,5]
function intro(t){
 let appear=E(t,1872.77,1880.02)
 prev.goals(t,1-E(t,1871.69,1875.53))
 const x1=mix(173,291,appear),x2=mix(475,1027,appear),x3=mix(781,1482,appear)
 const off=E(t,1914.05,1918.88)
 scope(1-off,()=>{
  S.symbols(t,x1);S.lengths(t,6,x3)
  S.result6(t,mix(475,955,appear))
  if(t<1913.42)S.table(t,6,x2,{s:93})
  else S.table(t,6,x2,{s:93,fn:(g,i)=>{if(i!==3)g.alpha=0}})
  if(t>1879.44)S.probs(t,651,S.baseys,76,1879.44)
  const q=win(t,1883.08,1889.32,.63)
  swipe(955,833,523,L,E(t,1883.26,1885.31),q)
  const m=win(t,1898.63,1902.11,.51),v=win(t,1902.14,1906.51,.55)
  for(let j of [0,2,3]){
   let u=j===0?m:v,y=S.baseys[j]
   swipe(651,y+61,132,Y,u,u)
   swipe(x3,y+52,82,G,u,u)
   const n=words[6][j].length
   swipe(x2-(4-n)*33,y+50,n*64,A,u,u)
  }
 })
}
function rank(t){
 if(t<1913.42)return
 const arrive=E(t,1914.05,1920.71)
 const narrow=E(t,1974.43,1981.82)
 const pp=mix(687,166,narrow),x=mix(1086,483,narrow)
 const sz=mix(78,68,narrow)
 const erase=E(t,2012.88,2016.88)
 // His blackboard shows long strings of zeros on its last two lines,
 // with a width marked I−1. Ellipses leave the alphabet size open.
 scope(1-erase,()=>{
  for(let i=0;i<3;i++){
   let off=(i-2)*.355*93
   bits(t,['1','01','001'][i],mix(1027+off,x,arrive),mix(S.baseys[i],fy[i],arrive),mix(93,sz,arrive),-2,-1,mix(.71,.66,arrive))
  }
  bits(t,'0001',x,fy[3],sz,1925.26,1927.23)
  put('dots',x,fy[4],54,t,1927.22,1927.87)
  for(let i=0;i<2;i++){
   let y=fy[i+5],a=1931.57+i*.98
   S.put('d0',x-1.72*sz,y,sz,t,a,a+.25)
   put('etc',x-.31*sz,y,sz*.9,t,a+.18,a+.6)
   S.put('d0',x+.91*sz,y,sz,t,a+.52,a+.81)
   S.put(i?'d0':'d1',x+1.58*sz,y,sz,t,a+.71,a+.98)
  }
  const u=E(t,1933.4,1934.21)
  if(u>0){
   trace(x,762,x+1.96*sz,762,G,u,3.5,14)
   trace(x,762,x-1.96*sz,762,G,u,3.5,14)
  }
  put('end',x,822,56,t,1933.73,1934.54)
  say('Codewords',x,70,sz*.78,W,t,1941.99,1945.08)
  // The camera cuts over an interval of writing. Keep the ranks present
  // by the time the blackboard comes back into shot.
  put('p1',pp,fy[0],sz,t,1918.69,1919.35)
  put('p2',pp,fy[1],sz,t,1919.37,1920.15)
  put('dots',pp,fy[3],56,t,1921.27,1922.13)
  put('pL',pp,fy[5],sz,t,1931.63,1932.68)
  put('pI',pp,fy[6],sz,t,1932.77,1933.55)
  scope(1-E(narrow,0,.23),()=>{
   say('Rank by',361,310,64,W,t,1917.08,1918.57)
   put('p',361,396,79,t,1918.58,1919.11)
   trace(362,469,362,568,Y,E(t,1919.43,1922.51),4,16)
  })
  let one=win(t,1920.09,1924.56,.52),more=win(t,1924.06,1927.83,.57)
  trace(pp+70,fy[0],x-72,fy[0],A,one,4,17,one)
  for(let i=1;i<4;i++)trace(pp+87,fy[i],x-(i+1)*.35*sz-21,fy[i],A,E(t,1924.27+.65*i,1924.84+.65*i),4,17,more)
  swipe(x,fy[0]+42,71,A,E(t,1938.02,1938.93),win(t,1938,1943.7))
  swipe(x,fy[6]+41,sz*3.9,G,E(t,1944.73,1945.69),win(t,1944.73,1948.12))
  const many=win(t,1953.11,1960.54,.62)
  trace(pp-139,158,pp-139,699,Y,E(t,1955.68,1957.88),4,16,many)
  const orig=win(t,1975.61,1982.12,1.29)
  scope(orig,()=>{
   S.put('C6',1283,276,96)
   S.result6(t,1283,491)
  })
 })
}
function quarter(t,index,x,y,size,a,b){
 const p=E(t,a,a+.67)
 const components=['add','half','sub','take']
 const q=E(t,1995.07+index*2,1997.21+index*2)
 const ts=[[1995.24,1997.35],[1998.21,1999.97],[2000.22,2002.26],[2002.35,2004.67]][index]
 const f=E(t,ts[0]-.21,ts[0]+.5)
 put('frac',x-58*f,y,size,t,a,b)
 put(components[index],x+43,y,size*.87,t,ts[0],ts[1])
}
function compare(t){
 if(t<1986.41)return
 const center=E(t,2013.51,2019.41)
 const detail=E(t,2061.31,2065.69)
 const retreat=E(t,2086.62,2091.96),depart=1-E(t,2085.56,2088.53)
 const xs=[859,1128,1397,1666]
 const mid=1261-185*center
 const H=mix(241,223,detail)
 let xpos=i=>mix(mix(xs[i],522+364*i,center),302+175*i,retreat)
 for(let i=0;i<4;i++){
  let x=xpos(i)
  S.put(S.letter(i),x,102,mix(74,65,retreat),t,1986.79+i*.61,1987.48+i*.61)
  scope(depart,()=>quarter(t,i,x,H,80,1989.97+i*.84,1990.79+i*.84))
 }
 const er=E(t,2014.4,2018.15)
 let cap=mix(360,109,er)
 scope(1-E(t,2014.6,2017.77),()=>eq(t,mid,420,72,[['ep',2004.79,2005.33],['equal',2005.38,2005.72],['tiny',2005.74,2006.68]],.21))
 // Four-symbol C6. He writes the lengths 1,2,3 beside the list, skips
 // the 0001 row and points to the *last* (all-zero) member instead.
 const y6=390-35*detail-91*retreat,head=mix(201,124,retreat)
 S.put('C6',head,y6,mix(84,67,retreat),t,2017.87,2019.82)
 for(let j=0;j<4;j++){
  const x=xpos(j),s=words[6][j]
  let a=2019.96+j*.59
  bits(t,s,x,y6,mix(77,65,retreat),a,a+.67)
  const m=win(t,2024.91,2028.24)
  swipe(x,y6+46,s.length*54,A,E(t,2025.02+j*.35,2025.61+j*.35),m)
  const d=[2033.46,2034.32,2035.09,2036.89][j]
  S.put('l'+s.length,x,517-68*detail-69*retreat,70,t,d,d+.59)
 }
 S.put('len',head,517-68*detail-69*retreat,64,t,2032.63,2033.21)
 // The lecturer explicitly neglects tiny perturbations. The first sign
 // is therefore approximate. 9/4 and the mixed fraction are equal.
 const num=E(t,2045.18,2047.14),ans=E(t,2047.69,2048.92)
 const yy=689-119*detail
 const x=mix(960,753,ans)
 scope(depart,()=>{
 eq(t,x,yy,75,[['len',2027.61,2028.45],['approx',2028.66,2029.54],['num',2046.21,2047.74]],.21)
 eq(t,x+257,yy,75,[['equal',2048.1,2048.71],['ans',2048.81,2051.39]],.23)
 say('bits',x+460,yy,66,W,t,2051.4,2052.46)
 swipe(x+251,yy+72,209,G,E(t,2052.39,2053.26),1-detail)
 })
 if(t<2061.28)return
 // A second line of words, below the old lengths. Pause for the board
 // and write L(C_5,X) on the instructor's own strokes, not at the answer.
 S.put('C5',head,690-90*retreat,mix(77,67,retreat),t,2062.1,2063.46)
 for(let j=0;j<4;j++){
  const x=xpos(j)
  bits(t,words[5][j],x,690-90*retreat,mix(70,65,retreat),2063.63+j*.38,2064.19+j*.38)
  swipe(x,745,96,G,E(t,2064.53,2065.54),win(t,2064.53,2069.58))
 }
 scope(depart,()=>eq(t,960,810,70,[['len',2077.56,2078.2],['arg',2078.32,2080.72],['equal',2080.83,2081.44],['two',2081.68,2082.39]],.16))
}
module.exports={init,intro,rank,compare}
