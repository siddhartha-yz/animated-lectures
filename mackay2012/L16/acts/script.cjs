const {c,textFont,geom,W,at,letters}=require('./ink.cjs')
// Compose ordinary text and chalk on one line without switching English faces.
function clause(t,x,y,s,tokens,alpha=1,align=.5){
 if(alpha<.001)return []
 c.save();c.font=textFont(s)
 const items=[];let w=0
 for(let z of tokens){
   const [txt,a,b,col=W,space=.265]=z,math=txt[0]==='@',k=txt.slice(1)
   const width=math?geom[k].w*s*1.17:c.measureText(txt).width
   if(w)w+=space*s
   items.push({txt,k,a,b,col,size:s,x:w+width/2,w:width,math})
   w+=width
 }
 c.restore()
 const left=x-align*w
 for(let q of items){
   q.x+=left;q.y=y
   if(q.math)at(q.k,q.x,y-.038*s,s*1.17,t,q.a,q.b,alpha)
   else letters(q.txt,q.x,y,s,q.col,t,q.a,q.b,alpha)
 }
 return items
}
module.exports={clause}
