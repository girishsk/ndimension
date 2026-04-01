/* Scenes 20–24: Law of Cosines, Four-Circle Setup, rn grows, Escape, L1 */
window._scenes = window._scenes || {}

window._scenes['sc20'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.III — Law of Cosines → Dot Product</text>
  <!-- Triangle: O=(400,125), y=(155,390), x=(545,390) -->
  <polygon points="155,390 400,125 545,390" fill="none" stroke="#4a9eff" stroke-width="1.8"/>
  <!-- Labels for points -->
  <text x="143" y="394" text-anchor="end" fill="#4aff9e"  font-size="17px" font-family="Georgia" font-style="italic">y</text>
  <text x="553" y="394" text-anchor="start" fill="#ff9e4a" font-size="17px" font-family="Georgia" font-style="italic">x</text>
  <text x="400" y="113" text-anchor="middle" fill="#dde8f8" font-size="17px" font-family="Georgia" font-style="italic">O</text>
  <!-- Side labels -->
  <text x="258" y="252" fill="#4aff9e"  font-size="14px" font-family="Georgia" font-style="italic">Y</text>
  <text x="484" y="252" fill="#ff9e4a"  font-size="14px" font-family="Georgia" font-style="italic">X</text>
  <text x="348" y="402" fill="#b8cce0"  font-size="14px" font-family="Georgia" font-style="italic">C</text>
  <!-- Angle arc at y-vertex -->
  <path d="M 185,390 A 30,30 0 0,1 170,360" fill="none" stroke="#ffd700" stroke-width="1.5"/>
  <text x="192" y="370" fill="#ffd700" font-size="12px" font-family="Georgia">θ</text>
  <!-- Derivation steps -->
  <text x="330" y="438" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">C² = X² + Y² − 2XY cos θ  (law of cosines)</text>
  <text x="330" y="460" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">C² = Σ(xₖ−yₖ)² = X²+Y²−2Σxₖyₖ</text>
  <text x="330" y="485" text-anchor="middle" fill="#4aff9e" font-size="14px" font-family="Georgia">∴  cos θ = Σ xₖyₖ / (X·Y)  ← dot product</text>
`

window._scenes['sc21'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.IV — Four Circle Paradox (2D)</text>
  <!-- Outer square: −2 to +2 mapped to 145..515 (half=185px) -->
  <rect x="145" y="62" width="370" height="370" fill="none" stroke="#5a7a9a" stroke-width="2"/>
  <text x="143" y="58"  text-anchor="end"   fill="#5a7a9a" font-size="11px">(−2,2)</text>
  <text x="518" y="58"  text-anchor="start" fill="#5a7a9a" font-size="11px">(2,2)</text>
  <text x="143" y="445" text-anchor="end"   fill="#5a7a9a" font-size="11px">(−2,−2)</text>
  <text x="518" y="445" text-anchor="start" fill="#5a7a9a" font-size="11px">(2,−2)</text>
  <!-- 4 corner circles: radius=1 → 92.5px; centers at (±1,±1) → (238,155),(422,155),(238,340),(422,340) -->
  <circle cx="238" cy="155" r="92" fill="none" stroke="#4a9eff" stroke-width="1.5"/>
  <circle cx="422" cy="155" r="92" fill="none" stroke="#4a9eff" stroke-width="1.5"/>
  <circle cx="238" cy="340" r="92" fill="none" stroke="#4a9eff" stroke-width="1.5"/>
  <circle cx="422" cy="340" r="92" fill="none" stroke="#4a9eff" stroke-width="1.5"/>
  <!-- Inner circle: r2=sqrt(2)-1=0.414 → 0.414*92.5=38.3px -->
  <circle cx="330" cy="248" r="38" fill="none" stroke="#ff9e4a" stroke-width="2.2"/>
  <!-- Center point and diagonal to corner -->
  <circle cx="330" cy="248" r="3.5" fill="#dde8f8"/>
  <line x1="330" y1="248" x2="238" y2="155" stroke="#ffd700" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="278" y="194" fill="#ffd700" font-size="11px">√2</text>
  <text x="330" y="248" dx="8" dy="-5" fill="#b8cce0" font-size="10px">(1,1)</text>
  <!-- Formula -->
  <text x="330" y="460" text-anchor="middle" fill="#b8cce0" font-size="14px" font-family="Georgia">r₂ = √2 − 1 ≈ 0.414</text>
  <text x="330" y="483" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">Center is √2 from each corner, minus the unit radius</text>
`

/* sc22: animated inner sphere growing */
window._scenes['sc22'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">rₙ = √n − 1  (inner sphere grows)</text>
  <!-- Outer square = cube walls at ±2 → half=150px -->
  <rect x="180" y="100" width="300" height="300" fill="none" stroke="#5a7a9a" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text x="330" y="94" text-anchor="middle" fill="#334455" font-size="11px">cube walls at ±2</text>
  <!-- Corner circles (schematic) — small circles at corners -->
  <circle cx="180" cy="100" r="28" fill="none" stroke="#2a4a7a" stroke-width="1" opacity="0.5"/>
  <circle cx="480" cy="100" r="28" fill="none" stroke="#2a4a7a" stroke-width="1" opacity="0.5"/>
  <circle cx="180" cy="400" r="28" fill="none" stroke="#2a4a7a" stroke-width="1" opacity="0.5"/>
  <circle cx="480" cy="400" r="28" fill="none" stroke="#2a4a7a" stroke-width="1" opacity="0.5"/>
  <text x="330" y="86" text-anchor="middle" fill="#2a4a6a" font-size="10px">corner spheres (radius 1)</text>
  <!-- Animated inner sphere -->
  <circle id="cube-inner2" cx="330" cy="250" r="2" fill="none" stroke="#ff9e4a" stroke-width="2.2"/>
  <circle cx="330" cy="250" r="4" fill="#dde8f8"/>
  <!-- Labels -->
  <text x="330" y="428" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">n = <tspan id="cube-dim2" fill="#b8cce0">1</tspan></text>
  <text x="330" y="452" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">rₙ = √<tspan id="cube-dim2b">1</tspan> − 1 = <tspan id="cube-rad2" fill="#ff9e4a">0.00</tspan></text>
  <text id="cube-label2" x="330" y="476" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">inner sphere radius</text>
  <!-- Reference table -->
  <text x="560" y="170" text-anchor="middle" fill="#334455" font-size="10px">n=2: 0.41</text>
  <text x="560" y="190" text-anchor="middle" fill="#334455" font-size="10px">n=3: 0.73</text>
  <text x="560" y="210" text-anchor="middle" fill="#334455" font-size="10px">n=4: 1.00</text>
  <text x="560" y="230" text-anchor="middle" fill="#334455" font-size="10px">n=9: 2.00</text>
  <text x="560" y="258" text-anchor="middle" fill="#ff3333" font-size="10px">n=10: 2.16!</text>
`

window._scenes['sc23'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">r₁₀ = √10 − 1 ≈ 2.162:  Sphere Escapes!</text>
  <!-- Outer square -->
  <rect x="178" y="98" width="304" height="304" fill="none" stroke="#5a7a9a" stroke-width="2"/>
  <text x="178" y="93"  text-anchor="middle" fill="#5a7a9a" font-size="11px">−2</text>
  <text x="482" y="93"  text-anchor="middle" fill="#5a7a9a" font-size="11px">+2</text>
  <!-- Inner sphere r=2.162 → 2.162/2*150=162px  (exceeds cube half=152px) -->
  <circle cx="330" cy="250" r="162" fill="#ff333318" stroke="#ff3333" stroke-width="2.5"/>
  <!-- Cube face overlay to show sphere poking through -->
  <line x1="178" y1="98"  x2="178" y2="402" stroke="#ff5a5a" stroke-width="2" opacity="0.6"/>
  <line x1="482" y1="98"  x2="482" y2="402" stroke="#ff5a5a" stroke-width="2" opacity="0.6"/>
  <line x1="178" y1="98"  x2="482" y2="98"  stroke="#ff5a5a" stroke-width="2" opacity="0.6"/>
  <line x1="178" y1="402" x2="482" y2="402" stroke="#ff5a5a" stroke-width="2" opacity="0.6"/>
  <circle cx="330" cy="250" r="4" fill="#dde8f8"/>
  <!-- Labels -->
  <text x="330" y="440" text-anchor="middle" fill="#ff3333" font-size="15px" font-family="Georgia" font-weight="bold">r₁₀ = √10 − 1 ≈ 2.162</text>
  <text x="330" y="462" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Cube walls at ±2 — inner sphere extends to ±2.162</text>
  <text x="330" y="486" text-anchor="middle" fill="#5a9ec8" font-size="11px" font-family="Georgia" font-style="italic">Convex, touches all 1024 corner spheres, yet exits the cube</text>
`

window._scenes['sc24'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.V — Circle in L₁  (Manhattan)</text>
  <!-- Axes -->
  <line x1="118" y1="248" x2="542" y2="248" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="330" y1="58"  x2="330" y2="438" stroke="#2a3a4a" stroke-width="1"/>
  <text x="548" y="253" fill="#5a7a9a" font-size="12px">→x</text>
  <text x="335" y="56"  fill="#5a7a9a" font-size="12px">↑y</text>
  <!-- Diamond: |x|+|y|=1, scaled 148px -->
  <polygon points="330,100 478,248 330,396 182,248" fill="#0d2a4a" stroke="#4a9eff" stroke-width="2.2"/>
  <!-- Corner labels -->
  <text x="330" y="92"  text-anchor="middle" fill="#4a9eff" font-size="11px">(0,1)</text>
  <text x="488" y="253" fill="#4a9eff" font-size="11px">(1,0)</text>
  <text x="330" y="412" text-anchor="middle" fill="#4a9eff" font-size="11px">(0,−1)</text>
  <text x="134" y="253" fill="#4a9eff" font-size="11px">(−1,0)</text>
  <text x="498" y="138" fill="#b8cce0" font-size="12px" font-family="Georgia">|x|+|y|=1</text>
  <!-- Formula -->
  <text x="330" y="458" text-anchor="middle" fill="#b8cce0" font-size="14px" font-family="Georgia">d₁(x,y) = Σ |xᵢ − yᵢ|</text>
  <text x="330" y="480" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Hamming distance = L₁ on binary strings (count of differing bits)</text>
`
