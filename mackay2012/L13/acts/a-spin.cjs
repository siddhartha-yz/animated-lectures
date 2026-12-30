// Nanomagnet in the preceding lecture (10 by 10 by 10). Project the sites,
// not a fictitious configuration of ± spins. Turn the same two sites to
// the reader for J_mn. The board remains for the entire energy calculation.
const S=require('./ink.cjs')
const {W,C,G,B,V,Y,T,R,O,K,c,E,mix,clamp,scope,slip,letters,slant,mark,line,along,stroke,win,ink,row,layout,paint,under,disk,rgb}=S
const data={
 sX:['\\underline{x}',C],sOpen:['E(x\\,;',Y],sClose:[')',Y],sJ:['\\underline{\\underline{J}}',G],
 sBeta:['\\beta',O],sArgs:['Z(',V],sEnd:[')',V],
 sXn:['x_n',G],sXm:['x_m',Y],sBnd:['J_{mn}',V],sH:['h_n',B],
 sXmn:['E(\\underline{x})',Y],sHalf:'\\tfrac{1}{2}',sS:'\\sum_{m\\ne n}',sN:'\\sum_n',
 sIn:'\\in',sSpace:['\\{-1,1\\}^N',C],sEq:'\\equiv',sIT:'\\frac{1}{T}',
 sE:['\\langle E\\rangle',Y],sE2:['\\langle E^2\\rangle',Y],
 sM:['\\langle m\\rangle',G],sM2:['\\langle m^2\\rangle',G],sEntropy:['S',V],
 sLog:'\\log',sRev:['\\frac{1}{P(x)}',R],sLE:'\\Big\\langle',sRE:'\\Big\\rangle',
 sTemp:['T',C],sEnerg:['E',Y]
}
const sites=Array.from({length:1000},(_,i)=>[i%10-4.5,Math.trunc(i/10)%10-4.5,Math.trunc(i/100)-4.5])
const cols=Array.from({length:25},(_,i)=>rgb('#2787E2','#62F0FA',i/24))
const {createCanvas}=require('../../core/base.cjs')
function pose(theta,a){
 const co=Math.cos(theta),si=Math.sin(theta),ca=Math.cos(a),sa=Math.sin(a)
 return ([u,v,w])=>{
   let i=co*u+si*w,d=-si*u+co*w,j=v*ca-d*sa,z=v*sa+d*ca,r=1/(1-z/56)
   return [i*r,j*r,z]
 }
}
let memo,layer
function texture(yaw,tilt,build){
 const frozen=build===1
 if(frozen&&memo?.yaw===yaw&&memo?.tilt===tilt)return memo
 const p=pose(yaw,tilt)
 memo=null
 if(!layer)layer=createCanvas(740,740)
 const ctx=layer.getContext('2d')
 ctx.clearRect(0,0,740,740);ctx.save()
 ctx.translate(370,370)
 const parts=[]
 for(let i=0;i<sites.length;i++){
   const z=sites[i],b=E(build,.012*(z[0]+4.5)+.017*(z[1]+4.5)+.069*(z[2]+4.5),.117+.012*(z[0]+4.5)+.017*(z[1]+4.5)+.069*(z[2]+4.5))
   if(b<.001)continue
   const [x,y,d]=p(z),u=clamp(.50+d/14)
   parts.push({u,x:x*46,y:y*46,r:(3.4+2.55*u)*b})
 }
 parts.sort((a,b)=>a.u-b.u)
 let last=-1
 for(const {u,x,y,r} of parts){
   const j=Math.round(u*24)
   if(j!==last){
     if(last!==-1)ctx.fill()
     ctx.fillStyle=cols[j]
     last=j
     ctx.beginPath()
   }
   ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2)
 }
 if(last!==-1)ctx.fill()
 ctx.restore()
 const result={layer,yaw,tilt}
 if(frozen)memo=result
 return result
}
function magnet(t){
 const b=clamp((t-228.52)/(235.56-228.52))
 if(!b)return
 const turn=E(t,229.31,246.41),single=E(t,269.12,275.51),wide=E(t,353.91,360.68)
 const yaw=-.16+.52*turn+.076*single-.20*wide
 const tilt=-.42-.037*single+.136*wide
 const tighten=E(t,242.08,249.55)
 const s=1-.066*tighten-.130*E(t,273.28,278.79)+.095*wide
 const x=413-27*tighten-8*single,y=437-82*E(t,273.79,279.36)+41*wide
 const m=texture(yaw,tilt,b)
 c.drawImage(m.layer,x-370*s,y-370*s,740*s,740*s)
 const p=pose(yaw,tilt)
 const endpoint=i=>{
   const [u,v]=p(sites[i]);return [x+46*s*u,y+46*s*v]
 }
 const [ax,ay]=endpoint(921),[bx,by]=endpoint(977)
 const v=E(t,238.29,240.76)*(1-E(t,283.25,287.43))
 scope(v,()=>{
   along(ax,ay,bx,by,v,K,13)
   along(ax,ay,bx,by,v,V,6.4)
   disk(ax,ay,16,K);disk(ax,ay,11,Y)
   disk(bx,by,16,K);disk(bx,by,11,G)
   const cx=(ax+bx)/2,cy=(ay+by)/2
   for(const [x0,y0,x1,y1,key,col,a] of [
      [cx-5,cy+3,207,cy+63,'sBnd',V,256.9],
      [ax-4,ay-4,207,ay-80,'sXm',Y,261.0],
      [bx+6,by-6,646,by-90,'sXn',G,262.7],
   ]){
     const sign=x1>x0?1:-1,u=E(t,a,a+1.36)
     along(x0,y0,x1-35*sign,y1,u,K,9)
     along(x0,y0,x1-35*sign,y1,u,col,4)
     const q=E(t,a+.64,a+1.82)
     disk(x1,y1,52*q,K)
     mark(key,x1,y1,key==='sBnd'?56:61,t,a+.72,a+1.84)
   }
   scope(win(t,268.28,274.25,.92),()=>{
     along(bx+7,by+7,640,by+78,E(t,268.28,269.53),K,9)
     along(bx+7,by+7,640,by+78,E(t,268.28,269.53),B,4.2)
     mark('sH',686,by+99,61,t,269.11,270.77)
   })
 })
}
function boltz(t){
 const fit=E(t,239.61,245.32),a=E(t,331.14,333.64),b=E(t,334.46,336.57)
 const pos=E(t,219.89,228.25)
 const move=-118*E(t,342.05,345.48)
 slip(1254+move,195+223*(1-pos),1+.08*(1-fit),()=>{
   mark('aP',993,195,87,t,223.21,224.71)
   mark('eq',1163,195,80,t,229.52,230.12)
   mark('aExp',1268,135,92,t,230.79,231.47)
   mark('minus',1323,87,56,t,231.67,232.12)
   mark('sBeta',1375,88,58,t,332.64,334.05)
   const up=row(t,1352+54*a,87,57,[['sOpen',235.48,238.33],['sJ',238.64,240.09],['sClose',240.06,240.58]],.048,0)
   const width=up.at(-1).r-1234+21
   along(1234,195,1234+width,195,E(t,242.95,243.43),W,4.4)
   // Insert beta without resetting the two Z arguments.
   const first=layout(1234+width/2,274,77,[['sArgs',243.48,244.15],['sJ',244.22,245.11],['sEnd',245.17,245.68]],.053)
   const last=layout(1234+width/2,274,77,[['sArgs',243.48,244.15],['sBeta',335.44,336.51],['comma',336.73,337.57],['sJ',244.22,245.11],['sEnd',245.17,245.68]],.053)
   for(const [i,j] of [[0,0],[1,3],[2,4]])last[j]=S.move(first[i],last[j],b)
   paint(t,last)
   under(last[1],t,343.08,345.47,O,.82)
   scope(win(t,338.25,340.79),()=>slant(1375,146,51,t,338.25,339.23,O))
   scope(win(t,373.08,378.59),()=>slant(1375,146,51,t,373.08,374.31,O))
 },1254,195)
 row(t,1663,208,71,[['sBeta',345.10,346.30],['sEq',346.32,346.93],['sIT',347.04,348.75]],.178)
}
function spin(t){
 const off=E(t,355.12,359.83)
 scope(1-E(t,403.38,405.35),()=>{
   scope(1-E(t,401.04,403.42),()=>magnet(t))
   boltz(t)
   const energy=row(t,1278,461,68,[
     ['sXmn',248.13,251.66],['eq',251.96,252.67],['minus',253.10,253.56],['sHalf',253.69,254.79],
     ['sS',254.93,258.68],['sBnd',259.01,260.85],['sXm',261.09,262.64],['sXn',262.70,264.02],
     ['minus',267.94,268.51],['sN',268.84,270.21],['sH',270.33,271.47],['sXn',271.53,272.77]
   ],.134)
   under(energy[5],t,260.76,266.94,V,.78)
   under(energy[10],t,272.57,275.63,B,.78)
   scope(1-E(t,401.04,403.42),()=>row(t,379,759,67,[['sX',275.21,275.96],['sIn',276.14,276.57],['sSpace',276.65,280.74]],.18))
   scope(1-off,()=>{
     const stats=layout(1275,719,62,[
        ['sE',294.09,295.78],['sE2',296.27,298.68,1,.52],['sM',303.13,305.45,1,.52],['sM2',309.53,311.78,1,.52],
        ['sEntropy',314.51,316.13,1,.84],['eq',317.41,318.11],['sLE',318.25,318.84],['sLog',318.94,319.86],
        ['sRev',320.07,323.31],['sRE',323.56,324.54],['aRsub',324.62,325.12,1,0]
     ],.124)
     stats.at(-1).y+=42
     paint(t,stats)
     under(stats[0],t,301.29,302.88,Y,.80)
     under(stats[1],t,299.71,301.38,Y,.80)
   })
   letters('most probable state',1263,680,61,W,t,363.28,364.98,win(t,363.16,368.26))
   scope(win(t,365.36,368.22),()=>slant(1263,677,539,t,365.36,366.96,R,1,5))
   letters('ground state',1263,680,67,C,t,377.19,379.06,win(t,377.19,382.98))
   const sample=row(t,1254,664,94,[['aSx',383.06,384.84],['aTilde',384.26,385.23],['aPr',385.33,386.28]],.253)
   letters('typical set',1254,796,57,W,t,387.37,388.97)
 })
}
module.exports={data,spin}
