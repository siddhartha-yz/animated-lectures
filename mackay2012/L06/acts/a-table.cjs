'use strict'
// Projected question and chalk table, PDF 2–3. The bits in these four words
// are the sole source for every later copy, including the moving counters.
const X=require('./chalk.cjs')
const {E,math,at,dot,row,load,mix,rule,ink,scope,W,C,G,O,V,R,Y,T}=X
const words=['0','10','110','111'], lengths=words.map(w=>w.length)
const pop=words.map(w=>w.split('1').length-1),name=i=>'abcd'[i]
const probs=['p2','p4','p8','p8']
const fractions=['f0','f12','f23','f1']
const zeros=['b0','b1']
async function init(){
 const ids={
  'ax':['a_i',C], 'pr':['p_i',Y], 'code':'C', 'frac':['f_i',O],
  'hlen':['h_i',V], 'len':[math`\ell_i`,G], 'num':['n_i',T],
  'b0':['0',C], 'b1':['1',Y], 'f0':['0',O], 'f1':['1',O],
  'f12':[math`\tfrac12`,O], 'f23':[math`\tfrac23`,O],
  'p2':[math`\tfrac12`,Y], 'p4':[math`\tfrac14`,Y], 'p8':[math`\tfrac18`,Y],
  'p1':['p_1',Y], 'eq':'=', 'qm':['?',R], 'sum':math`\sum_i`,
  'plus':'+','times':math`\times`,'lt':'<','gt':'>','neq':math`\ne`,
  'half':math`\tfrac12`, 'third':[math`\tfrac13`,O], 'eighth':math`\tfrac18`,
  'threes':math`\tfrac83`, 'mixed':math`2\,\tfrac23`, 'two':'2',
  'log':math`\log_2`,'invP':[math`\frac{1}{p_i}`,Y],
  'HX':['H(X)',V], 'L':['L',G], 'unit':['1',W],
  'four':'4', 'seven4':[math`\tfrac74`,V], 'seven8':[math`\tfrac78`,T],
  'quar':[math`\tfrac14`,T],'thr8':[math`\tfrac38`,T]
 }
 for(let i=0;i<4;i++){
  ids[name(i)]=[name(i),C]
  ids['n'+i]=[String(i),T]
  if(i){ids['h'+i]=[String(i),V];ids['l'+i]=[String(i),G]}
 }
 await load(ids)
}
// h_i   p_i   a_i    C      f_i   l_i    n_i. Preserve identity at all scales.
function grid(h,p,a,w,f,l,n,head,y,dy,s){
 return {h,p,a,w,f,l,n,head,y,dy,s}
}
function between(g,q,u){
 return Object.fromEntries(Object.keys(g).map(k=>[k,mix(g[k],q[k],u)]))
}
const first=grid(136,306,238,616,906,1040,1170,194,297,108,91)
const centre=grid(270,427,654,1080,1490,1690,1800,98,230,168,114)
const poll=grid(86,218,441,743,946,1024,1130,133,269,152,100)
const speech=grid(112,206,377,608,917,1075,1225,133,269,152,100)
const sumgrid=grid(100,133,260,443,673,790,850,126,259,143,83)
const match=grid(159,325,500,733,1000,1163,1300,106,261,158,93)
const bucket=grid(119,264,392,564,759,902,1051,116,253,150,79)
function bit(g,i,j){
 return [g.w+(j-(lengths[i]-1)/2)*g.s*.74,g.y+g.dy*i]
}
function table(t,g,options={}){
 const {h=1,p=1,a=1,w=1,f=1,l=1,n=1,arrows=1,bits,letters=1,from=3.23}=options
 const {s,head}=g
 const heads=[['pr',g.p,30.94,31.84,p],['ax',g.a,26.12,27.44,a],
  ['code',g.w,27.38,28.12,w],['frac',g.f,159.74,162.61,f],
  ['hlen',g.h,395.22,396.8,h],['len',g.l,415.09,416.53,l],['num',g.n,533.65,536.56,n]]
 for(const [k,x,lo,hi,u] of heads){
  dot(k,x,head,s*.76,t,lo,hi,u)
  const col=({hlen:V,pr:Y,ax:C,frac:O,len:G,num:T})[k]||W
  rule(t,x-s*.49,head+s*.47,x+s*.49,head+s*.47,hi-.15,hi+.47,col,3,u)
 }
 for(let i=0;i<4;i++){
  const y=g.y+g.dy*i, width=lengths[i]*.74*s, k=i*.25
  const open=E(t,4.72+i*.12,6.44+i*.13)
  dot(name(i),mix(960,g.a,open),mix(172+172*i,y,open),mix(146,s,open)*(1+.08*X.pulse(t,29.87+.36*i,.94)),t,from+i*.25,from+i*.25+.93,a*letters)
  rule(t,g.a+.68*s,y,g.w-width/2-.27*s,y,6.20+.44*i,6.99+.50*i,C,3.3,arrows*E((g.w-g.a)/s,2.68,2.97),15)
  for(let j=0;j<lengths[i];j++){
    const lo=6.81+i*.59+j*.30,hi=lo+.85
    const [x,Y]=bit(g,i,j)
    const q={x,y:Y,s:s*.94,k:zeros[words[i][j]],u:w}
    if(bits)bits(q,i,j)
    dot(q.k,q.x,q.y,q.s,t,lo,hi,q.u)
  }
  const st=[31.64,32.30,32.96,33.60][i]
  dot(probs[i],g.p,y,s*.94,t,st,st+.74,p)
  const ft=[[181.29,182.60],[185.36,187.06],[187.64,189.43],[191.22,192.98]][i]
  dot(fractions[i],g.f,y,s*.94,t,ft[0],ft[1],f)
  const ht=[396.87,397.57,398.15,398.96][i],lt=[416.58,417.18,417.89,418.71][i],nt=[542.16,544.00,545.30,546.70][i]
  dot('h'+lengths[i],g.h,y,s*.87,t,ht,ht+.78,h)
  dot('l'+lengths[i],g.l,y,s*.87,t,lt,lt+.72,l)
  dot('n'+pop[i],g.n,y,s*.87,t,nt,nt+.81,n)
 }
}
function hint(t,g,key,a,b,col,stride=.27){
 for(let i=0;i<4;i++){
  const start=a+stride*i
  const width=g.s*(key==='w'?lengths[i]*.74:.73)
  X.underline(t,g[key],g.y+i*g.dy+g.s*.61,width,start,start+.54,col,4,X.win(t,start,b+.09*i,.49))
 }
}
module.exports={...X,words,lengths,pop,name,probs,fractions,init,grid,between,first,centre,poll,speech,sumgrid,match,bucket,bit,table,hint}
