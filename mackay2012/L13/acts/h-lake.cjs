// The two separate drawings on p.105. Coordinates below are the actual
// perimeter, cliff, depth profile and boat on the 876 x 657 page.
// The marks inside the water illustrate his pointing/sampling thought
// experiment; they are not observations or a new numerical example.
const S=require('./ink.cjs')
const {W,G,C,R,Y,K,V,c,mix,clamp,scope,E,win,line,along,letters,mark,ring,disk,slant,slip,stroke,ink,grad,tip,curve,hand}=S
const data={lakeP:['P^*(\\mathbf{x})',R],twice:['\\times 2',Y]}
const shore=[[363,90],[260,86],[229,81],[237,77],[226,75],[240,67],[268,67],[267,62],[332,51],[357,51],[353,46],[359,45],[414,46],[472,45]]
const cliff=[[363,90],[374,149],[379,143],[383,149],[386,135],[393,137],[398,151],[412,146],[433,122],[438,111],[447,113],[451,91],[463,91],[469,73],[472,45]]
const floor=[[215,294],[227,309],[234,306],[246,309],[252,318],[265,311],[285.5,335],[297.5,329],[310,315],[321,325],[338,319],[353.5,332],
 [374.5,318],[395.5,331],[411.5,317],[418.7,318.5],[419.5,508],[433.9,514],[436,461.5],[440.6,455],[442,546.8],[460.1,554.3],
 [464.1,438.3],[469.2,432.8],[468.3,318.7],[480.9,313.2],[499.2,322.5],[519.4,313.7],[530.7,319.1],[547.5,314.1],
 [548.6,485.4],[551.2,486.6],[553.6,570.3],[564.3,372.1],[564.3,322.5],[574,312.6],[593.3,312.8],[611,304],[625.3,306.7],[651.6,312.8],[661,294]]
