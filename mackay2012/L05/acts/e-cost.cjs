// 54:37–57:28, handout pp.36–37. Find the work along one realised
// path, not across the tree. The readout at 57:10 is the live cursor,
// including a momentary 'u', not a canonical end-of-file code.
const S=require('./ink.cjs'),P=require('./e-proof.cjs'),D=require('./a-coin.cjs'),F=require('./d-english.cjs')
const {c,W,C,G,Y,V,R,B,O,E,mix,scope,win,letters,mark,row,brace,along,slant,ink,line,box,slip,local,disk}=S
const {edge}=P
async function init(){
 await S.load({eI:['I',G],e210:['2^{10}',Y],eI0:['0',V],eI1:['1',G],eI2:['2',Y],dC:['c',G],eX1:['x_1',C],eX2:['x_2',G],eX3:['x_3',V]})
}
function note(t,j,x,y,start,end){
 const text=j===1?'Fact 1':'Note '+j
 letters(text,x,y,54,Y,t,start,end)
 slant(x,y+45,173,t,end-.19,end+.59,Y)
}
const stamp=3382.77
function top(t){
 const show=E(t,3278.09,3280.62)
 const fade=1-E(t,3297.73,3301.57)+E(t,3379.61,3384.25)
 if(fade*show>0)scope(show*fade,()=>{
   P.bound(t,1095,111+42*show,.756)
   note(t,1,194,153,3280.11,3282.20)
 })
}
const chosen=[0,0,2],co=[C,G,V]
function all(t){
 const pinch=E(t,3299.12,3301.63)
 const x=381,y=581
 const ask=win(t,3290.41,3295.54,.70)
 letters('how much work?',1004,y-59,73,W,t,3290.41,3292.66,ask)
 if(t<3294.51)return
 // The tree recedes in unequal widths. Each selected probability is the
 // one that the lecturer indicated on the previous subdivision diagram.
 const branches=(j,k,path)=>{
   if(j>=4)return
   const xx=x+306*j
   const spread=474/3**j
   const py=y-237+(k+.5)*spread
   for(let h=0;h<3;h++){
     const p=E(t,3294.95+j*.54,3295.84+j*.65)
     const active=path&&h===chosen[j]
     const pos=y-237+(k+h/3+1/6)*spread
     const a=active?1:1-.87*pinch
     const w=active?5:3.2
     along(xx,py,xx+306,pos,p,active?co[j]:edge,w,a)
     if(active&&p>0)disk(xx+306,pos,6.6*p,co[j],a)
     if(p>.26)branches(j+1,3*k+h,active)
   }
 }
 scope(1-E(t,3300.55,3301.83),()=>branches(0,0,true))
}
function columns(t){
 if(t<3300.5)return
 const shrink=E(t,3314,3318.63),s=1-.43*shrink
 const rise=0
 const end=1-E(t,3338.81,3341.06)
 const data=[[.60,.23,.17],[.39,.35,.26],[.21,.17,.16,.28,.18]]
 scope(end,()=>slip(946-439*shrink+310*rise,467-23*shrink+191*rise,s-.09*rise,()=>{
    for(let i=0;i<3;i++){
       const x=384+i*557,y=244,gap=296
       const target=chosen[i]
       const a=[3301.36,3304.35,3309.74][i]
       const color=co[i]
       let start=y
       if(i>0)along(x-292,y+142,x-209,y+142,E(t,a,a+.74),W,3,.96,12)
       for(let j=0;j<data[i].length;j++){
          const h=data[i][j]*gap
          const active=j===target
          const q=E(t,a+.11*j,a+.79+.11*j)
          const p=E(t,a+.63,a+1.36)
          const col=active?color:edge
          box(x-133,start+3,266*q,h-6,col,active?.24+.16*p:.109)
          along(x-133,start,x+133,start,q,col,3.7)
          along(x-133,start,x-133,start+h,q,col,4)
          along(x+133,start,x+133,start+h,q,col,4)
          if(j===data[i].length-1)along(x-133,start+h,x+133,start+h,q,col,3)
          if(active)mark('eX'+(i+1),x,start+h*.5,Math.min(66,h*.73),t,a+.66,a+1.27)
          start+=h
       }
       mark('eP'+(i+1),x,658,62,t,a+.70,[3303.99,3308.27,3313.93][i])
       const v=win(t,a+1.39,a+[3.22,4.77,4.4][i],.53)
       slant(x,729,[169,334,403][i],t,a+1.41,a+2.09,color,v)
    }
 },960,469))
}
function written(t,x,y,s){
 slip(x,y,s,()=>{
   const k=E(t,3326.79,3329.70)
   letters('Only need to compute',918,323,67,W,t,3317.94,3323.47)
   mark('N',621-152*k,493,104,t,3323.86,3324.87)
   letters('conditional',1023,450,58,W,t,3325.11,3325.78,1-k)
   letters('probability vectors',1023,537,58,W,t,3325.63,3326.80,1-k)
   if(k>0){
      mark('eI',726-144*k,493,104,t,3328.02,3329.63)
      along(582,611,582,560,E(t,3329.78,3331.28),G,4,1,15)
      letters('alphabet',582,681,56,G,t,3331.14,3334.42)
      letters('conditional probabilities',728,493,66,W,t,3337.52,3344.24,1,{align:'left'})
   }
 },995,468)
}
function shift(t){
 const out=win(t,3345.48,3352.49,.91)
 if(out<=0)return
 scope(out,()=>{
   const v=E(t,3346.63,3349.37)
   const y=654
   const w=140
   const str='110'
   const centre=.8,scale=1-.785*v
   const h=260/scale
   const top=y-h*(centre+(0.5-centre)*scale)
   c.save();c.beginPath();c.rect(262,522,528,264);c.clip()
   for(let j=0;j<3;j++){
      const p=E(t,3345.63+j*.30,3346.15+j*.30)
      const X=272+j*w
      const hh=h/2**(j+1)
      const lo=top+[.5,.75,.75][j]*h
      box(X,lo,w*p,hh,str[j]==='1'?G:V,.29)
      along(X,lo,X+w,lo,p,G,3.7)
      along(X,lo+hh,X+w,lo+hh,p,G,3.7)
      const yc=(Math.max(522,lo)+Math.min(786,lo+hh))/2
      mark('dBit'+str[j],X+w*.5,yc,Math.min(65,.71*hh),t,3345.77+j*.35,3346.26+j*.35)
   }
   c.restore()
   along(803,y,1060,y,E(t,3345.93,3347.08),W,4,1,15)
   F.binary(t,str,1302+116*v,y,79,3346.30,{delay:.27})
   mark('dots',1444+116*v,y+18,67,t,3347.32,3348.28)
 })
}
function symbol(t){
 const k=win(t,3351.78,3370.94,1.71)
 if(!k)return
 scope(k,()=>{
   const q=E(t,3357.42,3361.25)
   D.coin(581-209*q,567,124-23*q,E(t,3354.28,3355.30)+E(t,3355.54,3356.70),E(t,3353.29,3355.25))
   letters('symbol codes',1026,565-182*q,62,W,t,3356.00,3357.96)
   if(q>0){
     for(let j=0;j<10;j++){
       const a=3358.45+.284*j
       const x=621+86*j
       const u=E(t,a,a+.48)
       box(x-36,504,72,150*u,edge,.086)
       along(x-36,578,x+36,578,u,edge,2.6)
       mark('coinA',x,534,52,t,a,a+.52)
       mark('coinB',x,611,52,t,a+.21,a+.74)
     }
     brace(1009,682,835,27,W,E(t,3360.24,3361.52))
     mark('e210',924,782,72,t,3362.88,3364.29)
     letters('strings',1091,780,52,W,t,3364.17,3364.92)
     for(let j=0;j<32;j++){
       const x=1512+j*9.3
       const u=E(t,3362.78+.121*j,3363.55+.121*j)
       if(u>0)for(let k=0;k<32;k++)box(x,451+9.3*k,6.3,6.3,Y,u)
     }
     const p=E(t,3367.26,3369.96)
     slant(1659,772,295,t,3367.26,3369.96,Y,p)
   }
 })
}
function cost(t){
 const lift=E(t,3341.09,3345.10)
 const centre=E(t,3370.95,3373.77)
 const end=E(t,3379.92,3384.93)
 if(t<3303.06){
   const off=1-E(t,3297.93,3302.05)
   scope(off,()=>note(t,2,194,455,3285.63,3288.42))
 }
 if(t>3300.31&&t<3347.17)columns(t)
 if(t>=3317.81){
   const x=1402-341*lift-72*centre+74*end
   const y=437-242*lift+235*centre-17*end
   const s=.65+.25*lift+.13*centre-.34*end
   written(t,x,y,s)
   scope(E(t,3341.43,3344.83),()=>note(t,2,194,y,3285.63,3288.42))
   const under=win(t,3372.14,3379.88,.81)
   if(under>0)slant(x-478*s,y+93*s,194*s,t,3372.14,3372.89,G,under)
 }
 shift(t);symbol(t)
}
function third(t){
 if(t<3384.32)return
 note(t,3,194,706,3384.48,3387.74)
 letters('Compatible with',604,704,59,W,t,3388.35,3396.21)
 letters('any source alphabet',1216,668,56,C,t,3396.23,3404.68)
 letters('and any transmitting alphabet',1344,784,54,G,t,3404.68,3411.55)
}
function recap(t){
 const off=1-E(t,3411.29,3413.67)
 if(t<3277.31||off<=0)return
 scope(off,()=>{
   top(t)
   all(t)
   if(t>3285.2)cost(t)
   third(t)
 })
}
function trits(t,str,x,y,size,beg,d=.37){
 for(let j=0;j<str.length;j++){
    const a=Array.isArray(beg)?beg[j]:beg+j*.17
    mark('eI'+str[j],x+(j-(str.length-1)*.5)*.63*size,y,size,t,a,a+d)
 }
}
function alphabet(t){
 const p=E(t,3412.01,3414.59)
 const switch1=E(t,3416.08,3417.87)
 const switch2=E(t,3418.57,3420.75)
 const right=E(t,3422.62,3425.94)
 const off=1-E(t,3446.03,3449.14)
 if(p<=0||off<=0)return
 scope(off,()=>{
   const x=960-461*right
   const y=459
   const h=523
   const shift=E(t,3425.81,3429.00)
   const path=E(t,3434.17,3439.14)
   const v=1-E(t,3418.79,3419.68)
   const width=523
   if(v>0){
    let cuts=[0,.425+.475*switch1,.85+.15*switch1,1]
    scope(v,()=>{
     for(let j=0;j<3;j++){
       const hh=h*(cuts[j+1]-cuts[j])
       const top=y-h*.5+h*cuts[j]
       const u=E(t,3412.76+j*.24,3413.98+j*.37)
       const col=[C,Y,G][j]
       box(x-width*.5,top+2,width*u,Math.max(.0,hh-4),col,.19)
       along(x-width*.5,top,x+width*.5,top,u,col,3)
       if(j===2)along(x-width*.5,top+hh,x+width*.5,top+hh,u,col,3,1-switch1)
       mark(['coinA','coinB','dC'][j],x,top+hh*.5,Math.min(78,hh*.67),t,3414.85+.23*j,3415.62+.23*j,j===2?1-switch1:1)
     }

    })
   }
   scope(switch1*(1-E(t,3420.03,3421.22)),()=>D.coin(x-522,y,112,E(t,3416.34,3417.23)))
   const english=E(t,3418.88,3420.26)
   if(english>0){
      scope(english,()=>{
         const a='abcdefghijklmnopqrstuvwxyz_'
         for(let j=0;j<27;j++){
           const xx=x+(j%9-4)*73
           const yy=y+(Math.floor(j/9)-1)*115-77*shift
           const tc=3419.43+.043*j
           F.text(t,a[j],xx,yy,75,tc,C,.40)
         }
         letters('source alphabet',x,130,53,W,t,3421.32,3423.43)
      })
   }
   if(right>0){
      const rx=1417
      const k=E(t,3433.06,3434.85)
      letters('transmitting alphabet',rx,130,55,W,t,3424.21,3427.15)
      const top=212,hh=347
      const v=E(t,3425.19,3427.94)
      const cuts=[0,.5-k/6,1-k/3,1]
      for(let j=0;j<3;j++){
        const y=top+cuts[j]*hh
        const h=hh*(cuts[j+1]-cuts[j])
        const col=[V,G,Y][j]
        if(h<.5)continue
        box(rx-240,y+2,480*v,Math.max(0,h-4),col,.22)
        const u=j===2?k:1
        along(rx-240,y,rx+240,y,v,col,4,u)
        mark('eI'+j,rx,y+.5*h,Math.min(71,.68*h),t,j===2?3433.91:3425.41+j*.79,j===2?3434.96:3426.31+j*.83,u)
      }
      along(rx-240,top+hh,rx+240,top+hh,v,edge,4)
      const y=723
const src='thintin_i'
      const times=[3428.81,3429.03,3429.38,3435.10,3436.97,3437.18,3438.02,3438.19,3439.23]
      F.text(t,src,499,y,71,times,W,.35)
      along(796,y,978,y,E(t,3428.54,3430.16),W,4,1,20)
      const a='110011110011121200'
      const states=[
        [3430.17,'110011110'],
        [3434.13,'110011111'],
        [3435.18,'11001111001'],
        [3436.16,'1100111100120'],
        [3437.09,'110011110011122'],
        [3438.11,'11001111001112112'],
        [3439.10,a]
      ]
      const showUndo=win(t,3436.12,3436.99,.24)
      if(showUndo>0)letters('u',499,y,71,W,showUndo)
      for(let j=0;j<a.length;j++){
        const x=1417+(j-8.5)*43
        let begin=0,symbol=''
        for(let [u,str] of states) {
          if(t<u)break
          if(str[j]!==symbol){begin=u;symbol=str[j]}
        }
        if(symbol!==undefined&&symbol!==''){
          const b=begin+(begin===3430.17?.123*j:.052*Math.max(0,j-9))
          mark('eI'+symbol,x,y,65,t,b,b+.30)
        }
      }
      const l=win(t,3438.52,3444.68,.58)
      if(l>0)for(let i=0;i<3;i++){
         const j=a.indexOf(String(i))
         slant(1417+(j-8.5)*43,y+57,36,t,3438.34+i*.31,3438.77+i*.31,[V,G,Y][i],l)
      }
   }
 })
}
function draw(t){
 recap(t)
 if(t>=3412.00&&t<3449.17){const u=E(t,3443.42,3447.26);slip(960,440+277*u,1-.57*u,()=>alphabet(t))}
}
module.exports={init,draw,alphabet,trits,note}
