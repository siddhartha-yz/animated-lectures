// MacKay L09 pp.49–53. Increasing sigma runs upward in BOTH plots.
// The left-hand likelihood axis deliberately points to the left as on the board.
const S=require('./ink.cjs'),A=require('./gauss.cjs'),F=require('./field.cjs'),I=require('./integrate.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={mSig:['\\sigma_{N-1}',V],mP:['P(',G],mBrace:['\\{x_n\\}',G],mSep:['\\mid',G],mPair:['\\mu,\\sigma',C],mEnd:[')',G]}
const leftX=691,zeroY=762,mX=1438,m0=1056,m1=1817,sy=510,sx=479
const normal=.445,peak=normal*Math.sqrt(5/4)
const y=s=>zeroY-sy*s
const yML=y(normal),yPeak=y(peak)
function relative(s){
 if(s<=0)return 0
 // Integral over mu for a very broad flat prior, up to a constant.
 // Normalise the drawing by its own maximum. No numerical y labels on the board.
 return (peak/s)**4*Math.exp(2*(1-(peak/s)**2))
}
const X=s=>leftX-493*relative(s)
const pts=Array.from({length:241},(_,i)=>[X(1.11*i/240),y(1.11*i/240)])
function right(t,opt={}){
 const {label=1,rest=1,points=1}=opt
 mark('count',mX,82,65)
 const clear=win(t,2515.75,2522.61,1.46)
 along(m0,zeroY+21,m0,155+143*clear,1,Y,4.2,1,18)
 mark('sigma',m0-63,174+151*clear,63)
 along(m0-32,zeroY,m1,zeroY,1,C,4.2,1,19)
 mark('mu',m1-52,zeroY+65,68)
 for(let [i,h] of [.043,.022,.005].entries()){
   const path=F.contour(5,h).map(([x,s])=>[mX+sx*(x-1),y(s)])
   F.penpath(path,[Y,T,G][i],4.9,1,1,.072)
 }
 along(m0,yML,mX-16,yML,1,W,3.4,.8)
 along(mX,yML+18,mX,zeroY+26,1,R,3.4,.89*rest)
 disk(mX,yML,9.8,Y)
 for(let x of A.samples)line(mX+sx*(x-1),zeroY-12,mX+sx*(x-1),zeroY+10,G,3.9,points)
 mark('sdN',946,yML+32,62)
 along(994,yML+21,m0,yML,1,Y,3.3,.8)
 if(label>0)scope(label,()=>{
   mark('xbar',mX,zeroY+67,64,t,2493.64,2495.01)
   slant(mX,zeroY+98,65,t,2494.57,2495.42,G,win(t,2494.43,2496.74))
   slant(945,yML+78,99,t,2496.05,2496.86,Y,win(t,2496.01,2498.20))
   const hi=win(t,2502.19,2506.40,1.3)
   along(mX,yML-121,mX,yML-28,E(t,2502.24,2503.76),Y,3.7,hi,16)
 })
}
function left(t,opt={}){
 const {text=1,draw=1,retake=false}=opt
 const a=retake?1:E(t,2438.78,2440.17)
 along(leftX,zeroY+21,leftX,101,a,Y,4.1,1,18)
 mark('sigma',leftX+65,138,67,t,2440.12,2440.92)
 along(leftX,171,118,171,E(t,2445.73,2446.89),W,3.8,1,18)
 mark('mLike',408,97,73,t,2441.21,2445.23,text)
 // The chalk travels up from the low-sigma end, through the peak,
 // before he returns to it with a single horizontal stroke.
 const p=(retake?1:E(t,2453.64,2455.98))*draw
 F.penpath(pts,V,5.4,1,p)
 scope(.083*E(p,.91,1),()=>{
   c.lineTo(leftX,pts.at(-1)[1]);c.lineTo(leftX,zeroY)
   c.fillStyle=V;c.fill()
 })
 const q=retake?1:E(t,2464.27,2465.35)
 line(X(peak)-38,yPeak,leftX+14,yPeak,W,3.6,.74*q)
 disk(X(peak),yPeak,8.8*q,V)
 along(leftX+9,yPeak,leftX+37,yPeak-28,q,V,3.2)
 mark('mSig',leftX+132,yPeak-40,61,t,2465.36,2467.55)
 const n=win(t,2468.86,2474.22,1.29)
 slant(leftX+132,yPeak+4,139,t,2469.15,2470.38,V,n)
 slant(leftX+132,yPeak+4,139,t,2497.52,2498.34,V,win(t,2497.44,2499.83))
 const h=win(t,2505.71,2508.24)
 along(X(peak)-108,yPeak,X(peak)-23,yPeak,E(t,2506,2506.91),V,3.7,h,15)
}
function likelihood(t) {
 const u=E(t,2517.25,2520.96),fade=E(t,2553.86,2556.08)
 // Carry the same label from the five-sample contour over to the
 // probability it describes. The lecturer then singles out the word "of".
 const X=mix(mX,501,u),Y=mix(167,213,u)
 const x1=X-61
 scope(1-fade,()=>{
   letters('Likelihood of',x1,Y,55+9*u,W,t,2508.50,2512.59)
   mark('mPair',X+160+37*u,Y+5,60+10*u,t,2512.74,2514.79)
   slant(X+197,Y+53,158,t,2526.43,2527.61,C,win(t,2526.19,2554.03,1.28))
   if(t>=2519.16){
     const r=row(t,524,460,81,[['mP',2519.17,2519.61],['mBrace',2519.57,2520.12],['mSep',2520.06,2520.31,1,.13],['mPair',2520.29,2520.98,1,.13],['mEnd',2520.97,2521.22]],.014)
     const q=[[306,272],[204,307],[187,358],[r[0].x-32,415]]
     I.arrow(q,G,2520.46,2523.33,t)
     letters('data',r[1].x,369,48,G,t,2523.50,2524.92)
     along(r[3].x,317,r[3].x,395,E(t,2525.09,2526.23),C,3.7,1,15)
     under(r[1],t,2551.12,2552.98,G)
     under(r[3],t,2552.48,2554.43,C)
   }
   if(t>2530.15)scope(win(t,2530.33,2549.33,1.43),()=>{
      letters('likelihood',319,694,60,C,t,2531.08,2532.26)
      letters('probability',703,694,60,G,t,2532.14,2533.37)
      slant(320,748,270,t,2545.41,2546.67,C,win(t,2545.33,2548.53))
   })
 })
}
function after(t){
 // Repeat his label below the earlier marginal plot.
 letters('Marginal likelihood of',401,691,53,W,t,2554.94,2564.35)
 mark('sigma',687,693, 60,t,2564.22,2565.89)
 mark('mLike',470,797,72,t,2566.08,2569.81)
}
function pair(t){
 const ml=1-E(t,2515.49,2518.10),add=E(t,2554.92,2556.56)
 const inR=E(t,2435.89,2437.96)
 scope(inR,()=>right(t))
 if(t>=2508.45&&t<2556.29)likelihood(t)
 if(ml>0)scope(ml,()=>left(t))
 if(add>0)scope(add,()=>{
    slip(474,343,.746,()=>left(t,{text:1,retake:true}),490,440)
    after(t)
 })
}
module.exports={data,pair,right,left,relative,peak,m0,m1,mX,zeroY,yML,yPeak,sy,sx,leftX,X,y}
