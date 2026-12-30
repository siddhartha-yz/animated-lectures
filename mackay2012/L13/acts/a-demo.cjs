// Projected experiments, original clock 403–522. P* stays in one frame of
// reference through all four proposal widths, then through the two envelopes.
const S=require('./ink.cjs'),D=require('./density.cjs')
const {P,Q,phi,box,trace}=D
const {brief,stars,rejection,long}=require('./a-observed.cjs')
const {W,C,G,B,V,Y,T,R,O,K,c,E,mix,clamp,scope,slip,letters,slant,mark,line,along,stroke,win,ink,row,layout,paint,under,disk,ring,rgb}=S
const hues=['#48EED4','#549DFF','#C479FA','#CEE5FF','#96F341']
const data={
 dQ:['Q',G],dQs:['Q^*(x)',G],dQQ:["Q^*(x';x_t)",G],dCq:['cQ^*(x)',G],dPhi:['\\widehat{\\langle\\phi\\rangle}',V],
 dR1:['r=1',hues[1]],dR2:['r=1/3',hues[2]],dR3:['r=3',hues[3]]
}
for(let x of [-4,-2,0,1,2,3,4,.8,.9,1.1,1.2,10,20,30,40,50,100,1000,2000])data['d'+x]=String(x)
const left={align:'left'}
function star(x,y,r,col,wt=2.6){
 if(r<.03)return
 c.beginPath()
 for(let j=0;j<4;j++){
   let s=Math.sin(j*Math.PI/4)*r,u=Math.cos(j*Math.PI/4)*r
   c.moveTo(x-u,y-s);c.lineTo(x+u,y+s)
 }
 stroke(col,wt)
}
function square(x,y,r,col){
 if(r<.03)return
 c.beginPath();c.rect(x-r,y-r,2*r,2*r);stroke(col,3.5)
}
function axes(t,m,p=1,ticks=1,marks=true,tickDy=83){
 const {X,Y:y,y:base,a,b,top,width,height}=m
 const o=X(a)
 D.axis(m,E(p,0,.72))
 along(o,base,o,y(top)-28,E(p,.15,.85),W,3.4,1,15)
 if(!marks)return
 for(const k of [-4,-2,0,2,4]){
   const s=.21+.38*(k+4)/8,f=E(p,s,s+.28)
   along(X(k),base,X(k),base+10,f,W,2.5)
   mark('d'+k,X(k),base+tickDy,38,p,s,s+.29,ticks)
 }
 const keys=top===4?[0,1,2,3,4]:[0,1,2,3]
 for(const k of keys){
    const q=.3+.104*k
    along(o,y(k),o-11,y(k),E(p,q,q+.23),W,2.8)
    mark('d'+k,o-40,y(k),38,p,q,q+.28,ticks)
 }
}
function intro(t){
 const p=E(t,434.40,439.96),q=E(t,449.26,451.52)-win(t,459.99,467.86,1.47)
 const zoom=E(t,484.81,485.75)
 const m=box(572+192*p,702+36*p,838+359*p,423+150*p-273*q+280*zoom,3+zoom)
 axes(t,m,clamp((t-403.45)/1.99),E(t,435.95,440.77))
 trace(m,P,R,E(t,405.30,409.68),6.3)
 scope(1-E(t,434.09,436.95),()=>{
   const names=['Importance sampling','Rejection sampling','Gibbs sampling','Metropolis method']
   const periods=[[409.01,410.52],[410.18,411.92],[412.28,413.52],[413.49,415.01]]
   for(let i=0;i<4;i++){
     const h=202+114*i
     letters(names[i],1445,h,i===3?68:58,i===3?C:W,t,...periods[i],i===3?1:1-E(t,421.93,424.79))
   }
   slant(1445,605,563,t,416.47,417.87,C,win(t,416.43,421.20))
   letters('simple proposal distribution',1445,719,56,G,t,428.17,431.64)
   mark('dQQ',788,242,50,t,429.98,432.37)
   trace(m,z=>Q(z,1.5),G,E(t,427.55,431.56),5.6)
 })
 mark('aPstar',mix(737,1585,p),mix(129,318,p)+172*q-285*zoom,63-3*zoom,t,406.43,408.34)
 if(t>=438)trace(m,phi,C,E(t,443.41,446.66),5.6+2.3*win(t,472.95,475.83),1-E(t,484.33,485.08))
 mark('aPhix',1585,419+172*q,59,t,443.43,445.92,1-E(t,484.33,485.08))
 return m
}
function lineplot(points,total,m,col,p,strokeWidth=5.2){
 if(p<=0)return
 const n=p*total
 c.beginPath()
 let j=0
 for(const [x,y] of points){
   if(x>n){
     if(j){
       const [x0,y0]=points[j-1]
       c.lineTo(...m(n,mix(y0,y,(n-x0)/(x-x0))))
     }
     break
   }
   if(!j)c.moveTo(...m(x,y));else c.lineTo(...m(x,y))
   j++
 }
 if(j)stroke(col,strokeWidth)
}
const xy=brief.map(a=>a.map((v,i)=>[i+1,v]))
function short(t,i,m,p,entry=1){
 const {X,Y:y,y:base}=m
 const x0=X(-5),w=m.width,begin=stars[i].dots[0][0],end=stars[i].dots.at(-1)[0]
 let h=300.5
 const map=(x,v)=>[x0+w*x/50,h-v*76]
 scope(entry,()=>{
   along(x0,h,x0+w+24,h,E(t,450.12,451.36),W,3.2,1,15)
   along(x0,h,x0,53,E(t,450.46,451.47),W,3.2,1,15)
   for(let v of [0,1,2,3]){
     const [x,Y0]=map(0,v)
     along(x,Y0,x-11,Y0,E(t,451.07,451.55),W,2.8)
     mark('d'+v,x-41,Y0,35,t,451.16,451.82)
   }
   for(let j=0;j<=50;j+=10){
      const x=map(j,0)[0]
      along(x,h,x,h+9,E(t,451.07,451.55),W,2.5)
      mark('d'+j,x,h+35,33,t,451.17,451.93)
   }
   letters('samples',1585,300,47,W,t,451.05,452.50)
   mark('dPhi',1585,153,63,t,451.21,452.73)
   lineplot(xy[i],50,map,V,clamp((t-begin)/(end-begin)),4.8)
   for(let [a,x] of stars[i].dots)star(X(x),base+33,11.2*E(t,a-.02,a+.094),Y)
   for(let [a,b,x,u] of stars[i].bands){
      const q=E(t,a,b)
      if(q<.002)continue
      along(X(x),base+33,X(u),base+33,q,Y,16.5,.73)
   }
 })
}
function quartet(t,mode){
 const m=intro(t)
 const changes=[
   [451.18,459.53,460.50],
   [467.96,477.14,477.86],
   [478.46,479.64,480.00],
   [480.57,482.39,482.97],
 ]
 for(let i=0;i<4;i++){
   const [a,b,d]=changes[i]
   const u=E(t,a-.38,a+.19)*(1-E(t,b,d))
   if(u>0)short(t,i,m,1,u*(1-E(t,481.84,482.31)))
 }
 const width=1-(2/3)*E(t,477.36,478.31)+(8/3)*E(t,479.56,480.40)
 trace(m,x=>(1+E(t,484.89,485.62))*Q(x,width),G,E(t,460.25,463.61),5.8)
 mark('dQs',1585,691-172*win(t,459.99,467.86,1.47),59,t,462.61,464.34,1-E(t,484.66,485.05))

}
function bounds(x,width,y,height,log=false){
 const X=z=>x+width*(log?Math.log(z/20)/Math.log(100):z/50)
 const Y=v=>y-height*(log?(v-.78)/.42:(v-.2)/1.8)
 return {x,y,X,Y,width,height}
}
function graph(t,log,p=1,mode=0){
 const small=!mode
 const m=small?bounds(log?856:165.5,532,333,265,log):bounds(165.5,1197,738,580,true)
 const {x,y,X,Y:vy,width,height}=m
 const early=small?E(p,0,.18):1
 along(x,y,x+width+24,y,early,W,3,1,15)
 along(x,y,x,y-height-28,early,W,3.4,1,15)
 for(const j of log?[20,100,1000,2000]:[10,20,30,40,50]){
   const u=X(j)
   along(u,y,u,y+10,early,W,2.8)
   mark('d'+j,u,y+43,small?31:39,p,.04,.54)
 }
 for(const j of log?[.8,.9,1,1.1,1.2]:[1,2]){
   const u=vy(j)
   along(x,u,x-12,u,early,W,2.8)
   mark('d'+j,x-(small?52:62),u,small?31:39,p,.04,.54)
 }
 const k=small?4:5
 const project=log?(u,v)=>[x+width*u/1600,y-height+height*v/1100]:(u,v)=>[X(u),vy(v)]
 for(let i=0;i<k;i++)lineplot(log?long[i]:xy[i],log?1600:50,project,hues[i],p,small?3.35:4.63)
 if(small){

   if(!log)for(let j=0;j<4;j++){
     let x=1596,v=97+78*j
     along(x-122,v,x-69,v,p,hues[j],5.6)
     if(!j)letters('uniform',x-52,v,40,hues[j],p,0,.88,1,left)
     else mark('dR'+j,x+16,v,43,p,0,.88)
   }
 }else{
   const hx=1549
   for(let j=0;j<5;j++){
     let v=164+j*102
     along(hx-125,v,hx-71,v,p,hues[j],5.7)
     if(!j)letters('uniform',hx-41,v,51,hues[j],p,0,1,1,left)
     else if(j<4)mark('dR'+j,hx+38,v,52,p,0,1)
     else {
       letters('rejection',hx-41,v-12,49,hues[j],p,0,1,1,left)
       letters('sampling',hx-41,v+53,49,hues[j],p,0,1,1,left)
       slant(hx+50,v+111,222,t,513.88,515.97,hues[j],win(t,513.88,520.55))
     }
   }
   letters('number of samples',769,824,46,W,t,504.81,507.14)
 }
}
function envelope(t){
 const next=E(t,495.10,496.56),a=E(t,494.88,495.64)
 const m=box(764,738,1197,580,4)
 const {X,Y:fy}=m
 if(t>=485.76)scope(1-E(t,502.71,503.48),()=>{
   axes(t,m)
   trace(m,P,R,1,6.2)
   trace(m,x=>2*Q(x,3-2*next),G,1,6.2)
   mark('aPstar',1585,205,60)
 })
 mark('dCq',1585,309,60,t,485.64,486.74)
 const hi=win(t,498.15,503.28)
 if(hi>0)scope(hi,()=>{
    // The uncovered region in the second trial; earlier trial does cover P*.
    for(let j=-3.18;j<2.92;j+=.048){
      const u=2*Q(j,1),v=P(j)
      if(v-u>.03)line(X(j),fy(u)-2,X(j),fy(v)+1,R,2.86,.76)
    }
 })
 for(let i=0;i<2;i++)scope(i?a:1-a,()=>{
   const z=i?497.41:485.71,q=E(t,z,z+.44)
   for(let [x,y] of rejection[i][0]){
      star(X(x),fy(y),10*q,C,2.6)
      star(X(x),m.y+33,10*q,C,2.6)
   }
   for(let [x,y] of rejection[i][1])square(X(x),fy(y),8.8*q,Y)
   letters('50 samples, '+(i?'27':'19')+' accepted',757,82,49,W,t,z+.28,z+1.21)
 })
 square(1462,485,11*E(t,485.71,486.32),Y)
 star(1462,585,14*E(t,485.71,486.32),C)
 letters('rejected',1518,485,49,Y,t,485.86,486.68,1,left)
 letters('accepted',1518,585,49,C,t,485.86,486.68,1,left)
 slant(1613,532,206,t,490.05,491.22,Y,win(t,489.92,493.62))
}
function demo(t){
 if(t<485.76)quartet(t)
 if(t>482)scope(win(t,482.18,484.95,.26),()=>{
    graph(t,false,E(t,482.16,483.14))
    graph(t,true,E(t,482.71,483.87))
 })
 if(t>485.58&&t<503.5)scope(1-E(t,502.76,503.49),()=>envelope(t))
 if(t>503.01)scope(E(t,503.02,503.46)*(1-E(t,522.59,523.62)),()=>graph(t,true,E(t,503.4,505.00),1))
}
module.exports={data,demo,star,axes}
