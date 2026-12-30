'use strict'
// Figure 4.2 (MacKay, p.69) gives the counts along the highlighted branch.
// Only this branch unfolds. At 2625 MacKay explicitly leaves the balanced case open.
const {c,W,C,Y,R,V,G,B,K,T,mix,E,win,scope,arc,load,row,mark,along,line,ink,label,stroke,disk,ring,box,rgb,curve,tip,path}=require('./cInk.cjs')
const {sign,HUES,positions,rest,tilt}=require('./cBalance.cjs')
const {ball,scale}=require('./b-scale.cjs')
const {unpack}=require('./d-board.cjs')
const {duel}=require('./d-reweigh.cjs')
const {say}=require('./a-pen.cjs')
const tau=Math.PI*2
const tints=['#FF7795','#66B9FF','#FFCA4F','#A688FA','#66ECBB','#F48957','#A5E35F','#FF95E0','#6FEAFF','#6A8CFF','#EF6378','#FEF989']
function front(x,y,s,angle){
 const q=positions(x,y,s,'    ','    ','    ',angle,1)
 scale(x,y,s,angle);rest(q)
 for(let b of unpack(q))ball(b.x,b.y,b.r)
 return q
}
function twig(x,y,xx,yy,color,prog=1,width=4,alpha=1){
 const q=path([x,y],[xx,yy])
 curve(q,color,width,alpha,prog)
}
function tree(t,hide=false){
 const p=E(t,2594.36,2597.77),fast=t>2700
 const focus=win(t,2622.61,2625.27,.54)
 const other=win(t,2625.18,2632.07,.61)
 const pr=E(p,.53,1)
 if(p<1)duel(2594.25,p)
 const begin=fast?2771.32:2594.85
 const tg=fast?2772.12:2598.08,fin=fast?2773.42:2605.12
 scope(pr,()=>{
   const ang=tilt*(1-other)
   if(!hide)front(354,413,.395,ang)
   mark('dA',354,750,83,t,begin,begin+1.45)
   for(let j=0;j<3;j++){
     const y=207+j*245
     let u=E(t,begin+.29*j,begin+1.15+.29*j)
     twig(658,441,820,y,HUES[j],u,4+5*(j===0?focus:j===1?other:0))
     sign(939,y,159,j,u,j===0?focus:j===1?other:0)
     mark('dB',1093,y,74,t,begin+.25*j,begin+.83+.25*j)
   }
   const go=E(t,tg,tg+(fast?1.25:2.13)),u=E(t,fin,fin+(fast?1.18:2.51))
   for(let j=0;j<3;j++){
     const y=106+150*j,n=[3,2,3][j]
     twig(1144,208,1327,y,HUES[j],go)
     scope(go,()=>{mark(['dC3','dC2','dC33'][j],1379,y,66)})
     for(let k=0;k<n;k++){
       const yy=y+(k-(n-1)/2)*45,join=E(u,.025*(k+j),.68+.056*(k+j))
       twig(1438,y,1686,yy,HUES[j],join,3)
       scope(join,()=>mark('dD',1720,yy,42))
     }
   }
   if(p>=1)scope(go,()=>{
     const tiny=positions(1489,670,.391,'HHL','HHL','LLGGGG',0,1)
     scale(1489,670,.391)
     rest(tiny)
     for(let b of unpack(tiny))ball(b.x,b.y,b.r,b.m)
   })
   if(other>0){
     twig(1145,452,1223,502,Y,other,4.5,other)
     mark('dWhy',1265,508,56,t,2626.13,2627.4,other)
   }
 })
}
function paintball(x,y,r,color,u=1){
 if(u<.001){ball(x,y,r);return}
 const edge=rgb('#9EF9E9',rgb(color,W,.43),u),base=rgb('#39BFAE',rgb(color,K,.25),u)
 disk(x,y,r,base)
 c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip()
 disk(x-.19*r,y-.22*r,.988*r,rgb('#74E3C9',color,u))
 c.beginPath();c.arc(x,y,.74*r,-2.63,-1.96);stroke(rgb('#CBFFF0',rgb(color,W,.62),u),Math.max(2,.087*r))
 c.restore();ring(x,y,r,edge,Math.max(1,.055*r))
}
const {createCanvas}=require('@napi-rs/canvas')
let seeds=[]
function screen(id){
 if(seeds[id])return seeds[id]
 const q=createCanvas(180,122),g=q.getContext('2d'),f=g.createImageData(180,122)
 let m=id*73+16487
 for(let k=0;k<f.data.length;k+=4){
   m=(m*16807)%2147483647
   let a=22+((m>>>16)%212)
   f.data[k]=f.data[k+1]=f.data[k+2]=a;f.data[k+3]=255
 }
 g.putImageData(f,0,0);seeds[id]=q;return q
}
function tele(t){
 const rise=E(t,2676.98,2678.92),lit=E(t,2679.11,2679.63)*(1-E(t,2684.79,2685.6))
 const p=rise*(1-E(t,2685.31,2687.3))
 if(!p)return
 scope(p,()=>{
   c.translate(960,449+32*(1-p));c.scale(.82+.18*p,.82+.18*p)
   for(let k of [-1,1]){
     line(k*282,244,k*311,354,'#E8A354',25)
     line(k*12,-221,k*176,-394,W,6)
     disk(k*176,-394,9,C)
   }
   box(-451,-255,902,545,'#FAAC63',1,41)
   box(-438,-241,876,515,'#703A20',1,33)
   box(-419,-217,678,471,'#EAC894',1,61)
   box(-400,-198,640,434,'#142C3D',1,74)
   if(lit>.002)scope(lit,()=>{
     c.beginPath();c.roundRect(-400,-198,640,434,74);c.clip()
     c.imageSmoothingEnabled=false
     c.drawImage(screen(Math.floor(t*12)%27),-401,-199,642,436)
     for(let j=0;j<54;j++)line(-401,-198+8*j,241,-198+8*j,K,1,.22)
   })
   for(let j=0;j<2;j++){
     const x=346,y=-128+139*j,a=(j===0?0:lit)*1.4-.67
     disk(x,y,57,'#E3CDA1');disk(x,y,46,'#382921')
     for(let i=0;i<12;i++){
       const th=i*tau/12
       line(x+50*Math.cos(th),y+50*Math.sin(th),x+53*Math.cos(th),y+53*Math.sin(th),K,1.8)
     }
     line(x-34*Math.sin(a),y+34*Math.cos(a),x+34*Math.sin(a),y-34*Math.cos(a),'#EBD7B9',9)
   }
   for(let i=0;i<10;i++)line(295,110+i*12,399,110+i*12,'#FFBC6D',4)
 })
}
function relevant(t){
 const enter=E(t,2638.1,2642.67)
 if(enter<1)scope(1-E(enter,.01,.49),()=>tree(2637.86,true))
 const tv=E(t,2675.67,2678.28)*(1-E(t,2686.13,2688.39))
 const back=E(t,2687.75,2690.9)
 const p=E(enter,.22,1)
 const turn=win(t,2690.13,2696.3,1.33)
 scope((1-tv),()=>{
   let x=mix(354,960,p),y=mix(413,424,p)
   let s=mix(.395,.828,p),angle=tilt*(1-E(enter,.16,.92)+turn*back)
   const q=positions(x,y,s,'    ','    ','    ',angle,1)
   const open=E(t,2644.58,2647.72)*(1-back)
   scope((1-E(open,.02,.39)),()=>{scale(x,y,s,angle);rest(q)})
   unpack(q).forEach((b,i)=>{
     let k=[0,1,2,3,4,5,6,7,8,9,10,11][i]
     const [x0,y0]=[960+(i%4-1.5)*263,437+(Math.floor(k/4)-1)*242]
     const [xx,yy]=arc([b.x,b.y],[x0,y0],open,i>3&&i<8?40:0)
     const color=E(t,2645.03+.235*i,2645.89+.235*i)*(1-E(t,2687.27,2689.37))
     paintball(xx,yy,mix(b.r,64,open),tints[i],color)
   })
   const col=E(t,2659.84,2661.15)*(1-E(t,2673.22,2675.01))
   scope(col,()=>{
     say('colour',248,414,58,C,t,2659.91,2661.24)
     say('weight',1650,414,58,Y,t,2663.1,2665.04)
     along(151,474,345,474,E(t,2662.65,2664.01),C,4,1)
     along(1553,475,1749,475,E(t,2664.68,2665.73),Y,4,1)
   })
   say('relevant',1453,716,62,G,t,2686.64,2688.76,(1-E(t,2709.22,2711.08))*back)
 })
 tele(t)
}
function options(t){
 const swap=E(t,2716.51,2719.68)
 if(swap<1)scope(1-swap,()=>relevant(2715))
 const returnTree=E(t,2771.03,2772.19)
 if(returnTree>0)scope(returnTree,()=>tree(t))
 if(returnTree>=1)return
 scope(E(swap,.23,1)*(1-returnTree),()=>{
  const up=E(t,2738.94,2741.56)
  const levels=[mix(431,631,up),231]
  // This is the student's hypothetical comparison, not another numerical strategy for the puzzle.
  for(let q=0;q<2;q++){
    if(q===1&&!up)continue
    const y=levels[q],a=q===0?2719.2:2739.97,b=q===0?2722.45:2744.4
    scope(q?up:1,()=>{
      sign(232,y,224,1,E(t,a-1.37,a+.54))
      let p1=E(t,a,b)
      if(q===0){
        along(405,y,891,y,p1,C,6,1,20)
        sign(1004,y,180,1,E(t,2722.33,2723.6))
        for(let k=0;k<3;k++){
          let v=E(t,2723.33+.23*k,2724.96+.23*k)
          twig(1121,y,1470,y+(k-1)*118,HUES[k],v,5)
          sign(1582,y+(k-1)*118,161,k,v)
        }
        say('first test',639,y-76,54,W,t,2720.21,2721.32)
        say('second test',1289,y-159,54,W,t,2722.57,2723.74)
      }else{
        for(let k=0;k<3;k++){
         let v=E(t,a+.26*k,b+.26*k)
         twig(405,y,871,y+(k-1)*117,HUES[k],v,5)
         sign(975,y+(k-1)*117,157,k,v)
        }
        const v=E(t,2745.56,2747.66)
        along(1147,y-118,1147,y+118,v,R,7)
        say('dead end',1396,y,66,R,t,2746.22,2747.91)
        say('greedy',617,y+133,53,Y,t,2748.11,2749.45)
      }
    })
  }
 })
}
function draw(t){
 if(t<2638.1)return tree(t)
 if(t<2716.51)return relevant(t)
 options(t)
}
module.exports={draw,tree,front,screen}
