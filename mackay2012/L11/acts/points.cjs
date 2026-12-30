// Digitised from lecture 12 source slides p.7 and lecture 11 p.17, K means clustering.
// Coordinates are read from marks (precision limited by raster size).
// The circles are independent observations, NOT recomputed centroids.
// The slides give no multiplicities for any coincident markers.
const groups=[
  [[1,1],[1,2],[1,3],[1.5,1.5],[1.5,2.5],[1.5,3.5],[1.95,1.5],[2,2],[2,3],[2.5,2.5],[2.5,3.5]],
  [[2,4],[2,5],[2.5,4.5],[2.5,5.5],[3,4],[3,5],[3,6],[3.5,3.5],[3.5,4.5],[3.5,5.5],[5,6]],
  [[5.5,6.5],[6.5,7],[7,6],[7,7.5],[7,8],[7.5,6.5],[7.5,8.5],[8,8]],
  [[6,4],[7,2],[7,4],[7.5,2.5],[8,3],[8,4],[8.5,3.5],[8.5,4.5],[8.5,5]]
]
const symbols=['cross','plus','square','diamond']
const centres=[[1.67,2.37],[3.04,4.86],[7,7.25],[7.65,3.51]]
module.exports={groups,centres,symbols}
