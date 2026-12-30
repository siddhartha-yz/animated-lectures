// The six probabilities on board 54. Keep the chalk order of the arithmetic,
// not the examples or edge labels printed in chapter 5.
const D=require('./d-board.cjs'),B=require('./b-ink.cjs')
const {E,mix,win,scope,paint,row,layout,mark,at,load,ink,under,along,say,hand,slant,W,C,G,Y,V,O,slip,line,rgb,clamp,pulse}=D
const values=['0.4','0.14','0.13','0.12','0.11','0.10','0.21','0.25','0.35','0.6','1.0']
const spans=[[3176.19,3177.84],[3178.18,3179.95],[3180.06,3181.73],[3181.91,3183.52],[3183.62,3184.77],[3184.94,3186.76],[3230.33,3232.94],[3240.33,3242.89],[3256.82,3260.68],[3280.48,3282.15],[3286.79,3288.11]]
// [upper (0), lower (1), upper stroke, lower stroke, iteration mark, 0 label, 1 label]
const joins=[[4,5,3224.59,3225.81,3264.14,3301.16,3301.76],
 [2,3,3238.07,3238.88,3265.77,3299.93,3300.45],
 [1,6,3255.02,3253.49,3267.08,3299.11,3299.52],
 [8,7,3279.05,3279.79,3282.45,3297.31,3297.80],
 [0,9,3284.54,3285.89,3288.54,3296.15,3296.77]]
const picks=[[4,3223.48,3226.89],[5,3223.65,3226.89],[2,3237.26,3239.54],[3,3237.51,3239.77],
 [1,3249.15,3256.35],[6,3250.24,3256.17],[7,3275.04,3280.66],[8,3276.10,3280.66],[0,3284.14,3286.63],[9,3284.25,3286.63]]
const target=[[10,1,3309.15],[9,0,3309.72],[8,0,3310.10]]
const plops=[[0,3245.57],[1,3245.98],[7,3246.33],[6,3246.73]]
async function init(){
 let ks={}
 values.forEach((value,i)=>{ks['node'+i]=[value,i<6?Y:i===10?V:G]})
 joins.forEach((_,i)=>{ks['step'+i]=['('+(i+1)+')',V]})
 await load(ks)
}
function list(t){
 const k=E(t,3221.08,3224.30)
 const x=1374-617*k
 // Move both leaves with their respective parent to avoid the crossing of the two chalk branches.
 const swap=E(t,3251.89,3253.46)
 const loop=E(t,3250.57,3251.96)-E(t,3253.32,3254.88)
 const drift=E(t,3247.28,3251.89)
 const X=x-439*drift
 const points=[[X,108],[X,244],[X+622*loop,380+272*swap],[X+622*loop,516+272*swap],
 [X,652-272*swap],[X,788-272*swap],[X+372,720-272*swap],[X+372+622*loop,448+272*swap],
 [1055,330],[1386,509],[1722,277]]
 const active=E(t,3187.01,3192.48)-E(t,3219.27,3224.29)
 return points.map(([x,y],i)=>{
  const sel=picks.find(v=>i===v[0])
  const v=sel?win(t,sel[1],sel[2],.33):0
  const g=plops.find(v=>v[0]===i)
  const tap=g?pulse(t,g[1]-.059,.405):0
  const final=i===1?win(t,3310.27,3315.68,.43):0
  const size=68+(.9-active*.8)*(1-drift)*7+v*8+tap*13+final*6
  const width=layout(960,0,size,['node'+i])[0].w
  return {x,y,size,w:width,v,tap,final,i}
 })
}
function chalk(t){
 const a=1-E(t,3220.96,3223.28)
 scope(a,()=>{
   say('Combine',492,190,78,W,t,3197.37,3199.33)
   say('the',322,326,66,W,t,3199.56,3200.46)
   mark('two',436,326,76,t,3200.74,3201.22)
   say('symbols',615,326,67,W,t,3201.29,3204.04)
   say('with',307,454,68,W,t,3204.14,3205.27)
   hand('smallest',614,451,.95,t,3205.37,3208.70,Y)
   say('probability',492,565,77,W,t,3208.75,3212.18)
   say('&',314,736,77,W,t,3217.58,3218.13)
   hand('repeat',568,736,1.13,t,3218.25,3220.71,G)
 })
}
function select(i,t,p){
 const {x,y,size,w,v,tap,final}=p
 const [a,b]=spans[i]
 mark('node'+i,x,y,size,t,a,b)
 const light=Math.max(v,tap,final)
 if(light>0)line(x-w*.53,y+size*.64,x+w*.53,y+size*.64,final?G:C,5,light)
 // As he counts five, four and three, his finger marks which weights still take part.
 const rows=[[3233.33,3237.31,[6,3,2,1,0]],[3243.92,3245.55,[0,1,7,6]],[3270.67,3275.09,[0,7,8]]]
 for(const [a,b,ids] of rows){
  const k=ids.indexOf(i)
  if(k<0)continue
  const opacity=win(t,a+k*(b-a)*.107,b,.38)
  if(opacity>0)slant(x,y+size*.61,w*1.05,t,a+k*(b-a)*.107,a+k*(b-a)*.107+.34,C,opacity,3.7)
 }
}
function branches(t,points){
 for(let j=0;j<5;j++){
  const n=points[6+j],q=joins[j]
  const hi=target.find(v=>v[0]===6+j)
  for(let bit=0;bit<2;bit++){
   const leaf=points[q[bit]],start=q[2+bit]
   if(t<=start)continue
   const x=leaf.x+leaf.w/2+22,y=leaf.y,X=n.x-n.w/2-24,Y=n.y
   const dur=j===4&&bit===0?1.07:j===2?.94:.73
   const p=E(t,start,start+dur)
   const alpha=1-.18*E(t,spans[6+j][0],spans[6+j][1])
   along(x,y,X,Y,p,W,4.2,alpha)
   const u=hi&&hi[1]===bit?E(t,hi[2],hi[2]+.37):0
   const s=u*(1-E(t,3316.3,3320.03))
   if(s>0)along(X,Y,x,y,u,G,6.7,1-E(t,3316.3,3320.03))
   const xx=mix(x,X,j===4&&bit===0?.84:.47),yy=mix(y,Y,j===4&&bit===0?.84:.47)
   const step=q[5+bit]
   if(t>step)B.put('d'+bit,xx,yy+(bit?1:-1)*49,58+s*10,t,step,step+.39)
  }
  const show=1-E(t,3291.14,3295.46)
  mark('step'+j,n.x,n.y+84,52,t,q[4],q[4]+.66,show)
 }
 if(t>=3312.23)B.bits(t,'100',139,244,62,[3312.46,3313.00,3313.43],.50,.66)
}
function tree(t){
 const points=list(t)
 branches(t,points)
 points.forEach((p,i)=>select(i,t,p))
}
async function begin(){await init();await load({two:['2',Y]})}
function draw(t){
 if(t>3197&&t<3222.77)chalk(t)
 if(t>3175.98)tree(t)
}
module.exports={init:begin,draw,tree,values,joins,spans,target,plops}
