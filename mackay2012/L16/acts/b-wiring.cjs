// pp.11–14. Preserve the five pairs drawn on the small board. On the
// adjacent closed tracks ALL sixteen junctions are built, one row at a time.
// The diagonal junctions carry zero weight in the standard Hopfield net.
const {c,W,C,T,Y,G,V,R,B,K,scope,load,mark,row,at,E,win,mix,ramp,rgb,clamp,box,disk,along,fly,
       curve,ring,line,local,letters,ink,hand,slant,M,beam,stroke}=require('./ink.cjs')
const board=require('./a-circuit.cjs'),{clause}=require('./script.cjs')
const hue=[C,Y,G,V],L='#C6D7E8',lt={align:'left'}
async function init(){
 await board.init()
 const a={
   hbI:['I',Y],hbT:M`\times`,hbX:['x_i',C],hbA:['a_i',G],hbW:['w_{ij}',Y],hbRev:['w_{ji}',Y],
   hbSelf:['w_{ii}',V],hb0:'0',hbEq:'=',hb13:['w_{13}',G],hb31:['w_{31}',C],hbSum:M`\sum_j`,
   hbJ:['x_j',C],hbP:'+',hbH:[M`\theta_i`,'#FF9861'],hbTanh:M`\tanh`,
   hbUp:['+1',G],hbDown:['-1',R],
 }
 for(let i=0;i<4;i++){
   a['hbIdx'+i]=[String(i+1),hue[i]]
   a['hbBias'+i]=[M`\theta_`+(i+1),'#FFA16D']
   a['hbOut'+i]=['x_'+(i+1),hue[i]]
 }
 await load(a)
}
function neuron(t,x,y,r,color,beg,end,h=0,focus=0){
 const p=E(t,beg,end)
 if(p<=.001)return
 disk(x,y,r*.976,color,(.136+.423*h)*p)
 ring(x,y,r,rgb(color,W,focus*.36),4.76+2*focus,p,p)
}
const pair=[[-196,-196],[196,-196],[196,196],[-196,196]]
const st=[[3,0,704.6,705.45],[0,3,705.59,706.75],[0,1,706.92,707.79],[1,0,707.96,708.73],
 [1,2,708.9,709.62],[2,1,709.81,710.66],[3,2,710.79,711.58],[2,3,711.76,712.69],
 [0,2,712.85,714.05],[2,0,714.22,715.4]]
