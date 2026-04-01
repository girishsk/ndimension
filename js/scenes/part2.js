/* Scenes 5–9: Planes/Spheres, ln(n!), Integration, Trapezoid, Stirling */
window._scenes = window._scenes || {}

window._scenes['sc5'] = `
  <text x="330" y="48" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Planes and Spheres in n-D</text>
  <!-- Left: circle (2D sphere) -->
  <circle cx="185" cy="240" r="115" fill="none" stroke="#4a9eff" stroke-width="2"/>
  <circle cx="185" cy="240" r="4" fill="#4a9eff"/>
  <line x1="185" y1="240" x2="266" y2="159" stroke="#4a9eff" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="230" y="192" fill="#4a9eff" font-size="12px" font-family="Georgia" font-style="italic">r</text>
  <text x="185" y="390" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Sphere: all points</text>
  <text x="185" y="410" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">at distance r</text>
  <!-- Right: plane line -->
  <line x1="395" y1="120" x2="570" y2="380" stroke="#ff9e4a" stroke-width="2"/>
  <text x="488" y="116" fill="#ff9e4a" font-size="12px" font-family="Georgia">a₁x₁ + a₂x₂ = c</text>
  <text x="482" y="415" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Plane: linear</text>
  <text x="482" y="433" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">combination of xᵢ</text>
  <text x="330" y="474" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Same definitions extend to any n dimensions</text>
`

