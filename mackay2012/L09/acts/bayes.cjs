// L09 pp.31–35. H is inserted as a separate chalk stroke in the next act.
// Keep each probability's opening bracket, main part, and final bracket intact.
const S=require('./ink.cjs')
const {W,C,Y,R,G,V,O,B,T,c,mix,E,win,scope,mark,local,slip,ink,letters,along,slant,line,row,layout,paint,under,disk}=S
const data={
 posterior:['P(\\mu,\\sigma\\mid\\{x_n\\}',C],likelihood:['P(\\{x_n\\}\\mid\\mu,\\sigma',G],
 prior:['P(\\mu,\\sigma',Y],evidence:['P(\\{x_n\\}',V],
 cond:[',H',R],cond2:['\\mid H',R],denint:'\\int',dm:['\\mathrm{d}\\mu',C],ds:['\\mathrm{d}\\sigma',Y],
}
for(let id of ['posterior','likelihood','prior','evidence'])data[id+'R']=[')',data[id][1]]
function term(t,key,a,b,u){
 const h=E(t,u-.53,u+.04)
 const k=key==='posterior'||key==='likelihood'?'cond':'cond2'
 return [[key,a,b-.35],[k,u,u+1.23,1,-(1-h)*layout(0,0,1,[k])[0].w],[key+'R',b-.36,b,1,.016]]
}
function draw(t){
 const shift=E(t,1437.29,1440.37)
 const size=83-11*E(t,1490.75,1492.38)
 const cy=404-146*shift
 const topY=cy-111,botY=cy+112
 const left=term(t,'posterior',1414.55,1421.18,1492.04)
 const like=term(t,'likelihood',1422.05,1427.89,1506.43)
 const prior=term(t,'prior',1428.18,1431.11,1508.33)
 const ev=term(t,'evidence',1433.06,1436.67,1512.51)
 const leftw=layout(0,0,size,left,0,0).at(-1).r
 const num=[...like,[...prior[0],1,.19],...prior.slice(1)]
 const w=layout(0,0,size,num,0,0).at(-1).r
 const x0=960-(leftw+1.88*size+w)*.5
 const x=x0+leftw+1.88*size+w*.5
 const ls=row(t,x0,cy,size,left,0,0)
 mark('eq',x0+leftw+size*.87,cy,size,t,1421.27,1421.96)
 const r=row(t,x,topY,size,num,0)
 along(x-w*.5-14,cy,x+w*.5+14,cy,E(t,1431.57,1432.73),W,4.2)
 const den=row(t,x,botY,size,ev,0)
 const den2=term(t,'evidence',1438.84,1441.75,1515.26)
 const low=term(t,'likelihood',1450.14,1456.29,1517.16)
 const low2=term(t,'prior',1456.83,1460.94,1519.02)
 const all=[...den2,['eq',1441.92,1442.59,1,.26],['denint',1442.69,1444.59,1,.23],
 ['dm',1444.77,1446.62,1,.18],['ds',1447.39,1448.96,1,.11],[...low[0],1,.23],...low.slice(1),[...low2[0],1,.17],...low2.slice(1)]
 const row2=row(t,960,699,72-9*E(t,1490.76,1492.48),all,0)
 const q=[[den[0].l-20,botY+44],[den[0].l-196,botY+136],[row2[0].x,460],[row2[0].x,616]]
 const p=E(t,1437.38,1438.93)
 S.curve(q,V,4.1,1,p)
 S.tip(q,V,18,E(p,.97,1),p)
 const focus=win(t,1449.07,1452.40)
 slant((r[0].l+r[2].r)*.5,topY+66,r[2].r-r[0].l,t,1449.22,1449.87,G,focus)
 slant((r[3].l+r[5].r)*.5,topY+66,r[5].r-r[3].l,t,1449.87,1450.54,Y,focus)
 return {ls,r,den,row2,x,w,topY,botY,cy,size}
}
module.exports={draw,data}
