// Page 88. These are chalk contours and sample letters only. No sequence
// of 1,732 coin flips is provided by the lecturer or implied by the drawing.
const S=require('./ink.cjs'),A=require('./g-first.cjs')
const {W,K,C,G,Y,V,O,R,c,letters,E,scope,along,mark,mix,slip,slant,ink,line,win,disk,hand,curve,tip,ring,clamp,stroke,row}=S
const {left,right,top,bottom,y}=A
const data={g21:['21',G],gH:['\\mathrm{H}',Y],gT:['\\mathrm{T}',C],g1732:['-1732',Y]}
const split=1163
function column(t,x,start,dur,col,focus=0,reverse=false){
 for(let j=0;j<=20;j++){
   const a=start+dur/21*(reverse?20-j:j)
   const u=E(t,a,a+Math.min(.25,dur*.12))
   if(u>0){
     const v=focus>0?focus:0
     disk(x,y(j),u*(7.23+v*1.43),K)
     disk(x,y(j),u*(5.87+v*1.46),S.rgb(col,Y,v))
   }
 }
}
function army(t){
 const f=win(t,5092.58,5103.71,1.67)+win(t,5233.21,5237.93,.89)+win(t,5269.29,5276.49,1.33)
 column(t,left,5080.23,6.96,C,f)
 const num=win(t,5080.88,5104.19,1.93)+win(t,5231.88,5239.31,1.06)
 mark('g21',263,498,61,t,5081.23,5082.17,num*(1-E(t,5101.27,5103.86)))
 if(t<5105)letters('lecturers',439,498,61,W,t,5086.24,5087.83,num)
 const p=E(t,5273.67,5275.59)
 if(p>0)ink('M 172 249 C 115 243 108 761 171 761 C 233 761 230 251 172 249',Y,4,p)
}
function flips(t){
 const a=1-E(t,5226.85,5231.6)
 const u=win(t,5105.65,5110.23,1.01)
 if(u>0)letters('same random numbers',514,81,57,C,t,5105.78,5107.89,u)
 scope(a,()=>{
    letters('random numbers',474,71,56,W,t,5110.26,5114.32)
    const q=[[250,65],[144,62],[73,181],[131,184]]
    const p=E(t,5114.07,5115.63)
    curve(q,W,3.93,1,p)
    if(p>.05)tip(q,W,15,1,p)
 })
 const lookup=win(t,5126.13,5133.41,1.28)+win(t,5138.73,5146.27,1.34)
 const ell=win(t,5127.08,5130.18,.72)
 if(ell>0)slant(474,121,372,1,0,1,Y,ell)
 const x=left+4
 // MacKay writes H T H H H at the second tick; the last flip in his
 // spoken enumeration is "tails". The two spoken lookups are both H.
 for(let [xx,seq,starts] of [[x,'HTHHHTTTHH',[5116.60,5117.98,5118.55,5119.11,5119.63,5120.02,5120.38,5120.89,5121.38,5121.86]],[split,'HTHHH',[5134.38,5135.89,5136.51,5137.02,5137.61]]]){
    for(let j=0;j<seq.length;j++)mark('g'+seq[j],xx+49*j,183,49,t,starts[j],starts[j]+(j?.45:.79))
 }
 for(let i=0;i<15;i++){
   const st=5122.29+.208*i
   disk(mix(685,1110,i/14),183,3.57*E(t,st,st+.26),W)
 }
 const read=win(t,5134.26,5135.93,.56)+win(t,5140.48,5145.92,.64)
 if(read>0)slant(split,219,45,t,5134.32,5134.65,Y,read)
 const p=E(t,5130.16,5130.69)
 along(split,267,split,293,p,Y,4.3)
 mark('g1732',split,818,58,t,5130.59,5133.05)
 if(lookup>0&&t>5139.2)slant(split,861,164,t,5141.22,5142.89,Y,lookup)
 // From this time to the present.
 along(split,246,right,246,E(t,5214.47,5216.23),Y,4.2,1,15)
}
// smooth the hand-traced knots without resampling a different walk
function contour(points,co,w,p,a=1){
 if(p<=0||a<.001)return
 const path=['M'+points[0].join(' ')]
 for(let i=1;i<points.length-1;i++){
   const [x,y]=points[i],[u,v]=points[i+1]
   path.push('Q'+x+' '+y+' '+(x+u)/2+' '+(y+v)/2)
 }
 path.push('L'+points[points.length-1].join(' '))
 ink(path.join(' '),co,w,p,a)
}
function map(pts,L,R,lo,hi){
 return pts.map(([x,q])=>[mix(L,R,(x-lo)/(hi-lo)),y(q)])
}
const front=map([[80,12],[87,13],[101,8],[118,10],[137,14],[152,7],[163,6],[184,11],[209,16],[219,12],[231,13],[255,17],[261,12],[278,16],[296,14],[307,11],[314,12]],left,split,80,580)
const ending=map([[314,12],[327,10],[335,13],[340,12],[350,10],[360,10],[365,12],[380,9],[392,16],[400,16],[409,13],[415,17],[423,12],[428,14],[433,11],[439,13],[449,8],[470,11],[479,6],[486,8],[491,12],[497,8],[504,14],[513,9],[520,12],[533,8],[539,13],[549,13],[555,10],[564,13],[571,8],[580,7]],left,split,80,580)
const lower=map([[580,7],[590,6],[594,8],[601,4],[610,9],[617,6],[624,7],[631,5],[643,4],[652,1.2],[658,0]],split,right,580,839)
const joinLow=map([[658,0],[666,.12],[675,.4],[680,5],[687,3],[693,13],[699,9],[705,12],[711,12],[720,9],[726,10],[731,9],[735,15],[743,13],[750,11],[758,13],[764,9]],split,right,580,839)
const high1=map([[580,16],[609,16],[622,12],[637,12],[651,6],[663,6],[671,7],[680,11],[693,14],[696,16],[702,14],[709,16],[714,19],[721,18],[727,20]],split,right,580,839)
const high2=map([[727,20],[734,18],[740,18],[746,16],[751,17.5],[755,16],[760,10],[764,9]],split,right,580,839)
const after=map([[764,9],[770,8.4],[775,10],[782,9],[791,12],[797,13],[802,11],[810,13],[816,7],[821,10],[826,7.8],[831,12],[836,10],[839,10]],split,right,580,839)
function waves(t){
 if(t<5148.56)return
 const fill=E(t,5271.64,5273.49)
 // The patch towards −∞ is added towards the end of his argument.
 contour(front.slice().reverse(),C,4.35,fill)
 const white=1-.35*win(t,5217.31,5267.63,3.13)
 contour(ending,C,4.60,E(t,5148.89,5154.59),white)
 contour(lower,G,5.16,E(t,5154.59,5155.97))
 const guess=win(t,5163.67,5182.94,1.39)
 const there=E(t,5166.76,5167.57)
 if(there>0){
   disk(right,y(10),11.2*there,K)
   ring(right,y(10),8.18,W,3.46,1,there)
   mark('Q',right+59,y(10),68,t,5167.25,5168.85,guess)
 }
 const markIt=win(t,5187.98,5195.51,1.41)+win(t,5208.83,5214.05,.91)+win(t,5235.03,5239.22,.87)+win(t,5251.21,5257.02,1.03)+win(t,5262.24,5265.24,.94)
 along(split,bottom+28,split,top+1,E(t,5180.14,5182.64),W,2.87,.75)
 column(t,split,5183.82,5.40,G,markIt,true)
 for(let j=0;j<4;j++){
   const st=5189.78+j*.447
   const q=win(t,st,5193.06,.42)
   if(q>0)along(split-69,y(19-j*2),split-16,y(19-j*2),q,Y,4.2,q,13)
 }
 const both=win(t,5196.39,5214.98,1.51)
 if(both>0){
    letters('21 hypotheses',1438,68,55,G,t,5200.64,5202.56,both)
    slant(1438,111,311,t,5205.97,5207.86,G,both)
 }
 if(t<5217.8)return
 // The lower and upper wall contacts accompany his sequence of "bonk"s.
 const a=E(t,5218.14,5219.93),b=E(t,5219.61,5222.20)
 const lowHit=win(t,5219.31,5223.09,.58),highHit=win(t,5222.07,5224.61,.66)
 if(lowHit>0)along(1290,bottom,1379,bottom,1,Y,6.3,lowHit)
 if(highHit>0)along(1442,top,1524,top,1,Y,6.3,highHit)
 contour(high1.slice(0,5),Y,4.91,a)
 contour(high1.slice(4),Y,4.91,b)
 contour(joinLow.slice(0,6),G,5.16,E(t,5219.89,5221.06))
 contour(joinLow.slice(5),G,5.16,E(t,5222.37,5225.15))
 contour(high2,Y,4.91,E(t,5224.17,5225.56))
 contour(after,W,5.79,E(t,5225.37,5227.33))
 const q=E(t,5227.23,5228.26)
 if(q>.001)disk(right,y(10),10.73,G,q)
 const ptr=E(t,5228.33,5229.68)
 along(right+117,y(10),right+24,y(10),ptr,G,4.83,1,17)
 const verbal=win(t,5247.96,5269.92,1.87)
 if(verbal>0){
   letters('coalesce',1457,67,60,G,t,5248.32,5250.49,verbal)
   slant(1457,112,214,t,5264.18,5265.55,G,verbal)
 }
 const focus=win(t,5249.11,5253.35,.75)+win(t,5257.37,5260.49,.73)+win(t,5263.34,5266.11,.74)+win(t,5274.56,5278.31,.93)
 if(focus>0)contour(after,G,6.03,1,focus)
 const test=win(t,5256.01,5257.88,.46)+win(t,5275.36,5278.91,.78)
 if(test>0)along(split,246,right,246,1,C,4.8,test,15)
 for(let j=0;j<2;j++){
    const pos=y(j?7:13)
    along(split-78,pos-19,split-15,pos,E(t,5272.11+.56*j,5272.57+.56*j),Y,4.03,1,14)
 }
}
function scene(t){
 if(t<5078.2)return
 army(t)
 if(t>5105)flips(t)
 if(t>5148.50)waves(t)
}
module.exports={data,scene,column,contour}
