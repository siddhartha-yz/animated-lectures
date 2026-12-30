// Pages 54–56 and the same board on camera at 4389–4429.
// The four towns are laid out as on the board, NOT at Euclidean distances.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke,layout,paint,move,pulse}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {D}=require('./f-seq.cjs')
const colors=[C,Y,V,G], names='ABCD',key=i=>'ft'+names[i],edge='#B1CADD'
const rc=(i,x,y,s)=>[x+(i%4-1.5)*s,y+((i>>2)-1.5)*s]
const bank=[[0,1,4383.63,4384.92],[1,2,4390.52,4391.81],[2,3,4397.82,4398.59],
 [0,3,4407.26,4408.9],[0,2,4416.32,4417.54],[1,3,4421.58,4422.37]]
const numbers=[1,2,3,4,5,6,7,8,0]
async function init(){
 const p={ftPlus:'+',ftComma:',',ftOne:'1',ftMult:M`\times`}
 for(let i=0;i<4;i++)p[key(i)]=[names[i],colors[i]]
 for(let i of numbers){p['fti'+i]=[String(i),W];p['fty'+i]=[String(i),Y];p['ftg'+i]=[String(i),G]}
 for(let [i,j] of bank)p['ftd'+i+j]=['d_{'+names[i]+names[j]+'}',G]
 for(let i of [0,2,3])p['ftw'+i]=['-d_{B'+names[i]+'}',G]
 await load(p)
}
// City numbers and the *first* itinerary are from the chalk, not
// the different ACDB itinerary used to introduce the neural grid.
const nodes=[[3929.03,3930.41],[3930.69,3931.91],[3932.51,3933.74],[3934.12,3935.41]]
const roads=[[1,3,3935.65,3936.14],[1,2,3937.53,3937.99],[2,3,3938.04,3938.28],
 [2,0,3938.33,3938.71],[0,1,3938.8,3939.16],[0,3,3939.31,3939.89]]
const abdc=[[0,1,3946.84,3947.53,3947.89,3948.96],[1,3,3949.12,3949.81,3950.16,3951.03],
 [3,2,3951.16,3952,3952.35,3953.29],[2,0,3953.62,3954.22,3954.61,3955.4]]
const acdb=[[0,2,4082.27,4083.04,4085.91,4086.85],[2,3,4086.16,4087.39,4088.56,4089.57],
 [3,1,4089.22,4090.23,4090.78,4091.79],[1,0,4091.16,4092.27,4092.66,4093.67]]
const adcb=[[0,3,4625.84,4626.42,4626.02,4626.87],[3,2,4626.52,4627.11,4626.94,4627.77],
 [2,1,4627.22,4627.91,4627.87,4628.58],[1,0,4627.99,4628.45,4628.61,4629.53]]
