'use strict'
// Original cutaway-style redraw of the wire, hollow components, pallet
// and overhead welding plant on p.119. All extents are for drawing.
const {c,E,mix,scope,local,clamp,shape,face,ink,stroke,line,curve,rule,rect,box,letters,disk,G,C,B,R,Y,O,W}=require('./ink.cjs')
const ice='#CCEFFC',mid='#7294C6',deep='#253E66',steel='#5A9BC8',edge='#98E3FF'
const bronze='#FE9E43',gold='#FFE76C'
function ellipse(x,y,a,b,col,sw,p=1,fill=null,r=0){
 if(p<=.001)return
 c.beginPath();c.ellipse(x,y,a,b,r,Math.PI*1.2,Math.PI*(1.2+2*p))
 if(fill&&p>.63)scope(E(p,.63,1),()=>{c.fillStyle=fill;c.fill()})
 stroke(col,sw)
}
function spool(t,x,y,s,a,b){
 const p=E(t,a,b)
 local(x,y,s,()=>{
  for(let j=0;j<11;j++){
   const u=E(p,j*.041,j*.041+.334)
   const h=j*7.3
   if(!u)continue
   ellipse(-17+h*.139,99-h,177+.98*j,37.2,bronze,3.57,u,'#37150A',.033*(j%2))
   ink('M-183 '+(97-h)+'q67 62 284 26',j%2?gold:'#FFD492',2.49,u)
  }
  for(let j=0;j<6;j++){
   const u=E(p,.251+.063*j,.653+.065*j)
   if(!u)continue
   ellipse(-2+j*8.3,16-j*20.6,187,36-j*3.64,j%2?gold:bronze,3.61,u,null,.132+j*.034)
  }
  ink('M-129 -154 Q-161 -187 -46 -144 C62 -100 133 -60 219 -35',gold,3.67,E(p,.623,1))
 })
}
function shell(t,x,y,s,a,b,hot=0){
 const p=E(t,a,b)
 if(p<.001)return
 local(x,y,s,()=>{
  // Lower piece, clearance, machined upper piece. Short strips
  // follow the elliptical front rims; none are a radial glow.
  shape('M-188 18 Q-189 54 -183 99 C-178 177 175 177 181 99 L189 20Z',deep,mid,3.42,E(p,0,.46))
  shape('M-135 45L-130 134 Q-101 142 -84 143 L-87 44Z','#436296',null,0,E(p,.23,.45))
  shape('M0 76 L1 157 Q26 157 37 155 L35 66Z',steel,null,0,E(p,.22,.45))
  shape('M145 41 L142 135 Q170 124 182 104 L189 29Z','#111F3D',null,0,E(p,.22,.45))
  ellipse(0,19,188,48,mid,3.27,E(p,.17,.48),'#090F24')
  ink('M-183 25C-172 78 166 88 183 26',hot>.05?Y:edge,3.12+4.5*hot,E(p,.25,.53))
  shape('M-192 -84L-190 3 C-177 73 179 73 190 3L192 -84Z',deep,mid,3.39,E(p,.31,.72))
  shape('M-136 -60 L-134 42 Q-109 46 -87 50L-88 -56Z','#486BA0',null,0,E(p,.41,.75))
  shape('M-5 -57 L-3 56 L36 54 L36 -63Z',steel,null,0,E(p,.41,.75))
  shape('M148 -61 L146 40 Q178 27 190 6L192 -65Z','#101F3E',null,0,E(p,.41,.75))
  ellipse(0,-84,192,50,ice,3.32,E(p,.27,.69),'#9EBEE5')
  ellipse(-3,-84,137,30,steel,3.99,E(p,.42,.74),'#13264B')
  ink('M-134 -75C-119 -101 95 -112 132 -79',mid,3.47,E(p,.59,.831))
  ink('M-111 -64 C-48 -83 61 -86 108 -69',deep,3.42,E(p,.612,.872))
  ink('M-181 -65 Q-117 -25 10 -34',ice,4.38,E(p,.701,.976))
  if(hot>.02)ink('M-184 16C-155 80 146 82 183 21',gold,4.36,E(p,.42,1),hot)
 })
}
function boxStack(t,x,y,s,a,b){
 const p=E(t,a,b)
 if(!p)return
 local(x,y,s,()=>{
  const wood='#D5773A',top='#ECA760'
  face([[-194,73],[51,130],[212,79],[-49,41]],top,wood,3.11,E(p,0,.21))
  for(let i=0;i<3;i++){
    const x=-192+104*i,y=76+23*i
    face([[x,y],[x+36,y+7],[x+36,y+49],[x,y+41]],wood,top,2.7,E(p,.04,.19))
  }
  face([[52,127],[211,75],[211,108],[53,164]],'#88492E',wood,2.78,E(p,.028,.21))
  for(let j=0;j<5;j++){
   const y=95-j*43
   for(let i=0;i<2;i++){
    const x=-184+118*i,Y0=y+25*i,r=E(p,.14+.109*j+.048*i,.485+.104*j+.047*i)
    const off=3.2*Math.sin(i*3.05+j*4.12)
    local(x+off,Y0,1,()=>{
     face([[0,-39],[146,-81],[263,-57],[115,-15]],'#B5E9FA',ice,1.99,r)
     face([[115,23],[263,-18],[263,-57],[115,-15]],'#5291DA',ice,1.91,r)
     face([[0,0],[0,-39],[115,-15],[115,23]],'#81B9F1',ice,1.91,r)
     if(r>.81){
      const u=E(r,.83,1)
      face([[12,-26],[46,-19],[46,-5],[12,-12]],deep,deep,1.91,u)
      for(let j=0;j<4;j++)line(17+6*j,-23+1.25*j,17+6*j,-15+1.25*j,ice,1.86,u)
      line(85,-12,85,9,deep,2.33,u)
      line(94,-10,94,11,deep,2.3,u)
      line(128,-2,191,-20,deep,3.31,u)
      line(128,4,169,-8,deep,2.24,u)
     }
    })
   }
  }
 })
}
function machine(t,a,b){
 const p=E(t,a,b)
 if(!p)return
 const u=E(p,0,.54),v=E(p,.28,.72),k=E(p,.49,.96)
 const edge='#70DCCE',rim='#288999',dark='#0A3845'
 for(let j=0;j<3;j++){
  const y=471+49*j
  rule(p,513,y,1792,y+36,.05,.31,rim,j===2?4.68:2.6)
  rule(p,513,y+5,1792,y+41,.12,.34,dark,3.31)
 }
 face([[605,93],[716,105],[716,523],[605,518]],dark,edge,2.94,u)
 face([[719,106],[773,75],[773,496],[718,521]],'#0B2837',rim,2.94,u)
 rule(p,630,110,630,458,.13,.37,rim,5.5)
 rule(p,666,121,666,359,.16,.44,edge,4.32)
 face([[569,36],[750,53],[750,204],[569,186]],'#195763',rim,3.19,u)
 face([[496,53],[532,32],[1538,105],[1508,125]],'#1A7884',edge,3.03,v)
 face([[496,53],[1508,125],[1507,191],[496,120]],'#174E5D',edge,3.03,v)
 face([[1508,125],[1538,105],[1538,168],[1507,191]],dark,edge,2.69,v)
 for(let i=0;i<7;i++)disk(528+i*156,94+i*11,4.2,edge,E(p,.4+.03*i,.59+.03*i))
 face([[1224,91],[1348,101],[1351,210],[1226,200]],'#146273',edge,2.85,k)
 face([[1257,110],[1322,116],[1322,150],[1258,145]],'#072036',rim,2.87,k)
 for(let i=0;i<3;i++)disk(1265+18*i,170+i,4,[Y,R,C][i],k)
 face([[1265,201],[1315,204],[1314,317],[1264,314]],dark,edge,2.57,k)
 face([[1271,318],[1309,320],[1294,356],[1282,355]],mid,ice,2.32,k)
 ink('M1251 145C1157 147 1177 350 1266 285',rim,4.61,k)
 ink('M1341 130C1407 154 1436 317 1315 297',rim,3.71,k)
 rule(p,1288,357,1288,388,.749,.961,bronze,3.74)
}
function worker(t,a,b){
 // The practice fixture is behind the two untouched foreground
 // pieces. A gloved, visor-down silhouette keeps the operator anonymous.
 const p=E(t,a,b)
 if(p<=.001)return
 local(1609,304,1,()=>{
  const navy='#213B73',seam='#79C5FD',light='#9CE6FE'
  const z=E(p,0,.49),u=E(p,.25,.78),v=E(p,.61,.99)
  shape('M-51 55L-70 210L-29 211L0 103L30 213L72 212L57 55Z',navy,seam,3.05,z)
  shape('M-30 -49L-86 -29 Q-99 -4 -99 56L-47 53L-56 81L57 79L68 -19L22 -48Z',navy,seam,3.5,z)
  ink('M-2 -20 L8 66 M18 2L49 3L45 25L18 23Z',seam,2.32,u)
  shape('M-33 -54 Q-53 -62 -51 -109 C-35 -154 17 -137 30 -109 Q36 -69 10 -49 L-2 -32Z','#155074',light,3.38,u)
  face([[-57,-102],[-9,-106],[3,-45],[-42,-39]],'#112338',seam,3.23,u)
  face([[-53,-88],[-15,-94],[-10,-78],[-47,-72]],'#25D2D0',light,2.05,u)
  shape('M69 -16 Q89 18 54 55 L-53 50L-55 20L28 14L26 -4',navy,seam,3.18,u)
  shape('M-98 43 Q-124 53 -149 45L-149 15L-96 8',navy,seam,3.21,u)
  shape('M-63 15L-47 19L-56 50L-85 57L-111 43L-98 25Z','#E5A34B',gold,2.57,v)
  shape('M-150 18Q-177 14 -176 39L-162 54L-139 50L-139 21Z','#E5A34B',gold,2.71,v)
  rule(p,-104,46,-141,102,.71,.93,ice,5.93)
  face([[-241,98],[-59,100],[-59,117],[-241,115]],deep,ice,2.83,v)
  for(const i of [-204,-96])rule(p,i,118,i,215,.73,.97,mid,5.43)
 })
}
module.exports={spool,shell,boxStack,machine,worker}