/* sc6: ln(n!) bars — IDs for animation */
window._scenes['sc6'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">ln(n!) = Σ ln k</text>
  <text x="330" y="65" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">A product becomes a sum via logarithms</text>
  <line x1="78" y1="378" x2="590" y2="378" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="78" y1="378" x2="78"  y2="78"  stroke="#2a3a4a" stroke-width="1"/>
  <!-- bars: ln(k) heights scaled: max ln(10)=2.303 → 280px -->
  <!-- k=1: ln=0, k=2:0.693→84, k=3:1.099→133, k=4:1.386→168, k=5:1.609→195, k=6:1.792→217, k=7:1.946→236, k=8:2.079→252, k=9:2.197→266, k=10:2.303→279 -->
  <rect id="ln-bar-1"  x="88"  y="378" width="42" height="0"   fill="#1a3a6a" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-2"  x="138" y="294" width="42" height="84"  fill="#1a4a7a" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-3"  x="188" y="245" width="42" height="133" fill="#1a5a8a" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-4"  x="238" y="210" width="42" height="168" fill="#1a6a9a" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-5"  x="288" y="183" width="42" height="195" fill="#2a6aaa" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-6"  x="338" y="161" width="42" height="217" fill="#2a7abb" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-7"  x="388" y="142" width="42" height="236" fill="#2a8acc" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-8"  x="438" y="126" width="42" height="252" fill="#3a8add" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-9"  x="488" y="112" width="42" height="266" fill="#4a8add" stroke="#4a9eff" stroke-width="1"/>
  <rect id="ln-bar-10" x="538" y="99"  width="42" height="279" fill="#4a9aee" stroke="#4a9eff" stroke-width="1"/>
  <!-- x-axis labels -->
  <text x="109"  y="393" text-anchor="middle" fill="#334455" font-size="10px">1</text>
  <text x="159"  y="393" text-anchor="middle" fill="#334455" font-size="10px">2</text>
  <text x="209"  y="393" text-anchor="middle" fill="#334455" font-size="10px">3</text>
  <text x="259"  y="393" text-anchor="middle" fill="#334455" font-size="10px">4</text>
  <text x="309"  y="393" text-anchor="middle" fill="#334455" font-size="10px">5</text>
  <text x="359"  y="393" text-anchor="middle" fill="#334455" font-size="10px">6</text>
  <text x="409"  y="393" text-anchor="middle" fill="#334455" font-size="10px">7</text>
  <text x="459"  y="393" text-anchor="middle" fill="#334455" font-size="10px">8</text>
  <text x="509"  y="393" text-anchor="middle" fill="#334455" font-size="10px">9</text>
  <text x="559"  y="393" text-anchor="middle" fill="#334455" font-size="10px">10</text>
  <!-- y-axis -->
  <text x="73"  y="382" text-anchor="end" fill="#334455" font-size="10px">0</text>
  <text x="73"  y="258" text-anchor="end" fill="#334455" font-size="10px">1</text>
  <text x="73"  y="134" text-anchor="end" fill="#334455" font-size="10px">2</text>
  <text x="73"  y="82"  text-anchor="end" fill="#5a7a9a" font-size="10px">ln k</text>
  <text x="330" y="465" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">Sum of bar heights = ln(n!)</text>
`

window._scenes['sc7'] = `
  <text x="330" y="48" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Integration by Parts: ∫ ln x dx</text>
  <!-- Axes -->
  <line x1="95" y1="388" x2="575" y2="388" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="95" y1="388" x2="95"  y2="68"  stroke="#2a3a4a" stroke-width="1"/>
  <!-- ln(x) curve, x: 95→555 maps to x=1→8, y=388 is y=0, ln(8)=2.08 → y=68+(280-252)=116 -->
  <!-- Approximate: at x=1: y=388; x=2: y=304; x=3: y=254; x=4: y=220; x=5: y=196; x=6: y=177; x=7: y=162; x=8: y=148 -->
  <path d="M 95,388 C 130,388 155,360 185,315 C 215,270 245,240 275,220 C 305,200 355,178 405,162 C 455,146 505,136 555,126" fill="none" stroke="#4a9eff" stroke-width="2.5"/>
  <!-- Shaded area under curve -->
  <path d="M 95,388 C 130,388 155,360 185,315 C 215,270 245,240 275,220 C 305,200 355,178 405,162 C 455,146 505,136 555,126 L 555,388 Z" fill="#0d2a4a" opacity="0.5"/>
  <text x="430" y="150" fill="#4a9eff" font-size="13px" font-family="Georgia" font-style="italic">ln x</text>
  <text x="90"  y="393" text-anchor="end" fill="#334455" font-size="11px">1</text>
  <text x="558" y="402" fill="#334455" font-size="11px">n</text>
  <!-- Step-by-step derivation -->
  <text x="330" y="430" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Let U = ln x,  dV = dx</text>
  <text x="330" y="452" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">∫ ln x dx = x·ln x − x + C</text>
  <text x="330" y="475" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">From 1 to n:  =  n·ln n − n + 1</text>
`

/* sc8: trapezoid rule — IDs for animation */
window._scenes['sc8'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.II — Trapezoid Rule</text>
  <!-- Axes -->
  <line x1="85"  y1="388" x2="575" y2="388" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="85"  y1="388" x2="85"  y2="68"  stroke="#2a3a4a" stroke-width="1"/>
  <!-- Trapezoid segments (x-spacing=70px each, x=1..7 starts at x=85) -->
  <polygon id="trap-1" points="85,388 85,388 155,315 155,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <polygon id="trap-2" points="155,388 155,315 225,270 225,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <polygon id="trap-3" points="225,388 225,270 295,240 295,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <polygon id="trap-4" points="295,388 295,240 365,218 365,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <polygon id="trap-5" points="365,388 365,218 435,200 435,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <polygon id="trap-6" points="435,388 435,200 505,185 505,388" fill="#ff9e4a" stroke="#ff9e4a" stroke-width="1" opacity="0"/>
  <!-- ln(x) curve on top -->
  <path d="M 85,388 C 120,388 148,358 185,315 C 215,276 250,246 295,222 C 338,200 380,182 435,165 C 480,152 520,142 565,132" fill="none" stroke="#4a9eff" stroke-width="2.5"/>
  <text x="500" y="128" fill="#4a9eff" font-size="12px" font-family="Georgia" font-style="italic">f(x)</text>
  <text x="80"  y="393" text-anchor="end" fill="#334455" font-size="11px">1</text>
  <text x="568" y="402" fill="#334455" font-size="11px">n</text>
  <!-- Formula result -->
  <text x="330" y="432" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">Σ ln k  ≈  n·ln n − n + ½·ln n</text>
  <text x="330" y="458" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">Taking exp of both sides: n! ≈ C · nⁿ · e⁻ⁿ · n^(1/2)</text>
  <text x="330" y="480" text-anchor="middle" fill="#5a9ec8" font-size="11px" font-family="Georgia" font-style="italic">Scroll to see trapezoids appear</text>
`

window._scenes['sc9'] = `
  <text x="330" y="85" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Stirling's Formula</text>
  <rect x="90" y="140" width="480" height="88" rx="6" fill="#0d1a2a" stroke="#1a3a6a" stroke-width="1.5"/>
  <text x="330" y="196" text-anchor="middle" fill="#b8cce0" font-size="22px" font-family="Georgia">n!  ~  nⁿ · e⁻ⁿ · √(2πn)</text>
  <!-- Labels for each component -->
  <line x1="195" y1="228" x2="195" y2="260" stroke="#ff9e4a" stroke-width="1"/>
  <text x="195" y="278" text-anchor="middle" fill="#ff9e4a" font-size="12px" font-family="Georgia">nⁿ</text>
  <text x="195" y="298" text-anchor="middle" fill="#7a8a9a" font-size="11px">super-exponential</text>
  <text x="195" y="316" text-anchor="middle" fill="#7a8a9a" font-size="11px">growth term</text>
  <line x1="330" y1="228" x2="330" y2="260" stroke="#4aff9e" stroke-width="1"/>
  <text x="330" y="278" text-anchor="middle" fill="#4aff9e" font-size="12px" font-family="Georgia">e⁻ⁿ</text>
  <text x="330" y="298" text-anchor="middle" fill="#7a8a9a" font-size="11px">dampening</text>
  <text x="330" y="316" text-anchor="middle" fill="#7a8a9a" font-size="11px">factor</text>
  <line x1="468" y1="228" x2="468" y2="260" stroke="#c04aff" stroke-width="1"/>
  <text x="468" y="278" text-anchor="middle" fill="#c04aff" font-size="12px" font-family="Georgia">√(2πn)</text>
  <text x="468" y="298" text-anchor="middle" fill="#7a8a9a" font-size="11px">correction</text>
  <text x="468" y="316" text-anchor="middle" fill="#7a8a9a" font-size="11px">term</text>
  <rect x="90" y="345" width="480" height="38" rx="4" fill="#080f18" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="369" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">C = √(2π) ≈ 2.5066… from limiting trapezoid error</text>
  <text x="330" y="420" text-anchor="middle" fill="#5a9ec8" font-size="13px" font-family="Georgia" font-style="italic">One of the great formulas of mathematics</text>
  <text x="330" y="450" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Equivalently: ln(n!) ≈ n·ln n − n + ½·ln(2πn)</text>
`
