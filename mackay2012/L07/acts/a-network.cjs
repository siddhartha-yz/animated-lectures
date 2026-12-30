// x at left and y at right, as drawn by MacKay. Branch colours follow
// the same entries when we construct the corresponding columns of Q.
const {W,Y,C,V,B,G,R,E,M,mix,clamp,load,mark,scope,along,line,win,ring,ink,letters}=require('./ink.cjs')
async function init(){
 await load({
  n0:['0',V],n1:['1',V],nO0:['0',G],nO1:['1',G],nOq:['?',Y],
  nx:['x',V],ny:['y',G],nf:['f',Y],nrf:['1-f',C],nfull:['1',C],nzero:'0',
  nQ:'Q',nq:['=',W],nvar:['P(x)',V],ncond:['P(y\\mid x)',G],
  njoint:['P(x,y)',C],ninf:['P(x\\mid y)',Y],ni:['I(X;Y)',Y],
 })
}
const always=[-10,-9]
function phase(t,p){return p?E(t,...p):1}
function signal(t,x,y,k,opt={}){
 const {keys=[],strokes=[],rates=[],fade=[],type='bsc',lettersAt=null,swap=0,
        permutation=0,nodesAlpha=[],axes=1,pick=[0,0,0,0],halo=[0,0,0,0],alpha=[1,1,1,1]}=opt
 const l=x-214*k,r=x+214*k,u=y-161*k,d=y+161*k
 const yy0=mix(u,d,swap),yy1=mix(d,u,swap),arch=67*k*Math.sin(swap*Math.PI)
 const q=type==='bec',z=type==='z'
 const nodes=[[l-arch,yy0,'n0'],[r-arch,yy0,'nO0'],[l+arch,yy1,'n1'],[r+arch,yy1,'nO1'],[r,y,'nOq']]
 const edges=[[0,1,C],[0,q?4:3,Y],[2,q?4:1,Y],[2,3,C]]
 for(let i=0;i<4;i++){
  if(z&&i===1)continue
  const [a,b,col]=edges[i],p=phase(t,strokes[i])
  if(p<.001)continue
  const [ux,uy]=nodes[a],[vx,vy]=nodes[b]
  const dir=Math.atan2(vy-uy,vx-ux),ax=53*k*Math.cos(dir),ay=53*k*Math.sin(dir)
  const hw=pick[i]||0
  along(ux+ax,uy+ay,vx-ax,vy-ay,p,col,(5.5+4*hw)*k,alpha[i]??1,18*k)
 }
 for(let i=0;i<(q?5:4);i++){
  const [cx,cy,id]=nodes[i]
  const xx=cx+(i<2?-65:65)*k*Math.sin(permutation*Math.PI),yy=mix(cy,y*2-cy,permutation)
  mark(id,xx,yy,(92+(halo[i]||0)*10)*k,t,...(keys[i]||always),nodesAlpha[i]??1)
  if(halo[i])ring(xx,yy,46*k,i===4?Y:i%2?G:V,3.5*k,halo[i])
 }
 const poses=[
  [x-arch,yy0-55*k],
  q?[x-62*k,y-44*k]:[x+108*k,y+20*k],
  q?[x-62*k,y+44*k]:[x-108*k,y+20*k],
  [x+arch,yy1+55*k],
 ]
 for(let i=0;i<4;i++){
   if(z&&i===1 || rates[i]===false)continue
   const [u,v]=poses[i],id=z&&i===0?'nfull':i===0||i===3?'nrf':'nf'
   const [a,b]=rates[i]||always
   mark(id,u,v,k*(i===0||i===3?52:58),t,a,b,(fade[i]??1)*(alpha[i]??1))
 }
 if(lettersAt){
  mark('nx',l-96*k,y,73*k,t,...(lettersAt[0]??always),axes)
  mark('ny',r+96*k,y,73*k,t,...(lettersAt[1]??always),axes)
 }
}
module.exports={init,signal}
