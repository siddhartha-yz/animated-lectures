// The posterior over parameters and the Gaussian in data space update together.
// Absolute source seconds, including the repeated launch at 4512.
const {c,W,R,C,V,K,T,B,G,Y,letters,rgb,line,disk,scope,slant,load,mark,row,along,local,E,win,ramp,mix,clamp,fly,ink}=require('./ink.cjs')
const a=require('./f-chart.cjs'),runs=require('./f-measured.cjs')
const {asterisk}=require('./c-chart.cjs')
const {limit}=require('./e-rule.cjs')
async function init(){await a.init()}
function slices(t,cam){
 const color=E(t,4337.86,4341.42)
 a.contours(cam,a.small,ramp(t,4301.69,4306.13),rgb(W,R,color))
 if(t<4315||t>4339.47)return
 const fade=1-E(t,4336.81,4339.42)
 const walk=E(t,4333.23,4336.31),j=Math.cos(4*Math.PI*walk)
 const hp=E(t,4333.04,4333.51)*(.5+.5*j),vp=E(t,4333.04,4333.51)*(.5-.5*j)
 scope(fade,()=>{
   for(let [s,b]of [[.45,4315.62],[.415,4317.11],[.63,4318.05]]){
     const y=cam.at(1,s)[1]
     along(481,y,1438,y,E(t,b,b+1.24),C,3.18+hp*2.63)
   }
   for(let [m,b]of [[.72,4320.46],[.89,4321.61]]){
     let x=cam.at(m,.45)[0]
     along(x,83,x,481,E(t,b,b+1.31),V,3.46+vp*2.77)
   }
   mark('fGa',849,620,65+9*vp,t,4323.74,4324.93)
   mark('fNormal',1505,314,67+9*hp,t,4325.36,4326.84)
 })
}
function chalk(t){
 const data=a.coords()
 const p=E(t,4298.68,4302.41)
 const camera=a.camera(p,0,-.32+.76*E(t,4284.79,4298.64))
 a.graph(data,E(t,4281.51,4283.23))
 a.stars(data,a.five,{p:ramp(t,4282.5,4285.29)})
 a.wire(camera,a.small,ramp(t,4289.93,4293.85),1-E(t,4300.36,4302.81),E(t,4289.93,4294.02))
 a.frame(camera,E(t,4285.08,4289.94))
 if(t>4301.65)slices(t,camera)
}
const square=(x,y,u=1,r=8)=>{
 if(u<=.001)return
 c.save();c.strokeStyle=V;c.lineWidth=3.2
 c.strokeRect(x-r*u,y-r*u,2*r*u,2*r*u)
 c.restore()
}
function cloud(cam,run,p=1){
 const r=run===runs.thirteen?8.68:9.63
 scope(p,()=>{
   for(const point of run.squares)square(...cam.at(...point),p,r*.76)
   for(const point of run.stars){
      const [x,y]=cam.at(...point)
      disk(x,y,r,K,.74)
      asterisk(x,y,r,Y,p,3.27)
   }
 })
}
function snapshot(t,run){
 const k=run.path.findLastIndex(d=>d[0]<=t)
 if(k<0)return null
 const [time,mu,sig]=run.path[k]
 const last=k?run.path[k-1]:run.path[0]
 const d=run.rush.findLastIndex(r=>t>=r[0])
 if(d>=0){
   const [ti,m,s]=run.rush[d]
   const prev=d?run.rush[d-1]:run.path.at(-1)
   const u=E(t,ti,ti+.035)
   return [mix(prev[1],m,u),mix(prev[2],s,u)]
 }
 const u=E(t,time,time+(k<3?.81:.27))
 return [mix(last[1],mu,u),mix(last[2],sig,u)]
}
function route(t,run,cam){
 const p=E(t,run.end-.18,run.end+.26)
 const rush=E(t,run.rush[0][0]-.27,run.rush[0][0]+.19)
 if(p<.999)scope(1-p,()=>{
   let prev
   run.path.forEach(([b,mu,s],j)=>{
     if(t<b)return
     const d=j<3?.81:.27
     const u=E(t,b,b+d),v=E(t,b+d*.56,b+d+.08)
     const pt=cam.at(mu,s)
     if(prev)along(...prev,...pt,u,V,3.65,1-.55*rush)
     if(j%2===0){
       const active=win(t,4409.82,4417.16,1.03)
       asterisk(...pt,12.87+4.87*active,Y,v,3.81)
     }else square(...pt,v,9.74)
     prev=pt
   })
 })
 if(p>.001)cloud(cam,run,p)
}
function first(t){
 const cam=a.camera(),data=a.coords()
 const run=runs.five
 a.frame(cam)
 a.contours(cam,a.small)
 a.graph(data)
 a.stars(data,a.five)
 const k=snapshot(t,run)
 if(!k)return
 const intro=E(t,4348.19,4351.71)
 const emphasis=win(t,4355.82,4360.38,.86)+win(t,4390.76,4397.44,.81)
 const y=cam.at(.1,1)[1],x=cam.at(.1,1)[0]
 const focus=win(t,4361.09,4380.81,1.32)
 const spot=win(t,4431.86,4435.44,.72)
 scope(focus,()=>{
   const p=E(t,4361.33,4364.54)
   along(393,y,1485,y,p,C,3.7)
   mark('fNormal',1545,y,55,t,4364.62,4366.31)
   letters('fixed',442,y-51,41,V,t,4368.62,4370.61)
   mark('fSig',357,y-51,46,t,4368.11,4368.82)
 })
 scope(spot,()=>{
   fly([[x-59,y+124],[x-47,y+91],[x-6,y+76],[x,y+25]],E(t,4431.96,4433.66),Y,4.4,17)
   asterisk(x,y,15.4,Y,1,4.75)
 })
 route(t,run,cam)
 a.gaussian(data,k[0],k[1],Y,49.8,intro,E(t,4350.66,4353.92),5.86,emphasis)
 if(t>4351.36){
   letters('Current',148,679,38,W,t,4351.16,4352.69)
   letters('hypothesis',148,732,38,W,t,4352.52,4354.98)
 }
}
function five(t){
 const shift=E(t,4435.44,4438.64)*(1-E(t,4460.17,4462.62))
 local(36*shift,121*shift,1-.29*shift,()=>first(t))
 scope(shift*(1-E(t,4459.12,4460.18)),()=>{
   letters('Metropolis',1509,239,62,Y,t,4438.59,4440.47)
   limit((t-4440.69)*1.91+3825.4,1509,481)

   letters('mixture of Gaussians',1516,616,47,T,t,4456.42,4459.55)
 })
}
function nextData(t){
 const data=a.coords(),p=E(t,4477.66,4481.42)
 const camera=a.camera(p,0,-.06-.45*E(t,4464.36,4478.14))
 const change=E(t,4462.62,4464.59)
 // Leave the abscissa in place and replace only the observed data set.
 if(change<1)scope(1-change,()=>{
   a.frame(a.camera());a.contours(a.camera(),a.small);cloud(a.camera(),runs.five)
   a.gaussian(data,.70,.58);a.stars(data,a.five)
   letters('Current',148,679,38)
   letters('hypothesis',148,732,38)
 })
 a.graph(data)
 if(t<4463)return
 a.stars(data,a.thirteen,{p:ramp(t,4463.13,4466.94),col:C})
 a.wire(camera,a.large,ramp(t,4464.53,4467.87),1-E(t,4479.59,4481.6),E(t,4463.88,4468.16))
 a.frame(camera,E(t,4463.61,4466.81))
 function brace(l,r,start,end,color){
   const x=data.X(l)-9,u=data.X(r)+9
   ink('M '+x+' 819 v -15 H '+u+' v 15',color,3.2,E(t,start,start+.87),win(t,start,end,.57))
 }
 brace(1.07,1.37,4468.37,4473.36,Y)
 brace(-.27,.706,4471.66,4477.87,V)
 brace(1.65,1.65,4473.57,4477.87,V)
 if(t<4480.07)return
 a.contours(camera,a.large,ramp(t,4480.13,4481.93))
 route(t,runs.thirteen,camera)
 const cur=snapshot(t,runs.thirteen)
 if(!cur)return
 a.gaussian(data,...cur,Y,49.8,E(t,4481.57,4482.73),E(t,4481.84,4482.77),5.86,win(t,4493.09,4496.49,.61))
 letters('Current',148,679,38,W,t,4482.06,4483.36)
 letters('hypothesis',148,732,38,W,t,4483.13,4484.18)
}
function restart(t){
 // Same run reappears after the failed display. Missing refreshes are held.
 const data=a.coords(),p=E(t,4512.35,4513.48)
 const cam=a.camera(p)
 a.graph(data)
 a.stars(data,a.five,{p:ramp(t,4511.55,4512.51),u:1-E(t,4521.05,4521.44)})
 a.wire(cam,a.small,ramp(t,4511.68,4512.37),1-E(t,4512.58,4513.33))
 a.frame(cam,E(t,4511.45,4512.29))
 a.contours(cam,a.small,ramp(t,4512.82,4513.59))
 const u=t<4514.65?4347.12+2.1*(t-4513.35):4422.44+.853*(t-4514.65)
 if(t<4514.65)route(u,runs.five,cam)
 else cloud(cam,runs.five,E(t,4517.76,4518.33))
 const k=snapshot(u,runs.five)
 if(k)a.gaussian(data,...k,Y,49.8,E(t,4513.51,4514.28),E(t,4513.53,4514.23))
}
function draw(t){
 if(t<4339.36){chalk(t);return}
 if(t<4462.62){five(t);return}
 if(t<4500.57)scope(1-E(t,4499.21,4500.57),()=>nextData(t))
 if(t>4511.18&&t<4521.7)scope(win(t,4511.18,4521.7,.54),()=>restart(t))
}
module.exports={init,draw,cloud}
