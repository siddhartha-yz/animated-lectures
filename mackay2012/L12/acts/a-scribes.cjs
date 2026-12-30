// The curling letters are hand-traced separately from the two a's and b on
// the board (source page 9). Deliberately preserve the unlike lower strokes.
// The close-ups travel directly from MacKay's handwritten example; they are
// not additional manuscripts or invented observations.
const {c,E,win,ramp,local,mix,scope,W,T,G,C,B,Y,V,ink,letters,mark,slant,along}=require('./ink.cjs')
const stems=[
 'M -14 -23 C -11 -38 1 -35 2 -24 C 3 -11 2 6 6 8 Q 11 11 15 6',
 'M -10 -17 Q 1 -30 2 -18 L 4 9'
]
const bowls=[
 'M 2 -14 C -8 -11 -16 6 -11 10 Q -6 12 3 3',
 'M 2 -14 Q -13 2 -8 6 Q -5 9 10 2'
]
function a(i,x,y,k,p,col,detail=0){
 if(p<=0)return
 local(x,y,k,()=>{
  ink(stems[i],col,1.85,Math.min(1,p*1.79))
  ink(bowls[i],col,1.85,Math.max(0,(p-.558)/.442))
  ink(bowls[i],i?Y:C,2.04,detail)
 })
}
function b(x,y,k,p){
 if(p<=0)return
 local(x,y,k,()=>{
  ink('M -3 -60 Q 0 -61 0 -48 Q -2 -11 1 3 Q 6 9 15 3 C 29 -8 16 -38 0 -25',W,1.88,p)
 })
}
function page(t,x,y,k,p){
 local(x,y,k,()=>{
   ink('M -131 -144 Q -130 -108 -129 -87 Q -121 87 -119 136 L -90 139 Q 23 139 104 148 Q 123 151 126 134 L 142 -148 Q 143 -163 126 -163 L -53 -159 Q -95 -157 -122 -153',T,1.63,p)
 })
}
function draw(t){
 const k=2.45,x=1305,y=471
 const close=E(t,331.12,335.93)
 // The drawing is magnified as a whole; isolate the ink from the two
 // miniature letters at their exact positions before comparing them.
 const X=mix(x,1262,close),Y0=mix(y,460,close),K=k+.25*close
 const m=E(t,342.84,348.42)
 const tx=mix(X,x,m),ty=mix(Y0,y,m),scale=mix(K,k,m)
 const ra=[tx-58*scale,ty-88*scale],rb=[tx+50*scale,ty-102*scale]
 scope(1-E(t,365.91,367.15),()=>{
   scope(1-E(t,325.14,327.52),()=>{
    mark('cthousand',1298,300,92,t,316.44,318.27)
    letters('manuscripts',1298,423,74,W,t,317.62,319.93)
    letters('transcribed by scribes',1298,586,54,C,t,318.66,321.54)
   })
   scope(1-E(t,363.7,365.11),()=>{
    page(t,tx,ty,scale,ramp(t,326.66,329.03))
   a(0,...ra,scale,ramp(t,329.04,330.38),W)
   b(ra[0]+18*scale,ra[1],scale,ramp(t,330.28,331.57))
   a(1,...rb,scale,ramp(t,338.52,339.75),W)
   local(rb[0],rb[1],scale,()=>{
     ink('M -17 16 Q -18 -23 -20 -34 L 14 -37 L 17 15 Q 0 10 -16 17',Y,1.8,ramp(t,337.11,338.53))
   })
   })
   scope(E(t,346.85,348.67),()=>{
    const v=E(t,347.28,350.18),d=1-E(t,351.05,353.77)
    const fold=E(t,362.61,365.87)
    const j=mix(283,460,d)-73*fold,l=mix(703,460,d)-237*fold
    const k2=mix(2.45,9.3,v)-4.75*fold
    along(116,504,837,504,E(t,348.21,349.7),T,2.8,1-E(t,351.71,353.61))
    a(0,mix(ra[0],j,v),mix(ra[1],479,v)+163*fold,k2,1,C)
    a(1,mix(rb[0],l,v),mix(rb[1],479,v)+163*fold+512*v*(1-v),k2,1,Y)
   })
 })
}
module.exports={draw,a,b,page}
