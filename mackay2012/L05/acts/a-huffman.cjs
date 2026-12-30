// MacKay boards 5–7. The two Huffman trees grow from the leaves on the left.
// Time the first tree by the diagonal chalk strokes and the spoken codewords separately.
const S=require('./ink.cjs'),A=require('./a-symbol.cjs')
const {E,mix,W,C,G,Y,O,V,B,R,load,row,layout,mark,slant,along,scope,win,writeBits,letters,slip,hand}=S
const alph='abcdefghij'
const rowsX=[122,282,442,602,762]
const branchesX=[
 [0,1,135.00,135.68,138.15,139.53,154.81,155.28,201,935],
 [2,3,140.61,141.35,142.21,143.60,156.81,157.22,522,935],
 [6,4,145.23,145.92,147.91,149.63,155.83,156.35,642,1323],
 [5,7,150.17,150.86,151.55,152.32,153.11,153.78,421,1720]]
const addressesX=['00','01','100','101','11']
const codeStarts=[[159.78,160.22],[161.32,161.86],[164.36,164.84,165.19],[166.45,166.93,167.28],[169.69,170.09,170.48]]
const weights=[1,2,3,4,5,6,7,8,9,10,3,6,9,12,15,18,22,33,55]
const marksY=[184.18,184.80,185.42,186.22,186.99,187.67,188.34,189.61,191.00,192.57]
const joinsY=[
 // Adjacent nodes, two chalk strokes, parent weight and x coordinate
 [0,1,198.16,198.82,199.47,200.16,619],
 [10,2,200.65,201.11,201.76,202.35,853],
 [3,4,202.66,203.22,203.81,204.57,619],
 [11,5,206.91,205.41,207.65,209.44,1117],
 [6,7,211.31,211.95,212.55,214.22,619],
 [12,8,219.17,219.85,222.33,223.44,1117],
 [13,9,229.94,227.28,231.17,232.77,1408],
 [15,14,236.30,236.87,237.93,239.16,1408],
 [16,17,239.95,240.83,241.84,243.11,1719]]