const ship=[[329,281],[335.8,281],[338.8,276],[338.8,269],[342.1,269],[342.1,275],[348,275],[348,281],[360.5,281],[354.1,293],[335.1,293]]
function poly(points,fill,pen,w=3.5,closed=true){
 c.beginPath()
 for(let [x,y] of points)c.lineTo(x,y)
 if(closed)c.closePath()
 if(fill){c.fillStyle=fill;c.fill()}
 if(pen)stroke(pen,w)
}
function upper(t){
 const intro=E(t,6193.63,6196.79)
 const part=E(t,6201.56,6204.08)
 const twin=E(t,6254.61,6256.78)
 const wide=E(t,6256.86,6258.31)
 const deep=E(t,6258.06,6259.96)
 const leave=E(t,6282.73,6285.26)
 if(!intro||leave>=1)return
 const x=1070-704*part-22*twin,y=215+143*part+64*twin
 const k=3.47-1.67*part-.89*twin
 const u=1+wide,v=1+deep
 const span=E(t,6195.29,6198.37)
 const z=E(t,6197.52,6199.58)
 // Unproject the two directions of the horizontal mesh on the
 // illustration. Changing u,v stretches only those two axes. The
 // measured vertical separation stays invariant in camera space.
 function project(X,Y,h=0,a=u,b=v){
   const i=X-360,j=Y-68
   const A=(13.4*i+31*j)/(43*13.4+6.6*31),B=(43*j-6.6*i)/(43*13.4+6.6*31)
   const angle=-.27*(1-span),U=A*a*Math.cos(angle)-B*b*Math.sin(angle),V0=A*a*Math.sin(angle)+B*b*Math.cos(angle)
   return [x+k*(43*U-31*V0),y+k*(6.6*U+13.4*V0+h)]
 }
 const Z=(x0,y0)=>project(x0,y0-100,100)
 scope(1-leave,()=>{
   for(let j=0;j<5;j++){
     const a=6193.64+j*.17,p=E(t,a,a+1.92)
     const begin=Z(343+43*j,150+4.54*j),end=Z(220+48*j,203+7.48*j)
     along(...begin,...end,p,'#88B0D7',2.94)
     const l=Z(343-30.8*j,150+13.2*j),r=Z(527-22.3*j,165+17.9*j)
     along(...l,...r,p,'#88B0D7',2.94)
   }
   const rim=shore.map(([q,r])=>project(q,r))
   const edge=cliff.map(([q,r])=>{
      const top=90-(q-363)*45/109
      return project(q,top,(r-top)*z)
   })
   if(span)scope(span,()=>{
      if(z){
        poly(edge,grad(...rim[0],...edge[6],'#138BB0','#064D81'),C,3.81)
        const a=project(419,90-56*45/109),b=project(419,90-56*45/109,72*z)
        along(...a,...b,1,Y,4.7)
      }
      poly(rim,'#14BFAF',C,3.36)
      if(wide>0){
         const m=shore.map(([q,r])=>project(q,r,0,1,1))
         scope(wide*.95,()=>{
            c.setLineDash([8,7]);poly(m,null,W,2.69)
         })
      }
   })
   const P=project(419,90-56*45/109,32)
   const labelX=mix(1660,370,part),labelY=mix(284,178,part)
   const hint=1-E(t,6247.49,6249.18)
   mark('lakeP',labelX,labelY,80-13*part,t,6199.51,6201.33,hint)
   if(hint){
     const a=E(t,6199.88,6201.59)
     const q=[[labelX-124+179*part,labelY+12+28*part],[labelX-220+370*part,labelY+159-52*part],[P[0]+175,P[1]-111],[P[0]+15,P[1]-8]]
     curve(q,R,3.79,hint,a)
     if(a>.47)tip(q,R,17,hint,a)
   }
   // White outline retains the old map. Arrows follow its two
   // independent directions, and are not vertical depth multipliers.
   if(wide>0){
      const A=project(281,36),B=project(454,53)
      const shift=win(t,6256.79,6270.16,1.02)
      along(A[0],A[1]-75,B[0],B[1]-75,wide,Y,4.31,shift,16)
      mark('twice',(A[0]+B[0])/2,(A[1]+B[1])/2-124,55,t,6257.23,6258.35,shift)
      const r=E(t,6258.28,6259.82)
      const H=project(285,15),J=project(209,52)
      along(H[0]-2,H[1]-75,J[0]-2,J[1]-75,r,Y,4.31,shift,16)
      mark('twice',130,199,55,t,6258.55,6259.71,shift)
   }
 })
}
function bottomAt(x){
 for(let j=0;j<floor.length-1;j++){
   const [a,b]=floor[j],[u,v]=floor[j+1]
   if(x>=a&&x<u)return mix(b,v,(x-a)/(u-a))
 }
 return 294
}
function boat(t,X,Y0,scale,where){
 const b=E(t,6203.88,6204.91)
 if(!b)return
 const sway=.021*Math.sin((t-6202)*3.12)
 const x=X(where),y=Y0-1.8+1.76*Math.sin((t-6202)*2.03)
 scope(b,()=>{
   S.local(x,y,scale,()=>{
      poly(ship.map(([u,v])=>[u-344.7,v-293]),W,W,1.1)
      poly([[-15.7,-12],[15.8,-12],[9,0],[-9.5,0]],'#FFBA4B',null)
      line(-15,-12,15,-12,'#633F2C',1.26)
      line(-4.65,-17,-1.04,-17,'#13A3BE',2.81)
   },sway)
 })
}
function marks(t,X,Y0,Z,later){
 const at=win(t,6206.58,6215.82,1.38),x=X(451)
 const H=q=>Y0+(q-294)*Z
 const xs=[
   [451,419,6218.53,6226.39,6228.78],
   [300,312,6230.19,6232.19,6233.71],
   [427,369,6232.05,6234.52,6235.87],
   [553.56,387,6235.23,6237.16,6239.79]
 ]
 function gauge(q,p,col,focus=1,w0=4.8){
   if(p<.001)return
   const u=X(q),low=H(bottomAt(q))
   const y=mix(Y0,low,p)
   const w=w0*focus
   line(u,Y0,u,y,col,w)
   for(let v of [Y0,y])line(u-10,v,u+10,v,col,w)
 }
 if(at>.001&&!later)scope(at,()=>{
   gauge(451,E(t,6206.77,6208.46),Y)
   const a=E(t,6207.13,6208.59)
   along(x-120,Y0+161,x-18,Y0+161,a,Y,4.51,1,16)
   mark('lakeP',x-239,Y0+160,64,t,6207.74,6209.40)
 })
 const speak=win(t,6244.29,6248.18,1.22)+win(t,6267.04,6270.09,.91)
 const focus=1-E(t,6274.54,6278.43)
 for(let [i,[q,v,a,b,e]] of xs.entries()){
    const u=X(q),z=H(v),p=E(t,a,a+.88)
    const once=win(t,a,a+2.39,.79)
    if(p>.001)scope(focus,()=>{
      const g=E(t,b,e)
      gauge(q,g,Y,1+.28*speak,later?3.7:4.15)
      const radius=later?7.09:9.56
      disk(u,z,radius*p+1,K);disk(u,z,radius*p*.70,W)
      if(once)ring(u,z,17.29+once*4.31,C,3.72,once)
      const second=win(t,6267.12+i*.4,6268.56+i*.4,.39)
      if(second>0){
        const y=H(bottomAt(q)),q0=E(t,6267.12+i*.4,6268+i*.4)
        line(u,Y0,u,mix(Y0,y,q0),W,4.27,second)
      }
    })
 }
}
function hull(t,x,y,sx,sz,showBoat,later=false){
 const X=u=>x+(u-438)*sx,H=v=>y+(v-294)*sz
 const phase=E(t,6204.01,6205.59)
 const pts=floor.map(([u,v])=>[X(u),mix(y,H(v),phase)])
 const u=E(t,6203.84,6204.91)
 if(!u)return
 scope(u,()=>{
    const fill=grad(x,y,x,H(570),'#11BCAF','#0B4C95')
    poly(pts,fill,'#60DCD2',3.82)
    line(...pts[0],...pts[pts.length-1],C,4.1)
    if(showBoat>.001)scope(showBoat,()=>{
       const s=345+106*E(t,6204.63,6206.97)-152*E(t,6213.79,6218.39)+152*E(t,6224.19,6226.72)-151*E(t,6230.18,6232.18)+127*E(t,6232.65,6234.43)+126.56*E(t,6235.42,6237.19)
       boat(t,X,y,2.75,s)
    })
    marks(t,X,y,sz,later)
 })
}
function lake(t){
 upper(t)
 if(t<6201.82)return
 const scale=E(t,6254.71,6256.67)
 const wide=E(t,6256.88,6258.49)
 const z=E(t,6282.62,6284.26)
 if(scale<.99999||z<1)scope(1-z,()=>{
    const shift=E(t,6254.71,6256.67)
    hull(t,1230,210-63*shift,2.51-1.255*shift,2.23-1.10*shift,1-shift,shift>.74)
 })
 if(scale>.7)scope(E(t,6256.12,6256.87),()=>{
    const a=E(t,6282.84,6286.24)
    hull(t,1230+201*a,526-211*a,(1.255+1.255*wide)*(1-.381*a),1.13+.18*a,0,true)
 })
 if(t<6248.09)return
 const ask=win(t,6248.22,6255.12,.97)
 const n=E(t,6278.18,6280.11)
 const slide=E(t,6283.58,6286.89)
 if(ask>.001){
   mark('aZ',321,172,96,t,6248.88,6250.36,ask)
   mark('Q',423,173,73,t,6250.77,6252.21,ask)
 }
 const x=mix(364,1431,slide)
 const y=766+19*slide
 if(n>.001){
    mark('aZ',x,y,94,t,6278.30,6279.93)
    slant(x,y+69,93,t,6280.24,6281.62,V,win(t,6280.15,6282.91,.78))
 }
}
function route(t){
 const who=E(t,6285.26,6288.18)
 if(!who)return
 const y=447
 const p=E(t,6295.81,6298.36)
 letters('known volume',345,y,65,G,t,6292.41,6295.78)
 for(let j=0;j<3;j++){
   const a=E(t,6285.68+.76*j,6286.73+.76*j),u=780+j*49
   if(a>0)disk(u,y,6.9*a,S.rgb(C,Y,clamp(3*p-j)))
 }
 along(580,y,727,y,E(t,6296.13,6297.19),Y,4.91,1,17)
 along(930,y,1049,y,E(t,6297.27,6298.89),Y,4.91,1,17)
 mark('lakeP',1431,199,82,t,6298.19,6300.15)
 const e=win(t,6301.96,6305.94,.79)
 if(e>0)slant(1431,851,112,t,6302.40,6303.63,V,e)
}
function scene(t){
 lake(t)
 if(t>6285.19)scope(1-E(t,6304.74,6306.14),()=>route(t))
}
module.exports={data,scene}
