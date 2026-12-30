'use strict'
// L03, actual changes in lecturer's board at 25 Hz. E1 is revealed on the first frame
// after the cutaway, not dated earlier by assuming a mouse speed. Extra B5=1040.72.
const ticks=[
 [866.28,'B5'],[965.92,'A1'],
 [1028.40,'A2'],[1028.72,'A3'],[1029,'A4'],[1029.20,'A5'],[1029.40,'A6'],[1029.56,'A7'],[1030.16,'A8'],
 [1030.20,'B8'],[1030.56,'B7'],[1030.60,'B6'],[1031.04,'C6'],[1031.20,'C5'],[1031.72,'C4'],
 [1040.72,'B5'],
 [1045.44,'B4'],[1045.84,'B3'],[1046.12,'B2'],[1046.32,'B1'],[1046.64,'C1'],[1047,'C2'],
 [1047.16,'C3'],[1048.40,'C7'],[1048.72,'C8'],[1049.12,'D8'],[1049.32,'D7'],[1049.68,'D6'],
 [1049.96,'D5'],[1050.32,'D4'],[1050.52,'D3'],[1050.92,'D2'],[1051.36,'D1'],
 [1134.80,'E1'],[1135.24,'E2'],[1136.04,'E3'],[1136.44,'E4'],[1137.08,'E5'],[1137.60,'E6'],
 [1138.32,'E7'],[1138.80,'E8'],[1140.12,'F8'],[1140.44,'F7'],[1141.08,'F6'],[1141.60,'F5'],[1142.12,'F4']
]
const seen=new Set()
let total=0
const events=ticks.map(([at,id],i)=>{
 const dup=seen.has(id),hit=id==='F4',den=dup?1:64-seen.size,num=dup||hit?1:den-1
 seen.add(id)
 const h=Math.log2(den/num)
 total+=h
 return {at,id,dup,hit,num,den,h,total,left:64-seen.size,i}
})
if(seen.size!==45||Math.abs(total-6)>1e-9||Math.abs(events[32].total-1)>1e-9)throw Error('submarine trace')
const last=t=>events.findLast(e=>e.at<=t)
module.exports={events,last}
