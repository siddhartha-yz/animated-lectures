// pp.71–77. The two titles are bibliographic details quoted by the speaker.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,layout,paint,move,geom,local,hand}=require('./ink.cjs')
const {orange,chalk}=require('./g-law.cjs')
const old=require('./g-resume.cjs'),board=require('./h-board.cjs')
const {cursive}=board
const {disc}=require('./a-disc.cjs')
const {clause}=require('./script.cjs')
async function init(){
 await old.init();await board.init()
 await load({hj95:['1995',Y],hj62:['1962',Y],hj96:['1996',Y]})
}
function first(t){
 if(t>=5357)return
 scope(1-E(t,5328.61,5331.14),()=>old.draw(5326.5))
 if(t<5328.4)return
 const q=E(t,5329.76,5332.94)
 const up=E(t,5337.54,5341.83)
 const u=1-E(t,5352.6,5355.76)
 scope(u,()=>{
  // Start the date below the familiar posterior; it comes to rest beside
  // the journal name only after the P_1 expression has vacated that line.
  mark('hj95',1534-95*q,753-561*q-96*up,82-14*q-7*up,t,5328.48,5329.98)
  letters('Electronics Letters',725,193-96*up,67-7*up,C,t,5330.91,5332.67)
  letters('March',1228,193-96*up,64-7*up,W,t,5331.36,5332.59)
  letters('Free energy minimisation algorithm',960,367-148*up,80-12*up,W,t,5332.53,5334.63)
  letters('for decoding and cryptanalysis',960,478-161*up,80-12*up,W,t,5334.19,5336.51)
  letters('D.J.C. MacKay',960,651-219*up,61-8*up,Y,t,5336.67,5338.37)
 })
 const approach=win(t,5341.22,5351.78,1.08)
 scope(approach,()=>{
  mark('gLaw1',487,654,83,t,5341.41,5343.01)
  mark('grQt',1436,654,83,t,5343.33,5344.81)
  fly([[1297,654],[1115,705],[800,610],[622,654]],E(t,5344.09,5346.81),G,4.85,20)
  letters('variational methods',960,571,59,V,t,5344.18,5345.91)
  letters('Hopfield network',960,758,64,C,t,5347.65,5349.53)
 })
}
function terms(t){
 if(t<5352.58||t>5464.52)return
 const up=E(t,5372.15,5378.24)
 const unit=E(t,5394.94,5399.07)
 const q=E(t,5414.62,5419.23)
 const join=E(t,5426.4,5431.28)
 const end=1-E(t,5461.69,5463.96)
 const clear=1-E(t,5438.26,5441.34)
 const sh=E(t,5441.16,5444.25)
 const offset=1-E(t,5414.9,5418.53)
 const focus=win(t,5360.76,5365.04,.85)
 const initial=win(t,5358.62,5361.43,.68)
 scope(end,()=>{
  board.generators(t,1053-442*unit,374-122*up+132*sh,1095-241*up-119*unit,477-89*up-37*unit,5353.58,{left:focus,right:initial})
  letters('low-density generator matrix codes',960,731,66,C,t,5365.27,5367.96,
           1-E(t,5374.46,5378.18))
  const radford=win(t,5381.81,5388.14,1.04)
  letters('Radford Neal',958,761,70,Y,t,5382.21,5383.82,radford)
  const x=960-362*unit,y=594-75*q
  scope(clear,()=>{
    const xx=300-133*unit
    mark('grQ',xx,y-41,82-9*unit,t,5376.18,5378.74)
    fly([[x-404+121*unit,y+2],[x-479+148*unit,y+26],[xx+184-32*unit,y-76],[xx+114-20*unit,y-42]],E(t,5378.37,5381.64),G,4.45,18)
    cursive(t,'can we do better than',x-3+20*unit,y,.663-.163*unit,5386.11,5389.22)
    letters('VFE',x+430-73*unit,y-3,62-9*unit,V,t,5389.02,5390.17)
    hand('min',x+546-84*unit,y+16,.454,t,5390.12,5390.69,V)
    cursive(t,'?',x+622-85*unit,y-2,.781,5390.68,5391.37)
    ink('M '+(x+568)+' '+(y+5)+' l 17 24 l 42 -79',G,5.5,E(t,5417.79,5420.82))
    const gg=win(t,5433.38,5436.29,.572)
    slant(x+404,y+61,219,t,5433.57,5434.86,V,gg,4.59)
    cursive(t,'sum-product algorithm',x+22,y+181,.816,5424.73,5428.72,G)
    slant(x+22,y+243,809,t,5436.28,5437.1,G,win(t,5436.21,5439.14,.437))
  })
  scope(offset,()=>{
    fly([[1148,180],[1091,252],[1083,132],[1013,208]],E(t,5398.46,5400.72),chalk,4.56,17)
    cursive(t,'can we do better than this?',1498,147,.531,5398.88,5402.45)
  })
  const first=E(t,5399.83,5411.43)
  const second=E(t,5428.74,5437.13)
  const retract=E(t,5412.72,5419.48)
  const x0=1552,y0=515-93*q
  // p.82 is the same sparse branching drawing seen at the opening.
  // Reuse it as MacKay says "sparse graph" rather than assume unshown
  // row indices in the hand-sketched rectangular matrix.
  const trace=10.63*first
  if(t>5399.87)disc(trace,x0,y0,276-34*retract+41*second,-.013+.104*join,clear)
  const fade=win(t,5402.28,5413.19,.837)
  letters('message passing',1552,839,51,C,t,5403.21,5405.51,fade)
  if(t>=5440.19){
    const u=E(t,5441.42,5444.1)
    fly([[1166,221],[1091,252],[1083,132],[1013,208]],u,chalk,4.12,17)
    cursive(t,'can we do better than this?',1500,206,.512,5442.86,5446.44)
    board.sparse(t,1514,508,632,349,5445.31)
    letters('low-density generator matrix codes',528,716,51,C,t,5452.28,5455.42,1-E(t,5458.14,5460.76))
  }
 })
}
function next(t){
 if(t<5457.81||t>5491.48)return
 const carry=E(t,5468.73,5473.34)
 const begin=E(t,5473.48,5476.96)
 const out=1-E(t,5488.32,5490.71)
 const narrow=1-.249*E(t,5486.19,5488.47)
 const x=960-227*carry
 scope(out,()=>{
  c.translate(960*(1-narrow),0);c.scale(narrow,narrow)
  mark('hj62',960+322*carry,388-131*carry-81*begin+384*(1-E(t,5462.71,5465.59)),105-22*carry,t,5462.37,5463.88)
  letters('Bob Gallager',x,568-311*carry-81*begin,84-13*begin,G,t,5465.34,5467.51)
  letters('Low Density Parity Check Codes',960,478-151*begin,74-11*begin,C,t,5471.17,5473.76)
  slant(960,539-151*begin,837,t,5478.17,5479.37,C,1-E(t,5480.42,5482.43))
  mark('hj96',1435,496,68,t,5475.86,5477.12)
  letters('Electronics Letters',592,498,58,W,t,5476.91,5479.72)
  letters('August',1198,498,58,W,t,5478.03,5479.57)
  letters('D.J.C. MacKay and R.M. Neal',960,611,62,G,t,5477.1,5479.96)
  letters('Near Shannon limit performance',960,730,63,Y,t,5479.66,5482.88)
  letters('of low density parity check codes',960,819,62,Y,t,5482.43,5485.17)
 })
}
function draw(t){first(t);terms(t);next(t)}
module.exports={init,draw}
