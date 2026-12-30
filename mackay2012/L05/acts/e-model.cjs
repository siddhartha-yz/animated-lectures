// pp.38–39. Reuse the oracle, context and bits which have already appeared,
// then reverse the mapping with the two arrows actually printed on p.39.
const S=require('./ink.cjs'),Q=require('./c-oracle.cjs'),F=require('./d-english.cjs'),P=require('./e-proof.cjs')
const {W,C,G,Y,V,R,B,E,win,mix,c,box,slant,letters,hand,along,mark,scope,slip,disk,ink,line}=S
function standards(t){
 const p=E(t,3455.31,3461.59)
 const shrink=E(t,3487.66,3491.31)
 const leave=1-E(t,3494.30,3497.42)
 if(t<3446.8||leave<=0)return
 scope(leave,()=>slip(960-438*shrink,448+167*shrink,1-.397*shrink,()=>{
   letters('arithmetic coding',960-516*p,378+16*p,78-17*p,C,t,3447.02,3449.69)
scope(1-E(t,3455.37,3458.14),()=>hand('widely used',960,530,.91,t,3449.59,3452.78,G))
   letters('compression standards',960,631,58,W,t,3456.40,3460.67,1-E(t,3460.97,3463.85))
   letters('used in',434,511,59,W,t,3464.37,3466.37)
   const xx=1049,yy=216
   const a=[3466.61,3472.49,3481.68]
   const b=[3470.11,3475.57,3485.17]
   const runs=[['JBIG','binary images',C,3469.71,3473.36],['PPM','text',G,3478.19,3479.72],['DjVu','documents',Y,3483.77,3486.24]]
   for(let j=0;j<3;j++){
     const [ac,detail,col,z,k]=runs[j]
     const y=yy+j*226
     const q=E(t,a[j],b[j])
     if(q<=0)continue
     const x1=714,x2=830
     const z0=446
     const v=E(t,a[j]+.36,b[j])
     along(x1,z0,788,z0,v,W,3)
     if(j===1||j===2)along(788,yy,788,y,v,W,3)
     if(!j)along(788,z0,788,yy,v,W,3)
     along(788,y,x2+31,y,v,W,3,1,13)
     letters(ac,xx,y,88,col,t,a[j],b[j])
     letters(detail,1492,y,61,W,t,z,k)
   }
 },960,448))
}
function shuffled(t){
 // This illustration sorts only letters already typed on the screen at
 // 2990. It deliberately does not pretend to implement a named compressor.
 const q=win(t,3498.87,3510.19,1.49)
 if(!q)return
 const seq='thequickb'
 const target=seq.split('').sort().join('')
 const p=E(t,3504.00,3506.31)
 const v=E(t,3506.36,3508.25)
 scope(q,()=>{
   for(let j=0;j<seq.length;j++){
      const ch=seq[j]
      const start=3500.12+.15*j
      const from=550+100*j
      const dest=550+100*target.indexOf(ch)
      const x=mix(from,dest,E(p,.22,.78))
      const depth=E(p,0,.20)*(1-E(p,.80,1))
      const y=516+(j-4)*65*depth-148*v
      letters(ch,x,y,76,[C,G,Y,V,W,C,G,Y,V][j],t,start,start+.36)
      const u=E(t,3503.11+.024*j,3503.64+.024*j)*(1-E(t,3503.73,3504.13))
      slant(from,564,68,t,3503.18,3503.63,W,u)
   }
   along(960,458,960,548,E(t,3506.67,3507.66),W,4,v,17)
   S.row(t,960,662,75,[['dBit0',3507.16,3507.65],['comma',3507.41,3507.72],['dBit1',3507.61,3508.29]],.12)
 })
}
function joint(t){
 const a=3491.51,b=3497.36
 const xi=E(t,3492.36,3496.30)
 const join=E(t,3536.79,3542.79)
 const y=181+111*join
 if(t<a||t>=3555.10)return
 const exit=1-E(t,3551.92,3555.07)
 const model=E(t,3509.02,3513.57)
 const cut=E(t,3531.73,3538.21)
 scope(exit,()=>{
   const xL=537+161*join,xR=1412-186*join
   letters('probabilistic modelling',xL,y,67-14*join,C,t,3492.51,3494.94)
   letters('encoding',xR,y,73-11*join,G,t,3494.80,3496.61)
   const separate=1-E(t,3497.45,3500.78)+E(t,3510.44,3513.40)-join
   along(964,115,964,795,E(t,3491.10,3493.71),W,2.7,.82*separate)
   if(model>0){
     const show=model*(1-cut)
     scope(show,()=>{
        letters('oracle',535,326,62,W,t,3513.24,3514.61)
        const peer=E(t,3518.59,3520.46)
        slip(515,478,.64,()=>Q.oracleRow(2013,1349,459,75,{annotate:1-peer}),1349,459)
        F.text(t,'the_quick_b',535,695,76,3519.96,C,.37,.145)
        const a=3522.65
        for(let j=0;j<2;j++){
           F.binary(t,F.code.slice(j*18,j*18+18),1427,426+j*130,63,a+.80*j,{delay:.062,d:.31})
        }
        along(834,694,1120,694,E(t,3522.51,3523.92),Y,4,1,18)
        along(1120,694,1120,626,E(t,3523.81,3524.62),Y,4,1,18)
        slant(535,756,512,t,3526.11,3527.66,C,win(t,3526.01,3531.25,.77))
        slant(1428,626,736,t,3529.61,3531.13,G,win(t,3529.41,3533.66,.84))
     })
     if(cut>0){
       scope(cut,()=>{
          const top=409,bot=703
          const x1=653,x2=1286
          const s=147*join
          const left=[[x1,top],[x1,top+169],[x1+s*2.03,bot-169],[x1+s*2.03,bot]]
          const right=[[x2,top],[x2,top+169],[x2-s*2.03,bot-169],[x2-s*2.03,bot]]
          const mid=4*join*(1-join)
          for(let i=0;i<3;i++){
             const curve=(q,col)=>S.curve(q.map(([x,y],j)=>[x+(i-1)*(j<2?29:19),y]),col,4,1,E(t,3537.41+.23*i,3539.19+.24*i))
             curve(left,C);curve(right,G)
          }
       })
     }
   }
 })
 shuffled(t)
}
function reversal(t){
 if(t<3549.92)return
 const label=win(t,3551.60,3558.33,.91)
 letters('communication over noisy channels',960,801-231*E(t,3555.11,3556.74),66,W,t,3552.63,3554.92,label)
 const up=E(t,3564.50,3570.42)
 const away=E(t,3585.18,3589.20)
 const show=1-E(t,3579.66,3585.27)
 const gear=E(t,3581.56,3585.12)
 const x1=653,x2=1267
 if(show>0)scope(show,()=>{
    const y=409-173*up
    letters('Compression',377,y,58,W,t,3555.89,3558.04)
    letters('Text',765,y,82,C,t,3558.11,3559.47)
    along(898,y,1107,y,E(t,3559.46,3560.80),W,4,1,19)
    letters('Bit string',1367,y,83,G,t,3560.32,3562.56)
    letters('(preferably short)',1367,y+100,54,W,t,3562.46,3565.19)
 })
 if(t>=3565.01){
   const y=587-187*gear
   const slide=1-away
   scope(slide,()=>{
       letters('Writing',377,y,58,W,t,3565.76,3568.89)
       letters('Text',765,y,82,C,t,3569.89,3571.44)
       along(1107,y,898,y,E(t,3572.79,3575.35),Y,4,1,19)
       letters('Gesture',1367,y,83,G,t,3575.46,3578.74)
       letters('(preferably brief)',1367,y+100,54,W,t,3579.03,3581.90)
   })
 }
}
function draw(t){
 if(t>3446.44&&t<3497.48)standards(t)
 joint(t)
 reversal(t)
}
module.exports={draw}
