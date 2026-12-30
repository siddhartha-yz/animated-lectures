// Slides 55–58. Repeat only the parts of the board MacKay recalls.
const {E,mix,win,slip,scope,paint,row,layout,mark,at,move,ink,hand,under,along,say,slant,W,C,G,Y,V,O,disk,formal,trace,load,label}=require('./d-board.cjs')
const huff=require('./d-tree.cjs')
const {gText}=require('./d-bound.cjs')
const {band}=require('./d-opt.cjs')
const {frac,timed,braces}=require('./d-expand.cjs')
const {coin}=require('./a-coin.cjs')
async function init(){
 await load({size:['N',C],n:['10\\,000',C],f:['f',Y],rate:['0.01',Y],oneY:['1',Y],zo:['0',C]})
}
function cost(t,x,y,s,a=0){
 return row(t,x,y,s,[['sum',a,a+.51],['cost',a+.38,a+1.00],['le',a+1.10,a+1.46],['one',a+1.47,a+1.78]],.17)
}
function summary(t){
 const left=E(t,3325.55,3329.43),wide=E(t,3333.04,3336.56)
 const close=E(t,3361.91,3364.99),finish=E(t,3374.67,3376.76)
 const q=E(t,3345.63,3348.64)
 const x=960+415*left-34*wide,y=442-51*wide
 scope(1-E(t,3361.41,3362.92),()=>slip(x,y,1-.515*left+.076*wide,()=>huff.tree(t)))
 scope(win(t,3328.59,3334.93,1.30),()=>slip(960,379,1,()=>gText(2860.96)))
 scope(1-finish,()=>{
   if(t>=3333.88){
    const X=mix(428,1360,close),Y=mix(327-129*q,126,close)
    say('Unique decodability',421,146,66,W,t,3334.64,3336.16,1-E(t,3344.26,3347.04))
    cost(t,X,Y,80-13*q,3335.92)
    if(close>0)say('Kraft inequality',441,126,63,G,t,3363.48,3364.54)
    const u=win(t,3336.89,3346.38,1.16)
    scope(u,()=>{
     say('prefix codes',427,568,66,C,t,3337.16,3339.01)
     say('binary trees',427,730,66,Y,t,3339.62,3341.50)
     along(680,685,813,564,E(t,3341.33,3342.81),W,3.5,1,16)
    })
    if(t>=3347){
     const z=1-E(t,3361.59,3363.51)
     scope(z,()=>{
       row(t,438,419,78,[['l',3347.45,3347.83],['eq',3348.15,3348.43],['H',3348.45,3349.49]],.23)
       formal(t,438,659,83,[[3350.03,3350.42],[3350.44,3350.77],[3350.78,3351.66],[3351.69,3352.69]],false)
     })
     scope(1-E(t,3361.99,3363.38),()=>{
      const m=win(t,3355.27,3360.13,.56)
      // The lower and upper bounds sit directly under the same prefix tree.
      scope(m,()=>band(3057,1348,761,74))
     })
     say('Huffman algorithm',mix(1345,442,close),752,74,G,t,3360.02,3361.83)
    }
    if(t>=3364.06){
     const g=layout(1360,344,65,['sum','p','log','pq','ge','zero'],.17)
     say('Gibbs’ inequality',441,344,63,C,t,3364.07,3365.25)
     timed(t,g.slice(0,3),[[3364.68,3364.98],[3365.01,3365.25],[3365.13,3365.39]])
     frac(t,g[3],3365.37,3365.84)
     timed(t,g.slice(4),[[3365.84,3366.03],[3366.04,3366.34]])
     const f=E(t,3365.81,3367.12)
     scope(f,()=>{
      const r=band(3057,1360,565,72)
      braces(t,r[2].l,r[6].r,616,V,E(t,3366.15,3366.84))
     })
     say('Upper bound',441,565,65,V,t,3365.86,3366.81)
     hand('optimal',1360,754,.91,t,3366.99,3368.01,G)
    }
   }
 })
}
function operation(t,x,y,un){
 const col=un?G:C,s=1.02,base=un?3385.60:3384.12
 const width=un?625:521
 const q=x-s*width/2
 if(un)hand('un',q+52*s,y,s,t,base,base+.38,col)
 const u=q+(un?108:0)*s,start=base+(un?.37:0)
 require('./a-pen.cjs').local(u,y-45*s,s,()=>ink('M35 39 C24 19 2 42 3 60 C4 82 29 78 44 62',col,5.65,E(t,start,start+.17)))
 hand('ompressor',u+277*s,y,s,t,start+.14,start+1.59,col)
}
function homework(t){
 const m=E(t,3394.64,3398.32),y=285-94*m
 const s=1-.19*m,x=960
 const A=1-E(t,3411.54,3412.84)
 scope(A,()=>{
   scope(win(t,3375.61,3385.66,1.43),()=>{
     say('Chapters',960,449,84,W,t,3375.62,3376.83)
     say('1, 2, 4, 5',960,625,116,V,t,3377.13,3378.55)
   })
   scope(E(t,3383.83,3386.58),()=>slip(960,y,s,()=>{
     operation(t,577,437,false)
     operation(t,1392,437,true)
     const k=E(t,3387.02,3387.91)
     along(900,449,1025,449,k,W,3.7,1,16)
     along(1025,422,900,422,k,W,3.7,1,16)
   }))
   if(t>=3386.2){
    const h=542-164*m
    const X=960-412*E(t,3388.08,3389.68)
    row(t,X,h,90-16*m,[['size',3386.86,3387.43],['eq',3387.46,3387.73],['n',3387.78,3388.92]],.19)
    const j=E(t,3389.44,3390.25)
    if(j>0)scope(j,()=>coin(960,h,114-22*m,E(t,3390.21,3391.79)))
    row(t,1351,h,90-16*m,[['f',3390.51,3391.33],['eq',3391.37,3391.57],['rate',3391.60,3393.34]],.19)
    const v=win(t,3393.52,3396.99,.68)
    say('Implement them and/or estimate how well it works.',960,770,60,W,t,3393.64,3396.09,v)
   }
   scope(E(t,3396.13,3397.92),()=>{
    say('Exercises',588,588,60,W,t,3396.32,3397.11,1,'right')
    say('5.22, 5.26, 5.27',753,588,68,Y,t,3397.09,3398.97,1,'left')
    say('Reading',588,702,60,W,t,3398.87,3399.43,1,'right')
    say('Chapters 1, 2, 4, 5',753,702,61,V,t,3399.43,3400.48,1,'left')
    say('Advance reading',588,807,59,W,t,3400.46,3401.13,1,'right')
    say('Chapters 8, 9, 10',753,807,61,C,t,3401.07,3402.41,1,'left')
   })
 })
}
function draw(t){
 if(t<3377.71)summary(t)
 if(t>=3376.12)homework(t)
}
module.exports={init,draw}
