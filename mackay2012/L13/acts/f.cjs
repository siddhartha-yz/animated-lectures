const S=require('./ink.cjs'),A=require('./f-before.cjs'),B=require('./f-board.cjs'),P=require('./f-program.cjs'),F=require('./f-width.cjs')
async function init(){await S.init({...A.data,...B.data,...P.data,...F.data})}
// The demonstration and the blackboard have genuinely different shapes
// for P*. Keep their common abscissa alive when changing coordinates.
function horizontal(u){
 const {X,a,b,y}=P.m
 const x=S.mix(X(a)-2,125+4*2.266,u)
 const end=S.mix(X(b)+24,125+710*2.266,u)
 const base=S.mix(y,666,u)
 S.along(x,base,end,base,1,S.W,S.mix(3,4.3,u),1,S.mix(15,17,u))
}
function draw(t){
 if(t<4181.65)A.scene(t)
 else if(t<4226.52){
    if(t<4186.84)S.scope(1-S.E(t,4181.65,4184.32),()=>A.names(t))
    S.scope(1-S.E(t,4224.25,4226.23),()=>P.before(t))
 }
 if(t>=4224.25&&t<4228.18)horizontal(S.E(t,4226.08,4228.16))
 if(t>=4228.18&&t<4527.65){
   S.scope(1-S.E(t,4524.63,4526.53),()=>{
     if(t<4229.17){
       // Preserve the red chalk trace in the upper part, omit the
       // redundant short arrow that would grow on top of the axis.
       S.c.beginPath();S.c.rect(0,0,1920,650);S.c.clip()
     }
     B.scene(t)
   })
   if(t<4229.17)horizontal(1)
 }
 if(t>=4524.63&&t<4527.98)horizontal(1-S.E(t,4526.15,4527.06))
 if(t>4526.25&&t<4809.29){
   if(t<4527.98)S.scope(1,()=>{
      // Introduce the ordinate and ticks while the horizontal scale settles.
      const u=1-S.E(t,4526.15,4527.06)
      S.c.translate(-14.936*u,-64*u)
      S.scope(1,()=>{
        S.c.beginPath()
        S.c.rect(0,0,1920,P.m.y-7)
        S.c.rect(0,P.m.y+7,1920,1080-P.m.y-7)
        S.c.clip()
        P.live(t)
      })
      // Keep the red left tail where it touches the horizontal axis.
      if(t>4527.04){
        S.c.beginPath();S.c.rect(0,P.m.y-7,1920,14);S.c.clip()
        P.plot(0,S.E(t,4527.04,4530.42))
      }
   })
   else P.live(t)
 }
 if(t>=4809.29)F.scene(t)
}
module.exports={init,draw}
