/* Scenes 15–19: Volume Collapse, Shell, Design Surface, Perpendicularity, 2^n Lines */
window._scenes = window._scenes || {}

window._scenes['sc15'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Cₙ·rⁿ → 0 as n → ∞  (for any r)</text>
  <!-- Axes -->
  <line x1="78"  y1="388" x2="580" y2="388" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="78"  y1="388" x2="78"  y2="68"  stroke="#2a3a4a" stroke-width="1"/>
  <!-- Curve r=1.5 (peaks around n=5-6 then falls) -->
  <path d="M 78,388 C 108,350 140,190 168,148 C 196,106 218,115 248,172 C 278,229 318,308 368,355 C 418,378 468,386 530,388" fill="none" stroke="#ff9e4a" stroke-width="1.8"/>
  <text x="172" y="136" fill="#ff9e4a" font-size="11px" font-family="Georgia">r = 1.5</text>
  <!-- Curve r=1.0 (peaks at n=5 then falls) -->
  <path d="M 78,388 C 110,368 140,265 168,228 C 196,191 218,200 248,240 C 278,280 318,338 368,368 C 418,382 468,387 530,388" fill="none" stroke="#4a9eff" stroke-width="1.8"/>
  <text x="172" y="216" fill="#4a9eff" font-size="11px" font-family="Georgia">r = 1.0</text>
  <!-- Curve r=0.5 (much lower, drops quickly) -->
  <path d="M 78,388 C 110,384 140,342 168,330 C 196,318 218,330 248,352 C 278,368 318,380 368,386 C 418,388 468,388 530,388" fill="none" stroke="#4aff9e" stroke-width="1.8"/>
  <text x="172" y="318" fill="#4aff9e" font-size="11px" font-family="Georgia">r = 0.5</text>
  <!-- x-axis ticks -->
  <text x="78"  y="403" text-anchor="middle" fill="#334455" font-size="10px">0</text>
  <text x="178" y="403" text-anchor="middle" fill="#334455" font-size="10px">5</text>
  <text x="278" y="403" text-anchor="middle" fill="#334455" font-size="10px">10</text>
  <text x="378" y="403" text-anchor="middle" fill="#334455" font-size="10px">15</text>
  <text x="478" y="403" text-anchor="middle" fill="#334455" font-size="10px">20</text>
  <text x="580" y="403" fill="#334455" font-size="10px">n</text>
  <text x="73"  y="68"  text-anchor="end" fill="#5a7a9a" font-size="10px">Vol</text>
  <text x="330" y="445" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">No matter how large r, volume → 0 as n → ∞</text>
  <text x="330" y="470" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">All the "room" migrates to thin shells near the surface</text>
`

/* sc16: animated sphere shell */
window._scenes['sc16'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Shell Fraction  =  1 − (1−ε)ⁿ</text>
  <!-- Outer sphere boundary -->
  <circle cx="330" cy="245" r="165" fill="#0d2a4a" stroke="#4a9eff" stroke-width="1.5"/>
  <!-- Interior fill (animated) -->
  <circle id="sph-interior" cx="330" cy="245" r="124" fill="#1a5a8a" stroke="none" opacity="0.85"/>
  <!-- Shell ring (animated) -->
  <circle id="sph-surface"  cx="330" cy="245" r="124" fill="none" stroke="#ff4a4a" stroke-width="82" opacity="0"/>
  <!-- Epsilon boundary line (animated) -->
  <line id="sph-eps-line" x1="330" y1="245" x2="454" y2="245" stroke="#ffd700" stroke-width="1.5" stroke-dasharray="5,3" opacity="0"/>
  <text id="sph-eps-lbl" x="395" y="238" fill="#ffd700" font-size="11px" font-family="Georgia" opacity="0">ε·R</text>
  <!-- Caption area -->
  <text x="330" y="428" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">ε = ½ (outer half of radius)</text>
  <text x="330" y="450" text-anchor="middle" fill="#8aaac8" font-size="13px" font-family="Georgia">n = <tspan id="sph-dim" fill="#b8cce0">2</tspan></text>
  <text x="330" y="472" text-anchor="middle" fill="#ff4a4a" font-size="14px" font-family="Georgia" font-weight="bold"><tspan id="sph-pct">75%</tspan><tspan fill="#8aaac8" font-size="12px"> in outer half</tspan></text>
  <text id="sph-label" x="330" y="494" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">n=2: 1−(½)² = 75%</text>
`

window._scenes['sc17'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Optimal Design Lives on the Surface</text>
  <!-- Feasible region -->
  <circle cx="330" cy="228" r="162" fill="#060c14" stroke="#1a3a6a" stroke-width="2"/>
  <!-- Empty interior label -->
  <text x="330" y="220" text-anchor="middle" fill="#131d28" font-size="14px" font-family="Georgia">interior</text>
  <text x="330" y="242" text-anchor="middle" fill="#131d28" font-size="14px" font-family="Georgia">essentially empty</text>
  <!-- Solutions on boundary (green dots) -->
  <circle cx="452" cy="152" r="5" fill="#4aff9e"/>
  <circle cx="489" cy="248" r="5" fill="#4aff9e"/>
  <circle cx="448" cy="332" r="5" fill="#4aff9e"/>
  <circle cx="330" cy="390" r="5" fill="#4aff9e"/>
  <circle cx="208" cy="348" r="5" fill="#4aff9e"/>
  <circle cx="172" cy="228" r="5" fill="#4aff9e"/>
  <circle cx="212" cy="128" r="5" fill="#4aff9e"/>
  <!-- Optimum (gold star) -->
  <circle cx="330" cy="66" r="7" fill="#ffd700"/>
  <text x="330" y="56" text-anchor="middle" fill="#ffd700" font-size="11px" font-family="Georgia">optimum</text>
  <text x="330" y="430" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Best design pushes one or more parameters to extremes</text>
  <text x="330" y="454" text-anchor="middle" fill="#b8cce0" font-size="12px" font-family="Georgia">"Calculus methods are usually inappropriate here"</text>
  <text x="330" y="480" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">You are always on the surface of the feasible region</text>
`

/* sc18: animated perpendicularity */
window._scenes['sc18'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Diagonal → Perpendicular: cos θ = 1/√n</text>
  <!-- x-axis -->
  <line x1="78"  y1="415" x2="378" y2="415" stroke="#4a9eff" stroke-width="2"/>
  <text x="386" y="420" fill="#4a9eff" font-size="13px" font-family="Georgia">x₁</text>
  <!-- y-axis -->
  <line x1="198" y1="468" x2="198" y2="58" stroke="#4aff9e" stroke-width="2"/>
  <text x="203" y="54" fill="#4aff9e" font-size="13px" font-family="Georgia">x₂</text>
  <!-- Rotating diagonal (updated by conductor.js) -->
  <line id="perp-diag" x1="198" y1="415" x2="410" y2="203" stroke="#ff9e4a" stroke-width="2.5"/>
  <!-- Arc showing angle -->
  <path id="perp-arc" d="M268,415 A70,70 0 0,1 247.5,365.5" fill="none" stroke="#ffd700" stroke-width="1.5"/>
  <!-- Right angle box (appears when theta near 90) -->
  <g id="perp-ra" style="opacity:0">
    <rect x="198" y="394" width="16" height="16" fill="none" stroke="#ffd700" stroke-width="1.5"/>
  </g>
  <!-- Labels (updated by JS) -->
  <text x="448" y="95"  text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">n = <tspan id="perp-dim" fill="#b8cce0">2</tspan></text>
  <text x="448" y="120" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">θ = <tspan id="perp-angle" fill="#ffd700">45</tspan>°</text>
  <text x="448" y="148" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">cos θ = 1/√n</text>
  <!-- Reference table inset -->
  <rect x="415" y="188" width="175" height="120" rx="4" fill="#0a0f18" stroke="#1a2a3a" stroke-width="1"/>
  <text x="503" y="210" text-anchor="middle" fill="#5a7a9a" font-size="11px" font-family="Georgia">n=2:&nbsp;&nbsp;45.0°</text>
  <text x="503" y="230" text-anchor="middle" fill="#5a7a9a" font-size="11px" font-family="Georgia">n=10:  71.6°</text>
  <text x="503" y="250" text-anchor="middle" fill="#5a7a9a" font-size="11px" font-family="Georgia">n=100: 84.3°</text>
  <text x="503" y="270" text-anchor="middle" fill="#5a7a9a" font-size="11px" font-family="Georgia">n=10k: 89.4°</text>
  <text x="503" y="298" text-anchor="middle" fill="#5a9ec8" font-size="11px" font-family="Georgia">n→∞:   90°</text>
`

window._scenes['sc19'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">2ⁿ Almost-Perpendicular Lines</text>
  <circle cx="330" cy="238" r="158" fill="none" stroke="#1a2a3a" stroke-width="1"/>
  <!-- Lines from center at various angles — shown in groups fading in -->
  <g id="perp2n-g1" opacity="1">
    <line x1="330" y1="238" x2="488" y2="238" stroke="#4a9eff" stroke-width="1.2" opacity="0.7"/>
    <line x1="330" y1="238" x2="172" y2="238" stroke="#4a9eff" stroke-width="1.2" opacity="0.7"/>
    <line x1="330" y1="238" x2="330" y2="80"  stroke="#4aff9e" stroke-width="1.2" opacity="0.7"/>
    <line x1="330" y1="238" x2="330" y2="396" stroke="#4aff9e" stroke-width="1.2" opacity="0.7"/>
  </g>
  <g id="perp2n-g2" opacity="0">
    <line x1="330" y1="238" x2="442" y2="126" stroke="#ff9e4a" stroke-width="1.1" opacity="0.6"/>
    <line x1="330" y1="238" x2="218" y2="350" stroke="#ff9e4a" stroke-width="1.1" opacity="0.6"/>
    <line x1="330" y1="238" x2="218" y2="126" stroke="#c04aff" stroke-width="1.1" opacity="0.6"/>
    <line x1="330" y1="238" x2="442" y2="350" stroke="#c04aff" stroke-width="1.1" opacity="0.6"/>
  </g>
  <g id="perp2n-g3" opacity="0">
    <line x1="330" y1="238" x2="465" y2="178" stroke="#ff4a9e" stroke-width="1" opacity="0.5"/>
    <line x1="330" y1="238" x2="195" y2="298" stroke="#ff4a9e" stroke-width="1" opacity="0.5"/>
    <line x1="330" y1="238" x2="390" y2="82"  stroke="#4af0ff" stroke-width="1" opacity="0.5"/>
    <line x1="330" y1="238" x2="270" y2="394" stroke="#4af0ff" stroke-width="1" opacity="0.5"/>
    <line x1="330" y1="238" x2="465" y2="298" stroke="#5aff8e" stroke-width="1" opacity="0.4"/>
    <line x1="330" y1="238" x2="195" y2="178" stroke="#5aff8e" stroke-width="1" opacity="0.4"/>
    <line x1="330" y1="238" x2="476" y2="330" stroke="#ffaa4a" stroke-width="1" opacity="0.4"/>
    <line x1="330" y1="238" x2="184" y2="146" stroke="#ffaa4a" stroke-width="1" opacity="0.4"/>
  </g>
  <circle cx="330" cy="238" r="5" fill="#dde8f8"/>
  <text x="330" y="428" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">n=10  →  2¹⁰ = 1024 diagonal lines</text>
  <text x="330" y="452" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">cos θ = Σ(±1)/n → 0  by weak law of large numbers</text>
  <text x="330" y="478" text-anchor="middle" fill="#5a9ec8" font-size="11px" font-family="Georgia" font-style="italic">n-D has vastly more "room" for independent directions</text>
`
