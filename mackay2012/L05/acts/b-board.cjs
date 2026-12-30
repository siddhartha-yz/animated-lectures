// One travelling board. The chalk under a column records unsuccessful guesses
// at that particular position. It is not a frequency table for all of English.
const S=require('./ink.cjs'),A=require('./a-symbol.cjs')
const {c,E,mix,win,scope,C,G,W,Y,O,V,R,B,clamp,load,mark,layout,row,paint,letters,hand,along,slant,box,line,ink,disk,brace,slip}=S
const text='MINERS REFUSE TO WORK AFTER DEATH'
const yes=[637.21,656.65,678.57,691.88,694.48,696.11,697.96,708.31,709.55,736.84,745.80,748.35,750.03,752.11,754.41,756.68,758.97,774.18,777.45,781.21,783.53,787.93,821.08,832.64,839.07,842.67,844.74,849.00,858.56,863.86,866.60,868.10,869.98]
const no={
 0:['TASR',621.70,624.31,627.53,632.25],
 1:['EAOU',643.38,649.74,654.04,655.63],
 2:['STLG',661.74,665.91,670.86,675.86],
 3:['ID',682.01,688.47],
 7:['ST',702.95,706.71],
 9:['SVMCPQUGTI',711.27,713.91,716.56,720.48,724.07,725.67,727.43,730.14,731.67,733.94],
 10:['EI',740.48,742.72],
 17:['NPCD',760.98,763.34,766.73,768.36],
 22:['OIW F U T V'.replace(/ /g,''),792.34,795.92,798.44,806.42,808.19,811.26,816.11],
 23:[' TN',826.21,827.74,831.10],
 24:['P',837.07],
 28:['HOT',850.77,853.96,856.25],
 29:['IA',861.06,862.12]
}
// The chalk count appears over F as eight before MacKay catches the three
// extra strokes he wrote next to the long stack (G, T, I).
const countAt=[1175.35,1182.28,1185.73,1195.24,1196.35,1196.87,1197.51,1198.47,1200.75,1206.28,1216.60,1218.77,1219.18,1219.56,1219.97,1220.38,1220.98,1223.53,1224.83,1225.27,1225.69,1226.03,1229.91,1232.26,1233.57,1234.28,1234.83,1235.41,1236.21,1237.24,1238.22,1238.86,1239.37]
const countCue={0:1173.68,1:1180.54,2:1183.87,9:1202.36,17:1221.95,22:1227.42,23:1231.53}
async function init(){
 const data={c8:['8',Y],f11:['11',G],hQuestion:['?',C],hYes:['?',Y],hNo:['?',C]}
 for(let i=1;i<=11;i++)data['tally'+i]=[String(i),i===1?G:V]
 await S.init(data)
}
function space(t,x,y,size,a,b,col,opacity=1){
 const h=size*.28,w=size*.34
 ink('M'+(x-w)+' '+(y-h*.29)+' v'+h+' h'+(w*2)+' v'+(-h),col,Math.max(3.1,size*.057),clamp((t-a)/(b-a)),opacity)
}
function letter(t,ch,x,y,size,a,b,col,opacity=1){
 if(ch===' ')space(t,x,y,size,a,b,col,opacity)
 else letters(ch,x,y,size,col,t,a,b,opacity)
}
function opening(t){
 const k=E(t,552.46,555.41)
 scope(1-E(t,554.61,557.44),()=>A.bound(t,960,441-157*k,113-45*k,-1,1))
 const grow=E(t,561.22,565.64),stay=1-E(t,576.39,580.73)
 if(t>553.74&&t<580.74){
  scope(stay,()=>{
    hand('guessing game',960,555-260*grow,1.29,t,554.46,556.67,C)
    const v=E(t,565.79,570.77)
    const w=E(t,573.26,577.14)
    mark('hQuestion',960,550,111,t,561.38,562.13,1-w)
    for(const j of [-1,1,-2,2]){
      const a=565.83+Math.abs(j)*2.11
      mark('hQuestion',960+j*104,550,111,t,a,a+.67,(1-w)*v)
    }
  })
 }
 if(t>=575){
   const p=E(t,583.14,586.68)
   const alpha=1-E(t,587.66,590.21)
   const x=960-85*p,y=438+148*E(t,585.28,588.80)
   mark('hYes',x,y,123,t,577.91,579.09,alpha)
   const q=E(t,581.09,582.76)
   if(q>0)slant(x,y+80,93,t,581.19,582.94,Y,alpha)
   mark('hQuestion',x+170,y,123,t,584.02,585.92,alpha)
 }
 if(t>=586.39&&t<626.59){
   const q=E(t,590.46,593.78)
   const down=E(t,602.30,607.43)
   const alpha=1-E(t,620.80,626.58)
   const x=960-483*down,y=412+32*down
   const dy=132-32*down,d=113-38*down
   // The choice is always A–Z and the space, not the final full stop.
   const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ '
   for(let i=0;i<27;i++){
     const cx=x+(i%9-4)*d,cy=y+(Math.floor(i/9)-1)*dy
     const a=i===26?592.75:587.07+i*.164
     const h=i===26?.8:.57
     letter(t,alphabet[i],cx,cy,d*.79,a,a+h,i===26?Y:C,alpha)
   }
   const tip=win(t,596.45,602.79,.68)
   const m=E(t,598.62,599.22)
   disk(960,697,9.8*m,W,tip)
   if(t>597.5)letters('full stop',960,780,57,W,t,598.86,599.89,tip)
 }
}
function bounds(t){
 // Keep every recorded guess visible, even when the camera returns to count them.
 const p=E(t,618.75,624.43),v=E(t,639.65,649.25)
 const r=E(t,677.21,698.49),s=E(t,698.92,715.08)
 const z=E(t,738.82,774.41),f=E(t,778.98,801.02)
 const g=E(t,816.96,851.37),l=E(t,854.82,867.92)
 const done=E(t,872.83,878.87)
 const width=137-15*v-7*r-5*s-57.5*done
 const first=mix(1354-420*p-157*v-122*r-334*s-371*E(t,742.74,751.81)-852*E(t,756.19,773.80)-571*E(t,789.33,797.24)-673*E(t,842.03,850.75),105,done)
 const y=421-112*p-27*v-51*r-5*s-42*done
 const gap=103-13*r-15*s-17*done
 const size=Math.min(112,width*.93)
 return {first,width,y,gap,size}
}
function paintLetter(t,ch,x,y,size,s,b,col,opacity){
 if(x<74||x>1860||y<10||y>880)return
 const edge=E(x,74,108)*(1-E(x,1817,1860))
 letter(t,ch,x,y,size,s,b,col,opacity*edge)
}
function stack(t,j,x,y,gap,size,opt={}){
 const u=no[j],n=(u||[''])[0].length+1
 const count=opt.counts
 const at=countAt[j],first=countCue[j]??at-.17
 const end=at+.73
 const tally=win(t,first,j===9?1214.36:end,.28)
 const single=j===9?.8:Math.min(.66,(at-first)/n)
 const final=E(t,1239.80,1243.36)
 const z=opt.z||0
 const light=(k)=>count?win(t,first+(at-first)*k/n,end,.30):0
 if(u){
   const miss=Math.min(gap*.93,size*.89)
   for(let i=0;i<n-1;i++){
     // His extra G, T, I are written to the side. The original order is
     // retained by unfolding those three into the same column as he recounts.
     const a=u[i+1]
     const extra=j===9&&i>=7
     const side=extra?1-E(t,872.83,878.76):0
     const xx=x+side*opt.width*.29
     const yy=y+size*.72+gap*(i+.65-6.47*side)
     const compressed=j===9&&(i<4||extra)?(1-E(t,872.83,878.76))*E(t,728.19,729.86):0
     const X=xx-(j===9&&i<4?compressed*opt.width*.28:0)
     const highlight=opt.high?.(j,i)??0
     const hot=Math.max(highlight,light(i))
     const done=E(t,a,a+.54)
     const col=S.rgb(C,G,hot)
     paintLetter(t,u[0][i],X,yy,miss*(1+hot*.08-.26*compressed),a,a+.62,col,opt.miss??1)
     if(hot>0&&done>0&&X>90&&X<1828)slant(X,yy+miss*.44,miss*.67,t,-2,-1,G,hot*(opt.miss??1),3.4)
   }
 }
 const a=yes[j]
 const flash=win(t,a+.21,a+2.14,.52)
 const hot=Math.max(opt.high?.(j,-1)??0,light(n-1),count&&n===1?final:0)
 const col=S.rgb(Y,G,hot)
 const s=size*(1+flash*.043+hot*.074)
 paintLetter(t,text[j],x,y,s,a,a+(j===0?.94:.54),col,opt.yes??1)
 if(count&&t>=at){
   const Yp=y-size*.98
   const swap=E(t,1212.05,1212.57)
   const yy=Yp-(j===9&&swap>0?12*(1-swap)*swap:0)
   const sz=Math.max(39,size*.75)
   if(j===9){
     mark('c8',x,yy,sz,t,at,at+.67,1-swap)
     mark('f11',x,yy,sz,t,1212.47,1213.51)
   }else mark('tally'+n,x,yy,sz,t,at,at+Math.min(.53,j>10?.32:.53))
 }
}
function game(t,options={}){
 const {first,width,y,gap,size}=options.first!==undefined?options:bounds(t)
 const base=y+size*.585
 const lineGrows=E(t,609.31,610.16)
 const progress=3.05+1.02*E(t,655.73,657.22)+3.05*E(t,682.50,684.64)+5.71*E(t,702.37,703.52)+5.95*E(t,744.27,746.72)+3.38*E(t,776.39,780.23)+5.97*E(t,792.86,794.54)+5.18*E(t,848.64,850.67)
 const length=Math.min(33,progress,Math.max(0,(1845-first)/width+.41))
 const begin=first-.47*width
 along(Math.max(72,begin),base,begin+length*width,base,options.counts?1:lineGrows,W,3.7,options.rule??1)
 if(t<621.12){
   mark('hNo',first,base+125,104,t,610.33,611.52,1-E(t,614.07,615.32))
   mark('hYes',first,y,111,t,614.19,615.22,1-E(t,617.83,619.18))
 }
 const ext=options.extend??1
 for(let j=0;j<33;j++){
   const x=first+j*width
   stack(t,j,x,y,gap,size,{...options,width})
 }
 const xx=first+32.82*width,yy=y+size*.27
 if(t>=871&&xx<1866){
   disk(xx,yy,4.2*E(t,871.04,871.31),Y)
   S.ring(xx,yy,11.7,Y,2.8,1,E(t,871.30,872.02))
 }
}
module.exports={init,text,yes,no,countAt,opening,game,stack,space,bounds,letter}
