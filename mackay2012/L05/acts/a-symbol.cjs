// The twenty-seven codewords projected twice in this lecture (PDF 3 and 9).
// Follow the code bits, never an independently sorted list of symbol weights.
const S=require('./ink.cjs')
const {C,Y,W,G,V,R,O,B,mark,load,writeBits,along,disk,slant,E,mix,scope,win,layout,row,paint,under,brace,letters,line,box,slip}=S
const words=['0000','001000','00101','10000','1100','111000','001001','10001','1001','1101000000','1010000','11101','110101','0001','1011','111001','110100001','11011','0011','1111','10101','11010001','1101001','1010001','101001','1101000001','01']
const abc='abcdefghijklmnopqrstuvwxyz_'
const leaves=words.map((bits,i)=>({bits,i})).sort((a,b)=>a.bits.localeCompare(b.bits))
const colors=[C,G,V,Y,O,B]
const nodes=[]
function branch(bits){
 const x=91+100*bits.length
 const rank=leaves.findIndex(n=>n.bits===bits)
 const j=rank>=0?leaves[rank].i:-1
 const next=j<0?[0,1].map(bit=>branch(bits+bit)):[]
 const y=j<0?(next[0].y+next[1].y)*.5:41+rank*30.8
 const item={x,y,j,bits,next,rank}
 nodes.push(item)
 return item
}
const root=branch('')
function code(t,k=0,hot='',wordsAt=10.2,full=1){
 // Short direct addresses and long addresses on the same scale.
 const when=k===0?5.12:k
 const grows=(depth,extra=0)=>when+depth*.46+extra
 const ask=(bits)=>hot&&hot.startsWith(bits)
 function sub(a){
   for(const q of a.next){
    const h=ask(q.bits)
    const col=q.bits.endsWith('0')?C:Y
    const s=grows(a.bits.length,q.bits.endsWith('1')?.115:0)
    const g=E(t,s,s+.84)
    if(g>0){
     along(a.x,a.y,q.x,q.y,g,h?G:col,h?6:3.6,1)
     disk(q.x,q.y,4.9,col,E(t,s+.55,s+.81))
    }
    if(a===root&&k===0&&t<12.4){
       const b=q.bits==='0'?5.71:6.51
       mark('bit'+q.bits,109,(q.y+a.y)*.5,54,t,b,b+.71,1-E(t,10.8,12.1))
    }
    if(q.j<0)sub(q)
    else{
     const l=q.j,a0=grows(a.bits.length,.55)
     const y=q.y
     const name=abc[l]
     const v=E(t,a0+.31,a0+1.15)*E(t,k===0?8.62:k,k===0?9.82:k+1)
     const x=q.x+33
     if(l===26){
      S.ink('M'+(x-13)+' '+(y-4)+' v11 h26 v-11',W,3.7,E(t,a0,a0+.45))
     }else mark('char'+l,x,y,36,t,a0,a0+.53)
     if(v*full>0)line(x+35,y,1246,y,h?G:'#577177',h?3:1.5,v*full)
     const b=wordsAt+q.rank*.097
     scope(full,()=>writeBits(t,q.bits,1309,y,35,b,b+.40+.047*q.bits.length,.72,0))
     if(h)slant(1309+(q.bits.length-1)*12.6,y+14,q.bits.length*25,t,-2,-1,G,1,3)
    }
   }
 }
 disk(root.x,root.y,7,W,E(t,when-.07,when+.31))
 sub(root)
}
function english(t,x=960,y=440,scale=1,k=0,hot='',wordsAt=10.2,full=1){
 slip(x,y,scale,()=>code(t,k,hot,wordsAt,full),615+213*full,442)
}
function bound(t,x,y,size,a=-10,hot=0){
 const m=layout(x,y,size,['HX','le','L','lt','HX','plus','one'],.21)
 for(let j=0;j<m.length;j++){
  const q=m[j],s=a+.21*j
  if(j>4)q.size+=hot*10
  q.a=s;q.b=s+.57
 }
 paint(t,m)
 if(hot>0)slant((m[5].l+m[6].r)/2,y+size*.73,m[6].r-m[5].l+14,t,-1,0,Y,hot,5.3)
 return m
}
function cost(t,x,y,s,a=-2){
 return row(t,x,y,s,[['sum',a,a+.49],['cost',a+.40,a+1.19],['le',a+1.20,a+1.56],['one',a+1.58,a+1.88]],.18)
}
async function init(){
 const chars=Object.fromEntries([...abc].slice(0,-1).map((v,i)=>['char'+i,['\\mathrm{'+v+'}',W]]))
 await S.init({...chars,info:['h(x\\!\\!=\\!\\!a_i)',V],recp:['\\dfrac{1}{P(x\\!\\!=\\!\\!a_i)}',Y],sumx:'\\sum_x',px:['P(x)',Y],recx:['\\dfrac{1}{P(x)}',Y],ax:['x\\!=\\!a_i',C],raw:['P(x\\!=\\!a_i)',Y]})
}
function recap(t){
 const shift=E(t,16.38,19.25)
 const back=E(t,54.72,57.15)
 const frac=E(t,40.01,42.03)
 const bx=mix(960,545,shift-back)
 const forward=E(t,63.96,67.18)
 const end=E(t,112.89,116.19)
 const off=shift-back+forward
 const size=1-.215*off
 const full=1-E(t,15.16,16.52)+E(t,56.88,58.54)-E(t,62.95,64.00)
 const arrive=1-E(t,5.06,9.95)
 scope(1-end,()=>english(t,bx-418*forward+719*arrive,438+22*arrive,size,0,'',10.2,full))
 if(t<56.61){
   const x=1371
   scope(1-E(t,53.76,54.70),()=>{
    const f=E(t,24.21,25.72)
    const y=411-196*frac
    const eq=layout(x,y,66,['info','eq','log','recp'],.21)
    mark('raw',mix(x,eq[3].x,f),411+43*f,84-19*f,t,19.19,21.09,1-E(t,29.40,29.84))
    paint(t,eq.map((p,j)=>({...p,a:[24.09,26.62,27.81,29.44][j],b:[26.61,27.12,29.31,31.37][j]})))
    const bits=win(t,34.85,40.21,.73)
    if(bits>0){
     brace(x,y+133,712,32,G,bits)
     letters('bits',x,y+228,65,G,t,35.64,36.38,bits)
    }
    row(t,x,462,61,[['HX',41.70,42.32],['eq',42.37,42.68],['sumx',42.69,43.35],['px',43.12,43.89],['log',43.49,44.00],['recx',43.77,44.76]],.15)
    const a=E(t,45.16,46.36)
    if(a>0){
     letters('source coding theorem',x,653,45,W,t,45.16,46.77)
     mark('N',1039,754,68,t,50.11,51.56)
     letters('outcomes',1199,755,51,W,t,51.62,52.45)
     along(1325,754,1400,754,E(t,52.19,52.68),W,4.1,1,17)
     row(t,1535,754,60,[['N',52.55,52.92],['HX',52.89,53.48]],.07)
     letters('bits',1715,754,55,W,t,53.06,53.64)
    }
   })
 }
 if(t>=63){
   const x=1393,quiet=E(t,82.1,84.47)
   const focus=win(t,77.25,82.33,.65)
   const title=E(t,91.12,93.52),grow=E(t,102.40,105.18)
   scope(1-E(t,112.61,113.88),()=>{
    scope(1-quiet,()=>{
      letters('unique decodability',x,226,68,W,t,70.52,73.97)
      const f=cost(t,x,424,91,73.38)
      under(f[1],t,75.69,79.28,G,1.12)
      let u=1026
      for(const [j,{bits}] of leaves.entries()){
       const ww=735*2**(-bits.length)
       const a=E(t,74.31+.056*j,74.87+.056*j)
       const y=592-(j===6?19*focus:0)
       if(a>0)box(u,y,Math.max(ww-1,.8),63*a,colors[j%6])
       u+=ww
      }
      brace(x,678,733,28,W,E(t,76.35,77.21))
      mark('one',x,764,66,t,77.02,77.56)
    })
    const m=E(t,91.7,93.5)
    letters('prefix codes',x,412-229*m,77,C,t,85.04,86.51,1-grow)
    row(t,x,383,76,[['lstar',94.19,94.75],['eq',94.85,95.25],['log',95.21,95.93],['rec',95.70,96.74]],.15)
    const src=layout(x,635,76,['L','eq','HX'],.21)
    const dst=layout(x,635,75,['HX','le','L','lt','HX','plus','one'],.21)
    const L=S.move(src[0],dst[2],grow)
    const H=S.move(src[2],dst[4],grow)
    paint(t,[{...L,a:98.76,b:99.47},{...src[1],a:99.66,b:100.16,u:1-E(t,102.4,103.41)},{...H,a:100.20,b:100.98}])
    const spans=[[104.28,104.96],[104.63,105.16],[],[107.53,107.86],[],[106.41,107.11],[107.09,107.79]]
    paint(t,dst.flatMap((p,j)=>spans[j].length?[{...p,a:spans[j][0],b:spans[j][1]}]:[]))
    scope(1-E(t,110.89,112.19),()=>S.hand('optimal',x,183,.95,t,105.21,106.07,G))
    const h=win(t,106.75,110.47,.53)
    slant((dst[5].l+dst[6].r)/2,694,115,t,107.46,107.91,Y,h)
   })
   if(t>109.5)letters('Huffman algorithm',x-433*end,184+224*end,74,G,t,112.28,114.39)
 }
}
module.exports={init,words,leaves,english,bound,cost,recap}
