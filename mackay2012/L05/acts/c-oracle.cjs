// Three versions of a single prediction. For the unknown bias, MacKay
// says only “slightly bigger”: no invented posterior or bar height appears.
const S=require('./ink.cjs'),U=require('./c-counts.cjs'),B=require('./b-board.cjs'),D=require('./a-coin.cjs')
const {E,mix,scope,win,slant,along,mark,letters,writeBits,slip,local,W,C,Y,G,B:blue,R,V,O,disk,box,row,hand,brace,layout,paint,move,ink,line,c,ring}=S
async function init(){
 await D.init()
 await S.load({task1:['1',G],task2:['2',G],task3:['3',G],
   pa:['p_a',C],pb:['p_b',Y],cPF:['P',W],cBar:'\\Bigm\\vert',cPL:'\\Bigl(',cPR:'\\Bigr)',
   cNext:['X_t',G],cFirst:['X_1',C],cSecond:['X_2',C],cThird:['X_3',C],cTail:['X_{t-1}',C],cEl:['\\ldots',C],
   cHalf:['\\tfrac12',W],cPredA:['P(X_2{=}a\\mid X_1{=}a)',C],cPredB:['P(X_2{=}b\\mid X_1{=}a)',Y],cPercentA:['99\\%',C],cPercentB:['1\\%',Y],
   cHalfA:['50\\%',C],cHalfB:['50\\%',Y]})
}
function early(t){
 const to=E(t,1878.58,1882.82)
 const u=E(t,1870.22,1873.98)
 const answer=E(t,1908.56,1912.66)
 const turn=E(t,1929.08,1933.42)
 const tuck=E(t,1968.13,1969.96)
 const start=win(t,1870.49,1882.17,1.94)
 const disappear=1-E(t,1966.37,1968.97)
 const initial=[352,960,1568]
 const firstX=747-458*answer
 const secondX=1536-561*answer
 const thirdX=1490
 const thirdY=613
 if(t<1969){
   const x=mix(initial[0],firstX,to)
   const y=mix(440-235*u,167,to)
   mark('task1',x,y,94-16*to-8*answer,t,1867.71,1868.45,disappear)
   const x2=mix(initial[1],secondX,to)
   const y2=mix(440-235*u,369-202*answer,to)
   mark('task2',x2,y2,94-16*to-8*answer,t,1868.49,1869.15,disappear*(1-E(t,1877.62,1880.44)+E(t,1909.94,1912.27)))
 }
 const x3=mix(mix(initial[2],thirdX,to),772,tuck)
 const y3=mix(mix(440-235*u,thirdY,to),171,tuck)
 mark('task3',x3,y3,94-22*to,t,1869.18,1869.92,1-E(t,1877.89,1880.36)+E(t,1967.16,1968.29))
 if(start>0){
   scope(start,()=>{
      letters('context-dependent',960,375,71,C,t,1871.00,1873.88)
      letters('adaptive probabilistic models',960,492,68,W,t,1874.05,1876.91)
      row(t,960,664,78,[['L',1877.91,1878.52],['minus',1878.54,1878.85],['H',1879.01,1879.69]],.17)
   })
 }
}
function pair(t,q,j){
 const xL=950,y=403,dy=151
 const middle=q?mix(-74,0,E(t,1930.57,1934.71)):0
 const y0=y+dy*j
 const coinAlpha=E(t,q?1920.83:1886.32,q?1923.88:1888.97)
 const from=q?1935.05+j*.74:1888.49+j*.87
 mark(j?'coinB':'coinA',xL+middle,y0,90,t,from,from+.62)
 const a=q?(j?1937.74:1936.38):(j?1893.47:1891.61)
 mark(q?(j?'pb':'pa'):(j?'coinQ':'coinP'),xL+209,y0,76,t,a,a+(q?.94:1.48))
 if(q){
  mark('Q',xL+385,y0,74,t,a+.89,a+1.23,1-E(t,1941.03,1943.69))
 }
}
function faces(t){
 const twin=E(t,1908.56,1912.66)
 const second=E(t,1929.17,1932.92)
 const up=E(t,1941.64,1944.21)
 const out=E(t,1966.37,1968.97)
 const first=1-out
 scope(first,()=>{
    letters('Bent coin',m(1003,509,twin),167,76-10*twin,W,t,1882.02,1886.18)
    slip(m(886,451,twin),476-39*twin-57*up,1-.24*twin,()=>{
       const p=E(t,1885.98,1889.27)
       const turn=E(t,1889.87,1890.89)+E(t,1892.05,1893.01)
       D.coin(555,479,128,turn,p)
       pair(t,0,0);pair(t,0,1)
    },837,479)
    const k=win(t,1899.36,1910.53,1.6)
    if(k>0)scope(k,()=>{
       row(t,960,744,72,[['L',1899.96,1900.70],['eq',1900.74,1901.17],['coinR',1901.20,1901.68],['gt',1902.73,1903.33,.99,.58],['H',1903.42,1904.01,1,.55],['eq',1904.11,1904.46],['coinH',1904.55,1905.96]],.20)
    })
    if(t>1911.27){
     letters('Unknown',1209,167,65,C,t,1913.44,1916.70)
     letters('bent coin',1516,167,65,W,t,1916.70,1920.07)
     slip(1361,443-62*up,.78,()=>{
       const turn=E(t,1925.64,1927.14)+E(t,1932.58,1934.54)
       D.coin(555+328*(1-second),479,128,turn,E(t,1920.40,1923.80))
       pair(t,1,0);pair(t,1,1)
     },837,479)
    }
    const h=win(t,1942.67,1954.80,1.12)
    if(h){
      for(let j=0;j<33;j++){
        const x=117+j*52
        const a=1943.39+j*.25
        const q=E(t,a-.4,a+.01)
        U.guess(t,j,x,612,50,a,a+.39,Y,h)
        mark('hQuestion',x,612,45,t,1943.04+j*.07,1943.45+j*.07,h*(1-q))
      }
      slant(418,668,648,t,1948.87,1951.02,C,h)
    }
    const example=win(t,1958.04,1965.77,1.06)
    if(example>0){
     scope(example,()=>{
      for(let j=0;j<2;j++){
        const left=j?1133:339
        const a=j?1961.32:1959.31
        const y=630
        letters('lots of',left,y,58,W,t,a,a+.52)
        mark(j?'coinB':'coinA',left+135,y,74,t,a+.47,a+.79)
        letters('a few',left+333,y,58,W,t,a+.80,a+1.33)
        mark(j?'coinA':'coinB',left+454,y,74,t,a+1.24,a+1.68)
      }
      letters('or',931,629,64,V,t,1961.16,1961.83)
     })
    }
 })
}
const m=mix
const inputs=[
 ['cFirst',1980.06,1980.90],
 ['cSecond',1980.98,1981.78],
 ['cThird',1981.85,1982.93],
 ['cEl',1983.12,1984.28],
 ['cTail',1984.36,1985.68]
]
const base=[
 ['cPF',1977.33,1978.16],
 ['cPL',1978.24,1978.58,1,.04],
 ['cNext',1987.62,1989.21],
 ['cBar',1979.58,1980.08],...inputs,
 ['cPR',1985.90,1986.60]
]
function oracleRow(t,x,y,s,opt={}){
 const {twin=false,omit=0,useA=0,context=1,model=1,annotate=1}=opt
 // Removing the conditioning list draws the right parenthesis back to X_t.
 const plain=layout(x,y,s,['cPF',['cPL',0,1,1,.04],'cNext','cPR'],.14)
 const once=layout(x,y,s,['cPF',['cPL',0,1,1,.04],'cNext','cBar','coinA','cPR'],.14)
 const full=layout(x,y,s,base,.14)
 const elapsed=twin?t-18.44:t
 const timed=twin?full.map((q,i)=>({...q,a:1997.61+.17*i,b:1998.25+.17*i})):full
 const left=full[4].l,right=full[8].r
 for(let j=0;j<timed.length;j++){
    const q=timed[j]
    let p=q
    if(j<3||j===9)p=move(q,plain[j===9?3:j],E(omit,.36,1))
    else p={...q,u:q.u*(1-E(omit,.00,.36))*context}
    if(useA>0){
       if(j<=2||j===9)p=move(p,once[j===9?5:j],useA)
       if(j===2&&useA>.16)p={...p,u:1-E(useA,.16,.58)}
    }
    paint(t,[p])
 }
 if(useA>0){
    paint(t,[{...once[2],k:'cSecond',u:E(useA,.59,1)}])
    paint(t,[{...once[3],u:E(useA,.4,1)},{...once[4],u:E(useA,.7,1)}])
 }
 if(annotate>0){
   U.bracket(t,(left+right)/2,y+s*.89,right-left,2002.57,2004.44,C,annotate,27)
   letters('any context',(left+right)/2,y+s*1.63+47,s*.78,W,t,2005.26,2009.48,annotate)
 }
 return full
}
function models(t){
 const twin=E(t,1995.06,1997.74)
 const raise=E(t,2016.11,2020.26)
 const q=1-E(t,2069.76,2072.93)
 if(t<1969.96||q<=0)return
 const out=1-q
 const lift=E(t,1972.17,1976.89)
 scope(1,()=>{
   if(t>=1969.96)mark('task3',772,171,72,1,-1,0,1-raise)
   letters('oracle',1001,171,86,W,t,1971.64,1974.48,1-raise)
   const hold=win(t,1989.36,1994.53,.92)
   const pop=win(t,2009.77,2015.70,1.27)
   const omit=win(t,2023.83,2038.26,1.79)+E(t,2051.94,2054.93)
   const show=1-E(t,2017.39,2020.72)
   const example=E(t,2059.17,2061.18)
   const y=395-153*raise
   for(let side=0;side<2;side++){
     if(side&&t<1996.55)continue
     const x=side?1433-84*out:960-473*twin
     const size=98-40*twin+3*out
     const exit=1-E(t,2069.84,2071.45)
     let list
     scope(side?1:exit,()=>{
       oracleRow(t,x,y+217*out,size,{twin:!!side,omit:omit*(1-E(t,2071.02,2072.68)),useA:example*(1-E(t,2069.84,2071.07)),annotate:show+E(t,2071.52,2072.93)})
     })
     list=layout(x,y,size,base,.14)
     if(!side&&hold>0)slant(list[2].x,y+83,list[2].w+12,t,1989.33,1990.08,G,hold)
     const first=win(t,2019.58,2035.98,2.77)
     const unknown=win(t,2035.72,2054.84,1.36)
     const equal=win(t,2053.61,2062.19,1.36)
     const s=side
     const yy=519+57*E(t,2024.08,2028.01)
     if(first>0){
       scope(first,()=>{
         D.coin(x,yy-89,79,E(t,2026.94,2028.56),E(t,2019.67,2022.75))
         for(let j=0;j<2;j++){
           const xx=x-193+386*j
           const a=j?2027.51:2025.38
           mark(j?'coinB':'coinA',xx-78,yy+126,78,t,a,a+.39)
           mark(j?'cPercentB':'cPercentA',xx+63,yy+126,62,t,a+.36,a+1.49)
         }
       })
     }
     const current=win(t,2037.17,2054.43,1.23)
     if(current>0){
       scope(current,()=>{
         for(let j=0;j<2;j++){
          const xx=x+(j?1:-1)*158
          const a=j?2039.27:2038.94
          mark(j?'coinB':'coinA',xx,441,85,t,a,a+.47)
          const p=2040.27+.42*j
          const v=E(t,p,p+1.15)
          along(xx,509,xx,566,v,W,4,1,17)
          mark(j?'pb':'pa',xx,641,83,t,2042.55+j*.67,2043.28+j*.67)
         }
         mark('Q',x,641,78,t,2044.68,2045.34)
         slant(x,735,501,t,2046.39,2048.98,C,win(t,2046.09,2051.00,.71))
       })
     }
     if(equal>0){
       const mid=E(t,2054.42,2056.52)
       const end=1-E(t,2059.25,2060.24)
       scope(equal,()=>{
        const y=503
        for(let j=0;j<2;j++){
          const xx=x+(j?1:-1)*156
          const a=2054.55+j*.32
          mark(j?'coinB':'coinA',xx,y,84,t,a,a+.51)
          mark(j?'cHalfB':'cHalfA',xx,y+153,70,t,a+.55,a+1.18,end)
        }
       })
     }
     if(t>2062.05)scope(exit,()=>{
      const lift=E(t,2062.38,2064.79)
      row(t,x,587,47,[['cPredA',2062.45,2064.04],['gt',2064.29,2065.10],['cPredB',2064.88,2066.45]],.19)
      slant(x-203,647,301,t,2065.41,2066.23,C)
     })
   }
   if(t>2009.12&&pop>0)mark('Q',960,792,89,t,2011.02,2012.39,pop)
 })
}
function end(t){
 const p=E(t,2071.32,2073.60)
 scope(p,()=>{
   for(let j=0;j<2;j++){
      const y=j?623:274
      const x=450
      mark(j?'task2':'task1',131,y,72)
      D.coin(321,y,86,j)
      for(let k=0;k<2;k++){
        const yy=y-63+126*k
        mark(k?'coinB':'coinA',540,yy,76)
        mark(j?(k?'pb':'pa'):(k?'coinQ':'coinP'),709,yy,65)
      }
   }
   mark('task3',1047,291,72)
   letters('oracle',1343,291,78,W)
   if(t>=2072.93)oracleRow(2013,1349,459,61)
 })
}
function draw(t){
 if(t<1969.96)early(t)
 if(t>1881.96&&t<1968.98)faces(t)
 if(t>=1969.96&&t<2072.93)models(t)
 if(t>=2070.04)end(t)
}
module.exports={init,draw,end,oracleRow}
