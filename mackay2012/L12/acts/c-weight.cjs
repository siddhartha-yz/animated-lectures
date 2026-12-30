// Board p.30. R is erased before the new normalizer is written.
// Do not replace the estimator in one frame; insert the ratio between
// the existing sigma and the evaluation of phi.
const {W,K,V,C,Y,G,R,T,M,scope,load,E,ramp,win,clamp,mark,at,layout,row,paint,move,geom,
       mix,letters,hand,slant,along,line,ink,fly,underline,disk,c}=require('./ink.cjs')
const {extend}=require('./extend.cjs')
const {P,phi,box,trace,axis,stem}=require('./density.cjs')
const chart=require('./c-chart.cjs')
const {marks}=require('./c-samples.cjs')
async function init(){
 await chart.init()
 await load({
  wSig:M`\sum`,wLimits:M`\sum^{R}_{1}`,wR:[M`R`,Y],wEq:'=',
  wP:[M`P`,R],wPx:[M`P(x^{(r)})`,R],wPs:[M`P^*(x^{(r)})`,R],
  wQ:[M`Q`,G],wQx:[M`Q(x^{(r)})`,G],wPhi:[M`\phi(x^{(r)})`,C],
  wPhiHat:[M`\hat\Phi`,V],wPhiBig:[M`\Phi`,V],wLt:M`<`,wGt:M`>`,
  wUnderQ:[M`\langle\phi\rangle_{Q}`,G],wUnderP:[M`\langle\phi\rangle_{P}`,R],
  wTends:[M`\longrightarrow`,W],wNE:M`\ne`,
  pLab:[M`P^*(x)`,R],pNo:[M`P(x)`,R],cPstar:[M`P^*`,R],
 })
}
function uniform(t,x,y,size=1,alpha=1){
 scope(alpha,()=>{
   hand('sampler density',x,y,.87*size,t,2023.23,2028.96,G,5.5)
   slant(x-265*size,y+51*size,78*size,t,2027.15,2028.02,G)
   at('wQ',x-196*size,y+135*size,74*size,t,2029.14,2030.65)
   at('wEq',x-99*size,y+135*size,65*size,t,2030.48,2031.26)
   hand('uniform',x+112*size,y+130*size,.95*size,t,2031.23,2035.74,G,5.6)
 })
}
function drawing(t,x,y,k=1,a=1){
 scope(a,()=>{
   letters('can',x-169*k,y,59*k,W,t,2106.31,2107.48)
   letters('draw from',x+17*k,y,59*k,W,t,2107.36,2110.55)
   mark('wQ',x+197*k,y,67*k,t,2110.22,2111.59)
   slant(x-169*k,y+39*k,92*k,t,2111.27,2111.89,G)
   slant(x-169*k,y+50*k,99*k,t,2111.85,2112.47,G)
 })
}
function weight(t,x,y,s,bottom=false){
 const full=E(t,2172.46,2176.42)
 const edge=s*mix(.72,2.16,full),s2=s*.9
 const a=x-edge,b=x+edge
 if(bottom){
   at('wPs',x,y-1.01*s,s2,t,2213.01,2216.29)
   along(a,y,b,y,E(t,2216.11,2217.51),W,s*.059)
   at('wQx',x,y+.95*s,s2,t,2217.28,2221.84)
 }else{
   const top={k:'wP',x,y:y-1.01*s,size:s2,a:2159.44,b:2161.18}
   if(t<2194.96)extend(t,top,'wPx',2172.47,2176.78)
   else extend(t,{...top,k:'wPx'},'wPs',2194.96,2198.12)
   along(a,y,b,y,E(t,2160.97,2162.12),W,s*.059)
   const bot={k:'wQ',x,y:y+.95*s,size:s2,a:2163.44,b:2165.12}
   extend(t,bot,'wQx',2178.15,2180.82)
 }
 return {x,y,a,b,edge}
}
// The outer fraction and the ratio bars have separate baselines.
function estimator(t,x,y,s,opts={}){
 const r=E(t,2124.92,2128.78),raised=E(t,2135.48,2138.21),go=E(t,2154.19,2158.97)
 const upper=E(t,2172.36,2176.57)
 const ins=go*s*mix(1.91,4.91,upper),hr=s*2.05*raised
 const gap=.32*s,sigma=geom.wSig.w*s
 const w=sigma+r*(geom.wPhi.w*s+2*gap)+ins
 const l=x-w*.5,b=x+w*.5
 const xs=l+sigma*.5,xf=b-geom.wPhi.w*s*.5
 const yu=y-hr
 const xweight=l+sigma+gap+ins*.5
 const p={k:'wSig',x:xs,y:yu,size:s,a:2085.21,b:2089.23}
 extend(t,p,'wLimits',2125.15,2128.73)
 at('wPhi',xf,yu,s,t,2128.46,2134.39)
 const k=weight(t,xweight,yu,s)
 along(l-.18*s,y,b+.18*s,y,E(t,2136.88,2138.81),W,.069*s)
 const two=E(t,2201.97,2205.53),yl=y+s*(1.20+two*1.01)
 mark('wR',x,yl,s,t,2138.57,2140.55,1-E(t,2200.13,2201.55))
 if(t>=2205.1){
    const d=sigma+gap+ins,sl=x-d*.5
    const bot={k:'wSig',x:sl+sigma*.5,y:yl,size:s,a:2206.14,b:2209.45}
    extend(t,bot,'wLimits',2209.11,2212.31)
    weight(t,sl+sigma+gap+ins*.5,yl,s,true)
 }
 const xe=l-s*.92,xh=l-s*2.31
 if(opts.hat!==false){
   const tag={k:'wPhiBig',x:xh,y,size:s*1.29,a:2253.14,b:2255.72}
   extend(t,tag,'wPhiHat',2255.68,2257.25)
   at('wEq',xe,y,s,t,2257.12,2258.31)
 }
 return {x,l,b,s,yu,k,xs,xf,yl,xe,xh}
}
const area=(()=>{
 let v=0
 for(let i=0;i<1000;i++)v+=.01*P(-5+.01*(i+.5))
 return v
})()
const qHeight=area*.1
function comparison(t,m){
 const {X,Y:f}=m
 const choose=win(t,2185.82,2191.46,.8)
 const x=choose>.01?marks.find(p=>p.x> -2&&p.x< -1.4).x:marks[0].x
 const up=win(t,2186.21,2190.62,.79),down=win(t,2190.77,2194.83,.71)
 for(const [p,tag,j] of [[up,'wLt',0],[down,'wGt',1]]){
  if(p<.001)continue
  const u=j?marks[0].x:marks.find(p=>p.x> -2&&p.x< -1.4).x
  const a=j?2190.75:2186.3,v=E(t,a,a+1.26)
  const l=X(u),h=f(P(u)),q=f(qHeight),sgn=j?1:-1
  scope(p,()=>{
     row(t,486,804,61,[['qLab',a,a+1], [tag,a+.93,a+1.38],['pNo',a+1.28,a+2.33]],.26)
     along(l,q,l,h,v,K,10)
     along(l,q,l,h,v,Y,5.2,1,18)
     disk(l,q,7,G)
     disk(l,h,7*v,R)
  })
 }
}
function board(t){
 const a=E(t,2091.58,2094.71),b=E(t,2224.18,2229.39),d=E(t,2248.73,2252.98)
 const x=485,m=box(x,668,740,310)
 scope(1-d,()=>{
    uniform(t,486,116,.92,1-E(t,2224.11,2226.33))
    drawing(t,1406-920*b,180-6*b,1)
    axis(m,E(t,2093.61,2095.83))
    trace(m,P,R,ramp(t,2095.11,2100.96),6.6)
    const reveal=win(t,2122.56,2136.68,1.26)
    const weights=E(t,2155.37,2159.64)
    const fade=E(t,2194.95,2198.41)
    const red=layout(513,297,55,['wP'])
    scope(1-weights,()=>mark('cPstar',695,341,60,t,2095.97,2098.16))
    scope(weights,()=>extend(t,{k:'wP',x:692,y:341,size:60,a:2154.54,b:2156.87},'cPstar',2194.96,2198.12))
    const q=m.Y(mix(1.51,qHeight,weights*(1-fade)))
    const v=E(t,2115.02,2118.08),l=m.X(-5)-5,r=m.X(5)+5
    ink('M '+l+' '+m.y+' V '+(q+18)+' Q '+l+' '+q+' '+(l+18)+' '+q+' H '+(r-18)+' Q '+r+' '+q+' '+r+' '+(q+18)+' V '+m.y,G,4.9,v)
    mark('wQ',m.X(4.51),q-44-65*win(t,2122.23,2137,1.18),58,t,2116.78,2118.73)
    trace(m,phi,C,ramp(t,2122.59,2127.72),4.9,reveal)
    for(const d of marks){
       const dt=2119.01+(d.time-2056.68)*2.09,dp=E(t,dt,dt+.21)
       chart.asterisk(m.X(d.x),m.y+24,7.6,Y,dp,2.5)
    }
    // Three visible samples picked out by the yellow markers, evaluated without moving them.
    for(let j=0;j<3;j++){
       const u=marks[j].x,z=2129.39+j*.94
       const yy=m.Y(phi(u))
       scope(reveal,()=>{
         along(m.X(u),m.y,m.X(u),yy,E(t,z,z+.82),C,3.4)
         disk(m.X(u),yy,7*E(t,z+.51,z+.98),C)
       })
    }
    scope(win(t,2141.19,2154.76,.91),()=>{
      row(t,486,800,59,[['wTends',2141.29,2142.88],['wUnderQ',2143.08,2146.96],
        ['wNE',2147.58,2148.57],['wUnderP',2148.47,2150.98]],.28)
    })
    for(let i=0;i<3;i++){
       const u=marks[i].x,a=2170.48+i*1.21,q=m.X(u)
       const k=win(t,a,2185.95,.78),y=m.Y(P(u))
       if(k>.001)scope(k,()=>{
          along(q,m.y,q,y,E(t,a,a+1.32),R,3.54,1)
          disk(q,y,7.3*E(t,a+.75,a+1.63),R)
          disk(q,m.Y(qHeight),7.8*E(t,2178.28+.44*i,2179.26+.44*i),G)
       })
    }
    comparison(t,m)
    slant(x,731,728,t,2241.12,2243.74,G,1-E(t,2245.02,2246.31))
    slant(x,731,728,t,2244.53,2247.69,Y,1-E(t,2248.73,2249.35))
 })
}
function title(t,x,y,size,a=1){
 letters('IMPORTANCE SAMPLING',x,y,size,W,t,2229.44,2238.77,a)
 slant(x,y+.97*size,12.82*size,t,2238.38,2240.49,G,a)
}
function main(t){
 const d=E(t,2248.73,2253.53),k=E(t,2224.44,2229.91)
 const z=E(t,2265.39,2269.36),x=mix(mix(1386,1086,d),1035,z),y=mix(mix(569,514,d),219,z),s=mix(mix(63,81,d),52,z)
 const eq=estimator(t,x,y,s)
 title(t,mix(1386,960,d),mix(157,95,d),56,1-E(t,2264.13,2266.04))
 slant(eq.k.x,eq.yu+107,eq.k.edge*2,t,2244.06,2245.57,Y,1-E(t,2248.12,2249.74))
 slant(x,eq.yl+117,398,t,2221.75,2223.32,Y,1-E(t,2224.02,2225.43))
 scope(1-E(t,2265.01,2266.36),()=>{
   const p=layout(526,722,63,[['wPhiBig',2261.89,2263.24],['wEq',2262.68,2263.65],['wUnderP',2263.31,2264.98]],.28)
   paint(t,p)
 })
}
function draw(t){board(t);main(t)}
module.exports={init,uniform,drawing,weight,estimator,title,draw}
