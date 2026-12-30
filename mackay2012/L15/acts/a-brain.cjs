'use strict'
// Superior view. The two hemispheres and their large folds are sketched
// separately, following the specimen on p.4, lying on its side.
// Coordinates here are local, left-to-right along the longitudinal fissure.
const {c,E,mix,scope,ink,local,shape,clamp,rule,disk,ring,rgb,letters,at,load,win,underline,Y,C,G,T,O,W,L,R,B}=require('./ink.cjs')
const upper=[
 'M2 -9 Q-2 -18 4 -29 Q5 -43 14 -47 C20 -60 35 -73 49 -75 C55 -81 65 -83 72 -81 Q79 -88 93 -88 Q106 -93 117 -98 Q127 -106 140 -99 Q154 -108 175 -96 Q192 -94 205 -83 Q223 -75 230 -60 Q243 -54 244 -40 Q253 -36 253 -26 Q262 -21 259 -10 Q256 -1 240 -4 Q224 -1 215 -4 Q208 -1 202 -5 Q190 -1 184 -3 Q175 -1 169 -4 Q159 -2 146 -4 Q127 -1 119 -5 Q109 0 89 -4 C80 -3 72 0 62 -4 Q49 -1 32 -5 Q23 -2 18 -6 Q7 -4 2 -9 Z',
 'M11 -45 Q15 -38 24 -45 Q39 -55 48 -41 C59 -29 65 -33 79 -41 C94 -49 110 -48 121 -35 C127 -28 119 -16 112 -16 Q104 -19 95 -13',
 'M22 -5 Q18 -9 22 -16 Q29 -29 19 -25 Q9 -21 8 -25',
 'M31 -50 C39 -60 42 -62 41 -71 M40 -47 Q35 -37 41 -33 Q48 -30 48 -40',
 'M53 -4 C39 -17 46 -30 37 -29 M62 -13 Q69 -8 76 -18 Q92 -35 104 -30 Q115 -25 108 -20',
 'M49 -75 Q62 -69 66 -58 Q69 -50 59 -47 M54 -61 Q54 -51 51 -48',
 'M71 -79 Q76 -68 92 -72 Q100 -73 104 -79 M76 -55 C80 -67 100 -63 106 -62',
 'M109 -91 C121 -87 99 -70 105 -59 C111 -48 129 -43 125 -30 Q139 -28 138 -15 Q137 -9 131 -5',
 'M119 -98 Q124 -89 142 -95 M133 -83 C119 -77 135 -68 125 -65 M113 -71 Q114 -54 128 -52',
 'M147 -4 Q146 -10 161 -11 C167 -21 152 -25 151 -36 C147 -47 161 -53 154 -62 C148 -71 132 -65 130 -55',
 'M137 -41 Q139 -52 146 -51 M162 -81 Q183 -78 177 -60 C174 -48 162 -50 161 -42 Q160 -36 170 -35 C180 -34 165 -19 184 -12',
 'M140 -96 C164 -94 170 -87 171 -77 M184 -92 Q202 -79 199 -69 Q198 -59 183 -53 Q166 -46 177 -37',
 'M175 -24 C179 -41 204 -42 209 -21 Q213 -11 206 -7 M183 -14 C184 -26 196 -25 197 -20 Q201 -12 194 -5',
 'M193 -48 Q218 -39 218 -23 Q218 -14 222 -11 M198 -62 Q215 -63 222 -47 Q225 -40 230 -40',
 'M210 -79 Q207 -76 215 -68 Q227 -59 228 -54 M223 -32 Q234 -31 230 -16 Q228 -8 234 -6',
 'M242 -41 Q234 -51 234 -38 M249 -4 Q240 -7 244 -17 Q249 -26 239 -29 M250 -25 Q250 -19 257 -18',
]
const lower=[
 'M4 8 Q10 2 27 6 C44 1 52 8 62 5 C73 3 82 6 95 5 C109 8 124 1 133 6 C153 1 170 7 181 4 C190 6 209 1 224 6 Q241 3 245 8 C259 6 259 21 252 30 C252 40 245 45 240 50 Q238 59 224 66 C220 75 213 79 203 84 Q199 93 181 94 C173 102 154 99 145 102 C130 106 125 99 119 100 C101 101 93 91 79 87 Q57 86 48 78 Q34 78 28 68 Q20 65 18 55 C10 53 13 49 12 46 Q2 44 2 31 Q-1 21 4 8Z',
 'M29 8 Q33 14 29 21 Q25 33 18 27 Q8 21 9 31 M13 44 Q20 39 25 43 Q32 49 39 41',
 'M57 6 Q48 13 51 25 Q54 40 71 34 M36 19 C37 33 44 30 50 28 M27 62 Q38 51 46 61 Q56 70 67 66',
 'M74 5 Q64 15 70 21 C77 28 86 18 96 23 Q110 28 119 25 M55 24 Q64 23 67 15',
 'M42 34 C57 45 70 42 86 42 C101 42 120 52 129 22 M47 37 Q50 48 45 54 M58 44 Q66 53 58 64 M77 53 Q86 46 96 51 Q105 54 112 50',
 'M113 7 Q98 16 113 25 M90 30 L88 41 M124 17 Q135 22 139 33 C145 44 160 33 159 24',
 'M78 87 Q85 82 83 74 Q74 69 70 79 M64 64 Q80 59 95 65 Q103 69 105 59 M88 81 Q98 77 104 80',
 'M118 95 Q109 91 111 79 C116 64 115 55 129 47 C140 40 131 31 128 29 M146 6 C153 10 146 23 157 24 Q169 25 173 13',
 'M122 82 Q123 67 138 69 C157 74 174 57 168 42 Q163 34 163 24 M135 70 Q141 61 140 51 Q147 56 154 51',
 'M142 101 C141 91 131 90 146 84 C166 77 179 71 176 55 M116 85 Q121 91 128 87',
 'M175 30 C163 20 187 17 182 7 M167 39 Q177 39 184 33 C198 25 203 46 211 29 Q222 11 213 6',
 'M200 6 C201 15 190 16 191 31 M177 53 Q188 60 198 53 Q207 48 211 55 M198 51 Q199 45 191 38',
 'M165 83 Q176 92 187 78 Q197 71 187 65 M178 95 C185 89 200 92 202 80 M185 81 Q181 72 187 65',
 'M200 67 Q207 57 220 62 M210 77 C213 75 212 63 224 55 M211 42 Q218 34 216 26 M220 46 C225 36 224 15 234 8',
 'M247 10 Q234 15 235 31 Q234 41 225 43 M241 43 Q243 33 251 30',
]
function hemisphere(paths,f,direction){
 const main=E(f,0,.68)
 if(main<.001)return
 const tone=direction>0?'#FF9E7B':'#FF9978'
 shape(paths[0],tone,'#FFD2A2',1.39,main)
 for(let i=1;i<paths.length;i++){
   const a=.084+.596*(i-1)/(paths.length-2),u=E(f,a,a+.318)
   if(u<.001)continue
   local(-.8,-2.65,1,()=>ink(paths[i],'#FFD49A',2.18,u,.94))
   ink(paths[i],'#ED684F',4.95,u)
   ink(paths[i],'#892B3C',2.36,u)
 }
}
function brain(t,x,y,w,a,b){
 const f=clamp((t-a)/(b-a))
 if(f<.001)return
 local(x,y,w/260,()=>{
   c.translate(-130,0)
   hemisphere(upper,E(f,0,.89),-1)
   hemisphere(lower,E(f,.118,1),1)
 })
}
// The sparse topology of his first feedforward sketch, p.23. Leave the
// numerals and weight notation for the actual blackboard discussion.
function network(t,x,y,z,a,b){
 const f=clamp((t-a)/(b-a))
 if(f<.001)return
 local(x,y,z,()=>{
  const cells=[[-248,-154],[-248,0],[-248,154],[0,-80],[0,80],[241,0]]
  const tint=[C,C,C,G,G,Y]
  const edges=[[-361,-210,0],[-356,-74,0],[-361,-111,2],[-358,-31,1],[-355,62,1],[-346,84,2],[-333,233,2],[0,3],[0,4],[1,3],[2,3],[2,4],[3,5],[4,5],[5,373,-35]]
  for(const [i,[u,v,j]] of edges.entries()){
    const [x0,y0]=u<0?[u,v]:cells[u]
    const [x1,y1]=u<0?cells[j]:j===undefined?cells[v]:[v,j]
    const d=Math.hypot(y1-y0,x1-x0),dx=(x1-x0)/d,dy=(y1-y0)/d
    const l=u<0?0:34,r=u>=0&&j!==undefined?0:36
    const start=u<0?.015+.027*i:i<12?.28+.021*(i-7):i<14?.61+.04*(i-12):.86
    rule(f,x0+dx*l,y0+dy*l,x1-dx*r,y1-dy*r,start,start+(i===14?.14:.216),W,3.95,1,12)
  }
  for(const [i,[x,y]] of cells.entries()){
    const a=[0,.07,.14,.354,.458,.733][i]
    const v=E(f,a,a+.25)
    if(v<=0)continue
    disk(x,y,29,'#000000',1)
    ring(x,y,29,tint[i],6.67,1,v)
    disk(x,y,15*E(v,.7,1),tint[i])
  }
 })
}
async function init(){
 await load({'a.38':['38',C],'a.39':['39',C],'a.42':['42',C],'a.41':['41',L],'a.44':['44',L]})
}
function draw(t){
 const u=E(t,14.13,19.67)
 const v=E(t,27.78,34.94)
 const p=E(t,55.98,61.69)
 const q=E(t,62.45,70.28)
 const home=960-442*u+882*v
 const baseline=mix(373,439,u)
 // Let the little sketch begin at the same time as the welcome.
 scope(1-E(t,55.98,59.14),()=>network(t,home,mix(baseline,324,v),mix(1.11,1,u),4.32,13.21))
 const scale=1-.32*u+.07*v
 letters('Neural networks',home,mix(734,626,v),94*scale,C,t,8.41,13.28,1-E(t,55.98,59.14))
 scope(1-E(t,27.46,30.56),()=>{
  letters('Chapters',1411,247,65,W,t,18.64,21.44)
  for(const [i,k] of [38,39,42].entries())at('a.'+k,1211+i*201,382,99,t,21.38+i*.68,22.49+i*.68)
  letters('perhaps',1411,564,52,W,t,24,25.53)
  for(const [i,k] of [41,44].entries())at('a.'+k,1319+i*184,667,73,t,25.33+i*.82,26.76+i*.82)
 })
 if(v<.001)return
 const x=mix(503,960,p)
 const y=mix(344,416,p)-118*q
 const w=mix(684,808,p)-161*q
 brain(t,x,y,w,31.68,41.42)
 letters('Brains',x,691,78,O,t,36.55,39.24,1-E(t,58.45,62.73))
 underline(t,503,761,226,40.44,42.12,O,4,win(t,40.44,45.31,1))
 letters('Engineering applications',1400,731,51,Y,t,47.67,51.84,1-E(t,55.39,58.11))
 letters('Content-addressable memory',960,701,76,C,t,67.01,73.14)
 underline(t,666,765,556,78.16,81.63,C,4,win(t,78.16,83.07,.79))
}
module.exports={init,brain,network,draw}
