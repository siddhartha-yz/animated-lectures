const S=require('./board.cjs')
const {c,E,smooth,scope,local,frame,mix,letters,label,W,C,G,V,Y,B,T,R,O,P,ink,rgb,hand,math,load,at,dot,row,layout,paint,rule,underline,under,ring,arrow,disk,line,win,box,slide,clamp,morph,wrap,arc,stroke}=S
// L14 pp. 13–16 and the actual timing of the chalkboard (not the lecture PDF order).
const {head}=require('./a-kl.cjs')
async function init(){
 await load({az:['Z',R],ahEnt:math`H_Q(X)`,ahGreen:[math`H_Q(X)`,G],aMinus:'-',aLog:math`\log_{e}`,aXX:['x',C],aQwhite:math`Q(x)`})
}
function setup(t){
 const q=E(t,555.94,561.32)
 scope(1-q,()=>{
  const {sum}=require('./a-kl.cjs')
  const a=sum(t,false,mix(248,671,E(t,541.61,544.78))-313*E(t,554.06,557.31),mix(208,451,E(t,541.61,544.78))-232*E(t,553.48,557.66),mix(76,86,E(t,541.61,544.78))-25*E(t,553.48,557.66),false)
  under(t,a.r[0],545.84,547.49,C,1,1-q)
  under(t,a.r[1],551.82,553.43,R,.7,1-q)
 })
}
function notOn(t){
 const up=E(t,587.98,593.27)
 const y=463-275*up,sz=91-12*up,x=538+99*up
 at('aSum',x,y,sz,t,557.13,559.66)
 at('akP',x+1.43*sz,y,sz,t,560.16,561.73)
 at('akL',x+2.77*sz,y,sz,t,562.02,563.83)
 const col=x+4.25*sz
 at('akP',col,y-.68*sz,sz,t,563.93,565.03)
 rule(t,col-sz*.54,y,col+sz*.54,y,565,565.58,W,4.5)
 at('akQ',col,y+.68*sz,sz,t,565.86,567.54)
 underline(t,x+1.43*sz,y+sz*.69,sz*.89,570.02,572.7,R,5.2,1-E(t,575.8,579.3))
 underline(t,x+3.51*sz,y+sz*1.39,sz*2.94,575.5,577.71,Y,4.5,1-E(t,579.63,582.88))
 hand('not on',1314,y,.931-.14*up,t,583.64,586.83,W)
}
function old(t){
 const res=E(t,616.64,621.94),Y0=557-411*res
 const x=587-220*res,s=83-12*res
 head(t,true,x,Y0,s,592.21,596.15)
 at('aEq',x+3.31*s,Y0,s,t,595.87,597.73)
 at('aSum',x+4.97*s,Y0,s,t,597.65,599.58)
 at('akQ',x+6.3*s,Y0,s,t,599.28,600.69)
 at('akL',x+7.69*s,Y0,s,t,600.63,602.43)
 const X=x+9.94*s
 at('akQ',X,Y0-.68*s,s,t,602.08,603.64)
 rule(t,X-s*1.23,Y0,X+s*1.23,Y0,605.56,606.44,W,4.5)
 at('aP',X,Y0+.73*s,s,t,608.18,610.91)
 underline(t,X,Y0+1.43*s,2.37*s,610.47,612.52,R,4.45,1-E(t,617.63,620.49))
}
function check(t,x,y,a,b){
 ink('M '+(x-26)+' '+y+' q 9 11 17 24 q 8 -30 40 -62',G,5.5,E(t,a,b))
}
function main(t){
 const g=E(t,666.53,669.13),lo=E(t,622.32,630.86)
 const X=mix(758,452,lo),y=486,s=79
 const heat=layout(X,y,s,[['aEq',620.38,622.38],['aSum',623.65,625.87,.41],['aQx',627.83,631.43,.15],['aEn',631.46,635.11,.11]],.19,.36)
 paint(t,heat)
 const x=heat[3].r
 const pv=row(t,1522,146,67,[['aP',635.85,637.64],['aEq',637.56,638.13,.22]],.22,1)
 const end=pv[1].r+155
 at('aE',end,91,69,t,638.14,640.53)
 rule(t,end-138,146,end+139,146,640.48,640.91,R,4)
 at('az',end,193,70,t,640.91,642.15)
 underline(t,end,244,73,642.07,644.26,Y,4.7,1-E(t,646.51,650.32))
 under(t,heat[3],645.11,647.38,R,.72,1-E(t,648.62,650.42))
 const e=row(t,x+55,y,s,[['aePlus',650.33,651.56],['aLog',651.55,654.75,.29],['az',654.36,655.82,.167],['aMinus',657.83,659.77,.47]],.18,0)
 const mean=(heat[1].l+x)/2,H=e[3].r+181
 at('ahEnt',H,y,s,t,662.67,666.65,1-g)
 at('ahGreen',H,y,s,t,-1,0,g)
 ink('M'+(H-152)+' '+(y+83)+'q25 12 50 0t50 0t50 0t50 0t50 0t50 0',G,4.2,E(t,667.88,670.27))
 const ln=(e[1].l+e[2].r)/2
 check(t,mean,y+173,689.35,691.73)
 under(t,heat[3],683.34,685.29,R,.71,1-E(t,687.98,690.41))
 underline(t,ln,y+87,e[2].r-e[1].l,691.72,693.43,Y,4.2,1-E(t,702.13,704.46))
 rule(t,ln-11,y+139,ln+13,y+164,703.33,703.64,W,3.4)
 rule(t,ln+11,y+139,ln-13,y+164,703.67,704.01,W,3.4)
 local(ln,727,.714,()=>{
  hand('doesn',-211,0,1,t,704.06,705.63,W,4.9)
  ink('M-74 -42q0 11 -5 17',W,4.1,E(t,705.52,705.86))
  hand('t matter',114,0,1,t,705.82,707.92,W,4.9)
 },-.067)
 check(t,H,y+164,729.09,730.63)
 return {mean,x,H}
}
function draw(t){
 if(t<561.34)setup(t)
 if(t>=556&&t<619.67)scope(1-E(t,613.15,616.52),()=>notOn(t))
 if(t>591)old(t)
 if(t>=617.92)main(t)
}
module.exports={init,draw,main,check}