async function init(){
 const data={f1:['\\tfrac{1}{5}',Y],f2:['\\tfrac{2}{5}',G],f3:['\\tfrac{3}{5}',G],froot:['1',V],labX:['X',C],labY:['Y',B],ldots:['\\ldots',G]}
 for(let i=0;i<10;i++){
   data['hx'+i]=[alph[i],C]
   data['hy'+i]=[(i+1)+'/Z',Y]
 }
 weights.forEach((w,i)=>{data['w'+i]=[String(w),i<10?Y:i===18?V:G]})
 for(let i=1;i<=3;i++)data['ls'+i]=['\\ell_{('+i+')}',G]
 data['lsN']=['\\ell_{(I)}',G]
 await load(data)
}
function span(edge,at=.50){return [mix(edge[0],edge[2],at),mix(edge[1],edge[3],at)]}
function snapshot(t){
 const enter=E(t,118.75,121.56),focus=E(t,123.46,126.08)
 if(t<120.8)letters('Huffman algorithm',960,408-243*enter,74,G,t,112.28,114.39,1-enter)
 if(t<126.16){
   scope(1-focus,()=>{
    mark('labX',502,85,68,t,120.01,120.64)
    mark('labY',1398,85,68,t,120.62,121.28)
    for(let i=0;i<10;i++){
     let a=120.82+i*.25
     const rise=i%5*137+225
     const x=(i<5?1081:1481)
     mark('hx'+i,x,rise,66,t,a,a+.38)
     mark('hy'+i,x+166,rise,55,t,a+.2,a+.69)
    }
   })
 }
}
function xTree(t,revisit=false){
 const rec=E(t,123.44,127.14)
 const p=E(t,130.75,134.40)
 const close=E(t,156.83,159.29)
 const offs=150*rec-200*p+16*close
 const s=68
 const nodes=rowsX.map((y,i)=>({x:587+offs,y:mix(225+i*137,y,rec),w:40}))
 for(let j=0;j<4;j++)nodes.push({x:branchesX[j][9],y:branchesX[j][8],w:40})
 const paths=Array.from({length:5},()=>[])
 const go=(j,p=[])=>{
   if(j<5){paths[j]=p;return}
   const a=branchesX[j-5]
   go(a[0],[...p,[j,0]]);go(a[1],[...p,[j,1]])
 }
 go(8)
 for(let j=0;j<4;j++){
   const q=branchesX[j],n=nodes[5+j]
   for(let bit=0;bit<2;bit++){
     const left=nodes[q[bit]]
     const side=bit?1:-1
     const edge=[left.x+43,left.y,n.x-44,n.y]
     const a=q[2+bit],b=q[6+bit]
     along(...edge,E(t,a,a+.60),W,4.1,.91)
     let g=0
     paths.forEach((p,i)=>{
       const found=p.findIndex(v=>v[0]===j+5&&v[1]===bit)
       if(found<0)return
       const start=codeStarts[i][found]-.31
       g=Math.max(g,win(t,start,codeStarts[i].at(-1)+.56,.30))
       const show=revisit?win(t,269.04+found*.57,273.37,.60):0
       const rep=revisit?win(t,273.76+found*.51,277.28,.53):0
       const fix=i===4?win(t,172.03+found*.38,175.88,.55):0
       g=Math.max(g,i===2?show:0,[2,3].includes(i)?rep:0,fix)
     })
     const s=bit?Y:C
     if(g>0)along(edge[2],edge[3],edge[0],edge[1],1,s,7.3,g)
     const [xx,yy]=span(edge,j===3&&!bit?.75:j===2&&bit?.75:.52)
     const offset=j===2&&bit?55:45
     mark('bit'+bit,xx,yy+offset*side,59+8*g,t,b,b+.37)
   }
   mark(j===3?'froot':j===2?'f3':'f2',n.x,n.y,71,t,q[4],q[5])
 }
 for(let i=0;i<5;i++){
   const {x,y}=nodes[i]
   const dx=x-170
   const h=119.89+i*.31
   mark('hx'+i,dx,y,76,t,h,h+.49)
   mark('f1',x,y,s,t,h+.22,h+.80,1-E(t,123.51,124.31))
   const a=[124.74,126.41,128.18,129.84,131.53][i]
   mark('f1',x,y,s,t,a,a+1.14)
   const pick=win(t,[133.45,133.83,140.05,140.65,144.94][i],[138.49,138.49,142.82,142.82,148.21][i],.49)
   slant(x,y+57,61,t,a,a+.32,C,pick)
   writeBits(t,addressesX[i],149,y,72,codeStarts[i],.35,.65,0)
   if(i===4){
     const missing=1-E(t,173.52,174.13)
     mark('bit1',242.6,y,72,t,170.48,170.87,missing)
     along(220,y+30,265,y-31,E(t,172.30,172.96),R,5,missing)
   }
   const hi=i===2?win(t,270.3,277.83,.41):i===3?win(t,274.86,277.83,.45):0
   if(hi>0)slant(196,y+48,148,t,-1,0,G,hi)
 }
}
function reorder(t,i){
 // Move each out-of-order item around the already merged pairs.
 // No tree edge crosses another, even during the three exchanges.
 const d=E(t,203.99,205.64),e=E(t,217.21,219.52),f=E(t,225.29,227.58)
 const [u,v,w]=[d,e,f].map(t=>E(t,.13,.87))
 const slide=i===5?d:i===8?e:i===9?f:0
 let j=i
 if([3,4].includes(i))j+=u
 if(i===5)j-=2*u
 if([6,7].includes(i))j+=v
 if(i===8)j-=2*v
 if([3,4,6,7,8].includes(i))j+=w
 if(i===9)j-=5*w
 return {j,arc:E(slide,0,.16)-E(slide,.84,1)}
}
function yTree(t){
 const gather=E(t,195.10,198.43)
 const get=E(t,242.72,245.74)
 const points=marksY.map((a,i)=>{
   const {j,arc}=reorder(t,i)
   return {x:782-353*gather-192*arc+3*get,y:81.6+j*79.32,w:i===9?61:32,a,b:a+(i===9?1.08:.58)}
 })
 for(const [a,b,,,start,end,x] of joinsY){
   points.push({x,y:(points[a].y+points[b].y)/2,w:points.length>=13?69:34,a:start,b:end})
 }
 const paths={}
 function walk(i,str){
   paths[i]=str
   if(i<10)return
   const pair=joinsY[i-10]
   walk(pair[0],str+'0');walk(pair[1],str+'1')
 }
 walk(18,'')
 joinsY.forEach((q,j)=>{
   const r=points[10+j]
   for(let bit=0;bit<2;bit++){
    const u=points[q[bit]],depth=paths[q[bit]].length
    const edge=[u.x+u.w*.5+17,u.y,r.x-r.w*.5-23,r.y]
    const a=q[2+bit]
    const duration=j===3&&bit?1.46:j===5&&bit?2.37:j===6&&bit?3.45:j>6?.83:.48
    along(...edge,E(t,a,a+duration),W,3.8,.91)
    const late=244.91+.33*depth+.14*bit
    const [x,y]=span(edge,depth===1?.45:depth<3?.64:.39)
    const high=win(t,263.31+.26*depth,266.70,.36)
    if(high>0)along(edge[2],edge[3],edge[0],edge[1],1,bit?Y:C,5.9,high)
    mark('bit'+bit,x,y+(bit?1:-1)*(depth>3?27:30),39+3*high,t,late,late+.43)
    if(t<a+duration+.30){
      const when=Math.min(q[2],q[3])-.52
      slant(u.x,u.y+35,u.w+11,t,when,when+.31,C,win(t,when,q[4]+.31,.27),3.1)
    }
   }
 })

 points.forEach((n,j)=>{
   if(j<10){
    const x=n.x
    mark('hx'+j,x-116,n.y,54,t,181.87+j*.12,182.21+j*.12)
    const k=paths[j]
    writeBits(t,k,94,n.y,48,247.64+j*.19,248.25+j*.19,.60,0)
   }
   const more=win(t,n.a,n.b+.7,.43)
   mark('w'+j,n.x,n.y,(j<10?59:64)+3*more,t,n.a,n.b)
 })
 mark('labY',1098,437,92,t,183.39,184.21,1-E(t,194.07,195.96))
 if(t>184.52){
  scope(1-E(t,194.07,195.96),()=>{
   for(let j=0;j<10;j++)mark('hy'+j,1350,points[j].y,51,t,marksY[j]+.38,marksY[j]+.95)
  })
 }
}
function prefix(t){
 const m=E(t,279.31,283.76),down=E(t,312.62,317.57),s=1-.48*m
 const q=E(t,321.52,324.83)
 scope(1-q,()=>slip(960-433*m,441+21*m,s,()=>xTree(t,true)))
 if(m>0){
  const x=1393
  scope(1-q,()=>{
    letters('prefix code',x,302,73,C,t,280.63,282.74)
    hand('optimal',x,476,.99,t,284.35,285.43,G)
    mark('q',x+258,474,87,t,298.77,300.44,1-down)
    const v=win(t,301.74,312.52,1.08)
    S.ink('M1192 313 Q1394 298 1602 287',R,6.4,E(t,306.09,306.93),v)
    letters('“a really cunning idea”',x,686,61,W,t,302.66,304.76,v)
    S.slant(x,519,339,t,314.17,315.30,G,down)
  })
 }
}
function draw(t){
 if(t<126.27)snapshot(t)
 if(t<183.6){
   const leave=E(t,180.13,182.20)
   scope(1-E(t,181.51,183.37),()=>slip(960+491*leave,440,1-.54*leave,()=>xTree(t)))
 }
 if(t>=181.0&&t<267.69){
   const v=E(t,266.03,267.10)
   scope(1-E(t,266.76,267.68),()=>slip(960+452*v,440,1-.54*v,()=>yTree(t)))
 }
 if(t>266.92){
   const v=E(t,267.67,268.98)
   scope(E(t,266.92,267.56),()=>slip(475+485*v,440,.49+.51*v,()=>prefix(t)))
 }
}
module.exports={init,draw,xTree,yTree,weights,joinsY}