const cityPt=(i,x,y,s)=>[x+(i%2?.56:-.56)*s,y+(i>=2?.447:-.447)*s]
const skew=[[1.12,-1.18],[1.18,-1.14],[-1.13,1.12],[1.12,1.14]]
function leg(x,y,s,i,j,a,b,t,col,w,head=0,offset=0,alpha=1){
 if(t<=a||alpha<.001)return
 const [p,q]=cityPt(i,x,y,s),[r,h]=cityPt(j,x,y,s)
 const d=Math.hypot(p-r,q-h),dx=(r-p)/d,dy=(h-q)/d
 const k=(.092-(offset?.011:0))*s,u=dy*offset*s,v=-dx*offset*s
 const X=p+k*dx+u,A=q+k*dy+v,U=r-k*dx+u,F=h-k*dy+v
 along(X,A,U,F,E(t,a,b),col,w,alpha,head)
}
function town(t,x,y,s,opt={}){
 const {tour=abdc,connecting=1,numb=1,roadsOn=1,nodesOn=1,green=false,arrival=nodes,
        focus,baseColors=colors}=opt
 const u=s/406
 if(roadsOn>.001)for(const [i,j,a,b] of roads){
   const hi=focus?focus(i,j):0
   leg(x,y,s,i,j,a,b,t,rgb(edge,G,hi),(3.18+2.31*hi)*u,0,0,roadsOn)
 }
 const trace=win(t,3956.1,3961.33,.84)+win(t,3994.68,3997.5,.91)
 if(connecting>.001)for(const [j,[i,k,a,b,d,f]] of tour.entries()){
  const hot=trace*pulse(t,3957.45+j*.66,1.2)
  leg(x,y,s,i,k,d,f,t,green?G:rgb(Y,W,hot),(6.21+hot*1.97)*u,21*u,roadsOn>.01?.039:0,connecting)
  if(numb>.001){
    const [p,q]=cityPt(i,x,y,s),[X,A]=skew[i]
    mark('fty'+(j+1),p+X*s*.126,q+A*s*.126,53*u,t,a,b,numb)
  }
 }
 for(let i=0;i<4;i++){
  const [a,b]=arrival[i],[p,q]=cityPt(i,x,y,s)
  const m=E(t,a,mix(a,b,.62)),v=.089*s
  if(m<.001)continue
  disk(p,q,v-1,K,nodesOn)
  ring(p,q,v,baseColors[i],4.28*u,nodesOn,m)
  mark(key(i),p,q,58.3*u,t,mix(a,b,.35),b,nodesOn)
 }
}
function distances(t,x,y,s,opt={}){
 const {a=3857.7,span=4.82,cities=null,visual=0,alpha=1,marker=true}=opt
 if(t<=a||alpha<.001)return
 const up=s/.998
 const size=up*.666
 const left=x-2.68*s,top=y-2.58*s
 scope(alpha,()=>{
  for(let i=0;i<4;i++){
   const z=a+span*.09*i
   mark(key(i),x+(i-1.5)*s,top,size,t,z,z+.23*span)
   mark(key(i),left,y+(i-1.5)*s,size,t,z,z+.23*span)
  }
  along(x-2.12*s,top+.492*s,x+1.91*s,top+.492*s,E(t,a+.12*span,a+.34*span),edge,Math.max(2.12,s*.023))
  along(left+.531*s,y-2*s,left+.531*s,y+1.92*s,E(t,a+.12*span,a+.34*span),edge,Math.max(2.12,s*.023))
  for(const [k,[i,j,u,v]] of bank.entries()){
   const spoken=[4379.87,4387.48,4395.69,4402.69,4413.92,4419.14][k]
   const shown=visual?win(t,spoken-.25,v+1.72,.594):0
   const flash=marker&&cities===''+i+j?1:0
   const on=Math.max(shown,flash)
   for(const [r,h] of [[i,j],[j,i]]){
    const [p,q]=rc(4*r+h,x,y,s),d=a+span*(.28+k*.078)
    if(on>0)box(p-.424*s,q-.433*s,.848*s,.866*s,G,.207*on,4)
    mark((on>.004?'ftg':'fti')+D[i][j],p,q,s*(.638+.075*on),t,d,d+.221*span)
   }
  }
 })
}
function value(t,i,j,x,y,s,dx,dy,a,b,p){
 const [p0,q0]=cityPt(i,x,y,s),[p1,q1]=cityPt(j,x,y,s)
 const u=x+s*dx,v=y+s*dy
 const [cx,cy]=keyOnSegment(p0,q0,p1,q1,u,v)
 const h=win(t,a-.48,b+1.92,.7)
 scope(p,()=>{
   if(Math.hypot(u-cx,v-cy)>65)along(cx,cy,u,v,E(t,a-.11,a+.42),G,2.8)
   disk(u,v,35,K,E(t,a-.18,a+.25))
   mark('ftg'+D[i][j],u,v,53+7*h,t,a,b)
   ring(u,v,35,G,3.14,1,E(t,b,b+.987))
 })
}
function keyOnSegment(x,y,X,Y,u,v){
 let k=clamp(((u-x)*(X-x)+(v-y)*(Y-y))/((X-x)**2+(Y-y)**2))
 return [mix(x,X,k),mix(y,Y,k)]
}
const dpos=[[0,-.655],[.249,-.198],[0,.655],[-.254,-.202],[-.786,0],[.785,0]]
function chalkValues(t,x=1371,y=445,s=445){
 const f=1-E(t,4427.56,4429.56)
 scope(f,()=>{
   const focus=(i,j)=>{
     let [,,a,b]=bank.find(([r,k])=>r+k===i+j&&r*k===i*j)
     return win(t,a-1.48,b+1.41,.829)
   }
   town(t,x,y,s,{focus})
   for(let [k,[i,j,a,b]] of bank.entries())value(t,i,j,x,y,s,...dpos[k],a,b,1)
 })
}
module.exports={init,colors,names,key,rc,bank,town,cityPt,abdc,acdb,adcb,distances,chalkValues,edge}
