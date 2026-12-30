// Live Dasher demo, 59:47–1:01:57. Each entered prefix has its own set
// of child intervals. Camera moves are affine zooms about those intervals;
// backing out really returns to the same parent. Values below are layout
// weights for a legible schematic, not purported probabilities.
const S=require('./ink.cjs')
const {W,C,G,Y,V,R,O,B,K,c,E,mix,win,scope,box,along,slip,slant,letters,mark,hand,ink,clamp,arrow,line,label,local,textFont}=S
const sentence='Efficient generation of samples from ensembles.'
const units=[
 [3585.40,''],[3611.16,''],[3612.60,'E'],[3612.92,'E'],
 [3613.92,'Ei'],[3614.48,'Ei'],[3614.83,'E'],[3615.76,'El'],[3616.52,'Ele'],[3616.94,'El'],[3618.21,'El'],[3619.04,'E'],
 [3620.20,'Ei'],[3620.78,'Ei'],[3621.06,'E'],[3621.48,'Ei'],[3622.10,'Einste'],[3622.39,'Ei'],[3622.88,'E'],
 [3623.52,'Eg'],[3623.78,'Egypt'],[3624.11,'Eg'],[3624.38,'E'],
 [3624.56,'Ef'],[3625.57,'Ef'],[3625.66,'Efi'],[3625.84,'Ef'],
 [3625.96,3],[3626.84,4],[3627.19,5],[3627.96,6],[3628.20,8],[3628.40,9],
 [3629.14,10],[3630.44,11],[3631.00,12],[3631.44,14],[3631.59,15],[3632.52,17],[3632.70,20],
 [3633.11,21],[3633.72,22],[3633.84,23],[3634.34,24],[3635.16,25],[3636.76,26],[3638.96,27],[3639.91,30],
 [3640.23,'Efficient generation of sample,'],[3640.57,30],[3641.66,31],[3642.13,32],
 [3643.72,33],[3644.51,36],[3644.81,37],[3646.28,38],[3649.08,39],[3650.64,40],[3651.36,41],
 [3651.66,43],[3652.22,45],[3653.01,46],[3654.08,47],[3655.32,sentence+' ']
].map(([a,b])=>[a,typeof b==='number'?sentence.slice(0,b):b])
// The word processor's timing is read from the text pane at 25 Hz. Spaces
// have no ink in the source strip, so the intervening mouse travel places them.
const edits=[]
for(let j=1;j<units.length;j++){
   const [a,u]=units[j-1],[b,v]=units[j]
   if(!u.startsWith(v)&&!v.startsWith(u))throw Error(u+' → '+v)
   const count=Math.abs(u.length-v.length)
   const reverse=u.length>v.length
   if(!count){edits.push({a,b,s:u,child:'',reverse:false});continue}
   const step=(b-a)/count
   const source=reverse?u:v
   for(let i=0;i<count;i++){
      const k=reverse?u.length-i-1:u.length+i
      edits.push({a:a+i*step,b:a+(i+1)*step,s:source.slice(0,k),child:source[k],reverse})
   }
}
const weights={
 '':{alphabet:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',focus:'E',size:.11},
 E:{alphabet:'adefghilmnorstv',focus:'i',size:.24},
 Ei:{alphabet:'lnst',focus:'n',size:.72}, Ein:{alphabet:'ds',focus:'s',size:.77},
 Eins:{alphabet:'et',focus:'t',size:.86}, Einst:{alphabet:'ae',focus:'e',size:.78},
 El:{alphabet:'aeiou',focus:'e',size:.38},
 Eg:{alphabet:'egiy',focus:'y',size:.75}, Egy:{alphabet:'np',focus:'p',size:.76},
 Egyp:{alphabet:'st',focus:'t',size:.75}, Ef:{alphabet:'efiorsu',focus:'f',size:.51}
}
// Only local alphabet neighbourhoods are enlarged, leaving unlabelled cuts
// between them. The tray shows the current character and blackboard alphabet.
const details={
 3:['eiot','i',.62],4:['cdlnorst','c',.51],5:['eikt','i',.71],6:['aeou','e',.78],
 7:['nrst','n',.78],8:['ct','t',.85],9:['ls,. ',' ',.68],
 10:['abcefgilmnoprstw','g',.11],11:['aeioru','e',.34],12:['lmnrt','n',.62],13:['aeioru','e',.51],14:['lrst','r',.76],15:['alst','a',.62],
 16:['lnrst','t',.63],17:['ehio','i',.84],18:['aeou','o',.87],19:['lnrt','n',.84],20:['s,. ',' ',.68],
 21:['afimnorstw','o',.24],22:['fmnrtu','f',.64],23:['et,. ',' ',.74],
 24:['acegilmnorstuw','s',.18],25:['acehioptu','a',.19],26:['ilmnprt','m',.23],
 27:['bempls','p',.43],28:['aehilpt','l',.77],29:['aeiu','e',.72],
 30:['drsxy,. ','s',.28],31:['tu,. ',' ',.58],
 32:['acdfgimopst','f',.23],33:['aeioru','r',.29],34:['aeiou','o',.88],35:['glmns','m',.83],
 36:['eio,. ',' ',.79],37:['acegilmnorstw','e',.19],38:['acilmnqrstx','n',.27],39:['acdorst','s',.27],
 40:['aeiou','e',.68],41:['lmnrst','m',.66],42:['abep','b',.66],43:['eils','l',.74],
 44:['aeiu','e',.63],45:['drs,. ','s',.43],46:['t,. ','.',.32],47:[' ABCDEFGHIJKLMNOPQRSTUVWXYZ',' ',.47]
}
for(const [k,[alphabet,focus,size]] of Object.entries(details))weights[sentence.slice(0,+k)]={alphabet,focus,size}
weights[sentence+' ']={alphabet:'AGHIMPTWaeit',focus:'T',size:.19}
const cache=new Map()
function menu(s){
 if(cache.has(s))return cache.get(s)
 const h=weights[s]||{alphabet:'aehinorst ',focus:' ',size:.22}
 const keys=[...new Set([...h.alphabet,...edits.filter(f=>f.s===s&&f.child).map(f=>f.child)])]
 function cmp(a,b){
    const all='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz,. '
    return all.indexOf(a)-all.indexOf(b)
 }
 keys.sort(cmp)
 const rest=keys.filter(d=>d!==h.focus)
 const base=rest.map(d=>s==='E'&&'ifgl'.includes(d)?3:1)
 const sum=base.reduce((a,b)=>a+b,0)
 const list=[]
 const colors=[C,V,G,Y,B,R,O]
 let v=0
 for(let j=0;j<keys.length;j++){
    const key=keys[j],w=key===h.focus?h.size:(1-h.size)*base[rest.indexOf(key)]/sum
    const col=key===' '?W:colors[(s.length*2+j)%colors.length]
    list.push({key,start:v,h:w,col})
    v+=w
 }
 cache.set(s,list)
 return list
}
const left=221,right=1598,top=176,bottom=832,mid=(top+bottom)/2
const h0=591,dx=1.25,pin=right-dx*h0+85
const active=new Set([''])
for(let [,s] of units)for(let j=0;j<=s.length;j++)active.add(s.slice(0,j))
function yInside(a,b,y){return Math.max(a,Math.min(b,y))}
const masks=[]
const paint=new Map([[W,'#262F39'],[C,'#02526B'],[G,'#015741'],[V,'#482775'],[R,'#691C36'],[Y,'#63430C'],[B,'#103F73'],[O,'#763214']])
function cell(x,y,h,ch,col,pre,alpha=1){
 let low=Math.max(y,top),high=Math.min(y+h,bottom)
 let H=high-low
 if(H<2||alpha<=0)return
 const w=dx*h
 if(x<left-681){
   if(y>=top)line(left,y,right,y,col,2.6,.61*alpha)
   if(y+h<=bottom)line(left,y+h,right,y+h,col,2.6,.61*alpha)
   return
 }
 const xx=Math.max(x,left),e=E(h,9,37)
 const tint=E(x,left-680,left-115)
 box(xx,low,Math.max(0,right-xx),H,paint.get(col),tint*alpha)
 if(h<5)return
 const stroke=2.1+2.5*e
 line(xx,low,xx,high,col,stroke,alpha*E(x,left-18,left+27))
 line(xx,y,right,y,col,stroke*.50,alpha)
 line(xx,y+h,right,y+h,col,stroke*.50,alpha)
 let maxWidth=0
 if(active.has(pre+ch)){
   for(let branch of menu(pre+ch))maxWidth=Math.max(maxWidth,branch.h)
 }
 const size=Math.min(86,H*.57,(w*(1-maxWidth)-6)*.87)
 const u=E(size,16,29)*alpha*E(x,left-16,left+30)
 if(!u)return
 const x0=x+Math.max(size*.59,Math.min(size*1.12,w*(1-maxWidth)*.48))
 const yc=low+H*(.50-.19*E(h,187,339))
 if(ch&&u>.19)masks.push([x0-size*.41,yc-size*.49,size*.82,size*1.01])
 if(ch===' ') {
   const n=size*.65
   line(x0-n/2,yc+n/2,x0+n/2,yc+n/2,W,3,u)
   for(let k of [-1,1])line(x0+k*n*.5,yc+n/2,x0+k*n*.5,yc+n*.21,W,3,u)
 }else{
    label(ch,x0,yc,size,col,u)
 }
}
function children(s,y,h,levels=2){
 if(h<21||levels<0)return
 for(let item of menu(s)){
    const y0=y+h*item.start,hh=h*item.h
    if(y0+hh<top||y0>bottom||hh<1.2)continue
    const x0=right-hh*dx
    cell(x0,y0,hh,item.key,item.col,s)
    if(active.has(s+item.key)&&levels>0)children(s+item.key,y0,hh,levels-1)
 }
}
function board(t){
 masks.length=0
 const i=Math.max(0,edits.findIndex(v=>v.a<=t&&t<v.b))
 const term=t>=edits.at(-1).b
 const {a,b,s,child,reverse}=term?{a:t-1,b:t+1,s:sentence+' ',child:'',reverse:false}:edits[i]
 const z=child?menu(s).find(x=>x.key===child):{h:1,start:0}
 const r=clamp((t-a)/(b-a))
 const k=reverse?1-r:r
 // Use the reciprocal scale for a backward stroke. At a character
 // boundary both cameras agree in position and magnification.
 const u=.33*E(k,0,1)+.67*k
 const w=Math.exp(Math.log(z.h)*u)
 const a0=z.h===1?0:z.start*(1-w)/(1-z.h)
 const centre=a0+w*.5
 const h=h0/w
 const y=mid-h*centre
 scope(1,()=>{
   c.beginPath();c.rect(left,top,right-left+3,bottom-top);c.clip()
   let base=s,yy=y,hh=h
   // Recover visible parent and neighbouring strips in local coordinates.
   // This avoids accumulated roundoff after dozens of nested characters.
   for(let i=0;i<3&&base&&hh<9000;i++){
      const ch=base.at(-1)
      base=base.slice(0,-1)
      const z=menu(base).find(q=>q.key===ch)
      if(!z)throw Error('missing '+base+' → '+ch)
      hh/=z.h;yy-=hh*z.start
   }
   if(!base)cell(right-hh*dx,yy,hh,'',Y,'')
   children(base,yy,hh,6)
 })
 return {s,child,z,r,reverse,k,a,b,i,y,h}
}
function typing(t,{s,child,k,a,b}){
 const x=199,y=83,size=61
 c.font=textFont(size)
 const n=c.measureText(s).width
 const full=c.measureText(s+child).width
 const u=clamp((k-1)*Math.max(.069,b-a)/.156+1)*(child?1:0)
 const w=mix(n,full,u)
 const end=x+w
 const drift=E(t,3654.23,3657.31)
 const xx=x+drift*(960-end*.5-x*.5)
 if(w>0){
    if(s)label(s,xx,y,size,W,1,{align:'left'})
    if(child&&child!==' '&&u>0)letters(child,xx+n,y,size,W,u,0,1,1,{align:'left'})
    line(xx,144,xx+w,144,G,3.9,1-drift)
 }
 const caret=1-E(t,3654.23,3655.72)
 const v=E(t,3588.18,3589.05)
 along(xx+w+8,55,xx+w+8,119,v,C,4,caret)
}
function pointer(t,stat){
 const {s,child,z,r,reverse,y,h,a,b,i}=stat
 const prep=E(t,3586.27,3588.62)
 const xAt=q=>!q||!q.child?268:q.reverse?-273:417
 const yAt=q=>{
    if(!q||!q.child)return 0
    const u=menu(q.s).find(f=>f.key===q.child)
    return h0*(u.start+u.h*.5-.50)
 }
 const q={s,child,reverse}
 const previous=edits[i-1]||q,next=edits[i+1]||q
 const w=Math.min(.48,.17/(b-a))
 const incoming=1-E(r,0,w),outgoing=E(r,1-w,1)
 const x0=xAt(q)+(xAt(previous)-xAt(q))*.5*incoming+(xAt(next)-xAt(q))*.5*outgoing
 const y0=child?y+h*(z.start+z.h*.5):mid
 const yp=previous.reverse?yAt(previous):0, yn=next.reverse?0:yAt(next)
 let yy=mix(y0,mid+(yp+(q.reverse?0:yAt(q)))/2,incoming)
 yy=mix(yy,mid+(yn+(q.reverse?yAt(q):0))/2,outgoing)
 if(t<3611.16){
    const lift=E(t,3590.08,3592.72)-E(t,3593.17,3595.58)
    const flick=E(t,3595.55,3597.38)-E(t,3597.94,3600.13)
    yy=mid-122*lift+103*flick+28*E(t,3602.47,3605.47)
    yy=mix(yy,mid+yAt(next)*.5,E(t,3609.46,3611.16))
 }
 const ease=E(t,3653.91,3656.68)
 const X=pin+mix(x0,69,ease)
 const Yt=mix(yInside(top+28,bottom-28,yy),mid-19,ease)
 along(pin-48,mid,pin+48,mid,prep,W,2.7)
 along(pin,mid-35,pin,mid+35,prep,W,2.7)
 const show=E(t,3588.74,3591.51)
 scope(1,()=>{
   c.beginPath();c.rect(left,top,right-left,bottom-top)
   for(let rect of masks)c.rect(...rect)
   c.clip('evenodd')
   along(pin,mid,X,Yt,show,Y,4,1,18)
 })
}
function sample(t){
 const show=E(t,3586.41,3589.81)
 const mini=E(t,3656.28,3662.77)
 const leave=E(t,3702.72,3706.22)
 const size=1-.33*mini-.12*leave
 const x=960-405*mini
 const y=440+88*mini
 scope(show*(1-leave),()=>slip(x,y,size,()=>{
   const q=E(t,3587.47,3590.02)
   const stat=board(t)
   const started=E(t,3587.54,3590.57)
   if(t<3611.16&&q<1){
     box(left,top+q*(bottom-top),right-left+9,(1-q)*(bottom-top)+3,'#000000')
   }
   slip(960+(960-x)/size,440+(83-y)/size,1/size,()=>typing(t,stat),960,83)
   pointer(t,stat)
   const ink=win(t,3590.76,3602.58,.97)
   if(ink>0)scope(ink,()=>{
      hand('finger',475,382,1.19,t,3591.14,3593.36,Y)
      S.ink('M 589 453 Q 690 524 867 503',Y,4,E(t,3593.01,3594.74))
   })
   const v=win(t,3659.67,3669.03,.91)
   if(v>0){
     slip(960+(960-x)/size,440+(137-y)/size,1/size,()=>slant(967,137,1172,t,3667.13,3668.80,G,v),960,137)
   }
 },960,440))
}
function metrics(t){
 const q=1-E(t,3692.84,3696.66)
 scope(q,()=>{
   const hi=E(t,3668.88,3672.56)
   const x=1424
   const xx=1397
   const y=370-135*hi
   letters('real-valued signals',x,y,63,C,t,3659.44,3663.45)
   const a=E(t,3663.92,3666.23)
   const b=E(t,3665.09,3667.23)
   along(x,441,x,613,a,Y,4,1-hi,19)
   along(x+36,613,x+36,441,b,Y,4,1-hi,19)
   if(hi>0){
     const f=E(t,3682.33,3685.51)
     for(let j=0;j<2;j++){
        const yy=(j?688:482)-f*87
        const dx=1292
        const x0=1083
        const stamp=j?3685.23:3676.85
        const value=j?3689.81:3678.39
        const col=j?G:Y
        if(t<stamp)continue
        letters(j?'gaze alone':'one finger',x0+109,yy,57,W,t,stamp,j?3688.94:3678.32)
        mark(j?'e30':'e40',1437,yy,78,t,value,value+1.04)
        letters('words/min',1677,yy,51,col,t,value+.47,value+1.93)
        slant(1437,yy+66,132,t,value+1.91,value+2.59,col)
     }
   }
 })
}
function end(t){
 if(t<3702.46)return
 const show=1-E(t,3720.98,3724.16)
 scope(show,()=>{
   letters('Dasher',960+408*(1-E(t,3704.79,3707.20)),202,103,Y,t,3703.52,3706.36)
   letters('Text',519,434,88,C,t,3706.12,3707.14)
   letters('Bit string',1417,434,81,G,t,3706.14,3707.26,1-E(t,3707.59,3708.74))
   const turn=E(t,3707.01,3709.40)
   const d=Math.PI*turn
   const a=Math.cos(d)*206,b=Math.sin(d)*84
   along(960-a,434-b,960+a,434+b,E(t,3706.32,3707.14),W,4,1,19)
   letters('Gesture',1417,434,85,G,t,3708.58,3709.71)
   letters('free software',960,628,57,W,t,3713.34,3715.21)
   letters('www.inference.phy.cam.ac.uk/dasher/',960,735,49,C,t,3715.03,3718.25)
 })
}
async function init(){await S.load({e40:['40',Y],e30:['\\approx30',G]})}
function draw(t){
 if(t>=3586.34&&t<3706.28)sample(t)
 if(t>3658.66&&t<3696.71)metrics(t)
 end(t)
}
module.exports={init,draw}
