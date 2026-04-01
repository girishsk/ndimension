/*
  Conductor — pfg scrollytelling (30 sections, 0–29)
  Animated sections:
    sc8  — trapezoid polygons appear one by one
    sc14 — Cₙ bars grow from zero
    sc16 — sphere interior drains (shell fraction 1−(1−ε)ⁿ)
    sc18 — diagonal rotates toward 90°
    sc19 — groups of near-perpendicular lines fade in
    sc22 — inner sphere grows (rₙ = √n − 1)
*/

var activateFunctions = []
var updateFunctions   = []

function w01(p, lo, hi) {
  return Math.max(0, Math.min(1, (p - lo) / (hi - lo)))
}

// ─────────────────────────────────────────────
// Static sections (just show/hide the scene)
// ─────────────────────────────────────────────
var staticScenes = ['sc0','sc1','sc2','sc3','sc4','sc5','sc6','sc7',
                    'sc9','sc10','sc11','sc12','sc13','sc15',
                    'sc17','sc20','sc21','sc23','sc24','sc25',
                    'sc26','sc27','sc28','sc29']

staticScenes.forEach(function (id) {
  var captured = id
  activateFunctions.push(function () { highlight_svg_groups([captured]) })
  updateFunctions.push(function () {})
})

// However, we need all 30 push calls in ORDER 0-29.
// Rebuild in order using an array.

// Clear and rebuild in index order
activateFunctions = []
updateFunctions   = []

// ── 0 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc0']) })
updateFunctions.push(function () {})

// ── 1 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc1']) })
updateFunctions.push(function () {})

// ── 2 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc2']) })
updateFunctions.push(function () {})

// ── 3 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc3']) })
updateFunctions.push(function () {})

// ── 4 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc4']) })
updateFunctions.push(function () {})

// ── 5 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc5']) })
updateFunctions.push(function () {})

// ── 6: ln(n!) bars — reset all to full height on activate ──────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc6'])
  for (var k = 1; k <= 10; k++) {
    d3.select('#ln-bar-' + k).style('opacity', 1)
  }
})
updateFunctions.push(function () {})

// ── 7 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc7']) })
updateFunctions.push(function () {})

// ── 8: Trapezoid rule — polygons appear one by one ──────────────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc8'])
  for (var i = 1; i <= 6; i++) {
    d3.select('#trap-' + i).style('opacity', 0)
  }
})
updateFunctions.push(function (p) {
  // Each trapezoid appears in sequence across progress 0→1
  for (var i = 1; i <= 6; i++) {
    var lo = (i - 1) / 6
    var hi = i / 6
    var op = w01(p, lo, hi) * 0.35   // semi-transparent fill
    d3.select('#trap-' + i).style('opacity', op)
  }
})

// ── 9 ──────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc9']) })
updateFunctions.push(function () {})

// ── 10 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc10']) })
updateFunctions.push(function () {})

// ── 11 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc11']) })
updateFunctions.push(function () {})

// ── 12 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc12']) })
updateFunctions.push(function () {})

// ── 13 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc13']) })
updateFunctions.push(function () {})

// ── 14: Cₙ bar chart — bars grow from zero ─────────────────────────────
var CN_HEIGHTS = [110, 173, 231, 272, 290, 285, 260, 224, 182, 140]
var CN_Y_BASE  = 368   // baseline y

activateFunctions.push(function () {
  highlight_svg_groups(['sc14'])
  for (var i = 1; i <= 10; i++) {
    d3.select('#cn-bar-' + i)
      .style('opacity', 0)
      .attr('height', 0)
      .attr('y', CN_Y_BASE)
  }
})
updateFunctions.push(function (p) {
  for (var i = 1; i <= 10; i++) {
    var lo   = (i - 1) / 12
    var hi   = i / 12
    var frac = w01(p, lo, hi)
    var h    = CN_HEIGHTS[i - 1] * frac
    d3.select('#cn-bar-' + i)
      .style('opacity', frac > 0 ? 1 : 0)
      .attr('height', h)
      .attr('y', CN_Y_BASE - h)
  }
})

// ── 15 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc15']) })
updateFunctions.push(function () {})

// ── 16: Sphere shell draining ──────────────────────────────────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc16'])
  d3.select('#sph-interior').style('opacity', 0.85)
  d3.select('#sph-surface').style('opacity', 0)
  d3.select('#sph-eps-line').style('opacity', 0)
  d3.select('#sph-eps-lbl').style('opacity', 0)
  d3.select('#sph-dim').text('2')
  d3.select('#sph-pct').text('75%')
  d3.select('#sph-label').text('n=2: 1\u2212(\u00BD)\u00B2 = 75%')
})
updateFunctions.push(function (p) {
  var n     = Math.round(2 + p * 18)       // n: 2 → 20
  var outer = 1 - Math.pow(0.5, n)         // fraction in outer half (ε=½)
  var pct   = (outer * 100).toFixed(outer > 0.999 ? 1 : 0)
  d3.select('#sph-interior').style('opacity', (1 - outer) * 0.85)
  d3.select('#sph-surface').style('opacity', outer)
  d3.select('#sph-eps-line').style('opacity', Math.min(1, p * 4))
  d3.select('#sph-eps-lbl').style('opacity', Math.min(1, p * 4))
  d3.select('#sph-dim').text(n)
  d3.select('#sph-pct').text(pct + '%')
  if (n <= 3) {
    d3.select('#sph-label').text('n=' + n + ': 1\u2212(\u00BD)\u207f = ' + pct + '%')
  } else if (n <= 8) {
    d3.select('#sph-label').text('n=' + n + ': outer half holds ' + pct + '% \u2014 draining fast')
  } else {
    d3.select('#sph-label').text('n=' + n + ': ' + pct + '% \u2014 interior essentially empty!')
  }
})

