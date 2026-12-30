// Projection 1454–1545. The whole run on the right is the union, in order,
// of the twenty-row terminal pages on the left. No new random seed or walk.
const S=require('./ink.cjs'),{walk,seen}=require('./b-observed.cjs'),{wheel}=require('./b-toy.cjs')
const {W,K,G,C,Y,V,R,B,O,c,E,mix,clamp,scope,slip,letters,label,slant,mark,line,along,disk,ring,stroke,hand,win}=S
const data={r480:'480',r900:'900',r1200:'1200',r100:'100'}
const base=756
function page(t){
 let i=0
 while(i+1<seen.length&&t>=seen[i+1][0])i++
 let at=i?seen[i][0]:1451.88,dur=i?Math.min(.91,(seen[i+1]?.[0]||t+1)-at-.018):2.23
 return {i,at,dur,j:(t-at)/dur,n:i*20+20*clamp((t-at)/dur)}
}
function terminal(t,{i,at,dur,j}){
 const x=k=>142+35*k
 for(let q of [0,20]){
   const a=q?876:108
   along(a,97,a,757,E(t,1451.04,1452.07),W,4.2)
   mark(q?'b20':'zero',x(q),53,42,t,1451.87,1452.77)
 }
 mark('bX0',x(10),53,48,t,1452.1,1453.19,1-E(t,1454.57,1455.69))
 // The twenty rows on a new page replace, rather than join, the old rows.
 // Use the actual wall tags, including first arrivals. A leftward jump
 // across 20 sites between the last and first row is never interpolated.
 for(let r=0;r<20;r++){
   const f=(r/20)*.862,start=at+dur*f,end=at+dur*(f+.138)
   const v=E(t,start,end),y=135+30*r
   function draw(k,a,b,u){
     const q=walk[20*k+r+1],was=walk[20*k+r]
     const wall=q===0||q===20
     if(u<.001)return
     scope(u,()=>{
       wheel(x(q),y,10.2,wall?Y:C,t,a,b)
       if(wall)label('Bonk!',948,y,31,Y,E(t,a,b))
       if(q===was)along(x(q),y-10,x(q),y-21,E(t,a,b),Y,3)
     })
   }
   if(i>0&&v<.999)draw(i-1,0,1,1-v)
   if(v>.0001)draw(i,start,end,1)
 }
 const k=(j>=.81||i===0?i+1:i)*20
 letters(k+' iterations',492,809,57,Y,t,1453.41,1454.41)
 const p=win(t,1462.74,1469.17,.74)+win(t,1482.39,1485.02,.41)+win(t,1528.44,1530.81,.59)
 const q=win(t,1489.91,1494.82,.78)+win(t,1499.95,1503.49,.96)+win(t,1519.21,1521.47,.54)
 if(p>0)along(876,97,876,757,p,Y,4.8,p)
 if(q>0)along(108,97,108,757,q,Y,4.8,q)
 const v=win(t,1465.31,1468.61,.62)+win(t,1492.45,1495.27,.6)
 if(v>0)slant(492,854,336,1,0,1,Y,v)
}
const caps=[[1454.62,20],[1460.50,100],[1467.81,100],[1471.00,160],[1476.91,160],[1479.29,220],[1481.60,280],[1483.46,280],[1486.90,420],[1488.59,480],[1509.51,480],[1512.11,554],[1515.12,660],[1518.40,820],[1520.46,820],[1523.81,920],[1528.65,920],[1535.19,1200]]
function limit(t,n){
 let j=0
 while(j+1<caps.length&&t>caps[j+1][0])j++
 if(j===caps.length-1)return 1200
 const [a,u]=caps[j],[b,v]=caps[j+1]
 return Math.max(n,mix(u,v,clamp((t-a)/(b-a))))
}
function overview(t,info){
 const n=Math.min(1200,info.n)
 const open=E(t,1546.53,1549.29)
 const dx=mix(27.3,59,open),x0=mix(1127,519,open),height=652
 const x=j=>x0+dx*j,y=j=>104+height*j/limit(t,n)
 const top=E(t,1453.06,1454.47),reveal=Math.min(n,20*E(t,1453.64,1455.50)+Math.max(n-20,0))
 const fade=1-E(t,1548.38,1550.65),stay=1-E(t,1545.72,1547.62)
 for(let side of [0,20]){
   let p=x(side)+(side?1:-1)*dx*.77
   along(p,104,p,base,top,W,3.66,fade)
   const pos=E(t,1547.72,1550.51),out=win(t,1547.18,1550.99,.59)
   mark(side?'b20':'zero',x(side)+(side?1:-1)*103*out,53+759*pos,42,t,1453.92,1455.08,1)
 }
 if(reveal>.05&&fade>.001){
  const m=Math.floor(reveal)
  const xx=j=>x(walk[j])
  function piece(a,b,col){
   b=Math.min(m,b)
   if(b<=a)return
   c.beginPath();c.moveTo(xx(a),y(a))
   for(let j=a+1;j<=b;j++)c.lineTo(xx(j),y(j))
   stroke(col,Math.max(1.55,3.44-.00166*n),fade)
  }
  piece(0,100,C);piece(100,480,G);piece(480,900,C);piece(900,1200,G)
  if(m<1200){
   const h=mix(xx(m),xx(m+1),reveal-m),z=y(reveal)
   line(xx(m),y(m),h,z,n>=100&&n<480||n>=900?G:C,3.32,fade)
   disk(h,z,8,Y,fade)
  }else disk(xx(m),y(m),7.8,Y,fade)
  disk(xx(0),y(0),7.3,Y,fade)
  for(let i=1;i<=m;i++)if(walk[i]===0||walk[i]===20)disk(xx(i),y(i),Math.max(2.15,5.1-.0039*n),Y,fade)
  for(let [k,st,en] of [[100,1461.69,1462.73],[480,1489.98,1491.23],[900,1524.05,1525.07],[1200,1535.74,1537.15]]){
    if(k>m)break
    along(x(20)+20,y(k),x(20)+45,y(k),E(t,st,st+.72),W,3,stay)
    mark('r'+k,x(20)+117,y(k),41,t,st,en,stay)
    if(k===900)slant(x(20)+117,y(k)+29,73,t,1525.07,1525.69,Y,win(t,1525.09,1529.87,.66))
  }
  // Actual repeated entries 103–106, then 108–111. For an outward
  // proposal, draw just the proposed arrow across the wall; do not move x.
  if(t>1471.72&&t<1478.26){
    const v=win(t,1471.74,1478.25,.61)
    const z=y(110.5),X=x(20),r=E(t,1474.70,1475.88)
    along(X,y(103),X,y(106),E(t,1471.89,1472.63),Y,5.8,v)
    along(X,y(108),X,y(111),E(t,1472.68,1473.42),Y,5.8,v)
    along(X+9,z,X+96,z,r,Y,4.6,v,13)
    for(let d of [-1,1])along(X+94,z+16*d,X+126,z-16*d,E(t,1475.92,1476.89),R,5.2,v)
  }
  for(let [index,st,en] of [[88,1498.62,1500.49],[474,1499.96,1503.1],[892,1528.37,1531.23]]){
    const v=win(t,st,en,.48)
    if(v>0)disk(xx(index),y(index),9.6*v,Y)
  }
 }
}
function draw(t){
 const info=page(t)
 scope(1-E(t,1545.11,1547.21),()=>terminal(t,info))
 if(t>1452.99)overview(t,info)
}
module.exports={data,draw}
