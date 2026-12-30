// The codes ringed from the bottom upwards at 372–382 s. Their heights
// are proportional to 2^-length. Never spend part of an aisle twice.
const S=require('./ink.cjs'),A=require('./a-symbol.cjs')
const {row,mark,writeBits,E,win,scope,W,C,G,Y,V,R,O,B,mix,ink,layout,paint,load,slant,under,along,box,line,letters,hand,slip}=S
const x0=73,dx=236,y0=68,h=752
const picks=[
 [2,2,3,372.24,374.89,C],
 [3,3,3,376.47,377.95,Y],
 [4,0,5,379.48,381.67,G]]
async function init(){
 await load({mid:['\\ell_{(i)}',G],first:['\\ell_1',G],second:['\\ell_2',G],last:['\\ell_I',G],aa:['a_i',C],hfl:['L',G]})
}
function list(t){
 const x=960,y=406
 const q=E(t,332.77,336.56)
 const p=E(t,326.50,328.64)
 letters('“wonderful”',1392,685,64,W,t,321.38,322.63,1-p)
 const left=layout(x,y,86,['first','comma','second','comma','ldots','comma','last'],.22)
 const right=layout(960,y,86,['ls1','le','ls2','le','ldots','le','lsN'],.24)
 const v=E(t,327.94,331.72)
 const move=E(t,332.63,335.32)
 const j=E(t,348.62,351.91)
 const size=mix(1,.52,move)
 slip(960+498*move,406-199*move,size,()=>{
   for(let k=0;k<7;k++){
     const a=325.36+.34*k
     const s=328.33+.34*k
     const w=E(t,s,s+.39)
     const z=S.move(left[k],right[k],v)
     paint(t,[{...z,a,b:a+.59,u:1-w},{...z,k:right[k].k,a:s,b:s+.55}])
   }
   const l=win(t,331.70,334.57,.56)
   slant(x,490,888,t,332.11,333.29,C,l)
 },x,y)
 letters('shopping list',1458,116,52,G,t,350.32,351.64)
}
function rack(t){
 const down=E(t,372.03,374.16)
 const collect=E(t,384.14,387.89)
 const note=win(t,390.74,397.53,.6)
 const ht=h/16
 for(let depth=1;depth<=4;depth++){
  const a=334.85+.59*depth
  const sx=x0+dx*(depth-1)
  const k=1<<depth
  const hg=h/k
  const y1=y0+h
  const idx=depth-1
  const on=win(t,340.47+idx*2.55,343.50+idx*2.55,.66)
  if(depth===1)along(x0,y1,x0,y0,E(t,a,a+.93),'#89A5C0',2.6)
  along(sx+dx,y1,sx+dx,y0,E(t,a+.33,a+1.09),'#89A5C0',2.6)
  for(let i=0;i<=k;i++){
    const y=y0+i*hg
    const start=a+.78*(1-i/k)
    along(sx,y,sx+dx,y,E(t,start,start+.52),'#89A5C0',2.3)
    if(i===k)break
    const pick=picks.find(([d,j,m])=>d===depth&&j<=i&&i<=m)
    const show=pick?E(t,pick[3]+.59,pick[4]+.42):0
    const col=pick?pick[5]:C
    box(sx+2,y+2,dx-4,hg-4,col,.20*show+.12*on)
    const bits=i.toString(2).padStart(depth,'0')
    const b=a+.33+(k-1-i)*.094
    writeBits(t,bits,sx+dx*.5,y+hg*.5,[,76,66,53,42][depth],b,b+.65)
   }
   const go=win(t,340.22+idx*2.53,344.47+idx*2.53,.80)
   along(sx+29,y1+26,sx+dx-28,y1+26,E(t,340.28+idx*2.53,341.67+idx*2.53),G,4.2,go,18)
 }
 // A rightward sweep under the four shelves is his "as I went across".
 along(x0,y0+h+29,x0+dx*4,y0+h+29,E(t,365.67,368.51),G,4.0,win(t,365.65,371.6,.71),21)
 for(const [d,a,b,s,e,col] of picks){
   const x=x0+(d-.5)*dx
   const step=h/(1<<d)
   const y=y0+step*a,m=y0+step*(1+b)
   const l=x-91,r=x+91
   const outline='M'+(r-18)+' '+(y+4)+' Q'+(l-4)+' '+(y-4)+' '+l+' '+(y+29)+' L'+(l+1)+' '+(m-32)+' Q'+(l+3)+' '+(m+2)+' '+(l+35)+' '+(m-3)+' L'+(r-17)+' '+(m-4)+' Q'+(r+3)+' '+(m-5)+' '+r+' '+(m-28)+' L'+r+' '+(y+31)+' Q'+r+' '+y+' '+(r-21)+' '+(y+4)
   ink(outline,col,4.5,E(t,s,e))
   const v=E(t,s+.74,e+.69)
   for(let j=a;j<=b;j++)box(1062,y0+step*j+2,mix(0,41,v),step-4,col,v)
   for(const y1 of [m,y]){
     along(x+91,y1,1063,y1,collect,col,3.5,1-E(t,389.97,391.21))
   }
 }
 // A horizontal reading line is one and the same vertical coordinate in all four aisles.
 const guide=395+ht*5-347*E(t,392.22,396.10)
 const yy=guide
 if(note>0){
   line(x0-15,yy,x0+dx*4+15,yy,R,4.5,note)
   for(let j=0;j<4;j++)S.disk(x0+(j+.5)*dx,yy,7.5,R,note)
 }
}
function budget(t){
 const x=1460
 const k=E(t,361.92,365.07)
 scope(1-E(t,393.28,396.51),()=>{
  letters('Kraft budget',x,379,58,W,t,356.36,358.18)
  const a=A.cost(t,x,535,74,355.62)
  under(a[3],t,358.31,361.65,Y,.77,4.7)
 })
 scope(1-E(t,398.35,402.00),()=>{
  letters('prefix code',x,720,72,G,t,387.59,389.42)
 })
 if(t>=397.66){
   letters('Huffman algorithm',x,219,66,W,t,400.06,401.4)
   hand('optimal',x,369,1.05,t,401.39,402.32,G)
   const slide=E(t,405.07,407.15)
   letters('prefix code',x,548+133*slide,67,C,t,402.67,403.62)
   letters('non-prefix code',x,531,64,W,t,408.69,410.47)
   mark('hfl',1730,531,63,t,411.79,412.55)
   mark('hfl',1730,681,63,t,414.73,415.47)
   along(1730,574,1730,634,E(t,415.72,417.23),G,4,1,17)
 }
}
function market(t){
 if(t<400.12)scope(1-E(t,396.42,400.04),()=>list(t))
 if(t>334.62&&t<419.35)scope(1-E(t,416.60,419.28),()=>rack(t))
 if(t>353.91&&t<421.2)scope(1-E(t,419.06,421.01),()=>budget(t))
}
function callback(t){
 const q=E(t,430.60,434.63),toe=E(t,430.14,431.27)
 const v=E(t,444.43,448.39)
 const hot=E(t,445.71,447.50)
 const left=E(t,454.72,455.42)
 const next=E(t,460.43,463.46)
 const col=1-toe
 const k=E(t,418.79,421.87)
 const u=1-E(t,442.77,445.94)
 scope(u,()=>A.english(t,960-439*q,440,1-.23*q,418.33,'',421.37,col))
 if(t>432.17){
  const x=1398-438*v,y=507-122*v-203*next
  const s=65+52*v-45*next
  const dis=1-E(t,459.36,463.16)
  letters('symbol codes',1398,281,64,C,t,435.67,436.76,1-E(t,442.66,444.03))
  scope(1-E(t,442.66,444.02),()=>hand('optimal',1398,167,.82,t,437.41,438.22,G))
  A.bound(t,x,y,s,438.30,hot)
  const q=win(t,451.70,454.77,.56)
  mark('Q',x,620,102,t,452.82,453.94,q)
  letters('No.',x,620,103,W,t,454.94,455.44,left*dis)
 }
}
function draw(t){if(t<421.2)market(t);if(t>=418.31)callback(t)}
module.exports={init,draw,picks,callback}
