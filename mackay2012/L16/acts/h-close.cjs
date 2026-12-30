// pp.81–84 and the final credit frame. All dates, names, book titles
// and addresses belong to the lecture. No new closing narration.
const {c,W,C,T,Y,G,V,R,B,scope,load,mark,E,win,mix,ramp,rgb,clamp,along,fly,
       curve,line,letters,ink,slant,M,stroke,brace,disk}=require('./ink.cjs')
const {clause}=require('./script.cjs')
const {cursive}=require('./h-board.cjs')
const {disc}=require('./a-disc.cjs')
async function init(){
 await load({hi97:['1997',Y],hi02:['2002',Y],hiSix:['6',G],hiTen:['10',V],hiOne:['1',G]})
}
function meetings(t){
 if(t<5696.1||t>5745.51)return
 const up=E(t,5697.76,5700.35)
 const rise=E(t,5702.27,5704.98)
 const side=E(t,5708.57,5711.73)
 const x=1612-652*up-526*side
 const end=1-E(t,5726.01,5729.51)
 const group=1-E(t,5740.62,5744.58)
 scope(end,()=>{
  mark('hi97',x,770-497*up-134*rise,106-14*rise,t,5696.3,5698.03)
  const full=1-E(t,5708.97,5710.37)
  letters('International Symposium',960,423-157*rise,79-17*rise,C,t,5699.39,5700.86,full)
  letters('on Information Theory',960,533-182*rise,79-17*rise,C,t,5700.67,5702.03,full)
  const xx=960-526*side,yy=563-49*rise-157*side
  clause(t,xx,yy,74-6*side,[['@hiOne',5703.69,5704.48],['paper',5704.36,5705.26,W]])
  letters('low-density parity-check codes',xx,yy+112,62-10*side,G,t,5705.12,5707.27)
  letters('MacKay and Neal',xx,yy+238,56-3*side,W,t,5707.11,5709.05)
  slant(xx,yy+157,677,t,5721.91,5723.03,G,win(t,5721.91,5726.61,.74))
 })
 scope(group,()=>{
  const right=1392
  mark('hi02',right,139,92,t,5709.67,5711.43)
  along(605,139,1224,139,E(t,5710.91,5712.74),Y,4.23,end,21)
  // Six sessions are already included in the ten. One set of strokes
  // and two overlapping braces make that inclusion directly visible.
  const x0=1060,dx=75,mid=x0+2.5*dx,q=win(t,5721.73,5726.97,.804)
  const x1=x0+4.5*dx
  for(let i=0;i<10;i++){
    const a=i<6?5711.58+i*.337:5716.91+(i-6)*.428
    const xx=x0+i*dx,u=i<6?q:0
    const d='M '+(xx+9)+' '+(439-u*14)+' q -8 62 -20 '+(99+u*28)
    ink(d,i<6?rgb(G,W,u*.38):V,11+u*2.6,E(t,a,a+.448))
  }
  scope(E(t,5713.56,5714.53),()=>brace(mid,395,6*dx-18,-39,G))
  clause(t,mid,284,53,[['@hiSix',5711.71,5712.17],['sessions',5712.04,5713.64,W],['on LDPC codes',5713.78,5716.45,G]])
  scope(E(t,5718.37,5719.71),()=>brace(x1,582,10*dx-17,48,V))
  clause(t,x1,701,52,[['@hiTen',5716.88,5717.66],['sessions',5717.55,5719.09,W]])
  letters('on sparse-graph codes',x1,793,57,V,t,5719.51,5721.71)
 })
}
function graph(t){
 if(t<5728.81)return
 const settle=E(t,5742.6,5749.14)
 const thanks=E(t,5757.38,5763.07)
 const pair=E(t,5765.72,5769.48)
 const credit=E(t,5781.49,5785.2)
 const x=446+514*settle-472*pair-76*credit
 const y=423+15*settle-160*thanks+150*credit
 const r=316+85*settle-180*thanks+75*credit
 const u=Math.min(10.73,.217+(t-5728.8)*.455)
 const turn=-.132+.226*settle+.18*thanks+.225*pair+.35*credit
 disc(u,x,y,r,turn)
 scope(1-E(t,5741.16,5743.61),()=>{
   cursive(t,'message passing',446,794,.825,5729.49,5732.37,G)
   slant(446,868,538,t,5737.91,5740.38,G,win(t,5737.76,5742.57,.91))
 })
}
const {wheel}=require('./h-wheel.cjs')
function books(t){
 if(t<=5760.72||t>5782.93)return
 const pair=E(t,5765.72,5769.48)
 const x=960-472*pair,y=584
 const end=1-E(t,5779.92,5782.47)
 scope(end,()=>{
   letters('Information Theory, Inference,',x,y,65-5*pair,C,t,5762.81,5765.42)
   letters('and Learning Algorithms',x,y+89,65-5*pair,W,t,5765.11,5766.89)
   wheel(t,1429,265,206)
   letters('Sustainable Energy',1429,y,65,G,t,5770.69,5772.03)
   letters('— without the hot air',1429,y+89,61,W,t,5771.86,5773.13)
   letters('www.inference.phy.cam.ac.uk/itila/',488,802,48,Y,t,5772.94,5775.08)
   letters('www.withouthotair.com',1429,802,49,Y,t,5773.51,5775.33)
 })
}
function credit(t){
 if(t<5781.61)return
 const x=1269
 const credit=E(t,5784.51,5786.41)
 letters('Emli-Mari Nel',x,224,69-5*credit,rgb(Y,W,credit),t,5782.51,5784.23)
 letters('Video Recording and Editing',x,94,66,C,t,5784.17,5786.24)
 for(const [j,txt] of ['Patrick Welche','Christian Steinruecken','Robert Fanner'].entries()){
   const a=5785.71+j*.606
   letters(txt,x,321+97*j,64,W,t,a,a+1.63)
 }
 letters('University of Cambridge',x,663,59,G,t,5787.08,5788.86)
 letters('Cavendish Laboratory',x,756,51,T,t,5787.47,5789.19)
 letters('Inference Group',x,833,50,T,t,5787.98,5789.6)
}
function draw(t){meetings(t);graph(t);books(t);credit(t)}
module.exports={init,draw}
