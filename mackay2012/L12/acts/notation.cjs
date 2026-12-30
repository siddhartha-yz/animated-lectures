// Board p.14 and the red notation on slide p.15. Keep P fixed as the
// distribution of interest; x changes meaning at 731–749 seconds.
const S=require('./ink.cjs')
const {W,C,Y,G,V,B,R,T,c,M,E,win,mix,pulse,letters,scope,ink,hand,along,fly,slant,clamp,ramp,
   mark,row,at,layout,paint,move,line,ring,disk,brace,load,geom}=S
const {box,P,axis,trace}=require('./density.cjs')
const {extend}=require('./extend.cjs')
async function init(){
 await load({
  dP:['P',R],dPs:[M`P^*`,R],dPx:[M`P(\mathbf x)`,R],
  dPsx:[M`P^*(\mathbf x)`,R],dZ:['Z',Y],dEq:'=',dX:[M`\mathbf x`,R],
  dEng:[M`e^{-E(\mathbf x)}`,R],dE:[M`E(\mathbf x)`,R],
  dA1:['1',C],dA2:['2',G],dA4:[M`K=4`,C],dA7:[M`K=7`,C],
  dZ4:[M`Z_{4}`,Y],dZ7:[M`Z_{7}`,Y],
  dTheta:[M`\theta`,C],dCc:[M`\mathbf c`,G],
  dL:'(',dR:')',dComma:',',
  dMu0:[M`\boldsymbol\mu`,C],dsigma:[M`\boldsymbol\sigma`,V],dpi0:[M`\boldsymbol\pi`,Y]
 })
}
function ratio(t,x,y,s,opt={}){
 const born=opt.born!==false,energy=!!opt.energy
 const u=E(t,734.76,736.64),v=E(t,736.49,737.84),q=energy?E(t,811.71,815.52):0
 const gap=.31*s,width=mix(geom.dP.w,geom.dPx.w,u)*s
 const width2=Math.max(geom.dZ.w,mix(geom.dPs.w,geom.dPsx.w,v))*s+.28*s
 const total=width+gap*2+geom.dEq.w*s+width2
 const span=q*(geom.dEng.w*s+geom.dEq.w*s+2*gap+.28*s)
 const l=x-(total+span)*.5
 const left={k:'dP',x:l+width*.5,y,size:s,a:born?646.42:-1,b:born?647.52:0}
 const mid=l+width+gap+.5*s*geom.dEq.w
 const r=l+total,cen=r-width2*.5
 const right={k:'dPs',x:cen,y:y-.93*s,size:s,a:born?648.47:-1,b:born?650.56:0}
 extend(t,left,'dPx',734.76,737.56)
 at('dEq',mid,y,s,t,born?647.68:-1,born?648.43:0)
 extend(t,right,'dPsx',736.49,738.83)
 const frac=born?E(t,650.59,651.43):1
 along(r-width2,y,r,y,frac,W,4.15)
 at('dZ',cen,y+s*.87,s,t,born?651.34:-1,born?653.11:0)
 if(energy){
  const ex=cen+width2*.5+2*gap+s*geom.dEq.w,ew=s*(geom.dEng.w+.28)
  at('dEq',r+gap+.5*s*geom.dEq.w,y,s,t,813.86,815.76)
  at('dEng',ex+ew/2,y-s*.93,s,t,815.21,818.12)
  along(ex,y,ex+ew,y,E(t,817.99,818.76),W,4.1)
  at('dZ',ex+ew/2,y+s*.87,s,t,818.49,819.49)
 }
 return {left,mid,right,cen,x,y,s,l,r,width,width2}
}
function end(t,opts={}){
 const x=505,y=413,s=97
 const u=E(t,793.74,799.51),w=E(t,790.68,795.51)
 const m=box(1410,619,735,423)
 const eq=ratio(t,opts.x??mix(470,x,u),opts.y??mix(548,y,u),opts.s??mix(89,s,u),opts)
 scope(opts.alpha??1,()=>{
  axis(m,E(t,795.79,798.34))
  trace(m,P,R,ramp(t,797.47,801.83),7.1)
 })
 return eq
}
module.exports={init,ratio,end}
