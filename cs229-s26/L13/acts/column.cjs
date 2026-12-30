// On the audio this is "row i" (later "column i"). Use ell for loss,
// not the homophone rho. No loss symbol appears at the start of the line.
const rep = require('./rep.cjs'),
  pairs = require('./pairs.cjs')
async function init() {
  await rep.init({
    rho: ['\\ell_i', rep.P, 0.07],
    colx: ['i', rep.Y],
    colb: ['\\hat x^{(i)}', rep.C],
    colT: ['\\top', rep.C],
    partialn: ['\\phi_\\theta(', rep.C],
    blankx: ['x', rep.C]
  })
  await pairs.init()
}
module.exports = { ...pairs, init }
