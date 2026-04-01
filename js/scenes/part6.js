/* Scenes 25–29: L-inf, Axioms, Metrics Comparison, Messy Design, Closing */
window._scenes = window._scenes || {}

window._scenes['sc25'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.VI — Circle in L∞  (Chebyshev)</text>
  <line x1="118" y1="248" x2="542" y2="248" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="330" y1="58"  x2="330" y2="438" stroke="#2a3a4a" stroke-width="1"/>
  <text x="548" y="253" fill="#5a7a9a" font-size="12px">→x</text>
  <text x="335" y="56"  fill="#5a7a9a" font-size="12px">↑y</text>
  <!-- Square: max(|x|,|y|)=1 → 148px -->
  <rect x="182" y="100" width="296" height="296" fill="#1a1a08" stroke="#ff9e4a" stroke-width="2.2"/>
  <!-- Corner labels -->
  <text x="178" y="96"  text-anchor="end"   fill="#ff9e4a" font-size="11px">(−1,1)</text>
  <text x="484" y="96"  text-anchor="start" fill="#ff9e4a" font-size="11px">(1,1)</text>
  <text x="178" y="412" text-anchor="end"   fill="#ff9e4a" font-size="11px">(−1,−1)</text>
  <text x="484" y="412" text-anchor="start" fill="#ff9e4a" font-size="11px">(1,−1)</text>
  <text x="492" y="158" fill="#b8cce0" font-size="12px" font-family="Georgia">max(|x|,|y|)=1</text>
  <!-- Formula -->
  <text x="330" y="458" text-anchor="middle" fill="#b8cce0" font-size="14px" font-family="Georgia">d∞(x,y) = max |xᵢ − yᵢ|</text>
  <text x="330" y="480" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Largest single-dimension difference — worst-case thinking</text>
`

window._scenes['sc26'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Four Axioms of a Metric</text>
  <rect x="78" y="72"  width="504" height="62" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="97"  fill="#ff9e4a" font-size="14px" font-family="Georgia" font-weight="bold">1.</text>
  <text x="132" y="97"  fill="#b8cce0" font-size="13px" font-family="Georgia">D(x,y) ≥ 0</text>
  <text x="132" y="120" fill="#7a8a9a" font-size="11px">Non-negative: distance is never negative</text>

  <rect x="78" y="148" width="504" height="62" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="173" fill="#ff9e4a" font-size="14px" font-family="Georgia" font-weight="bold">2.</text>
  <text x="132" y="173" fill="#b8cce0" font-size="13px" font-family="Georgia">D(x,y) = 0  ⟺  x = y</text>
  <text x="132" y="196" fill="#7a8a9a" font-size="11px">Identity: only identical points have zero distance</text>

  <rect x="78" y="224" width="504" height="62" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="249" fill="#ff9e4a" font-size="14px" font-family="Georgia" font-weight="bold">3.</text>
  <text x="132" y="249" fill="#b8cce0" font-size="13px" font-family="Georgia">D(x,y) = D(y,x)</text>
  <text x="132" y="272" fill="#7a8a9a" font-size="11px">Symmetry: direction does not matter</text>

  <rect x="78" y="300" width="504" height="62" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="325" fill="#ff9e4a" font-size="14px" font-family="Georgia" font-weight="bold">4.</text>
  <text x="132" y="325" fill="#b8cce0" font-size="13px" font-family="Georgia">D(x,y) + D(y,z) ≥ D(x,z)</text>
  <text x="132" y="348" fill="#7a8a9a" font-size="11px">Triangle inequality: no shortcut beats going direct</text>

  <text x="330" y="402" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">L₁, L₂, L∞, and Hamming distance all satisfy these</text>
  <text x="330" y="426" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">Left to you to verify — a valuable exercise</text>
`

window._scenes['sc27'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Choosing the Right Metric</text>
  <!-- Three metric cards -->
  <rect x="55"  y="82" width="168" height="138" rx="5" fill="#0d1a2a" stroke="#4a9eff" stroke-width="1.5"/>
  <text x="139" y="110" text-anchor="middle" fill="#4a9eff" font-size="17px" font-family="Georgia">L₂</text>
  <text x="139" y="135" text-anchor="middle" fill="#7a8a9a" font-size="11px">Euclidean</text>
  <text x="139" y="155" text-anchor="middle" fill="#7a8a9a" font-size="11px">Physical world</text>
  <text x="139" y="175" text-anchor="middle" fill="#7a8a9a" font-size="11px">Least squares</text>
  <text x="139" y="200" text-anchor="middle" fill="#5a9ec8" font-size="10px" font-style="italic">GPS, physics, data</text>

  <rect x="246" y="82" width="168" height="138" rx="5" fill="#0d1a2a" stroke="#ff9e4a" stroke-width="1.5"/>
  <text x="330" y="110" text-anchor="middle" fill="#ff9e4a" font-size="17px" font-family="Georgia">L∞</text>
  <text x="330" y="135" text-anchor="middle" fill="#7a8a9a" font-size="11px">Chebyshev</text>
  <text x="330" y="155" text-anchor="middle" fill="#7a8a9a" font-size="11px">Max difference</text>
  <text x="330" y="175" text-anchor="middle" fill="#7a8a9a" font-size="11px">Intellectual dist.</text>
  <text x="330" y="200" text-anchor="middle" fill="#5a9ec8" font-size="10px" font-style="italic">Ideas, design space</text>

  <rect x="437" y="82" width="168" height="138" rx="5" fill="#0d1a2a" stroke="#4aff9e" stroke-width="1.5"/>
  <text x="521" y="110" text-anchor="middle" fill="#4aff9e" font-size="17px" font-family="Georgia">L₁</text>
  <text x="521" y="135" text-anchor="middle" fill="#7a8a9a" font-size="11px">Manhattan</text>
  <text x="521" y="155" text-anchor="middle" fill="#7a8a9a" font-size="11px">Count of diffs</text>
  <text x="521" y="175" text-anchor="middle" fill="#7a8a9a" font-size="11px">Robust to outliers</text>
  <text x="521" y="200" text-anchor="middle" fill="#5a9ec8" font-size="10px" font-style="italic">AI, error-correction</text>

  <!-- Quote box -->
  <rect x="55" y="242" width="550" height="62" rx="4" fill="#080f18" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="268" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia" font-style="italic">"When the subject matter is intellectual judgments,</text>
  <text x="330" y="290" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia" font-style="italic">L∞ and L₁ are generally preferable to L₂."</text>
  <text x="598" y="298" text-anchor="end" fill="#445566" font-size="10px">— Hamming</text>

  <text x="330" y="348" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">In AI / pattern recognition: L₁ (Hamming distance)</text>
  <text x="330" y="370" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Sum of squares does not enter — L₂ distorts similarity</text>
  <text x="330" y="400" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">Chi-square test uses L₂ — often the wrong test for the job</text>
`

window._scenes['sc28'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Real Design Space: A Mix of All Three</text>
  <!-- Irregular region -->
  <path d="M 198,148 C 278,98 378,88 448,138 C 518,188 538,278 508,348 C 478,418 378,448 288,428 C 198,408 138,348 148,268 C 158,188 178,172 198,148 Z"
        fill="#060c14" stroke="#2a4a6a" stroke-width="1.5" stroke-dasharray="5,3"/>
  <!-- Metric labels scattered -->
  <text x="248" y="172" fill="#4a9eff" font-size="12px" font-family="Georgia" font-style="italic">L₂</text>
  <text x="418" y="198" fill="#ff9e4a" font-size="12px" font-family="Georgia" font-style="italic">L∞</text>
  <text x="198" y="318" fill="#4aff9e" font-size="12px" font-family="Georgia" font-style="italic">L₁</text>
  <text x="388" y="378" fill="#4a9eff" font-size="12px" font-family="Georgia" font-style="italic">L₂</text>
  <text x="268" y="258" fill="#ff9e4a" font-size="12px" font-family="Georgia" font-style="italic">L∞</text>
  <!-- Center label -->
  <text x="330" y="300" text-anchor="middle" fill="#2a3a4a" font-size="13px" font-family="Georgia" font-style="italic">design space</text>
  <text x="330" y="318" text-anchor="middle" fill="#2a3a4a" font-size="11px" font-family="Georgia">a mess of bits and pieces</text>
  <text x="330" y="442" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">"A mess of bits and pieces" — Hamming</text>
  <text x="330" y="466" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Different parameters → different metrics simultaneously</text>
  <text x="330" y="490" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Yet this tangled space is exactly where you must search</text>
`

window._scenes['sc29'] = `
  <text x="330" y="95" text-anchor="middle" fill="#dde8f8" font-size="21px" font-family="Georgia" font-weight="bold">The Prepared Mind</text>
  <line x1="155" y1="112" x2="505" y2="112" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="158" text-anchor="middle" fill="#9ab8c8" font-size="13px" font-family="Georgia" font-style="italic">"You had better develop an improved feeling</text>
  <text x="330" y="180" text-anchor="middle" fill="#9ab8c8" font-size="13px" font-family="Georgia" font-style="italic">for n-dimensional space by thinking about</text>
  <text x="330" y="202" text-anchor="middle" fill="#9ab8c8" font-size="13px" font-family="Georgia" font-style="italic">the things just presented — until you begin</text>
  <text x="330" y="224" text-anchor="middle" fill="#9ab8c8" font-size="13px" font-family="Georgia" font-style="italic">to see how they can be true."</text>
  <text x="558" y="240" text-anchor="end" fill="#445566" font-size="11px">— Hamming, Bell Labs, 1995</text>
  <rect x="98" y="262" width="464" height="108" rx="6" fill="#0d1a2a" stroke="#1a3a6a" stroke-width="1"/>
  <text x="330" y="292" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">n-D space is not an abstraction.</text>
  <text x="330" y="316" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">It is where design actually happens.</text>
  <text x="330" y="354" text-anchor="middle" fill="#4aff9e" font-size="14px" font-family="Georgia">It is where you must search.</text>
  <!-- Bookend nested squares -->
  <rect x="253" y="380" width="154" height="94" fill="none" stroke="#0e2040" stroke-width="2"/>
  <rect x="268" y="390" width="124" height="74" fill="none" stroke="#142850" stroke-width="1.5"/>
  <rect x="283" y="400" width="94"  height="54" fill="none" stroke="#1a3060" stroke-width="1"/>
  <rect x="298" y="410" width="64"  height="34" fill="none" stroke="#204070" stroke-width="1"/>
  <text x="330" y="490" text-anchor="middle" fill="#2a3a4a" font-size="11px" font-family="Georgia">End of Chapter 9 — n-Dimensional Space</text>
`
