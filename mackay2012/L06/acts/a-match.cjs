'use strict'
const S=require('./a-table.cjs')
const {E,mix,letters,ink,scope,dot,row,layout,rule,under,underline,wrap,win,C,G,Y,W,V,O,R,table,hint,words,match,bucket,between,curve,tip,line,c}=S

function tree(t){
 // Each leaf ends its path at exactly the printed word on the left.
 const nodes=[[1277,582],[1455,362],[1455,650],[1610,487],[1610,733],[1780,618],[1780,814]]
 const leaves=[1,3,5,6]
 scope(win(t,445.48,454.41,.85),()=>{
  nodes.forEach(([x,y],i)=>{
   if(!i)return
   const [a,b]=nodes[i<3?0:i<5?2:4]
   const one=i%2===0,col=one?Y:C
   const start=445.63+(i-1)*.49
   const p=E(t,start,start+.81)
   const q=[[a,b],[a+.50*(x-a),b],[a+.52*(x-a),y],[x,y]]
   curve(q,col,3.85,1,p)
   dot(one?'b1':'b0',(x+a)/2-7,(y+b)/2+(one?39:-41),48,t,start+.35,start+1.03)
   if(leaves.includes(i))dot('abcd'[leaves.indexOf(i)],x+43,y,64,t,start+.53,start+1.32)
  })
 })
}
// Tickets in the bag reappear at his L03–04 allusion. No random numbers or
// invented text on either side. Their shape is the punched slip from L04.
function bag(t){
 scope(win(t,476.29,483.15,.77),()=>{
   ink('M 1454 586 C 1467 615 1510 621 1468 648 Q 1363 715 1418 818 Q 1475 870 1649 829 C 1708 770 1663 682 1604 644 Q 1565 622 1623 588',R,4.5,E(t,476.54,478.73))
   ink('M1462 631 Q1543 637 1615 627 M1464 640 Q1541 645 1614 636',R,3,E(t,478.49,478.97))
   const stack=[[1510,799,-.21],[1602,792,.28],[1463,754,.2],[1556,748,-.3],[1600,708,.08],[1514,699,-.29]]
   stack.forEach(([tx,ty,ang],i)=>{
    const p=E(t,477.83+.25*i,478.87+.25*i)
    scope(p,()=>{
     c.translate(mix(1536,tx,p),mix(590,ty,p));c.rotate(ang*mix(2.4,1,p))
     const col=i%3?[G,C][i%2]:Y
     ink('M-44 -16 H44 V-4 Q37 0 44 4 V16 H-44 V4 Q-37 0 -44 -4 Z',col,2.7)
     for(let m=-1;m<=1;m++)line(-32,8*m-2,-32,8*m+2,col,1.9)
    })
   })
 })
}
function comparison(t){
 const x=1540
 hint(t,match,'p',390.05,395.08,Y,.61)
 hint(t,match,'h',404.02,409.64,V,.48)
 hint(t,match,'w',412.89,416.73,C,.51)
 scope(1-E(t,431.27,433.27),()=>{
  row(t,x,204,73,[['hlen',399.88,400.91],['eq',400.95,401.57],['log',401.52,402.79],['invP',402.78,404.83]],.19)
  letters('information content',x,349,55,V,t,406.02,408.70)
  const p=row(t,x,575,85,[['len',415.58,416.79],['eq',419.64,420.43],['hlen',420.57,421.64]],.25)
  under(t,p[0],425.67,426.79,G,.68,win(t,425.68,431.36,.61))
  under(t,p[2],426.89,428.45,V,.68,win(t,426.89,431.36,.61))
  for(let i=0;i<4;i++){
   const y=match.y+i*match.dy+61, a=419.68+i*.68, b=a+1.56
   const u=win(t,a,b,.36)
   for(let k of ['l','h'])underline(t,match[k],y,72,a,a+.38,k==='l'?G:V,4,u)
  }
  hint(t,match,'l',425.58,431.57,G,.50)
  hint(t,match,'p',427.55,431.57,Y,.47)
 })
 if(t<430.87)return
 const balance=E(t,439.91,444.62),rise=E(t,444.86,446.45)
 const y=mix(524,151,rise)
 scope(1-E(t,451.36,453.78),()=>{
  letters('source coding theorem',x,202,55,W,t,435.27,437.85,1-E(t,444.26,445.16))
  const z=layout(x,336,83,'len eq hlen',.22)
  scope(win(t,439.75,444.92,.73),()=>S.paint(t,z))
  rule(t,x,405,x,442,441.72,442.57,C,4,win(t,441.72,445.04,.49),18)
 })
 row(t,x,y,92,[['L',432.52,433.91],['eq',442.21,444.01],['HX',437.74,439.77]],.21)
 if(t<445)underline(t,x+39,y+66,266,441.45,444.35,V,4,balance)
 if(t>445)tree(t)
}
function debunk(t){
 const x=1540
 scope(1-E(t,485.53,486.39),()=>{
  const p=row(t,x,349,95,[['p1',458.39,460.27],['neq',460.25,461.69],['half',461.77,463.57]],.22)
  // The provisional premise is spoken twice.
  under(t,p[2],467.46,468.74,R,.9,win(t,467.46,469.85,.53))
  rule(t,x,445,x,493,469.77,470.92,R,4.4,1,19)
  letters('more compression',x,555,57,R,t,470.69,472.87)
  bag(t)
  rule(t,1285,583,1783,520,481.76,483.44,R,5.2)
  underline(t,x,224,401,483.22,485.23,V,4.7)
 })
 scope(1-E(t,506.55,510.38),()=>{
  const q=row(t,x,401,109,[['p1',486.34,488.60],['eq',488.73,489.52],['half',489.73,491.59]],.23)
  letters('B',x-41,644,96,G,t,491.38,492.71)
  ink('M1591 641 l18 29 L1654 594',G,7,E(t,499.17,500.62))
  underline(t,x,236,380,493.51,494.64,G,4.5,win(t,493.51,496.05,.37))
  under(t,q[2],496.45,497.86,Y,.87,win(t,496.45,498.86,.55))
 })
}
function draw(t){
 const shift=E(t,504.37,511.94)
 table(t,between(match,bucket,shift))
 scope(1-E(t,504.95,507.54),()=>comparison(t))
 if(t>451.36&&t<511.94)debunk(t)
 hint(t,match,'w',453.21,457.73,C,.64)
 hint(t,match,'f',501.76,504.57,O,.43)
 if(t>506.27)hint(t,between(match,bucket,shift),'l',506.45,510.58,G,.6)
}
module.exports={draw}
