const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// 2178–2416.5. The two failure events, before bounding or averaging.
// Only a ticket IN the bag counts in the second event.
const {ticket,bag}=require('./c-tickets.cjs')
const {syndrome}=require('./c-decode.cjs')
async function init(){
 await load({faI:[math`P_{\mathrm I}`,C],faII:[math`P_{\mathrm{II}}`,V],faIn:math`\in`,faOut:math`\notin`,
 faT:['T',G],faQ:[math`\tilde{\mathbf n}`,O],faR:[math`\mathbf n`,Y],faN:[math`\ne`,W],faGt:['>',W]})
}
function tiny(){row(1,0,0,100,'Hmat Hn',.1)}
function seek(t){
 const q=E(t,2182.84,2185.56)
 const a=E(t,2193.06,2194.2),down=E(t,2199.95,2203.48)
 const opt=win(t,2187.35,2192.07,1.6)
 const c1=E(t,2210.55,2214.12),d=E(t,2221.21,2225.38)
 const cardX=1329,cardY=363
 scope(1-E(t,2227.79,2234.93),()=>{
  scope(E(t,2178.26,2181.07),()=>{
   bag(t,456,451,.846,{flip:1,back:tiny,focus:2181.2})
   if(q>0){
    const [x,y]=arc([422,299],[cardX,cardY],q,-84)
    ticket(t,x,y,.32+.64*q,-.12*(1-q),1-a,0,{back:()=>syndrome(t),outline:down>.55?Y:null})
    for(let j=0;j<2;j++){
     let r=win(t,2187.27+.68*j,2192.37-.45*j,1.19)
     scope(r,()=>{
      const [u,v]=arc([417+j*40,341],[1308,546+147*j],r,-45)
      ticket(t,u,v,.32+.47*r,.15*(1-r),1,j+1,{back:()=>dot('Hz',0,0,86)})
     })
    }
   }
  })
  dot('Hnh',1330,612,97,t,2194.49,2195.71,1-E(t,2199.37,2203.89))
  rule(t,1330,457,1330,540,2194.34,2195.14,O,4,1-E(t,2198.76,2200.49),19)
 })
 scope(win(t,2200.21,2235.58,2),()=>{
  rule(t,920,372,813,372,2207.2,2209.1,Y,4,1,20)
  rule(t,848,338,895,401,2209.06,2209.91,R,6)
  rule(t,895,342,848,403,2209.78,2210.59,R,6)
  letters('winning ticket',1329,182,60,W,t,2205.78,2209.64)
  row(t,1329,609,91,[['cwOK',2216.52,2220.42]])
  row(t,1329,750,79,[['sye',2226.52,2228.12]])
 })
}
function illustrate(t){
 // Miniatures stay on the right while MacKay writes "Probability of error".
 const q=E(t,2248.36,2252.74)
 const a=E(t,2252.63,2254.56),flip=E(t,2254.1,2255.81)
 const x=1405
 scope(win(t,2236.49,2265.79,3.28),()=>{
  bag(t,x,447,.82,{flip:1,back:tiny})
  const [xx,yy]=arc([763,492],[x,297],q,-218)
  scope(E(t,2241.83,2244.26),()=>{
   ticket(t,xx,yy,.627,-.063+.08*q,flip,0,{outline:Y,front:()=>dot('Hn',0,0,96),back:()=>dot('Hz',0,0,95)})
   rule(t,763,641,763,575,2245.28,2246.51,Y,3.3,1-q,17)
  })
  scope(a,()=>ticket(t,x+22,478,.627,.13,flip,3,{outline:O,front:()=>dot('cwTilde',0,0,96),back:()=>dot('Hz',0,0,95)}))
  scope(flip,()=>row(t,864,708,65,[['Hn',2256.39,2257.16],['hQ',2257.15,2257.81],['cwTilde',2257.82,2258.89]]))
 })
}
function board(t){
 // x positions deliberately leave room for the explicit (H) he inserts at 2403.
 const txt=(word,x,y,size,col,a,b)=>letters(word,x,y,size,col,t,a,b)
 const p=E(t,2260.13,2263.86)
 txt('Probability of error',mix(427,391,p),mix(195,135,p),71-5*p,W,2233.77,2239.66)
 dot('heq',756,133,81,t,2263.78,2264.64)
 dot('faI',987,135,97,t,2271.71,2273.23)
 dot('hplus',1213,133,75,t,2273.41,2274.05)
 dot('faII',1452,135,96,t,2274.16,2275.61)
 row(t,1622,133,80,[['hopen',2401.75,2402.34],['Hmat',2402.28,2403.4],['hclose',2403.34,2403.93]],.05)
 const x=971
 txt('Prob. that',x,291,54,C,2278.54,2280.89)
 dot('Hn',x-108,390,68,t,2280.94,2281.82)
 txt('is not',x+39,390,59,W,2282.08,2284.1)
 txt('in the bag',x,479,59,W,2284.12,2286.92)
 txt('of this',387,277,65,W,2294.75,2296.77)
 txt('code',387,364,65,W,2296.97,2298.82)
 txt('with',333,471,61,W,2298.92,2299.94)
 dot('Hmat',465,470,74,t,2300.23,2301.5)
 underline(t,465,526,89,2301.45,2301.91,G,4)
 rule(t,x,653,x,557,2315.96,2317.14,C,3.9,1,20)
 txt('independent',x-18,707,55,C,2317.06,2319.09)
 txt('of',x-46,785,55,W,2319.17,2319.62)
 dot('Hmat',x+33,786,64,t,2319.75,2320.62)
 const rx=1532
 dot('Hn',rx-173,292,66,t,2327.04,2328.43)
 txt('is in the bag',rx+39,291,55,W,2328.42,2333.24)
 txt('but other',rx-56,385,55,W,2333.39,2337.12)
 dot('cwTilde',rx+118,382,63,t,2337.15,2338.52)
 // "Whoops" as he inserts "are" and re-points the word under it.
 txt('are',rx+212,385,54,V,2343.75,2344.77)
 txt('also',rx-144,471,55,W,2339.28,2341.19)
 txt('in the bag',rx+55,471,55,W,2341.46,2347.08)
 rule(t,rx,525,rx,570,2347.02,2348.12,V,3,1,16)
 row(t,rx,628,78,[['Hmat',2349.06,2349.87],['cwTilde',2349.89,2351.02],['heq',2351.08,2351.54],['Hz',2351.63,2353.14]],.121)
 row(t,rx,776,65,[['Hmat',2354.12,2354.92],['hopen',2354.96,2355.34],['Hn',2355.41,2356.22],['hNeg',2356.3,2356.84],['cwTilde',2356.93,2357.83],['hclose',2357.81,2358.37],['heq',2358.44,2358.97],['zeroB',2359,2359.91]],.088)
}
function draw(t){
 if(t<2236)seek(t)
 if(t>=2233.72)board(t)
 if(t>2236&&t<2266)illustrate(t)
}
module.exports={init,draw,board}
