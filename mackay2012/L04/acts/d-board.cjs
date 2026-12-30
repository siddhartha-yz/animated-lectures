// Expected length, entropy, and the two code distributions keep their colours across boards.
const A=require('./a-pen.cjs'),S=require('./d-ink.cjs')
const {c,load,layout,mark,at,row,paint,move,E,mix,C,Y,G,V,W,T,B,R,scope,hand,ink,along,win}=S
const O=A.copper
async function init(){
 await load({
 len:['L(C,X)',G],lf:['L(C,',G],xG:['X',G],rG:[')',G],l:['L',G],
 sum:'\\displaystyle\\sum_i',eq:'=',def:'\\equiv',plus:'+',sub:'-',ge:'\\ge',le:'\\le',lt:'<',
 one:'1',zero:'0',ell:['\\ell_i',G],star:['\\ell_i^*',G],p:['p_i',Y],q:['q_i',C],
 P:['p',Y],Q:['q',C],h:['h_i',V],H:['H(X)',V],Z:['Z',O],log:'\\log_2',
 lp:['\\dfrac{1}{p_i}',Y],lq:['\\dfrac{1}{q_i}',C],pq:['\\dfrac{p_i}{q_i}',C],
 cost:['2^{-\\ell_i}',G],KLD:['D_{\\rm KL}(p\\,\\Vert\\,q)',C],
 kl0:['D_{\\rm KL}',C],klP:'(',klD:'\\Vert',klF:')',
 left:'\\Biggl[',right:'\\Biggr]',imp:'\\Longleftrightarrow',there:'\\exists',
 ssub:'\\sum',p0:['\\dfrac{p}{q}',C],X:['X',C]
 })
}
function length(t,x,y,s,start=false){
 const arr=start?[['lf',2551.67,2553.11],'xG',['rG',2553.14,2553.48],['eq',2558.02,2558.35,1,.29],['sum',2558.54,2560.31,1,.25],['p',2560.40,2561.26,1,.19],['ell',2561.50,2562.92,1,.11]]:['len','eq','sum','p',['ell',-1,0,1,.09]]
 if(!start)return row(t,x,y,s,arr,.20)
 const line=layout(x,y,s,arr,0)
 const v=E(t,2550.68,2552.14)
 const pos=line[1].x
 line[1].x=mix(x,pos,v)
 paint(t,line.filter((_,i)=>i!==1))
 at('X',line[1].x,y,s,t,2547.27,2548.05,1-v)
 at('xG',line[1].x,y,s,t,2547.27,2548.05,v)
 return line
}
function formal(t,x,y,s,starts,add=true){
 const a=add?['star','eq','log','lp','eq','h']:['star','eq','log','lp']
 return row(t,x,y,s,a.map((k,i)=>[k,...(starts?.[i]||[-1,0])]),.22)
}
function qdef(t,x,y,s,writing=true){
 const g=writing?E(t,2677.69,2679.54):1, m=writing?t:3000
 const p=layout(x,y,s,['q','def','cost'],.24)
 paint(m,[{...p[0],a:2662.44,b:2663.39},{...p[1],a:2663.57,b:2664.37}])
 const X=p[2].x
 mark('cost',X,y-s*(.055+.72*g),s*(1-.145*g),m,2665.12,2667.45)
 along(p[2].l,y,p[2].r,y,E(m,2679.16,2679.78),W,.047*s)
 mark('Z',X,y+s*.59,.855*s,m,2680.09,2680.94)
 return p
}
function zdef(t,x,y,s){
 return row(t,x,y,s,[['Z',2684.30,2684.98],['eq',2685.11,2685.68],['sum',2685.74,2687.04],['cost',2687.13,2689.32]],.17)
}
function slip(x,y,s,fn){
 c.save();c.translate(x,y);c.scale(s,s);c.translate(-960,-442);fn();c.restore()
}
function under(t,p,a,b,col,height=.66,w=4){
 const u=win(t,a,b,Math.min(.46,(b-a)*.33))
 if(u<=0)return
 const y=p.y+height*p.size,h=p.w/2+.08*p.size
 along(p.x-h,y,p.x+h,y,E(t,a,a+.38),col,w,u)
}
module.exports={...A,...S,init,O,slip,formal,length,qdef,zdef,under}
