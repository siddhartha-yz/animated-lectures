// Single-line pen lettering. Letter skeletons shared with L01, new strokes for MacKay's actual chalk annotations.
const {c,E,scope}=require('./stage.cjs')
const {Path2D}=require('@napi-rs/canvas')
const letters={
 ' ':[25,''],
 m:[73,'M9 34 L4 75 C22 24 39 19 31 56 L28 75 C44 25 66 16 60 53 Q54 85 69 68'],
 t:[38,'M23 8C9 51 2 94 32 68 M2 36Q19 33 37 34'],
 h:[50,'M19 1Q10 32 4 75 C20 31 44 21 38 53 Q32 81 48 68'],
 i:[24,'M10 36 Q3 74 10 74 Q15 76 21 68 M13 14 L14 11'],
 n:[50,'M10 34 L4 75 C16 33 46 15 39 50 Q32 87 48 67'],
 g:[49,'M39 41C20 8 -6 72 11 74Q31 80 41 34 C39 72 24 123 3 106 Q-6 100 13 91L50 70'],
 o:[46,'M30 35C17 16 -10 75 16 75C41 75 46 21 25 37Q25 50 46 45'],
 d:[52,'M39 44 C22 13 -7 69 12 75 Q34 79 50 1 Q24 98 50 67'],
 e:[48,'M5 55 C20 55 41 45 35 36 C27 25 5 39 5 59 C5 80 27 79 44 63'],
 f:[40,'M39 12 C40 -9 18 4 14 31 L6 94 C1 120 25 94 15 70 M0 41 Q18 37 35 38'],
 a:[51,'M39 39 C25 12 -5 61 8 73 Q22 83 41 35 Q31 88 50 68'],
 l:[30,'M9 50 C39 11 21 -26 8 36 Q-2 93 27 67'],
 s:[43,'M36 41 C39 24 7 29 9 43 C11 55 39 53 32 67 Q22 83 3 69'],
 y:[47,'M9 32 Q-2 80 15 74 C27 71 36 46 41 33 C40 68 25 123 3 106 Q-5 97 16 88 L48 68'],
 r:[39,'M9 34 L4 75 C11 45 24 24 36 38'],
 u:[52,'M9 33 Q-2 87 19 72 Q33 64 41 33 Q31 85 50 68'],
 p:[50,'M11 36L1 102 M9 60 C27 13 56 32 38 61 Q26 78 11 73'],
 w:[68,'M7 36C4 80 16 95 32 42C26 102 62 70 57 35Q55 49 67 47'],
}
function hand(word,x,y,s,t,a,b,col,weight=5.55){
 if(t<=a)return
 const width=[...word].reduce((v,l)=>v+letters[l][0]+4,0)
 const u=Math.max(0,Math.min(1,(t-a)/(b-a)))
 c.save();c.translate(x-(width*.5-4)*s,y-45*s);c.scale(s,s);c.transform(1,0,-.06,1,0,0)
 c.lineWidth=weight;c.strokeStyle=col
 let done=width*u
 for(const l of word){
  if(done<=0)break
  const [dx,d]=letters[l]
  if(d){const p=new Path2D(d);c.stroke(done>=dx?p:p.trim(0,done/dx,false))}
  done-=dx+4;c.translate(dx+4,0)
 }
 c.restore()
}
function ink(d,col,w,p=1,a=1){
 if(p<=0||a<=0)return
 const path=new Path2D(d)
 scope(a,()=>{c.lineWidth=w;c.strokeStyle=col;c.stroke(p>=.999999?path:path.trim(0,p,false))})
}
function rgb(u,v,p){
 if(p<=0)return u;if(p>=1)return v
 return '#'+[1,3,5].map(i=>Math.round((1-p)*parseInt(u.slice(i,i+2),16)+p*parseInt(v.slice(i,i+2),16)).toString(16).padStart(2,'0')).join('')
}
module.exports={hand,ink,rgb}
