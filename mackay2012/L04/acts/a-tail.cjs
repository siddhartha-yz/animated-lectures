// Alphabet, entropy and the board of conditions. MacKay §5.1; lecture 687.8–937.
const {smooth,E,mix,c,scope,label,line,trace,ink,load,mark,row,say,hand,win,disk,W,aqua,gold,green,lav,red,local}=require('./a-pen.cjs')
async function init(){
 await load({
 ta:['a',aqua],tb:['b',aqua],tc:['c',aqua],td:['d',aqua],
 taX:['\\mathcal A_X',aqua],tpX:['\\mathcal P_X',gold],tH:['H(X)',lav],teq:'=',
 tcomma:',',tleft:'\\{',tright:'\\}',ttl:'\\big\\{',ttr:'\\big\\}',tplus:'+',ttime:'\\times',
 t2:['\\frac12',gold],t4:['\\frac14',gold],t8:['\\frac18',gold],
 tv1:['1',lav],tv2:['2',lav],tv3:['3',lav],tans:['1\\tfrac34',lav],
 tlog:['\\log_2',W],tinv:['\\frac1{p_i}',gold],
 tL:['L(C,X)',green],tx:['\\mathbf{x}',aqua],ty:['\\mathbf{y}',aqua],tne:'\\ne',
 tcx:['c(\\mathbf{x})',green],tcy:['c(\\mathbf{y})',green],timp:'\\Rightarrow',
 tai:['c(a_i)',green],tx1:'c(x_1)',tx2:'c(x_2)',tdots:'\\cdots',txn:'c(x_N)',
 t0:['0',aqua],t1:['1',gold],tcabb:['cabb',aqua]
 })
}
// Layout remains portable to the next segment. Raw body centred at (960,446).
function ensemble(t=937,x=960,y=446,s=1,alpha=1){
 scope(alpha,()=>local(x-960*s,y-446*s,s,()=>{
  const z=56,pt=[697.37,699.84,701.49,703.03],ta=[691.16,692.1,692.83,693.56],val=[1,2,3,3]
  for(let j=0;j<2;j++){
   let y=j?330:231,a=j?695.25:687.85
   row(t,730,y,z,[[j?'tpX':'taX',a,a+(j?1.09:1.87)],['teq',a+(j?1.1:1.9),a+(j?1.52:2.39)],[j?'ttl':'tleft',a+(j?1.55:2.46),a+(j?1.96:3.1)]],.21,1)
   for(let i=0;i<4;i++){
    let k=j?pt[i]:ta[i],u=786+i*157
    row(t,u,y,z,[[j?'t'+2**val[i]:'t'+'abcd'[i],k,k+(j?1.04:.49)]])
    if(i<3)row(t,u+74,y,z,[['tcomma',k+(j?.99:.48),k+(j?1.18:.66)]])
    if(j){
     const h=win(t,731.46+i*.32,732.57+i*.32,.22)
     line(u-21,y+57,u+21,y+57,lav,3,h)
    }
   }
   row(t,1313,y,z,[[j?'ttr':'tright',j?704.08:694.21,j?704.94:694.93]])
  }
  let expr=[['tH',712.58,714.97],['teq',715.02,715.8]]
  for(let i=0;i<4;i++){
   const a=[716.24,718.21,720.62,723.53][i],b=[718.1,720.52,723.43,726.49][i]
   if(i)expr.push(['tplus',a,a+.29])
   expr.push(['t'+2**val[i],a+(i?.3:0),b-1],['ttime',b-1,b-.56],['tv'+val[i],b-.51,b-.04])
  }
  const m=row(t,960,468,53,expr,.115)
  for(let i=0;i<4;i++){
   let h=Math.max(win(t,727.17+i*.47,728.41+i*.47,.27),win(t,731.46+i*.32,732.57+i*.32,.22))
   let u=m[i*4+4].x
   line(u-19,498,u+19,498,lav,3,h)
  }
  scope(win(t,726.93,735.48,.65),()=>row(t,960,609,58,[['tlog',729.54,730.57],['tinv',730.57,731.51]],.24))
  row(t,895,608,66,[['teq',736.26,737.13],['tans',737.3,740.02]])
  say('bits',1049,610,55,W,t,740.14,741.86)
 }))
}
function example(t){
 const tape='10111010010'
 // Explicitly revisit the earlier example without assuming unique decodability.
 const u=E(t,819.25,820.45)
 mark('tcabb',1388,310,91,t,775.1,775.96,1-u)
 trace(1388,377,1388,448,green,E(t,775.94,776.59),4,17,1-u)
 const y=501-56*u
 for(let i=0;i<tape.length;i++)mark('t'+tape[i],1388+(i-5)*60,y,85,t,776.22+i*.082,776.79+i*.082)
 trace(1388,557,1388,621,green,E(t,777.73,778.63),4,17,1-u)
 mark('tcabb',1388,694,91,t,778.56,780.14,1-u)
 if(t>=819)for(let i of [4,5,8]){
  let x=1388+(i-5.5)*60
  const a=win(t,826.45+i*.35,833.44,.47)
  line(x,y-60,x,y+60,lav,3.6,a)
 }
}
function tail(t,alpha=1){
 const pack=E(t,758.49,764.13),unit=E(t,676.45,687.19)
 const back=E(t,842.7,845.13)
 const cut=E(t,865.07,869.72)
 scope(alpha,()=>{
  let A=(1-E(t,772.18,775.48))+back-cut
  if(A>.0001)ensemble(t,960+426*pack,483+50*pack-25*unit+169*(1-E(t,709.88,714.24)),1.49-.58*pack,A)
  scope(win(t,775.08,842.26,.84),()=>example(t))
  // The teacher's actual small chalk heading anchors the alignment during the pause.
  scope(1-E(t,850.81,855.44),()=>{
   hand('rules',371,132,.95,t,764.33,767.81,gold)
   ink('M247 192 Q366 183 504 190',gold,4,smooth(t,767.91,768.55))
  })
  const rise=E(t,851.63,856.29)
  const rr=[['Decode correctly!',784.81,790.56,329-117*rise,green],['Easy to decode',814.9,820.3,495+9*rise,aqua],['Small',842.32,844.68,669,gold]]
  for(let j=0;j<3;j++){
   let [s,a,b,y,col]=rr[j]
   disk(170,y,8,col,smooth(t,j?a-.7:770.76,j?a:771.39))
   say(s,222,y,72,W,t,a,b,1,'left')
  }
  row(t,444,669,73,[['tL',844.95,849]],.12,0)
  say('uniquely decodable',223,321,61,green,t,857.19,863.74,1,'left')
  ink('M226 361 Q451 369 713 358',green,3.7,smooth(t,864.09,865.21))
  // Expand the quantifier; bold x and y here are whole input strings.
  scope(1-E(t,910.63,913.45),()=>{
   say('for any',1080,297,63,W,t,871.6,875.18,1,'left')
   row(t,1311,297,73,[['tx',875.28,876.18],['tcomma',876.55,877.01],['ty',877.74,879.15]],.2,0)
   row(t,1327,456,86,[['tx',881.09,881.91],['tne',882.24,883.56],['ty',883.64,884.56]],.3)
   row(t,1387,612,71,[['timp',885,885.85],['tcx',886.17,888.53],['tne',888.74,890.27],['tcy',890.41,893.27]],.2)
  })
  row(t,1070,312,90,[['tai',913.68,916.82]],.13,0)
  row(t,1070,512,61,[['tcx',918.71,920.08],['teq',920.16,920.78],['tx1',920.86,922.83],['tx2',922.92,924.5],['tdots',924.54,925.16],['txn',925.27,926.63]],.1,0)
  for(let i=0;i<2;i++)line(1075,373+i*193,1109,373+i*193,green,4,win(t,928.73+i*3.6,932.87+i*3.6,.31))
 })
}
module.exports={init,ensemble,tail}
