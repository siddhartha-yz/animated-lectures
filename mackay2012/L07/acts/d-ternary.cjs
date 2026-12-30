// Source PDF pp.49–51. Keep the three surviving input letters. Now
// the middle one can go two ways. The card colours are the outputs.
const {W,c,K,Y,C,V,G,T,R,E,M,mix,win,pulse,ramp,mark,at,load,geom,row,layout,paint,move,along,box,
       scope,slant,ink,hand,letters,underline,fly,arc,local,line,disk,ring,tau,curve}=require('./ink.cjs')
const A=require('./d-four.cjs'),D=require('./d-cards.cjs')
async function init(){
 await load({
   dM:['M',G],dN:['N',G],dXM:['x',V],dYM:['y',G],dYeq:['y=M',G],
   dPosterior:[M`P(x\mid y=M)`,Y],dHlf:[M`\tfrac12`,Y],dHlfV:[M`\tfrac12`,V],
   dThV:[M`\tfrac13`,V],dThC:[M`\tfrac13`,C],dThY:[M`\tfrac13`,Y],
   dTwoThY:[M`\tfrac23`,Y],dZeroY:['0',Y],dZeroV:['0',V],
 })
}
function diagram(t,x=489,y=428,s=1,opt={}){
 const {inp=true,exclude=0,middle=0,trace=[],rate=1}=opt
 const off=[0,1,2].map(i=>y+208*s*(i-1)),l=x-240*s,r=x+240*s
 const graph=[[0,0,2300.58,2302.23,C],[2,2,2304.11,2305.24,C],
              [1,0,2306.51,2307.56,Y],[1,2,2307.65,2308.73,Y]]
 if(inp)for(let i=0;i<3;i++){
  const on=i===1?1-middle:i===2?1-exclude:1
  mark('da'+i,l,off[i],96*s,t,-1,0,on)
 }
 for(let i=0;i<4;i++){
  const [u,v,start,end,col]=graph[i]
  const power=trace[i]||0
  const amp=(u===1?1-middle:1)*(v===2?1-exclude:1)
  const y0=off[u],y1=off[v]
  const d=Math.atan2(y1-y0,r-l)
  const p=E(t,start,end),m0=55*s,m1=70*s
  const sep=u===1?(v-1)*16*s:0
  const yy=y0+m0*Math.sin(d),xx=l+m0*Math.cos(d)
  const ex=r-m1*Math.cos(d),ey=y1-m1*Math.sin(d)-sep
  along(xx,yy,ex,ey,p,col,(5.9+4*power)*s,amp,19*s)
  if(rate>0){
    const m=(u===1?v===2?1:-1:v===2?1:-1)
    const px=x+(u===1?-51:0)*s,py=y+(u===1?149:273)*s*m
    const t0=[2302.13,2305.14,2309.04,2310.12][i]
    mark(u===1?'dHlf':'dOne',px,py,(u===1?64:62)*s,t,t0,t0+.96,amp*rate)
  }
 }
 mark('dM',r,off[0],91*s,t,2302.37,2303.98)
 mark('dN',r,off[2],91*s,t,2305.37,2306.34,1-exclude)
}
function matrix(t,dy){
 const x=1362,y=441+dy
 const l=1191,r=1665
 A.bounds(t,l,r,y-139,y+139,2311.16,2311.68,1.14,.92)
 row(t,1160,y,74,[['nQ',2310.81,2311.91],['nq',2311.64,2312.43]],.21,1)
 for(let i=0;i<3;i++){
  const start=[2312.72,2314.29,2313.48][i]
  for(let j=0;j<2;j++)mark(i===1?'dHlf':i===2*j?'dOne':'dZero',
   l+90+146*i,y+(j-.5)*145,74,t,start+j*.37,start+j*.37+.93)
 }
}
function prior(t,x,y,s,alpha=1){
 const slots=[
  ['cIn',2319.91,2321.32],['nq',2320.98,2321.64],['dLB',2321.33,2322.01],
  ['dThV',2321.85,2322.77],['dComma',2322.29,2322.81],['dThV',2322.38,2323.25],
  ['dComma',2322.76,2323.34],['dThV',2322.81,2323.59],['dRB',2323.21,2323.98]
 ]
 scope(alpha,()=>row(t,x,y,s,slots,.145))
}
function ask(t){
 const x=1353
 scope(win(t,2323.24,2347.17,1.61),()=>{
   letters('If',x-257,580,54,W,t,2323.34,2324.05)
   mark('dYeq',x-126,580,62,t,2323.78,2324.88)
   letters('what’s',x+103,580,54,W,t,2324.59,2325.77)
   row(t,x+254,580,62,[['dXM',2325.45,2326.35],['dQ',2326.22,2327.07]])
   slant(x+255,628,77,t,2340.89,2342.48,Y,1-E(t,2345.91,2347.17))
 })
 const a=E(t,2334.98,2338.68),b=1-E(t,2353.08,2357.53)
 scope(a*b,()=>{
   row(t,283,800,61,['cOpt','dQ'],.20)
   row(t,697,800,61,[['cC',2338.59,2339.36],['dQ',2339.16,2340.18]],.18)
 })
}
function solution(t,x=1327,y=599,s=1,alpha=1){
 const outset=E(t,2455.96,2461.13)
 scope(alpha,()=>{
   const m=row(t,x-122*outset*s,y,65*s,[['dPosterior',2346.32,2350.61],['nq',2355.43,2356.67]],.21)
   const xx=m[1].x+134*s
   const top=y-139*s
   ink('M '+(xx+12)+' '+top+' q '+(-39*s)+' 0 '+(-39*s)+' '+41*s+' v '+61*s+
     ' q 0 '+31*s+' '+(-30*s)+' '+37*s+' q '+30*s+' '+5*s+' '+30*s+' '+37*s+
     ' v '+61*s+' q 0 '+41*s+' '+39*s+' '+41*s,W,4.6*s,ramp(t,2460.45,2461.25))
   const stamp=[[2461.39,2462.62],[2462.77,2464.18],[2464.39,2465.46]]
   for(let i=0;i<3;i++){
    mark(['dTwoThY','dThY','dZeroY'][i],xx+79*s,y+95*s*(i-1),68*s,t,...stamp[i])
   }
 })
}
function compare(t){
 const eq=win(t,2392.17,2398.69,1.32)
 if(eq<=.001)return
 letters('equally likely?',487,798,60,Y,t,2392.54,2394.66,eq)
}
function draw(t){
 const first=E(t,2316.65,2320.31)
 const carry=E(t,2394.29,2402.91)
 const hold=1-E(t,2393.95,2396.89)
 const low=Math.max(win(t,2388.11,2402.13,1.66),win(t,2437.79,2468.29,1.72))*.80
 const p1=win(t,2389.26,2392.27,1.03),p2=win(t,2390.04,2392.27,.91)
 const v=[win(t,2445.31,2449.46,1.26),win(t,2449.53,2453.78,1.31)]
 diagram(t,489,428,1,{inp:t>=2298,exclude:low,trace:[Math.max(p1,v[0]),0,Math.max(p2,v[1]),0]})
 if(t<2321)letters('ternary confusion channel',1354,447-203*E(t,2305.07,2311.06),67,W,t,2293.38,2297.38,1-E(t,2310.22,2314.37))
 if(t>2310)scope(hold,()=>matrix(t,-228*first))
 const shift=E(t,2396.68,2402.69)
 prior(t,1353,423-325*shift,69)
 if(t<2358)ask(t)
 if(t>2346)solution(t,1349,577+42*carry)
 if(t>2323)row(t,1362-873*carry,760+39*carry,68,[
  ['ni',2325.13,2326.88],['dQ',2326.55,2327.43]],.24)
 if(t>2392)scope(1-carry,()=>compare(t))
 if(t>2400)D.demonstrate(t)
 if(t>=2362&&t<2371)slant(1353,480,538,t,2363.96,2365.77,V,1-E(t,2367.65,2370.88))
 if(t>2473)slant(489,850,263,t,2475.66,2477.44,Y,1-E(t,2482.92,2484.73))
}
module.exports={init,draw,diagram,prior,solution}
