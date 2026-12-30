'use strict'
// The lettering on the board is unusually large and all capitals. Follow
// the lecturer's recorded chalk rather than projecting his bulleted slide.
const S=require('./c-kit.cjs'),{E,mix,rule,ink,scope,letters,c,win,underline,dot,values,wrap,C,Y,G,V,O,W,T}=S
const alphabet={
 A:[48,'M2 61 Q14 25 25 2 L45 60 M12 34 L36 33'],
 C:[43,'M40 8 C24 -8 0 15 3 40 Q7 68 41 57'],
 D:[45,'M4 3 L4 60 M4 3 Q42 1 42 28 Q43 51 4 60'],
 E:[38,'M36 1 L3 3 L4 60 L38 57 M4 32 L31 30'],
 F:[38,'M4 62 L4 4 L36 2 M5 30 L30 29'],
 H:[48,'M4 2 L5 61 M42 2 L42 60 M5 32 L43 30'],
 I:[15,'M7 2 L8 60'],
 K:[45,'M4 1 L3 61 M42 1 L5 31 L44 57'],
 M:[55,'M1 61 L8 1 L28 43 L48 1 L55 59'],
 N:[46,'M3 62 L4 1 L43 59 L42 1'],
 O:[49,'M29 2 C8 -3 -6 31 8 51 C21 71 44 59 45 29 Q46 3 27 2'],
 R:[45,'M4 62 L4 3 C43 -5 59 27 6 32 L44 59'],
 S:[43,'M41 5 C23 -1 -6 12 7 25 C17 32 45 28 39 45 C36 56 16 64 3 58'],
 T:[45,'M1 4 Q15 2 44 2 M22 3 L24 60'],
 W:[65,'M3 3 Q9 107 33 31 Q56 103 62 1'],
 ' ':[17,'']
}
function caps(t,word,x,y,s,a,b,col=W){
 const total=[...word].reduce((l,k)=>l+alphabet[k][0]+9,0)-9
 const written=total*Math.max(0,Math.min(1,(t-a)/(b-a)))
 if(written<=0)return
 let q=0
 c.save();c.translate(x-s*total*.5,y-s*30);c.scale(s,s)
 for(const key of word){
  if(q>=written)break
  const [w,d]=alphabet[key]
  if(d)ink(d,col,4.3,(written-q)/w)
  q+=w+9;c.translate(w+9,0)
 }
 c.restore()
}
const labels=['STICK','SWITCH','MAKES NO DIFFERENCE']
function options(t){
 const recall=E(t,2417.86,2423.03)

 const x=995
 const y=mix(441,322,recall)
 const dy=mix(114,147,recall)
 const blank=1-E(t,2452.12,2457.48)
 for(let i=0;i<4;i++){
   const begin=[2352.42,2355.71,2360.04,2366.45][i]
   const yy=y+dy*i
   const col=[C,Y,V,G][i]
   const leftTime=i<3?begin-.03:2366.72
   const signX=mix(x+221,x-100,recall)
   const cardX=x+223,cardVotes=x+520
   scope(blank,()=>{
    dot('v'+'ABCZ'[i],signX,yy,75,t,leftTime,leftTime+.76)
    const q=mix(x-169,x-461,recall)
    if(i<2)caps(t,labels[i],q,yy,.91,2355.11+i*2.02,i===0?2356.85:2360.14,col)
    else if(i===2){
      caps(t,'MAKES NO',q,yy-24,.59,2361.55,2363.75,V)
      caps(t,'DIFFERENCE',q,yy+23,.61,2363.68,2368.21,V)
    }else letters("don't know",q,yy,58,W,t,2366.66,2368.21)
    const a=win(t,[2386.39,2384.12,2378.21,0][i],[2388.23,2386.72,2383.59,1][i],.43)
    const b=win(t,[2397.20,2399.04,2401.18,0][i],[2398.91,2400.93,2402.93,1][i],.39)
    if(a+b>0)rule(t,signX+189,yy,signX+62,yy,-1,0,col,4.2,a+b,19)
    if(t>2421.16){
      const z=E(t,2421.17,2423.02)
      scope(z,()=>{
       values(t,i,cardX,yy,79,true)
       dot(['cZero','cSeven','cSix','cOne'][i],cardVotes,yy,77)
       if(i===1){
        dot('a23',cardVotes+247,yy,75)
        rule(t,cardVotes+168,yy,cardVotes+55,yy,-1,0,G,3.6,1,15)
       }
       const touch=win(t,2424.68,2432.51,.87)
       if(i===1||i===2)underline(t,cardVotes,yy+52,78,2424.64+i*.59,2425.58+i*.72,col,4,touch)
       if(i<3){
        // Board 2445–2449. Three separate gestures, each enclosing the
        // action, vote letter and comparison, leaving the counts outside.
        const path='M1372 '+(yy-59)+' Q1091 '+(yy-79)+' 350 '+(yy-59)+' Q269 '+(yy-59)+' 279 '+(yy+3)+' Q280 '+(yy+58)+' 352 '+(yy+64)+' Q965 '+(yy+70)+' 1331 '+(yy+61)+' Q1405 '+(yy+62)+' 1390 '+(yy-51)
        ink(path,col,4,E(t,2444.35+i*1.04,2445.66+i*1.10))
       }
      })
    }
   })
 }
}
module.exports={caps,options}
