// At 30:43 MacKay leaves the projection and walks over to the lookup table.
// Reopen the same copies. The glass rim has an actual 011, the second
// three-bit group on the board. It will recur in the posterior calculation.
const {c,E,scope,mix,mark,along,line,label,Y,C,G,W}=require('./cInk.cjs')
const {ready,put}=require('./b-pen.cjs')
const data=require('./b-picture.cjs')
let bits
const px=51,py=53
async function init(){
 await data.init()
 await ready({s:['\\boldsymbol{s}',C],sh:['\\hat{\\boldsymbol{s}}',G],t15:['10^{-15}',Y]})
 bits=data.planes.map(p=>Number(p.data()[4*(px+100*py)]<128))
 if(bits.join('')!=='10111')throw Error('Expected 1 / 011 / 1 in the existing simulation')
}
function tile(i,x,y,w,zoom,focus,alpha){
 scope(alpha,()=>{
  const cell=w*Math.pow(20,zoom)/100
  const xx=x+(.5+px-50)*w*(1-zoom)/100,yy=y+(.5+py-50)*w*(1-zoom)/100
  c.save()
  c.beginPath();c.rect(x-w/2,y-w/2,w,w);c.clip()
  c.imageSmoothingEnabled=false
  c.drawImage(data.planes[i],xx-(px+.5)*cell,yy-(py+.5)*cell,cell*100,cell*100)
  if(zoom>.72)scope(.7*E(zoom,.72,1),()=>{
   for(let j=-5;j<5;j++){
    const u=xx+(j+.5)*cell,v=yy+(j+.5)*cell
    line(u,y-w/2,u,y+w/2,'#57707E',2)
    line(x-w/2,v,x+w/2,v,'#57707E',2)
   }
  })
  c.restore()
  if(zoom>.72)scope(E(zoom,.72,1),()=>{
   c.strokeStyle='#7495A3';c.lineWidth=2.3;c.strokeRect(x-w/2,y-w/2,w,w)
  })
  const col=i===4?G:Y
  if(focus>0)scope(focus,()=>{
    const d=Math.max(cell,18*(1-zoom))
    c.strokeStyle='#001518';c.lineWidth=9;c.strokeRect(xx-d/2,yy-d/2,d,d)
    c.strokeStyle=col;c.lineWidth=5;c.strokeRect(xx-d/2,yy-d/2,d,d)
  })
 })
}
const at=[240,607,974,1571]
function draw(t){
 if(t<=1843.64){data.end(1842.99);return}
 const clear=E(t,1843.64,1844.45),shift=E(t,1843.71,1845.32),find=E(t,1845.97,1846.44)
 const z=E(t,1846.32,1848.93),lift=E(t,1850.00,1852.35)
 const vanish=1-E(t,1849.65,1850.95)
 const q=.97,fy=195+3*86
 if(clear<1)scope(1-clear,()=>{
  c.beginPath();c.rect(0,0,1158,735);c.clip();data.end(1842.99)
 })
 if(vanish>0){
  for(let i=0;i<3;i++)tile(i+1,at[i],434,310,z,find,vanish*E(t,1844.45+.16*i,1845.47+.16*i))
  tile(4,mix(1439,at[3],shift),434,mix(550,310,shift),z,find,vanish)
  label('simulation',960,778,42,W,vanish)
 }
 const x=[0,1,2].map(i=>mix(at[i],475-(190-72*i)*q,lift))
 const ob=mix(mix(1439,at[3],shift),475+156*q,lift)
 const hy=mix(163,95,lift),gy=mix(mix(57,151,shift),95-12*q,lift)
 const y=mix(681,fy,lift)
 const r=mix(at[1],475-118*q,lift)
 const arrowOn=E(t,1844.86,1845.98)
 mark('rx',r,hy,mix(88,92*q,lift),t,1844.69,1845.65)
 const single=E(t,1848.85,1849.40)
 put('sh',ob,gy,mix(70,91*q,shift),1-single)
 mark('dec',ob,gy,91*q,t,-2,-1,single)
 // The two parallel arrows have different tasks, vector mapping and one decision.
 along(mix(1169,475-19*q,lift),hy,mix(1385,475+88*q,lift),hy,arrowOn,W,4*q,E(t,1849.76,1851.34),14*q)
 const ay=mix(434,y,E(t,1849.03,1850.09))
 along(mix(1169,475+12*q,lift),ay,mix(1385,475+81*q,lift),ay,arrowOn,W,3.4*q,1,12*q)
 for(let i=0;i<3;i++)mark('w'+bits[i+1],x[i],y,83*q,t,1847.84+.24*i,1848.55+.24*i)
 mark('g'+bits[4],ob,y,84*q,t,1849.02,1849.74)
}
module.exports={init,draw}
