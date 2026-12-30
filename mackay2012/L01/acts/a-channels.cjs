const {c,E,W,K,mix,scope,prep,label,write,stroke,ring,box,disk,line,local,poly,say,ink,fill,trace,ellipse,green,sky,aqua,gold,red,lav,teal,copper,smooth,win}=require('./a-ink.cjs')
const TAU=2*Math.PI
async function init(){
 await prep('acopies','10^{13}',gold)
 await prep('arepeat','\\times 40',gold)
}
function ear(){
 const d='M-45 -22 C-71 -112 59 -105 50 -21 C47 3 24 16 23 44 C21 93 -27 99 -38 57'
 ink(d,copper,6)
 ink('M-29 -36 C-11 -100 64 -49 18 -4 Q4 3 9 25 Q7 44 -12 48 M-18 28 Q16 8 -16 -7 L-25 -23 Q-28 -50 7 -32',copper,4.5)
}
function voice(t){
 poly(x=>[(x-.5)*236,Math.sin(Math.PI*x)**1.65*(52*Math.sin(16*x+t*3)+24*Math.cos(36*x+t*4)+19*Math.sin(65*x))],145,aqua,5)
}
function eye(t){
 const d='M-114 -4 C-29 -93 33 -93 114 -4 C36 68 -39 68 -114 -4Z'
 fill(d,W);ink(d,aqua,4)
 const x=6*Math.sin(t*.73)
 disk(x,-5,51,K);disk(x,-5,48,aqua)
 for(let i=0;i<40;i++){
  const a=i*TAU/40
  line(x+23*Math.cos(a),-5+23*Math.sin(a),x+44*Math.cos(a+.05),-5+44*Math.sin(a+.05),sky,3)
 }
 disk(x,-5,27,K);disk(x-12,-19,8,W)
 ink('M-97 -46 Q-4 -134 96 -47',W,4)
}
function neuron(){
 ink('M-118 15 Q-37 4 -17 -5 C-30 -25 -38 -45 -55 -64 M-22 -15 Q-21 -44 -8 -76 M-33 -31 L-73 -38 M-86 9 L-127 -14 M-65 7 L-103 34 M-35 1 L-64 56 L-93 64 M-62 52 L-56 79 M-3 1 Q-23 34 -20 75 M3 3 Q56 44 89 43 L126 25 M64 38 L92 75 M7 -4 Q30 -63 49 -60 L88 -83 M35 -51 Q58 -40 88 -51 M17 -5 L65 -7 L89 -24 L122 -19 M69 -8 L98 10',lav,4.3)
 const d='M-55 5 Q-10 1 -28 -30 Q-4 -6 -14 -55 Q-7 -10 36 -52 Q6 -5 53 -6 Q11 -2 47 29 Q-13 -5 -19 49 Q-12 8 -55 5Z'
 fill(d,lav);disk(0,1,10,K);disk(-2,1,5,aqua)
}
function helix(t){
 const strand=(x,b)=>[-143+286*x,(b?-1:1)*42*Math.sin(TAU*(x*1.55+t*.097))]
 for(let i=0;i<=18;i++){
  let q=i/18
  line(...strand(q,0),...strand(q,1),i%3?W:gold,3.2,.83)
 }
 for(let k=0;k<2;k++)poly(x=>strand(x,k),100,k?aqua:green,6)
}
function body(t){
 const p=E(t,94.2,97.4),q=E(t,108.6,111.45),s=1.26-.22*p-.04*q
 const y=429-164*p-92*q
 scope(E(t,81.81,82.4),()=>{
  local(269,y,s,()=>voice(Math.min(t,94.8)))
  say('Voice',559,y,79*s,aqua,t,85.66,87.23)
  trace(752,y,1170,y,W,smooth(t,87.26,88.08),5)
  say('ear',1354,y,79*s,green,t,88.11,90.22)
  scope(E(t,88.7,90.12),()=>local(1617,y,s,ear))
  say('air',960,y-85,60,gold,t,91.01,92.97)
  scope(win(t,90.21,94.4),()=>{
   for(let i=0;i<12;i++){
    const p=((t-90.21)*.43+i/12)%1
    local(737+422*p,y,1,()=>ink('M0 -32 Q26 0 0 32',aqua,2.6,1,.85*Math.sin(p*Math.PI)))
   }
  })
 })
 if(!p)return
 const m=613-q*191
 scope(E(t,96,97.95),()=>local(299,m,.98,()=>eye(Math.min(t,108.8))))
 say('eye',559,m,76,aqua,t,97.17,98.85)
 trace(752,m,1170,m,W,smooth(t,98.9,99.73),5)
 say('brain',1354,m,76,green,t,99.87,102.53)
 scope(E(t,100.18,102.12),()=>local(1617,m,1,neuron))
 scope(win(t,103,109.77,.69),()=>{
  const z=325*((t-103)*.75%1)
  poly(x=>[752+398*x,m+95+Math.sin(Math.PI*x)**.3*(-70*Math.exp(-((398*x-z)**2/117))+27*Math.exp(-((398*x-z-20)**2/245)))],225,lav,4.3)
 })
 if(!q)return
 scope(E(t,110.85,113.23),()=>local(299,688,.95,()=>helix(t)))
 say('DNA',559,688,76,aqua,t,112.4,114.19)
 write('acopies',299,799,64,t,114.57,116.52)
 for(let j of [0,1]){
  const yj=688+(j-.5)*188
  trace(752,688,1170,yj,W,smooth(t,114.39+j*1.68,115.74+j*1.69),5)
  say('DNA',1354,yj,68,green,t,123.13+j*1.99,125.12+j*2.05)
  scope(E(t,122.9+j*1.92,124.97+j*1.91),()=>local(1617,yj,.84,()=>helix(t)))
 }
 write('arepeat',957,809,62,t,130,131.12)
}
function antenna(){
 ink('M-76 72 L-40 14 L4 72 Z M-99 76 L30 76 M-60 51 L-23 51',aqua,5.8)
 const d='M-85 -80 Q-95 66 85 42Z'
 fill(d,aqua);ink(d,W,4);ink('M-82 -76 L46 -66 L80 39 M-39 -9 L46 -66',W,4)
 disk(46,-66,9,gold)
}
function rover(){
 const rust='#E97352'
 fill('M-178 76 Q-99 37 -43 59 Q22 74 55 60 Q101 38 175 67 L126 86 L59 77 L-32 91Z',rust,.68)
 ink('M-139 81 Q-70 55 0 78 L101 64 M-71 -31 V-91 H-46 V-32 M56 -16 L69 -64 L86 -16',W,4.2)
 box(-94,-98,64,24,gold,1,6);disk(-80,-86,8,K);disk(-48,-86,8,K)
 ink('M-92 43 L-64 2 L9 36 L45 -1 L92 43 M-84 39 L-6 14 L2 43 M-98 -12 L-128 -2 L-143 22',W,6)
 fill('M-114 -31 H108 L82 4 H-76Z',gold)
 for(const y of [-44,-37])line(-127,y,123,y,aqua,4)
 for(const x of [-90,2,90]){
  disk(x,48,28,K);ring(x,48,24,W,6);disk(x,48,11,copper)
  for(let i=0;i<12;i++)local(x,48,1,()=>line(25,0,29,0,W,4),i*TAU/12)
 }
}
function phone(right){
 c.save();if(right)c.scale(-1,1)
 const d='M-82 64 C-110 -22 -36 -117 59 -85 C72 -81 77 -52 67 -41 C53 -32 39 -40 24 -45 C1 -57 -54 8 -37 31 Q-14 58 -32 71 Q-73 92 -82 64Z'
 fill(d,right?green:aqua)
 ink('M25 -84 Q18 -64 28 -42 M-88 35 Q-54 36 -36 24',K,5)
 for(let i=0;i<12;i++)local(47,-62,1,()=>disk(13,0,2.35,K),i*TAU/12)
 ink('M-40 76 C-37 101 -7 91 -10 69 C-13 32 -47 96 4 90 Q29 86 16 61 C2 35 -7 92 33 81 Q53 75 46 56 C39 30 21 89 65 70 Q81 62 80 46',W,3.5)
 c.restore()
}
// A drive viewed from above, with alternating domains on concentric tracks and a pivoted arm.
function drive(t,turn=1,caseCol=aqua){
 box(-112,-109,224,218,'#0A2130',1,24)
 ink('M-87 -109 H87 Q112 -109 112 -84 V84 Q112 109 87 109 H-87 Q-112 109 -112 84 V-84 Q-112 -109 -87 -109',caseCol,4.7)
 for(let x of [-95,95])for(let y of [-91,91])disk(x,y,4.6,W)
 disk(-13,-9,88,'#124463')
 for(let r of [87,72,57,42])ring(-13,-9,r,caseCol,r===87?3:1.7)
 for(let j=0;j<3;j++)for(let i=0;i<18;i++){
  const angle=i*TAU/18+t*1.8+2*j
  ring(-13,-9,80-j*15,((i*(j+2)+3*j)%11)<5?gold:sky,5,.95,.031,angle)
 }
 disk(-13,-9,25,W);disk(-13,-9,16,K);disk(-13,-9,7,caseCol)
 local(70,64,1,()=>{
  fill('M-14 9 L-58 -85 L-57 -107 L-41 -94 L14 -6Z',W)
  ink('M-5 -10 L-44 -82',caseCol,5)
  disk(0,0,18,K);ring(0,0,17,W,4);disk(0,0,7,red)
 },turn*.31*Math.sin(1.62*t))
}
function space(t){
 const hold=1-E(t,232.5,235.4)
 scope(hold,()=>{
 const u=E(t,167.2,170.77),v=E(t,188,191.4)
 const y=424-161*u-88*v,s=1.36-.31*u-.05*v
 const s0=E(t,137.3,139.26)
 scope(s0,()=>local(1670,y+100-100*s0,.98,rover))
 scope(E(t,144.65,146.37),()=>local(266,y,s,antenna))
 say('Antenna',560,y-25,65,aqua,t,145.64,148.71)
 say('on Earth',560,y+54,52,aqua,t,160.81,163.6)
 trace(742,y-9,1169,y-9,W,smooth(t,149.22,150.91),4)
 say('vacuum',953,y-75,54,gold,t,151.03,153.82)
 say('Mars rover',1338,y,57,copper,t,154.61,158.31)
 trace(1169,y+65,742,y+65,W,smooth(t,158.45,160.29),4)
 for(const [a,b,sign] of [[153.8,156.26,1],[163.1,165.78,-1],[215.6,218.54,1]]){
  const k=smooth(t,a,b)
  if(k>0&&k<1)for(let j=0;j<3;j++)local(956+sign*(-167+331*k-17*j),y+28-37*sign,sign,()=>ink('M-3 -26 Q20 0 -3 26',gold,4,1,Math.sin(k*Math.PI)))
 }
 const y2=621-183*v
 for(let j=0;j<2;j++){
  scope(E(t,170.62+1.6*j,172.33+1.59*j),()=>local(j?1600:266,y2,1,()=>phone(j)))
  say('phone',j?1338:560,y2,67,j?green:aqua,t,j?182.59:179.26,j?184.91:181.49)
 }
 say('copper wire',955,y2-71,59,copper,t,173.49,178.42)
 trace(742,y2,1169,y2,copper,smooth(t,178.82,182.4),5)
 scope(win(t,218.65,221.05,.28),()=>trace(742,y2,1169,y2,gold,E(t,218.65,220.76),6))
 })
 const y3=716
 const power=mix(0,4,E(t,206,210))+mix(0,6,E(t,211,215))+mix(0,3,E(t,221,226))
 scope(E(t,189.8,192),()=>local(266,716-252*E(t,234.82,237.28),1,()=>drive(power)))
 scope(hold,()=>{
 say('magnetized film',951,y3-64,59,gold,t,193.06,198.02)
 say('disk drive',951,y3+64,58,aqua,t,201.31,205.5)
 trace(608,y3,1288,y3,W,smooth(t,210.75,214.9),5)
 })
 scope(E(t,211.05,214.38),()=>local(1600,716-252*E(t,234.82,237.28),1,()=>drive(power-1.71)))
 say('later',1374,y3,50,green,t,224.19,225.69,hold)
}
function channels(t){
 if(t<139.3)scope(1-E(t,136.5,139.23),()=>{const u=E(t,135.77,138.95);c.translate(10*u,62*u);c.scale(1-.17*u,1-.17*u);body(t)})
 if(t>137.3)space(t)
}
module.exports={init,channels,space,voice,phone,drive}
