// L12, pp.10–13. Follow MacKay's two revisions, including the break in the
// upper brace, the insertion of c and the extra log P(c|theta) he remembers.
// Keep placeholders open: an unfinished numerator is not a full posterior.
const S=require('./ink.cjs')
const {extend}=require('./extend.cjs')
const {W,C,Y,G,V,B,R,T,c,M,E,win,mix,pulse,letters,scope,ink,hand,along,fly,slant,clamp,ramp,
   mark,row,at,layout,paint,move,line,ring,disk,brace,load,geom}=S
const cluster=require('./a-cluster.cjs')
async function init(){
 await cluster.init()
 await load({
  postA:M`P(`,postB:[M`\theta`,C],postCC:[M`,\mathbf c`,G],postX:M`\mid \{\mathbf x\})`,
  working:M`\cdots`,eq:M`=`,plus:M`+`,lp:M`\log`,
  lkA:[M`P(\{\mathbf x\}\mid\theta`,C],lkZ:[M`)`,C],
  lkC:[M`,\mathbf c`,C],
  assn:[M`P(\mathbf c\mid\theta)`,G],prior:[M`P(\theta)`,V],den:[M`P(\{\mathbf x\})`,Y],
  prod:[M`\prod_{n=1}^N`,C],prodOne:[M`P(\mathbf x_n\mid\theta,c_n)`,C],
  llike:[M`\log P(\{\mathbf x\}\mid\theta,\mathbf c)`,C],
  lassn:[M`\log P(\mathbf c\mid\theta)`,G],
  lpost:[M`P(\theta,\mathbf c\mid\{\mathbf x\})`,W],
  lphalf:[M`P(\theta,\mathbf c\mid`,W],lprest:[M`\{\mathbf x\})`,W],
  sigma:M`\sum`,sigmaN:M`\sum_{n=1}^N`,
  lsPi:[M`\log \pi`,G],lsPii:[M`\log \pi_{c_n}`,G],lsSub:[M`{}_{c_n}`,G],
  minus:M`-`,quad:[M`\frac{(x-\mu)^2}{2\sigma^2}`,C],
  dots:M`+\cdots`,lscale:[M`\log \frac{1}{\sqrt{2\pi\sigma^2}}`,C],
  qIdx:[M`\frac{(x_n-\mu_{c_n})^2}{2\sigma_{c_n}^{\,2}}`,C],
  lIdx:[M`\log \frac{1}{\sqrt{2\pi\sigma_{c_n}^{\,2}}}`,C],
  sqL:M`\Bigg[`,sqR:M`\Bigg]`,period:'.',
  lterm:[M`P(\{\mathbf x\}\mid\theta,\mathbf c)`,C],
  dmu:[M`d\boldsymbol\mu`,C],dsd:[M`d\boldsymbol\sigma`,V],dpi:[M`d\boldsymbol\pi`,Y],
  integral:M`\int\!\!\int\!\!\int`,smc:[M`\sum_{\mathbf c}`,G],
  normal:[M`Z`,Y]
 })
}
// One complete probability. Before c is named we deliberately reserve no visual
// space for it. A single set of layout positions then opens to make room.
function main(t,opt={}){
 const lift=E(t,441.29,446.67)
 const bump=E(t,570.5,577.6)
 const post=E(t,417.24,420.47),like=E(t,421.33,423.86)
 const denom=E(t,432.91,435.77)
 const zoom=E(t,416.27,425.69)
 const a=E(t,419.51,428.39),b=E(t,424.41,431.12)
 const y=opt.y??(524-313*lift+50*bump)
 const s=opt.s??(83-11*zoom-9*lift+3*bump)
 const initial=opt.force?1:0
 const alpha=opt.alpha??1
 const panel=opt.x??960
 const start=mix(26,69,zoom)
 const left=layout(0,y,s,[
   ['postA',383.66,384.68],['postB',384.7,385.36],
   ['postCC',419.66,421.66],['postX',385.28,387.88],
   ['eq',387.91,388.58,1,.29]
 ],.026,0)
 const right=layout(0,y,s,[
   ['lkA',388.71,394.28],['lkC',422.92,424.71],['lkZ',394.3,394.94],
   ['assn',425.37,429.55,1,.19],['prior',429.81,431.8,1,.19]
 ],.02,0)
 function snip(list,index,f){
  const cut=list[index].w*(1-f)
  for(let j=index+1;j<list.length;j++){
   const q=list[j];q.x-=cut;q.r-=cut;q.l-=cut
  }
 }
 snip(left,2,post);snip(right,1,like)
 const full=left.at(-1).r+.32*s+right[2].r+(right[3].r-right[2].r)*a+(right[4].r-right[3].r)*b
 const l=panel-full/2,r=l+left.at(-1).r+.32*s
 const offset=(p,d,h)=>p.map(q=>({...q,x:q.x+d,l:q.l+d,r:q.r+d,y:q.y+h}))
 const lhs=offset(left,l,0),rhs=offset(right,r,-s*.94*denom)
 const low=rhs[0].l-10,high=rhs[4].r+10,z=(low+high)/2
 scope(alpha,()=>{
  paint(t,lhs)
  paint(t,rhs)
  const edge=rhs[2].r+(rhs[3].r-rhs[2].r)*a+(rhs[4].r-rhs[3].r)*b
  at('working',edge+.88*s,y,s*.74,t,393.91,395.28,1-E(t,431.15,434.23))
  along(low,y,high,y,E(t,434.32,435.81),W,3.9)
  at('den',z,y+s*.99,s,t,436.44,440.05)
 })
 return {lhs,rhs,y,s,low,high,z}
}
function names(t){
 scope(1-E(t,441.44,444.36),()=>cluster.lists(t))
 const q=main(t)
 const u=win(t,396.73,406.84,.9)
 slant(q.lhs[1].x,q.y+54,q.lhs[1].w+9,t,397.68,398.99,C,u)
 if(t>411&&t<422){
   const r=win(t,412.27,419.65,.8)
   const x=q.lhs[1].x
   fly([[635,236],[635,339],[x,334],[x,462]],E(t,413.71,416.29),C,4,18,r)
   fly([[1549,243],[1526,399],[x+126,281],[x+76,464]],E(t,416.61,419.12),G,4,18,win(t,416.4,420.7,.72))
 }
}
function focus(p,q,t,a,b,d,col,h=41){
 const width=q.r-p.l
 slant((p.l+q.r)/2,p.y+h,width,t,a,b,col,1-E(t,d-.84,d))
}
function product(t,m){
 const {lhs,rhs}=m
 const a=rhs[0],b=rhs[2],x=(a.l+b.r)/2
 focus(a,b,t,451.67,453.4,460.44,C)
 const ps=layout(960,422,53,[
  'lterm',['eq',453.55,454.38],['prod',454,457.47],['prodOne',457.12,459.89]
 ],.32)
 const v=E(t,451.55,453.84),u=E(t,461.41,464.53)
 const q={...ps[0],x:mix(x,ps[0].x,v),y:mix(274,422,v),u:(1-u)*v}
 scope(win(t,451.53,465.89,.59),()=>{
  paint(t,[q,{...ps[1],u:1-u},{...ps[3],u:1-u}])
  const [target]=terms(t)
  const p=move(ps[2],target,u)
  p.x=mix(ps[2].x,target.x,E(t,462.54,464.54))
  p.y=mix(ps[2].y,target.y,E(t,461.39,463.93))
  paint(t,[{...p,u:1-E(t,463.91,465.29)}])
 })
}
function terms(t){
 const z=E(t,491.03,499.66)
 const q=E(t,558.9,561.02)
 const x=1141+90*z+47*E(t,503.68,511.3),y=648-37*z
 const size=55-5*q
 let ps=layout(0,y,size,[
   ['sigmaN',464.27,466.46],
   ['sqL',513.04,515.03,1,.08],
   ['lsPii',466.56,468.65,1,.09],
   ['minus',468.57,469.15],
   ['qIdx',469.04,475.37],
   ['plus',512.09,513.72],
   ['lIdx',513.62,519.41],
   ['sqR',518.48,519.74,1,.11]
 ],.13)
 const old=layout(0,y,size,[
   ['sigma',464.27,466.46],
   ['sqL',513.04,515.03,1,.08],
   ['lsPi',466.56,468.65,1,.09],
   ['minus',468.57,469.15],
   ['quad',469.04,475.37],
   ['plus',512.09,513.72],
   ['lscale',513.62,519.41],
   ['sqR',518.48,519.74,1,.11]
 ],.13)
 // A new subscript makes room by moving the surrounding atoms.
 const result=old.map((p,i)=>{
  const m=move(p,ps[i],q)
  const x0=m.x+x,w=mix(p.w,ps[i].w,q)
  return {...m,x:x0,w,l:x0-w/2,r:x0+w/2}
 })
 return result
}
function logarithm(t,m){
 const revise=E(t,491.13,498.43),add=E(t,533.08,538.26)
 const l=layout(360+28*revise,650-237*revise,59,[
  ['lp',446.53,448.28],
  ['lphalf',448.21,451.32,1,.15],
  ['lprest',460.97,463.33,1,.013],
 ],.05)
 paint(t,l)
 const a=terms(t)
 const sq=a[0],p=a[2],quad=a[4],sc=a[6]
 extend(t,sq,'sigmaN',477.97,481.8)
 paint(t,[a[1],a[3],a[5],a[7]])
 extend(t,p,'lsPii',558.9,562.4)
 extend(t,quad,'qIdx',558.9,562.7)
 extend(t,sc,'lIdx',558.9,562.9)
 at('dots',quad.r+120,quad.y,53,t,475.4,478.19,1-E(t,490.82,492.52))
 // The lecturer sketches a few terms, then explicitly changes the left side.
 // An arrow keeps the rough partial sum from posing as an exact identity.
 along(l[2].r+31,649,sq.l-29,649,E(t,463.07,464.08),W,3.7,1-revise,18)
 const x=386,y=610-77*add
 const first=layout(x,y,53,[['llike',497.31,507.51]])
 paint(t,first)
 const next=layout(x,704,53,[['plus',535.7,536.73],['lassn',536.65,542.52]],.19)
 paint(t,next)
 const fix=E(t,541.28,543.63)
 const xx=711
 ink('M 677 470 Q 699 470 699 502 L 699 569 Q 699 607 729 607 Q 699 607 699 639 L 699 724 Q 699 755 677 755',G,3.7,ramp(t,541.7,543.67))
 const origin=mix(first[0].r+25,xx+23,fix)
 fly([[origin,608],[origin+24,608],[sq.l-54,608],[sq.l-12,608]],E(t,507.4,510.76),W,4,15)
 focus(m.rhs[0],m.rhs[2],t,497.69,500.81,512.31,C)
 focus(m.rhs[3],m.rhs[4],t,523.95,525.89,532.71,V)
 focus(m.rhs[3],m.rhs[3],t,536.9,539.87,545,G)
 focus(p,p,t,531.96,533.71,536.71,G)
 focus(p,p,t,545.35,547.34,563.18,G)
 focus(next[1],next[1],t,549.43,551.33,562.98,G)
 focus(first[0],first[0],t,562.86,564.28,568.56,C)
 focus(quad,sc,t,563.07,565.96,568.82,C,97)
}
// p.13, 584–624. First trace the big integrals and the differentials;
// only after the summation sign and "all hypotheses" fill in the integrand.
function evidence(t,m){
 const {rhs,y,s,z}=m
 const k=E(t,588.74,592.27)
 focus(rhs[0],rhs[4],t,576.07,579.02,584.51,C,51)
 const denY=y+s*.99
 slant(z,denY+55,geom.den.w*s+16,t,584.51,586.19,Y,1-E(t,616.43,620.67))
 const f=layout(960,629,58,[
  'den',['eq',592.27,593.65],['smc',600.78,604.67],['integral',592.51,596.83],
  'lterm','assn','prior',
  ['dmu',596.83,597.63,1,.32],['dsd',597.72,598.88],['dpi',599.25,600.89]
 ],.16)
 // Bring down a second copy just below the denominator.
 scope(k,()=>{
  paint(t,[move({k:'den',x:z,y:denY,size:s},f[0],k),...f.slice(1,4),...f.slice(7)])
  for(let i=0;i<3;i++){
   const src=i?rhs[i+2]:{...rhs[0],x:(rhs[0].l+rhs[2].r)/2}
   const v=E(t,603.96+.53*i,606.21+.53*i)
   paint(t,[{...move(src,f[4+i],v),k:f[4+i].k,u:E(v,.477,.935)}])
  }
  focus(f[0],f[0],t,609.37,611.68,614.88,Y,58)
  focus(rhs[0],rhs[4],t,616.54,618.74,624.69,C,52)
  focus(f[0],f.at(-1),t,621.97,624.17,630.13,Y,90)
 })
}
module.exports={init,main,names,terms,product,logarithm,focus,evidence}
