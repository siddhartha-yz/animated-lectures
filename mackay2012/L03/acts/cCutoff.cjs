// MacKay L03, 30:43–34:20. Keep zero in the second column until it is erased.
'use strict'
const {c,W,K,C,Y,G,R,V,B,E,mix,scope,win,ink,line,load,mark,row,along,label,textFont}=require('./cInk.cjs')
const {say,local}=require('./a-pen.cjs')
const {parameters}=require('./cTickets.cjs')
async function init(){
 await load({
  ten:['10',G],twenty:['20',G],
  nine:['0.9',Y],ninety:['90',C],times:'\\times',lparen:'(',rparen:')',
  minus:'-',altOne:'1',sigma:['\\sigma',G],sigs:['2\\sigma',G],sqrt90:['\\sqrt{90}',C],
  low:['80',Y],range:'\\pm',left95:['95\\%',G],left25:['2.5\\%',C],left97:['97.5\\%',Y]
 })
}
function packet(t,x,i){
 const [a,b,j,k,m,n]=[
  [1858.91,1862.99,1863.37,1865.01,1865.03,1867.65],
  [1868.18,1874.37,1874.63,1877.34,1877.5,1879.81],
  [1901,1904.09,1904.19,1907.69,1907.82,1909.54]
 ][i]
 if(i==1){
  say('all',x-49,303,59,W,t,a,1869.63)
  say('the',x+38,303,59,W,t,1873.5,b)
 }else say('all the',x,303,59,W,t,a,b)
 const h=i===2?92:52
 mark(['i','a2','limit'][i],x-67,404,i===2?65:72,t,j,j+.41*(k-j))
 const q=x+h-47
 // The quotation marks distinguish the bit from the number of copies.
 say('“',q,400,59,W,t,i?j+.4*(k-j):1871.55,i?j+.49*(k-j):1871.76)
 if(!i)mark('z',q+40,404,70,t,1864.13,1865.01,1-E(t,1870.89,1871.49))
 mark('i',q+40,404,70,t,i?j+.51*(k-j):1871.72,i?j+.83*(k-j):1872.45)
 say('”',q+78,400,59,W,t,i?j+.86*(k-j):1872.44,i?k:1872.87)
 say('tickets',x,502,59,W,t,m,n)
}
function list(t){
 const off=E(t,1843.08,1847.32),exit=E(t,1969.16,1976.37)
 scope(1-exit,()=>{
   const x=960,y=mix(209,116,off)
   label('To have a',x-276,y,70,W)
   mark('pct',x+2,y,77)
   label('chance',x+251,y,70,W)
   line(x-371,y+76,x+371,y+76,Y,4)
   label('which tickets would you buy?',x,689,67,W,1-off)
   scope(1-E(t,1908.61,1911.27),()=>parameters(t,x,490+233*E(t,1845.94,1848.01),69,1))
   mark('allzero',275,404,70,t,1848.13,1851.19)
   packet(t,623,0)
   packet(t,1005,1)
   mark('dots',1287,404,66,t,1881.53,1883.88)
   const point=win(t,1884.94,1889.59,.72)
   mark('question',1589,404,81,t,1885.18,1886.37,point)
   packet(t,1589,2)
   const u=win(t,1894.93,1898.26,.51)
   along(98,551,1345,551,E(t,1895,1897.17),G,4,u,15)
   along(1431,462,1605,462,E(t,1916.81,1917.79),Y,4,win(t,1916.81,1926.4,.52))
   mark('question',1799,407,69,t,1926.36,1927.41)
   say('Binomial',449,802,56,G,t,1935.41,1937.51)
   row(t,1480,793,75,[['guess',1945.46,1947.18],['question',1947.94,1948.29]],.15)
   say('tickets',1722,795,48,W,t,1949.58,1951.36)
   along(1422,587,1482,453,E(t,1953.23,1954.84),Y,5,1,20)
   row(t,1450,649,67,[['approx',1957.32,1957.88],['close',1957.89,1959.21],['question',1959.25,1959.87]],.18)
 })
 // His definition is retained and carried to the calculation on the next board.
 const lift=E(t,1975.16,1978.57)
 const x=449+511*lift,y=640-526*lift
 mark('r',x-251,y,76,t,1911.67,1912.29)
 say('number of ones',x+41,y+1,61,W,t,1912.21,1914)
}
function stats(t){
 const transfer=E(t,2026.95,2031.62),retreat=E(t,2056.97,2060.92)
 scope(1-retreat,()=>{
   list(t)
   scope(1-E(transfer,0,.33),()=>{
    say('Variance',600,355,66,W,t,1998.97,2001.46,1,'right')
    row(t,665,355,72,[['eq',2001.52,2002.65],['N',2002.71,2003.08,1,.48],['f',2003.13,2003.49],
     ['lparen',2003.5,2003.84],['altOne',2003.86,2004.27],['minus',2004.31,2004.66],['f',2004.72,2005.41],['rparen',2005.49,2005.93]],.13,0)
    row(t,665,475,72,[['eq',2006.06,2006.54],['N1000',2006.57,2007.71,1,.48],
     ['times',2007.8,2008.13],['bias',2008.19,2009.24],['times',2009.31,2009.69],['nine',2009.79,2011.42]],.2,0)
    row(t,665,588,72,[['approx',2012.37,2013.65],['mean',2013.76,2015.13,1,.48]],.17,0)
    row(t,665,693,72,[['eq',2015.21,2015.72],['ninety',2015.73,2016.79,1,.48]],.17,0)
   })
   say('mean',600-164*transfer,233,66,W,t,1985.56,1987.79,1,'right')
   row(t,665-197*transfer,233,72,[['approx',1995.37,1996.09],['mean',1996.14,1997.37,1,.48-.28*transfer]],.15,0)
   // A temporary square root, written upon "take the square root".
   const yy=806-573*E(transfer,.28,1)
   const m=E(t,2023.63,2025.03),p=E(t,2019.23,2019.65)
   const x=mix(960-310*m,961,transfer)
   mark('sqrt90',x-127,yy,68,t,2017.48,2018.61,1-p)
   mark('sigma',x-127,yy,68,t,2019.65,2020.2)
   row(t,x+26,yy,68,[['approx',2018.71,2019.05],['ten',2019.07,2019.53]],.19)
   row(t,mix(1310,1479,transfer),yy,68,[['sigs',2024.07,2025.63],['approx',2025.88,2026.83],['twenty',2026.93,2028.39]],.21)
 })
}
module.exports={init,stats,list}