function edges(t){
 for(let [i,j,a,b] of st){
  const [x,y]=pair[i],[u,v]=pair[j]
  const D=Math.hypot(y-v,x-u),dx=(u-x)/D,dy=(v-y)/D
  const ax=x+dx*57+dy*17,ay=y+dy*57-dx*17
  const bx=u-dx*58+dy*17,by=v-dy*58-dx*17
  const h=win(t,716.16+i*.65,718.1+i*.65,.64)
  const ex=(i===0&&j===2||i===2&&j===0)
  const peak=ex?win(t,i===0?805.9:809.62,i===0?809.77:813.82,.72):0
  const p=E(t,a,b)
  along(ax,ay,bx,by,p,rgb(L,hue[i],Math.max(peak,h)),4.2+4.82*Math.max(peak,h),1,22)
 }
 for(let i=0;i<4;i++){
  const [x,y]=pair[i]
  const a=[700.51,701.48,703.47,702.54][i]
  const h=win(t,716.4+i*.65,717.93+i*.65,.69),k=i===0||i===2?win(t,805.62,813.1,1.05):0
  neuron(t,x,y,53,hue[i],a,a+.75,h,k)
  if(i===0||i===2){
    const l=i===0?805.47:807.83
    c.save();c.translate(x-256,y-268)
    mark('hbIdx'+i,256,268,56,t,l,l+.86)
    c.restore()
  }
 }
}
function transition(t){
 const u=E(t,697.83,702.58),r=E(t,678.92,682.73)
 const x=mix(1382,502,u),y=mix(420,443,u)
 const alpha=1-E(t,696.06,698.69)
 scope(alpha,()=>{
   letters('John Hopfield',506,301,73,Y,t,679.15,682.53)
   letters('neural network',506,431,64,W,t,685.09,687.22,1-E(t,687.46,688.72))
   letters('feedback network',506,431,64,C,t,687.93,689.8)
 })
 const g=1-E(t,708.9,713.35)
 scope(g,()=>{
   const k=mix(30,96,Math.max(r,E(t,694.32,695)))
   const X=mix(1599,x,r),Y=mix(419,y,r)
   const p=E(t,693.92,695.09)
   ring(X,Y,k,rgb('#FFDC48',C,E(t,677.21,679.61)),mix(4,5.85,p),1,1)
   disk(X,Y,.976*k,C,.225*E(t,677.21,679.61)+.4*win(t,697.73,699.46,.51))
   for(let i=0;i<3;i++){
    const z=i-1,h=win(t,696.87+i*.23,698.43,.51)
    along(X-366,Y+z*194,X-98+22*Math.abs(z),Y+z*63,
      E(t,694.93+i*.49,695.44+i*.5),rgb(L,[T,G,V][i],h),4.35+3*h,1,22)
   }
   along(X+100,Y,X+348,Y,E(t,696.64,697.86),G,5.29,1,23)
 })
}
function square(t){
 const shift=E(t,712.89,718.42),u=E(t,773.01,780.18),v=E(t,782.76,790.04)
 const x=mix(1383,435,shift),y=434-114*u+158*v
 const q=1-E(t,813.38,817.01)
 if(q<=.001)return
 scope(q,()=>local(x,y,1.126-.22*u+.044*v,()=>edges(t)))
}
const yc=i=>-144+142*i,xc=j=>-158-78*j,of=j=>-28.5+19*j
const start=[717.23,731.05,734.53,737.12],finish=[719.91,733.38,736.38,739.24]
function path(j){
 const y=yc(j),s=xc(j),v=204+57*j,h=-257-46*j,r=j===0?41:98
 return 'M103 '+y+' Q '+v+' '+y+' '+v+' '+(y-r)+' V '+(h+r)+
        ' Q '+v+' '+h+' '+(v-114)+' '+h+' H '+(s+104)+' Q '+s+' '+h+' '+s+' '+(h+107)+' V 356'
}
function race(t){
 const symmetric=win(t,802.64,814.71,.83)
 const self=E(t,801.75,802.87)
 for(let j=0;j<4;j++){
   const p=ramp(t,start[j],finish[j])
   const first=j===0?q0(t):p
   const d=path(j),z=win(t,794.99+j*.412,797.43+j*.412,.72)
   ink(d,hue[j],4.42+z*3.18,first)
   const v=204+57*j,a=yc(j),k=E(t,[724.85,726.4,727.47,728.65][j],[725.65,727.17,728.47,729.46][j])
   const u=j===0?1:E(p,.074,.23)
   const height=j===0?43:100
   if(k*u>.001)along(v,a-height,v,a-height-28,u*k,hue[j],4.28,1,18.3)
 }
 // Same strokes as on the board, drawing backward from a recipient.
 const xs=[
   [754.09,754.6,755.1,755.62],
   [752.83,753.19,753.59,753.91],
   [748.21,749.15,749.97,750.67],
   [742.57,743.99,745.1,746.2]
 ]
 for(let i=0;i<4;i++){
   for(let j=0;j<4;j++){
     const y=yc(i)+of(j),x=xc(j)
     const u=E(t,xs[i][j],xs[i][j]+[.44,.37,.87,1.09][i])
     const bold=win(t,759.21+j*.26,761.02+j*.26,.38)
     const chosen=i===0&&j===2||i===2&&j===0
     const col=i===j?rgb(hue[j],L,self):hue[j]
     const a=1-.73*self*(i===j)
     const m=chosen?symmetric:0
     along(21,y,x,y,u,K,10,a)
     along(21,y,x,y,u,col,2.79+3.61*m,a)
     const p=E(t,758.21+i*.69+j*.198,758.69+i*.69+j*.198)
     if(p>0){
       disk(x,y,(6.8+bold*1.79+1.64*m)*p,col,a)
       if(i===j&&self>0){
         along(x-9,y-9,x+9,y+9,self,R,3.7)
         along(x+9,y-9,x-9,y+9,self,R,3.7)
       }
     }
   }
 }
 for(let i=0;i<4;i++){
   const a=[716.72,721.28,722.43,723.55][i],y=yc(i)
   neuron(t,59,y,43,hue[i],a,a+.64,win(t,724.57+i*1.11,726.11+i*1.11,.74),0)
   const k=[826.6,829.18,830.21,831.62][i]
   along(42,y-41,14,y-79,E(t,k,k+.48),'#FFA16D',3.95)
   const lx=-65,ly=y-85
   if(t>k+.28){
    c.save();c.translate(lx-250,ly-250)
    mark('hbBias'+i,250,250,42,t,k+.28,k+1.18)
    c.restore()
   }
   const out=[845.12,845.92,846.63,847.54][i]
   if(t>out){
    c.save();c.translate(147-220,y+34-220)
    mark('hbOut'+i,220,220,42,t,out,out+.79)
    c.restore()
   }
 }
 const end=1-E(t,816.31,823.03)
 scope(end,()=>hand('weights',-32,-219,.577,t,765.04,769.21,W,5.42))
}
function q0(t){return .71*ramp(t,start[0],finish[0])+.29*E(t,739.55,740.47)}
function network(t){
 const flip=E(t,815.56,820.8),slide=win(t,812.12,823.12,3.75)
 const x=mix(1370,494,flip),y=452+7*flip+113*slide
 local(x,y,1-.213*slide,()=>race(t))
 clause(t,x+35,y+371,48,[['@hbI',770.61,771.54],['neurons',771.27,773.21]],1-E(t,810.12,812.48))
}
function first(t){
 if(t<680.1)scope(1-E(t,677.68,680.1),()=>board.draw(t))
 if(t<714.43)transition(t)
 if(t>=700.4&&t<817.02)square(t)
 if(t>=716.65)network(t)
}
function weight(t){
 const alpha=1-E(t,811.65,814.51)
 clause(t,439,800,54,[['@hbI',773.52,774.57],['@hbT',774.61,775.22],['@hbI',775.29,776.12],
          ['weight matrix',776.43,780.88,W,.37]],1-E(t,786.53,789.77))
 const arr=[['hbW',791.53,793.36],['hbEq',799.92,800.61],['hbRev',800.48,802.48],['hbSelf',802,803.1,.98,.82],
    ['hbEq',802.9,803.36],['hb0',803.35,804.16]]
 const v=E(t,815.1,819.24)
 row(t,436+953*v,123+6*v,62,arr,.178)
 scope(alpha,()=>row(t,441,805,57,[['hb31',806.31,808.02],['hbEq',808.83,809.63],['hb13',810.01,812.51]],.2))
}
function draw(t){
 first(t)
 if(t>=773)weight(t)
}
module.exports={init,draw,first,network,weight,race,hue}