// ── 17 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc17']) })
updateFunctions.push(function () {})

// ── 18: Diagonal rotating toward 90° ──────────────────────────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc18'])
  _perp18(0)
})
updateFunctions.push(function (p) { _perp18(p) })

function _perp18(p) {
  var n   = Math.round(2 + p * 198)           // n: 2 → 200
  var rad = Math.acos(1 / Math.sqrt(n))
  var deg = Math.round(rad * 180 / Math.PI)
  // Update diagonal endpoint (origin: 198,415; length 300)
  var ox = 198, oy = 415, len = 300
  var ex = ox + len * Math.cos(rad)
  var ey = oy - len * Math.sin(rad)
  d3.select('#perp-diag').attr('x2', ex).attr('y2', ey)
  d3.select('#perp-dim').text(n)
  d3.select('#perp-angle').text(deg)
  // Arc from x-axis to diagonal
  var arcR  = 70
  var arcEx = ox + arcR * Math.cos(rad)
  var arcEy = oy - arcR * Math.sin(rad)
  var arcD  = 'M ' + (ox + arcR).toFixed(1) + ',' + oy +
              ' A ' + arcR + ',' + arcR + ' 0 0,1 ' +
              arcEx.toFixed(1) + ',' + arcEy.toFixed(1)
  d3.select('#perp-arc').attr('d', arcD)
  // Right-angle indicator when theta ≥ 87°
  var raOp = deg >= 87 ? w01((deg - 87) / 3, 0, 1) : 0
  d3.select('#perp-ra').style('opacity', raOp)
}

// ── 19: 2^n lines — groups fade in ────────────────────────────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc19'])
  d3.select('#perp2n-g1').style('opacity', 1)
  d3.select('#perp2n-g2').style('opacity', 0)
  d3.select('#perp2n-g3').style('opacity', 0)
})
updateFunctions.push(function (p) {
  d3.select('#perp2n-g1').style('opacity', 1)
  d3.select('#perp2n-g2').style('opacity', w01(p, 0.20, 0.45))
  d3.select('#perp2n-g3').style('opacity', w01(p, 0.55, 0.85))
})

// ── 20 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc20']) })
updateFunctions.push(function () {})

// ── 21 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc21']) })
updateFunctions.push(function () {})

// ── 22: Inner sphere growing rₙ = √n − 1 ─────────────────────────────
activateFunctions.push(function () {
  highlight_svg_groups(['sc22'])
  _cube22(0)
})
updateFunctions.push(function (p) { _cube22(p) })

function _cube22(p) {
  var n     = 1 + p * 12          // n: 1 → 13
  var rMath = Math.max(0, Math.sqrt(n) - 1)
  var scale = 150                 // 150px = 2 units (cube half-width)
  var rPx   = Math.max(2, rMath * scale / 2)
  var nR    = Math.round(n)
  d3.select('#cube-inner2').attr('r', rPx)
  d3.select('#cube-dim2').text(nR)
  d3.select('#cube-dim2b').text(nR)
  d3.select('#cube-rad2').text(rMath.toFixed(2))
  if (rMath > 1.0) {
    d3.select('#cube-inner2').attr('stroke', '#ff3333')
    d3.select('#cube-rad2').attr('fill', '#ff3333')
    d3.select('#cube-label2').text('sphere ESCAPES the cube walls!')
                              .attr('fill', '#ff3333')
  } else {
    d3.select('#cube-inner2').attr('stroke', '#ff9e4a')
    d3.select('#cube-rad2').attr('fill', '#ff9e4a')
    d3.select('#cube-label2').text('inner sphere radius  =  \u221Bn \u2212 1')
                              .attr('fill', '#7a8a9a')
  }
}

// ── 23 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc23']) })
updateFunctions.push(function () {})

// ── 24 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc24']) })
updateFunctions.push(function () {})

// ── 25 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc25']) })
updateFunctions.push(function () {})

// ── 26 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc26']) })
updateFunctions.push(function () {})

// ── 27 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc27']) })
updateFunctions.push(function () {})

// ── 28 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc28']) })
updateFunctions.push(function () {})

// ── 29 ─────────────────────────────────────────
activateFunctions.push(function () { highlight_svg_groups(['sc29']) })
updateFunctions.push(function () {})

// ─────────────────────────────────────────────
// Launch scroller
// ─────────────────────────────────────────────
scrollerDisplay(d3.select('#graphic'), 'step', activateFunctions, updateFunctions)
