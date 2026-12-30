// p.28. Not a simulated experiment: two independently observed traces.
// x from the lower projection. Successive video fields resolve the first
// three marks and the subsequent batches. The star clusters at +4 and −3.7
// can hide identical or adjacent x's, so the list denotes visible positions.
const batches=[
 [2056.68,[180.5]],
 [2056.76,[572.4]],
 [2056.84,[99]],
 [2056.96,[748,200,249,288,506.5,634]],
 [2057.04,[78,166,206,210,394,448.5,546,672,744]],
 [2057.16,[133,177,227,256,317,538,730,763,813]],
 [2057.24,[170,284,344,465,489.5,716,720,803]],
 [2057.36,[148.5,232,240.5,584.7,753,825]]
]
const toX=u=>(u-458.6)/(u<458.6?76.14:74.53)
const marks=batches.flatMap(([time,xs])=>xs.map(u=>({time,x:toX(u)})))
// Read the violet polyline at the sample ticks on the upper projection.
// Optical readback, never used as computed values or displayed numerically.
const estimates=[.27,1.31,1.316,1.316,1.31,1.237,1.222,1.248,.90,.887,.885,.893,.893,.891,.88,.901,.927,.923,.92,.918,.893,.843,.826,.824,.829,.832,.843,.847,.845,.825,.812,.814,.807,.786,.785,.783,.785,.799,.803,.818,.823,.831,.836,.837,.847,.833,.827,.839,.85,.85]
module.exports={marks,estimates,toX}
