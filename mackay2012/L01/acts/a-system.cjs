const {c,W,K,prep,T,tex,label,write,say,E,smooth,scope,win,local,mix,trace,ink,line,green,aqua,gold,red,lav}=require('./a-ink.cjs')
const {drawTrace,wave,noise}=require('./a-signal.cjs')
async function init(){
 for(const [id,v,col] of [['s',T`\boldsymbol{s}`,aqua],['t',T`\boldsymbol{t}`,aqua],['n',T`\boldsymbol{n}`,gold],['r',T`\boldsymbol{r}`,red],['guess',T`\boldsymbol{s}`,green]])await prep('av'+id,v,col)
}
function system(t){
 // Track the free space as the board fills; the diagram itself doesn't jump.
 const p=E(t,464,469.77),q=E(t,493.37,505.09),r=E(t,523.37,527)
 const mag=1.54-.36*p-.18*q
 const ctr=401+264*p+295*q
 const X=z=>960+mag*(z-ctr),Y=368+21*mag-39*r
 const props=[146,427,681,958,1232,1504,1779]
 const x=props.map(X)
 const [xs,xe,xt,xc,xr,xd,xhat]=x
 const text=(v,x,y,size,col,a,b)=>say(v,x,Y+y*mag,size*mag,col,t,a,b)
 const arrow=(i,j,a,b,col=W)=>trace(X(i),Y,X(j),Y,col,smooth(t,a,b),4*mag,17*mag)
 const frame=(x,col,a,b)=>local(x,Y,mag,()=>ink('M-126 83 L-126 -86 Q-10 -88 127 -85 L127 86 Q42 83 -126 85',col,4,smooth(t,a,b)))
 const v=(id,x,dy,a,b,mag2=1)=>write('av'+id,x,Y+dy*mag,89*mag*mag2,t,a,b)
 const dissolve=1-E(t,565.18,571.93)
 scope(dissolve,()=>{
  text('Source',xs,-183,49,W,437.97,440.45)
  text('message',xs,-127,49,W,440.5,443.42)
  v('s',xs,0,444.31,445.91)
  arrow(191,288,446.19,448.18)
  text('Encoder',xe,0,57,aqua,448.54,453.36)
  frame(xe,aqua,454.12,456.24)
  arrow(555,639,456.33,457.59)
  v('t',xt,0,457.59,459.43)
  text('Coded',xt,143,45,W,461.97,464.16)
  text('transmission',xt,194,45,W,464.16,467.62)
  arrow(728,821,468.33,469.99)
 })
 if(t<469.88)return
 // The channel frame survives until the binary example expands it.
 const zoom=E(t,570.5,575.68)
 const yy=Y+(465-Y)*zoom
 const cx=mix(xc,960,zoom)
 const m=mag+.97*zoom
 frameChannel(cx,yy,m,t)

 scope(dissolve,()=>{
  trace(xc,Y+225*mag,xc,Y+97*mag,gold,smooth(t,476.64,478.59),4*mag,20*mag)
  text('noise',xc,275,53,gold,478.78,482.21)
  v('n',xc,365,482.45,483.93)
  arrow(1084,1184,484.39,485.49)
  text('received',xr,-133,46,W,485.48,488.66)
  v('r',xr,0,488.81,490.85)
  // Link the noisy trace to the two variables while he erases room on the right.
  scope(win(t,491.19,504.95,1.75),()=>{
   drawTrace(xt,Y-154*mag,215*mag,56*mag,wave,aqua)
   const k=E(t,491.53,495.53)
   drawTrace(xr,Y+177*mag,215*mag,56*mag,z=>wave(z)+k*noise(z),red)
  })
  arrow(1278,1367,506.63,507.95)
  text('Decoder',xd,0,57,green,508.35,512.58)
  frame(xd,green,512.91,515.7)
  arrow(1630,1732,516.16,517.44)
  v('guess',xhat,0,517.95,519.11)
  // A caret on the same letter; avoid replacing it by a differently centred expression.
  ink('M '+(xhat-27)+' '+(Y-48)+' L '+xhat+' '+(Y-72)+' L '+(xhat+27)+' '+(Y-48),green,6,smooth(t,519.39,520.03))
  text('adds',xe,246,49,aqua,529.36,531.31)
  text('redundancy',xe,302,49,aqua,531.32,534.77)
  const bracket=win(t,538.67,554.15,2)
  scope(bracket,()=>{
   ink('M430 191 V137 H1502 V192',lav,4,smooth(t,538.72,543.18))

  })
  text('infers',xd,245,49,green,554.35,557.18)
  v('n',xd-95,313,557.23,558.03,.8)
  text('and',xd,313,49,W,558.17,559.43)
  v('s',xd+95,313,559.52,560.67,.8)
 })
}
function frameChannel(x,y,s,t){
 local(x,y,s,()=>{
  const p=smooth(t,470.22,471.95)
  ink('M-127 86 V-87 H127 V86 H-127',W,4,p)
  say('Channel',0,0,54,W,t,472.11,475.45)
 })
}
module.exports={init,system}
