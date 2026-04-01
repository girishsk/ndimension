/* Scenes 10–14: Stirling Table, Gamma, Gaussian, Sphere Volume, Cn Bar Chart */
window._scenes = window._scenes || {}

window._scenes['sc10'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Stirling Accuracy: ratio → 1</text>
  <!-- Header -->
  <rect x="55" y="58" width="550" height="28" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="77" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia">n</text>
  <text x="240" y="77" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia">Stirling</text>
  <text x="390" y="77" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia">True (n!)</text>
  <text x="530" y="77" text-anchor="middle" fill="#8aaac8" font-size="12px" font-family="Georgia">Ratio</text>
  <!-- Data rows -->
  <text x="108" y="105" text-anchor="middle" fill="#7a8a9a" font-size="11px">1</text>  <text x="240" y="105" text-anchor="middle" fill="#7a8a9a" font-size="11px">0.922</text>   <text x="390" y="105" text-anchor="middle" fill="#7a8a9a" font-size="11px">1</text>         <text x="530" y="105" text-anchor="middle" fill="#b8cce0" font-size="11px">0.922</text>
  <text x="108" y="125" text-anchor="middle" fill="#7a8a9a" font-size="11px">2</text>  <text x="240" y="125" text-anchor="middle" fill="#7a8a9a" font-size="11px">1.919</text>   <text x="390" y="125" text-anchor="middle" fill="#7a8a9a" font-size="11px">2</text>         <text x="530" y="125" text-anchor="middle" fill="#b8cce0" font-size="11px">0.960</text>
  <text x="108" y="145" text-anchor="middle" fill="#7a8a9a" font-size="11px">3</text>  <text x="240" y="145" text-anchor="middle" fill="#7a8a9a" font-size="11px">5.836</text>   <text x="390" y="145" text-anchor="middle" fill="#7a8a9a" font-size="11px">6</text>         <text x="530" y="145" text-anchor="middle" fill="#b8cce0" font-size="11px">0.973</text>
  <text x="108" y="165" text-anchor="middle" fill="#7a8a9a" font-size="11px">4</text>  <text x="240" y="165" text-anchor="middle" fill="#7a8a9a" font-size="11px">23.51</text>   <text x="390" y="165" text-anchor="middle" fill="#7a8a9a" font-size="11px">24</text>        <text x="530" y="165" text-anchor="middle" fill="#b8cce0" font-size="11px">0.979</text>
  <text x="108" y="185" text-anchor="middle" fill="#7a8a9a" font-size="11px">5</text>  <text x="240" y="185" text-anchor="middle" fill="#7a8a9a" font-size="11px">118.0</text>   <text x="390" y="185" text-anchor="middle" fill="#7a8a9a" font-size="11px">120</text>       <text x="530" y="185" text-anchor="middle" fill="#b8cce0" font-size="11px">0.983</text>
  <text x="108" y="205" text-anchor="middle" fill="#7a8a9a" font-size="11px">6</text>  <text x="240" y="205" text-anchor="middle" fill="#7a8a9a" font-size="11px">710.1</text>   <text x="390" y="205" text-anchor="middle" fill="#7a8a9a" font-size="11px">720</text>       <text x="530" y="205" text-anchor="middle" fill="#b8cce0" font-size="11px">0.986</text>
  <text x="108" y="225" text-anchor="middle" fill="#7a8a9a" font-size="11px">7</text>  <text x="240" y="225" text-anchor="middle" fill="#7a8a9a" font-size="11px">4,980</text>   <text x="390" y="225" text-anchor="middle" fill="#7a8a9a" font-size="11px">5,040</text>     <text x="530" y="225" text-anchor="middle" fill="#b8cce0" font-size="11px">0.988</text>
  <text x="108" y="245" text-anchor="middle" fill="#7a8a9a" font-size="11px">8</text>  <text x="240" y="245" text-anchor="middle" fill="#7a8a9a" font-size="11px">39,902</text>  <text x="390" y="245" text-anchor="middle" fill="#7a8a9a" font-size="11px">40,320</text>    <text x="530" y="245" text-anchor="middle" fill="#b8cce0" font-size="11px">0.990</text>
  <text x="108" y="265" text-anchor="middle" fill="#7a8a9a" font-size="11px">9</text>  <text x="240" y="265" text-anchor="middle" fill="#7a8a9a" font-size="11px">359,537</text> <text x="390" y="265" text-anchor="middle" fill="#7a8a9a" font-size="11px">362,880</text>   <text x="530" y="265" text-anchor="middle" fill="#b8cce0" font-size="11px">0.991</text>
  <rect x="55" y="276" width="550" height="24" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="108" y="293" text-anchor="middle" fill="#b8cce0" font-size="11px">10</text> <text x="240" y="293" text-anchor="middle" fill="#b8cce0" font-size="11px">3,598,696</text> <text x="390" y="293" text-anchor="middle" fill="#b8cce0" font-size="11px">3,628,800</text> <text x="530" y="293" text-anchor="middle" fill="#4aff9e" font-size="11px">0.992</text>
  <line x1="55" y1="300" x2="605" y2="300" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="340" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Ratio → 1, but absolute error √n grows without bound</text>
  <text x="330" y="368" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">Like f(n) = n + √n vs g(n) = n: ratio = 1, difference = √n → ∞</text>
  <!-- Convergence trend bar -->
  <rect x="55" y="395" width="550" height="12" rx="3" fill="#0d1a2a" stroke="#1a2a3a" stroke-width="1"/>
  <rect x="55" y="395" width="546" height="12" rx="3" fill="#1a4a7a"/>
  <text x="330" y="430" text-anchor="middle" fill="#7a8a9a" font-size="11px">ratio at n=10: 99.2% accuracy</text>
`

window._scenes['sc11'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">The Gamma Function</text>
  <rect x="80" y="62" width="500" height="42" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="89" text-anchor="middle" fill="#b8cce0" font-size="16px" font-family="Georgia">Γ(n) = ∫₀^∞ x^(n−1) · e^(−x) dx</text>
  <!-- Axes -->
  <line x1="78"  y1="398" x2="580" y2="398" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="78"  y1="398" x2="78"  y2="118" stroke="#2a3a4a" stroke-width="1"/>
  <!-- Γ curve: Γ(0.5)=1.77, Γ(1)=1, Γ(1.5)=0.886, Γ(2)=1, Γ(3)=2, Γ(4)=6, Γ(5)=24 -->
  <!-- x: 0.5→5 maps 78→578, y: 0→2.5 maps 398→118 (scale=112px per unit) -->
  <!-- Γ(0.5)=1.77 → x=78, y=398-1.77*112=200 -->
  <!-- Γ(1)=1 → x=178, y=286 -->
  <!-- Γ(1.5)=0.886 → x=228, y=299 -->
  <!-- Γ(2)=1 → x=278 (=x-value for n=2), y=286 -->
  <!-- But x-axis goes from n=0.5 to n=5, so n=1 is at x=78+100=178 (100px per unit) -->
  <path id="gamma-curve" d="M 78,200 C 100,240 130,278 178,286 C 220,294 248,299 278,286 C 310,270 345,218 378,162 C 395,134 410,115 428,110" fill="none" stroke="#4a9eff" stroke-width="2.5"/>
  <!-- Integer marks -->
  <circle cx="178" cy="286" r="5" fill="#ff9e4a"/>
  <line x1="178" y1="398" x2="178" y2="406" stroke="#334455" stroke-width="1"/>
  <text x="178" y="418" text-anchor="middle" fill="#ff9e4a" font-size="11px">1</text>
  <text x="168" y="282" text-anchor="end" fill="#ff9e4a" font-size="10px">Γ(1)=1</text>
  <circle cx="278" cy="286" r="5" fill="#ff9e4a"/>
  <line x1="278" y1="398" x2="278" y2="406" stroke="#334455" stroke-width="1"/>
  <text x="278" y="418" text-anchor="middle" fill="#ff9e4a" font-size="11px">2</text>
  <text x="288" y="282" fill="#ff9e4a" font-size="10px">Γ(2)=1</text>
  <circle cx="378" cy="162" r="5" fill="#ff9e4a"/>
  <line x1="378" y1="398" x2="378" y2="406" stroke="#334455" stroke-width="1"/>
  <text x="378" y="418" text-anchor="middle" fill="#ff9e4a" font-size="11px">3</text>
  <text x="388" y="158" fill="#ff9e4a" font-size="10px">Γ(3)=2</text>
  <!-- Γ(1/2) mark -->
  <circle cx="128" cy="200" r="5" fill="#4aff9e"/>
  <line x1="128" y1="398" x2="128" y2="406" stroke="#334455" stroke-width="1"/>
  <text x="128" y="418" text-anchor="middle" fill="#4aff9e" font-size="11px">½</text>
  <line x1="78" y1="200" x2="128" y2="200" stroke="#4aff9e" stroke-width="1" stroke-dasharray="3,2"/>
  <text x="73"  y="200" text-anchor="end" fill="#4aff9e" font-size="10px">√π</text>
  <text x="78"  y="116" text-anchor="end" fill="#5a7a9a" font-size="10px">Γ(n)</text>
  <!-- Key property -->
  <rect x="78" y="438" width="504" height="38" rx="4" fill="#0d1a2a" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="462" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">Γ(n) = (n−1)·Γ(n−1)   →   Γ(n+1) = n!</text>
`

window._scenes['sc12'] = `
  <text x="330" y="42" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Why Γ(½) = √π  — The Gaussian Trick</text>
  <!-- Bell curve -->
  <path d="M 75,378 C 125,378 175,374 210,342 C 245,310 275,232 330,182 C 385,232 415,310 450,342 C 485,374 535,378 585,378" fill="none" stroke="#4a9eff" stroke-width="2.5"/>
  <path d="M 75,378 C 125,378 175,374 210,342 C 245,310 275,232 330,182 C 385,232 415,310 450,342 C 485,374 535,378 585,378 L 585,388 L 75,388 Z" fill="#0d2a4a" opacity="0.45"/>
  <line x1="75" y1="388" x2="585" y2="388" stroke="#2a3a4a" stroke-width="1"/>
  <text x="330" y="165" text-anchor="middle" fill="#4a9eff" font-size="13px" font-family="Georgia">e^(−t²)</text>
  <!-- Steps -->
  <text x="330" y="428" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Let I = ∫ e^(−t²) dt  from −∞ to +∞</text>
  <text x="330" y="450" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">I² = ∬ e^(−x²−y²) dx dy</text>
  <text x="330" y="470" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">= ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ  =  π</text>
  <text x="330" y="494" text-anchor="middle" fill="#4aff9e" font-size="14px" font-family="Georgia">∴  Γ(½) = √π  ≈  1.77245</text>
`

window._scenes['sc13'] = `
  <text x="330" y="48" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Volume of an n-Sphere  =  Cₙ · rⁿ</text>
  <rect x="80" y="78" width="500" height="52" rx="5" fill="#0d1a2a" stroke="#1a3a6a" stroke-width="1.5"/>
  <text x="330" y="110" text-anchor="middle" fill="#b8cce0" font-size="19px" font-family="Georgia">Cₙ  =  π^(n/2) / Γ(n/2 + 1)</text>
  <!-- Dimension row cards -->
  <rect x="68"  y="158" width="158" height="110" rx="5" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="147" y="185" text-anchor="middle" fill="#8aaac8" font-size="14px" font-family="Georgia">n = 1</text>
  <text x="147" y="210" text-anchor="middle" fill="#b8cce0" font-size="12px" font-family="Georgia">C₁ = 2</text>
  <text x="147" y="232" text-anchor="middle" fill="#7a8a9a" font-size="11px">line segment</text>
  <text x="147" y="252" text-anchor="middle" fill="#7a8a9a" font-size="11px">Vol = 2r</text>
  <rect x="251" y="158" width="158" height="110" rx="5" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="185" text-anchor="middle" fill="#8aaac8" font-size="14px" font-family="Georgia">n = 2</text>
  <text x="330" y="210" text-anchor="middle" fill="#b8cce0" font-size="12px" font-family="Georgia">C₂ = π ≈ 3.14</text>
  <text x="330" y="232" text-anchor="middle" fill="#7a8a9a" font-size="11px">disk area</text>
  <text x="330" y="252" text-anchor="middle" fill="#7a8a9a" font-size="11px">Vol = πr²</text>
  <rect x="434" y="158" width="158" height="110" rx="5" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="513" y="185" text-anchor="middle" fill="#8aaac8" font-size="14px" font-family="Georgia">n = 3</text>
  <text x="513" y="210" text-anchor="middle" fill="#b8cce0" font-size="12px" font-family="Georgia">C₃ = 4π/3 ≈ 4.19</text>
  <text x="513" y="232" text-anchor="middle" fill="#7a8a9a" font-size="11px">ball volume</text>
  <text x="513" y="252" text-anchor="middle" fill="#7a8a9a" font-size="11px">Vol = (4/3)πr³</text>
  <!-- Doubling insight -->
  <rect x="80" y="290" width="500" height="40" rx="4" fill="#080f18" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="315" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Doubling r multiplies volume by 2ⁿ (at n=10: ×1024)</text>
  <!-- Derivation note -->
  <text x="330" y="368" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Derived using the same Gaussian polar trick:</text>
  <text x="330" y="392" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Γⁿ(½) = πⁿ/² = nCₙ/2 · Γ(n/2)</text>
  <text x="330" y="430" text-anchor="middle" fill="#b8cce0" font-size="13px" font-family="Georgia">Recurrence:  Cₙ = (2π/n) · Cₙ₋₂</text>
`

/* sc14: Cn bar chart — IDs for animation */
window._scenes['sc14'] = `
  <text x="330" y="38" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Cₙ Peaks at n=5, Then Vanishes</text>
  <line x1="58"  y1="368" x2="602" y2="368" stroke="#2a3a4a" stroke-width="1"/>
  <line x1="58"  y1="368" x2="58"  y2="58"  stroke="#2a3a4a" stroke-width="1"/>
  <!-- Bars: Cn values scaled: max 5.264 → 290px -->
  <!-- C1=2:110, C2=3.14:173, C3=4.19:231, C4=4.93:272, C5=5.26:290(peak), C6=5.17:285, C7=4.72:260, C8=4.06:224, C9=3.30:182, C10=2.55:140 -->
  <rect id="cn-bar-1"  x="68"  y="258" width="42" height="110" fill="#1a4a7a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-2"  x="118" y="195" width="42" height="173" fill="#1a5a8a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-3"  x="168" y="137" width="42" height="231" fill="#1a6a9a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-4"  x="218" y="96"  width="42" height="272" fill="#1a7aaa" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-5"  x="268" y="78"  width="42" height="290" fill="#c09a00" stroke="#ffd700" stroke-width="1.5" opacity="0"/>
  <rect id="cn-bar-6"  x="318" y="83"  width="42" height="285" fill="#1a6a9a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-7"  x="368" y="108" width="42" height="260" fill="#1a5a8a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-8"  x="418" y="144" width="42" height="224" fill="#1a4a7a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-9"  x="468" y="186" width="42" height="182" fill="#153a6a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <rect id="cn-bar-10" x="518" y="228" width="42" height="140" fill="#102a5a" stroke="#4a9eff" stroke-width="1" opacity="0"/>
  <!-- x labels -->
  <text x="89"  y="383" text-anchor="middle" fill="#334455" font-size="10px">1</text>
  <text x="139" y="383" text-anchor="middle" fill="#334455" font-size="10px">2</text>
  <text x="189" y="383" text-anchor="middle" fill="#334455" font-size="10px">3</text>
  <text x="239" y="383" text-anchor="middle" fill="#334455" font-size="10px">4</text>
  <text x="289" y="383" text-anchor="middle" fill="#ffd700" font-size="10px">5</text>
  <text x="339" y="383" text-anchor="middle" fill="#334455" font-size="10px">6</text>
  <text x="389" y="383" text-anchor="middle" fill="#334455" font-size="10px">7</text>
  <text x="439" y="383" text-anchor="middle" fill="#334455" font-size="10px">8</text>
  <text x="489" y="383" text-anchor="middle" fill="#334455" font-size="10px">9</text>
  <text x="539" y="383" text-anchor="middle" fill="#334455" font-size="10px">10</text>
  <text x="58"  y="58"  fill="#5a7a9a" font-size="10px">Cₙ</text>
  <text x="330" y="430" text-anchor="middle" fill="#ffd700" font-size="12px" font-family="Georgia">Peak at n=5: C₅ = 8π²/15 ≈ 5.264</text>
  <text x="330" y="454" text-anchor="middle" fill="#7a8a9a" font-size="11px" font-family="Georgia">For even 2k: C₂ₖ = πᵏ/k!  →  0 as k → ∞</text>
  <text x="330" y="478" text-anchor="middle" fill="#5a9ec8" font-size="11px" font-family="Georgia" font-style="italic">The unit sphere in 10-D has LESS volume than in 5-D</text>
`
