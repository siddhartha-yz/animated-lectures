// p.21. Reproduce the 25 × 25 values from the actual DJC pixels.
// 625 entries checked against the projector bitmap including the diagonal.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {activation}=require('./b-rule.cjs'),hebb=require('./b-hebb.cjs')
const {mem,col,pixels,pt,dot,block,silver}=require('./pixels.cjs')
const {clause}=require('./script.cjs')
const plus='#5CEDB2',minus='#FF706D'
function weight(i,j,n=3){
 if(i===j)return 0
 let z=0
 for(let k=0;k<n;k++)z+=mem[k][i]===mem[k][j]?1:-1
 return z
}
const pairs=[[0,1,1139.61],[1,2,1189.81],[2,3,1208.84],[1,3,1215.97]]
async function init(){
 await hebb.init()
 const sheet={wtW:['W',Y],wt3:['+3',G],wt1:['1',G],wt2:['2',G],wtp:'+',wtPar:[M`\frac{25\times 24}{2}`,Y],
   wtDjc:['3',G],wtDJ:['2',Y],wtX:['x_i',C]}
 for(let h=-3;h<=3;h++)sheet['wt'+(h+3)+'z']=[''+h,h===0?silver:h<0?minus:plus]
 for(let i=0;i<pairs.length;i++){
   const [a,b]=pairs[i]
   sheet['wtE'+i]=['w_{'+(a+1)+(b+1)+'}',Y]
 }
 sheet.wt32=['w_{32}',Y]
 await load(sheet)
}
const X=1387,Y0=443,px=36.4,py=30.68
const normal=(i,j)=>[X+(j-12)*px,Y0+(i-12)*py]
const large=(i,j)=>[X+(j-1.5)*161+51,Y0+(i-1.5)*144+49]
const markn=(v,x,y,s,t,a,b)=>mark('wt'+(v+3)+'z',x,y,s,t,a,b)
function bracket(x,y,dx,dy,p){
 for(let s of [-1,1]){
  const u=x+s*dx
  ink('M'+(u-21*s)+' '+(y-dy)+' h '+(21*s)+' v '+(2*dy)+' h '+(-21*s),W,3.95,p)
 }
}
function mainTable(t){
 if(t<1126.21||t>1252.13)return
 const z=E(t,1131.71,1138.56)*(1-E(t,1221.64,1226.12)),zoom=ramp(z,.179,1),p=E(t,1126.23,1129.73)
 const [i0,j0]=pair(t)
 const hit=win(t,1139.65,1222.12,.55)*(1-win(t,1167.92,1187.17,.8))
 const transpose=win(t,1201.53,1203.7,.56)
 const off=1-E(t,1249.07,1252.13)
 scope(off,()=>{
   const x=X+51*zoom,y=Y0+49*zoom
   const g=E(z,0,.183)
   bracket(mix(X,normal(1.5,1.5)[0],g)*(1-zoom)+(X+51)*zoom,
       mix(Y0,normal(1.5,1.5)[1],g)*(1-zoom)+(Y0+49)*zoom,
       mix(mix(463,85,g),334,zoom),mix(mix(394,68,g),294,zoom),p)
   const rest=1-E(z,0,.037)
   const headers=E(zoom,.67,.99)
   for(let i=0;i<25;i++)for(let j=0;j<25;j++){
     const detail=i<4&&j<4
     if(rest<.001&&!detail)continue
     const [a,b]=normal(i,j),[u,v]=large(i,j)
     const x=mix(a,u,detail?zoom:0),y=mix(b,v,detail?zoom:0)
     const w=weight(i,j),d=weight(i,j,2)
     const active=hit*(i===i0&&j===j0?1-transpose:i===j0&&j===i0?transpose:0)
     const begin=1126.31+i*.092+j*.033
     if(t<begin)continue
     const step=((i+j)*.032)
     const turn=E(t,1232.41+step,1233.18+step)*(1-E(t,1241.18+step,1242.14+step))
     const s=24.28+51*(detail?zoom:0)
     scope(detail?1:rest,()=>{
       if(active>.002){
         const z=active*zoom
         box(x-58,y-50,116,100,plus,.25*z,7)
         along(x-44,y+48,x+44,y+48,z,plus,4.29,z)
       }
       if(i===j){
         disk(x,y,(2.92+4*zoom)*E(t,begin,begin+.39),W)
       }else{
         const dy=(turn<.5?-turn:1-turn)*13*Math.sign(d-w)
         const size=s*Math.abs(1-2*turn)
         if(size>.8)markn(turn<.5?w:d,x,y+dy,size,t,begin,begin+.61)
       }
     })
   }
   if(headers>.001)scope(headers,()=>{
    for(let i=0;i<4;i++){
      const xa=large(i,i)[0],ya=large(i,i)[1]
      const boldI=i===i0?1-transpose:i===j0?transpose:0,boldJ=i===j0?1-transpose:i===i0?transpose:0
      mark('hbIdx'+i,xa,108,56*(1+boldJ*hit*.239),t,1136.51+i*.15,1137.32+i*.15)
      mark('hbIdx'+i,1029,ya,56*(1+boldI*hit*.239),t,1136.51+i*.15,1137.32+i*.15)
    }
   })
 })
}
function opening(t){
 if(t<=1104.63)hebb.illusion(t)
 // Write the equation again over the place vacated by his audio strip.
 const r=E(t,1107.36,1116.59),z=E(t,1137.4,1143.46),ret=E(t,1224.15,1227.69)
 const stay=1-E(t,1245.21,1248.77)
 const p=1-E(t,1138.1,1142.49)+ret
 if(p>0)scope(p*stay,()=>{
   const x=960-493*r,y=493-303*r,s=1.21-.27*r
   const q=923.11+clamp((t-1103.41)/4.85)*37.13
   hebb.equation(q,x,y,s)
   letters('Hebb rule',960-493*r,728-348*r,59,Y,t,1105.62,1107.03,1-E(t,1116.43,1122.51))
 })
 clause(t,1372,435,57,[['@wtPar',1120.08,1122.42],['weights',1122.59,1123.94]],1-E(t,1124.06,1126.21))
}
function pair(t){
 let p=pairs[0]
 for(let q of pairs)if(t>=q[2])p=q
 return p
}
const axis=i=>183+264*i
function targets(t){
 const shift=E(t,1138.17,1143.82)*(1-E(t,1221.63,1227.14)),y=578-272*shift
 const a=E(t,1246.19,1248.56)
 const s=41.18
 const [from,to]=pair(t)
 const detail=win(t,1145.63,1221.98,.5)
 const fewer=E(t,1232.31,1234.53)*(1-E(t,1237.41,1239.26))
 const which=pairs.indexOf(pair(t))
 for(let i=0;i<3;i++){
   const x=axis(i),k=1123.57+.848*i
   const on=[1146.03,1148.95,1150.96][i]
   const next=[1193.59,1195.19,1196.32][i]
   const l=[on,next,1211.95+i*.46,1216.49+i*.55][which]
   const top=which===0?[l,l+1.33]:[l,l+.16]
   const ml=which===0?1146.02:pair(t)[2]
   const delay=i===2?1-fewer:1
   const hue=col[i],alpha=(1-a)*delay
   pixels(mem[i],x,y,s,hue,{p:ramp(t,k,k+1.33),alpha})
   if(alpha>.001&&detail>.001)scope(detail*alpha,()=>{
     for(let h=0;h<2;h++){
      const j=h?to:from
      const [u,v]=pt(j,x,y,s)
      const p=E(t,which===0?top[h]:ml+h*.31,(which===0?top[h]:ml+h*.31)+.58)
      mark('hbIdx'+j,u,v-70,44,t,which===0?top[h]:ml+h*.31,(which===0?top[h]:ml+h*.31)+.58)
      const start=which===0?[1172.75,1177.5,1181.71][i]:l
      const hi=win(t,start,start+(which===0?3.92:1.21),.36)
      // A short caret, never a ring or a substituted bit.
      along(u-15,v-32,u+15,v-32,p,rgb(hue,W,hi),4.52+hi*3.42)
      if(hi>.001&&!+mem[i][j])dot(u,v,s,Y,1+.53*hi)
      if(hi>.001&&+mem[i][j])block(u,v,s,rgb(hue,W,.69*hi))
     }
   })
 }
 const q=win(t,1232.05,1246.16,.81)*(1-win(t,1240.69,1244.33,.79))
 scope(q,()=>{
  const u=E(t,1240.89,1244.12)
  row(t,315+131*u,782,66,[['hN',1232.37,1233.01],['hbEq',1233.02,1233.57],[u<.5?'wtDJ':'wtDjc',1233.76,1234.58,(1-win(t,1240.96,1244.27,.81))]],.21)
 })
}
function legend(t){
 const page=1-E(t,1159.67,1160.4)
 scope(page,()=>{
   for(let i=0;i<2;i++){
    const x=222+346*i,a=1155.56+1.2*i
    if(i===0)block(x,673,61,C,E(t,a,a+.51))
    else dot(x,673,73,silver,E(t,a,a+.51))
    row(t,x+149,673,56,[['hbEq',a+.37,a+.76],[i?'hbDown':'hbUp',a+.56,a+1.12]],.18)
   }
 })
 scope(1-E(t,1168.1,1169.52),()=>{
   for(let j=0;j<3;j++){
    const x=axis(j),a=[1160.29,1162.35,1165.01][j]
    for(let i=0;i<2;i++){
      const h=E(t,a+i*.35,a+i*.35+.47)
      if(j===0||j===2&&i===0)block(x-32+64*i,570,56,C,h)
      else dot(x-32+64*i,570,72,silver,h)
    }
    mark(j===2?'hbDown':'hbUp',x,719,62,t,a+1.05,a+1.96)
   }
 })
}
function readings(t){
 if(t<1139.7||t>1224.59)return
 const first=1-E(t,1153.44,1155.74)
 scope(first,()=>row(t,450,665,86,[['wtE0',1141.12,1143.49],['hbEq',1143.54,1144.03],['wt1',1144.14,1144.79]],.23))
 if(t>1155.24&&t<1169.53)legend(t)
 const alpha=1-E(t,1189.14,1189.69)
 scope(alpha,()=>{
   for(let i=0;i<3;i++){
    const a=[1170.12,1177.43,1181.69][i],d=i===0?1:.62
    row(t,axis(i),549,50,[['hbOut0',a,a+.88*d],['hbT',a+.89*d,a+1.52*d],['hbOut1',a+1.5*d,a+2.33*d]],.14)
   }
   for(let i=0;i<3;i++){
    const a=[1169.11,1179,1183.28][i]
    mark(i===2?'hbDown':'hbUp',axis(i),658,64,t,a,a+.98)
   }
   const two=E(t,1180.41,1181.24),three=E(t,1185.96,1186.83)
   const bend=E(t,1175,1176.3),extend=E(t,1179.06,1181.13)+E(t,1183.31,1186.13)
   const xx=99+264*extend
   ink('M 124 701 q 0 19 18 19 H '+(xx+133)+' q 17 0 17 -19',W,3.63,bend)
   row(t,450,795,72,[['wtE0',1173.79,1175.08],['hbEq',1175.27,1175.86],[two<.5||three>.5?'wt1':'wt2',1175.97,1177.47,
    Math.min(Math.abs(1-2*two),Math.abs(1-2*three))]],.24)
 })
 const choice=pairs.indexOf(pair(t))
 if(choice>0)scope(1-E(t,1221.76,1224.51),()=>{
   const a=pair(t)[2]
   const s=choice===1?E(t,1200.72,1202.76):0
   const signs=[1204.95,1212.12,1216.72][choice-1],d=[1203.64,1210.51,1219.58][choice-1]
   for(let k=0;k<3;k++)mark('hbUp',axis(k),559,59,t,signs+k*.33,signs+k*.33+.74)
   const arr=[['wtE'+choice,a,a+1.43]]
   if(choice===1)arr.push(['hbEq',1201.26,1201.83],['wt32',1201.75,1203.31])
   arr.push(['hbEq',d,d+.36],['wt3',d+.26,d+1.24])
   const q=layout(452,727,76,arr,.22)
   const x=choice===1?(1-s)*98:0
   paint(t,q.map(z=>({...z,x:z.x+x})))
 })
}
function step(t){
 const y=430+187*E(t,1261.9,1266.21),x=584
 const pos=win(t,1252.27,1253.77,.43)+win(t,1254.58,1255.84,.46)
 const neg=win(t,1253.71,1254.59,.23)+win(t,1255.89,1257.63,.41)
 const p=E(t,1248.63,1251.01)
 along(x-249,y,x+249,y,p,W,3.91,1,18)
 scope(1,()=>{c.setLineDash([8,9]);along(x,y+159,x,y-155,p,W,3.34,1,17)})
 along(x+3,y-104,x+214,y-104,E(t,1250.68,1252.36),G,5.95+pos*4)
 along(x-3,y+104,x-214,y+104,E(t,1252.73,1254.02),R,5.95+neg*4)
 mark('hbUp',x-92,y-104,54,t,1251.89,1252.98)
 mark('hbDown',x+86,y+104,54,t,1253.01,1254.19)
 mark('hbA',x+298,y,57,t,1251.62,1252.64)
 row(t,194,y,66,[['hbX',1271.16,1272.39],['hbEq',1272.37,1273.54]],.15)
 const u=win(t,1271.1,1274.63,.73)
 if(u>0){
   along(x+3,y-104,x+214,y-104,u,G,7.84)
   along(x-3,y+104,x-214,y+104,u,R,7.84)
 }
}
function neurons(t){
 const x=1384,y=435
 const sync=win(t,1292.34,1296.17,.81)
 const cycles=[[1258.67,1261.77],[1276.72,1281.29],[1282.58,1284.11],[1284.17,1285.65]]
 for(let i=0;i<25;i++){
   const [u,v]=pt(i,x,y,137,1.07)
   const z=i%5,j=i/5|0
   const k=E(t,1251.28+z*.206+j*.351,1252.18+z*.206+j*.351)
   let scan=0
   for(let [a,b] of cycles){
     const dt=(b-a)/25,l=a+dt*i
     scan=Math.max(scan,win(t,l-.22*dt,l+1.29*dt,.485*dt),
                  .455*win(t,l+.54*dt,b+.36,Math.min(dt*.64,.28)))
   }
   const p=Math.max(scan,sync)
   disk(u,v,46,rgb(C,Y,p),k*(.134+.652*p))
   ring(u,v,48,rgb(C,Y,p),4.44+1.65*p,k,k)
 }
}
function binary(t){
 if(t<1248.64)return
 step(t)
 neurons(t)
 if(t>=1261.73){
   activation(t,489,249,70,1264.38)
   const p=win(t,1268.1,1271.97,1.05)
   slant(188,310,71,t,1268.71,1269.97,G,p,4.83)
 }
}
function draw(t){
 if(t<1248.78)opening(t)
 if(t>1122.77&&t<1252.15){
   mainTable(t)
   targets(t)
   readings(t)
 }
 binary(t)
}
module.exports={init,draw,weight,binary,neurons,step}
