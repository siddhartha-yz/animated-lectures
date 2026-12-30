const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
const M=require('./b-mesh.cjs')
async function init(){
 await load({
  cpFirst:[math`x_1`,C],cpSecond:[math`x_2`,V],cpIn:math`\in\{-1,+1\}`,
  cpOne:[math`1`,Y],cpFirstBar:[math`\bar x_1`,C],cpSecondBar:[math`\bar x_2`,V],
  cpH:[math`H_2`,G],cpHnat:[math`H_2^{(e)}`,G],
  cpQ1:[math`(q_1)`,G],cpQ2:[math`(q_2)`,G],
  cpQx1:[math`Q(x_1)`,G],cpQx2:[math`Q(x_2)`,G],
  cpLittle1:[math`q_1`,G],cpLittle2:[math`q_2`,G]
 })
}
// In MacKay Fig 33.1 the energy is -x_1 x_2. At 1932 s the sign
// disappears on the board and in speech. Keep it here and name the source.
function formula(t){
 const k=E(t,1952.28,1956.91),g=E(t,1943.76,1946.82),y=630-516*k,s=83-14*k
 const vals=[
  ['cfA',1924.66,1928.57],['aEq',1928.52,1929.97,.24],['cm',1930.31,1931.61,.24],['cb',1931.23,1932.91,.06],
  ['cpFirstBar',1932.88,1934.64,.1],['cpSecondBar',1934.69,1936.74,.11],
  ['cmi',1937.05,1937.99,.2],['cpH',1937.47,1938.67,.2],['cpQ1',1938.61,1940.21,.03],
  ['cmi',1940.43,1941.21,.24],['cpH',1941.02,1942.05,.19],['cpQ2',1941.92,1943.61,.04]]
 const h=layout(960,y,s,vals),z=layout(960,y,s,vals.map(v=>v[0]==='cpH'?['cpHnat',...v.slice(1)]:v))
 const r=h.map((u,i)=>slide(u,z[i],g))
 for(const i of [7,10]){
  r[i].x=r[i].l+r[i].w*.5
  r[i].u=1-g
  const a=z[i]
  if(g>0)at(a.k,r[i].l+a.w*.5,a.y,s,t,1943.61,1944.63,g)
 }
 paint(t,r)
 const x=(r[2].l+r[5].r)*.5
 scope(1-k,()=>{
  underline(t,x,y+77,r[5].r-r[2].l,1935.66,1937.36,R,3.3)
  letters('Fig. 33.1',x,y+140,40,W,t,1936.92,1938.28)
 })
}
function draw(t){
 const apart=E(t,1882.34,1886.4)
 if(t<1908.67){
  const unfolding=1-E(t,1854.62,1857.14)
  const p=M.camera(960+427*apart,434-44*apart+154*unfolding,535-146*apart-207*unfolding,.478+.121*E(t,1855,1878),.489,.91)
  scope(1-E(t,1904.25,1908.21),()=>{
   M.axis(t,p,1853.96,false,2.52,B,.85)
   M.mesh(p,1.4,23,2.16,E(t,1855.23,1859.96))
   M.axis(t,p,1853.98,true,3.04,B,.96)
   dot('bbeta',373+1014*apart,681+82*apart,62,t,1859.32,1861.74,1-E(t,1881.79,1884.77))
  })
 }
 if(t<1884.66)return
 const k=apart,j=E(t,1921.33,1926.02)
 scope(1-E(t,1949.2,1952.38),()=>{
  const x=960-399*k,y=318-38*k-75*j
  row(t,x,y,94-8*k,[['cpFirst',1886.18,1887.75],['ccpar',1888.37,1888.83,.06],['cpSecond',1888.88,1891.28,.16],['cpIn',1891.63,1894.98,.22]])
  row(t,x,y+218-33*j,94-8*k,[['cEn',1897.66,1899.29],['aEq',1899.34,1900.14,.21],['cm',1900.18,1900.84,.26],['cpFirst',1900.73,1901.96,.05],['cpSecond',1902.01,1903.79,.12]])
  const xx=1387,cy=392-102*j
  for(let i of [0,1]){
   const m=xx+(i?236:-236),start=1908.44+i*1.87
   ring(m,cy,91,i?V:C,5.6,1,E(t,start,start+1.14))
   dot(i?'cpSecond':'cpFirst',m,cy,77,t,start+.78,start+2.07)
  }
  rule(t,xx-144,cy,xx+144,cy,1912.76,1914.57,Y,5.39)
  row(t,xx,cy-92,70,[['cJ0',1914.2,1915.92],['aEq',1915.81,1916.52,.18],['cpOne',1916.46,1917.61,.18]])
 })
 if(t<1952.33)formula(t)
}
module.exports={init,draw,formula}
