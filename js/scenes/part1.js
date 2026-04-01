/* Scenes 0–4: Title, Bell Labs, Fish, Airports, Pythagorean Distance */
window._scenes = window._scenes || {}

window._scenes['sc0'] = `
  <text x="330" y="120" text-anchor="middle" fill="#dde8f8" font-size="24px" font-family="Georgia" font-weight="bold">n-Dimensional Space</text>
  <text x="330" y="155" text-anchor="middle" fill="#5a7a9a" font-size="13px" font-family="Georgia">Richard Hamming · Bell Labs · Chapter 9</text>
  <line x1="190" y1="170" x2="470" y2="170" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="215" text-anchor="middle" fill="#9ab8c8" font-size="14px" font-family="Georgia" font-style="italic">"Luck favors the prepared mind."</text>
  <rect x="235" y="255" width="190" height="190" fill="none" stroke="#0e2040" stroke-width="2"/>
  <rect x="252" y="272" width="156" height="156" fill="none" stroke="#142850" stroke-width="1.5"/>
  <rect x="269" y="289" width="122" height="122" fill="none" stroke="#1a3060" stroke-width="1.5"/>
  <rect x="286" y="306" width="88"  height="88"  fill="none" stroke="#204070" stroke-width="1"/>
  <rect x="303" y="323" width="54"  height="54"  fill="none" stroke="#2a5080" stroke-width="1"/>
  <rect x="320" y="340" width="20"  height="20"  fill="none" stroke="#4a80bb" stroke-width="0.75"/>
  <text x="330" y="475" text-anchor="middle" fill="#2a3a4a" font-size="11px" font-family="Georgia">Scroll to begin</text>
`

window._scenes['sc1'] = `
  <text x="330" y="75" text-anchor="middle" fill="#5a7a9a" font-size="13px" font-family="Georgia">30 years at Bell Telephone Laboratories</text>
  <rect x="80" y="105" width="500" height="65" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="132" text-anchor="middle" fill="#8aaac8" font-size="13px" font-family="Georgia" font-style="italic">"Design problems all took place</text>
  <text x="330" y="155" text-anchor="middle" fill="#8aaac8" font-size="13px" font-family="Georgia" font-style="italic">in a space of n-dimensions."</text>
  <text x="185" y="248" text-anchor="middle" fill="#4a9eff" font-size="52px" font-family="Georgia" font-weight="bold">n</text>
  <text x="185" y="288" text-anchor="middle" fill="#7a8a9a" font-size="12px">dimensions</text>
  <text x="330" y="265" text-anchor="middle" fill="#334455" font-size="22px">=</text>
  <text x="475" y="248" text-anchor="middle" fill="#ff9e4a" font-size="40px" font-family="Georgia" font-weight="bold">p</text>
  <text x="475" y="288" text-anchor="middle" fill="#7a8a9a" font-size="12px">free parameters</text>
  <line x1="80" y1="310" x2="580" y2="310" stroke="#1a2a3a" stroke-width="1"/>
  <text x="330" y="345" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">1 parameter = 1 dimension</text>
  <text x="330" y="370" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">10 parameters = 10-D space with 2¹⁰ = 1024 corners</text>
  <text x="330" y="395" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">50 parameters = 50-D space, impossible to visualize</text>
  <text x="330" y="435" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">We build 3D, but we design in n-D</text>
`

window._scenes['sc2'] = `
  <text x="330" y="58" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">The Fish Analogy</text>
  <line x1="60" y1="215" x2="600" y2="215" stroke="#1a4a7a" stroke-width="2" stroke-dasharray="8,4"/>
  <text x="330" y="210" text-anchor="middle" fill="#2a5a8a" font-size="11px" font-family="Georgia">sea surface — 2D plane</text>
  <!-- Fish 1 -->
  <ellipse cx="155" cy="295" rx="32" ry="13" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1.2"/>
  <polygon points="123,295 100,283 100,307" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1"/>
  <circle cx="170" cy="290" r="3" fill="#7ab0d0"/>
  <!-- Fish 2 -->
  <ellipse cx="330" cy="340" rx="28" ry="11" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1.2"/>
  <polygon points="302,340 279,329 279,351" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1"/>
  <circle cx="344" cy="336" r="2.5" fill="#7ab0d0"/>
  <!-- Fish 3 (bottom) -->
  <ellipse cx="490" cy="295" rx="26" ry="10" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1.2"/>
  <polygon points="464,295 442,285 442,305" fill="#1a3a5a" stroke="#4a9eff" stroke-width="1"/>
  <circle cx="503" cy="291" r="2.5" fill="#7ab0d0"/>
  <!-- Arrows showing confined to 2D -->
  <text x="330" y="400" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Fish are confined to surface or bottom — 2D</text>
  <text x="330" y="425" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">They cannot find a mate in the open 3D ocean</text>
  <text x="330" y="450" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">You think you live in 3D. In many respects: 2D.</text>
  <text x="330" y="480" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Dimensionality reduction is survival.</text>
`

window._scenes['sc3'] = `
  <text x="330" y="52" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Airports: Enforced 2D Layers</text>
  <!-- Flight level lines -->
  <rect x="75" y="128" width="510" height="7" fill="#0e2040" stroke="#1a3a6a" stroke-width="1"/>
  <text x="68" y="135" text-anchor="end" fill="#334455" font-size="11px">FL350</text>
  <rect x="75" y="228" width="510" height="7" fill="#0e2040" stroke="#1a3a6a" stroke-width="1"/>
  <text x="68" y="235" text-anchor="end" fill="#334455" font-size="11px">FL290</text>
  <rect x="75" y="328" width="510" height="7" fill="#0e2040" stroke="#1a3a6a" stroke-width="1"/>
  <text x="68" y="335" text-anchor="end" fill="#334455" font-size="11px">FL230</text>
  <!-- Airplanes on FL350 -->
  <polygon points="175,125 200,116 200,125" fill="#4a9eff"/>
  <polygon points="380,125 405,116 405,125" fill="#4a9eff"/>
  <!-- Airplanes on FL290 -->
  <polygon points="255,225 280,216 280,225" fill="#ff9e4a"/>
  <polygon points="460,225 485,216 485,225" fill="#ff9e4a"/>
  <!-- Airplanes on FL230 -->
  <polygon points="145,325 170,316 170,325" fill="#4aff9e"/>
  <polygon points="430,325 455,316 455,325" fill="#4aff9e"/>
  <text x="330" y="398" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Planes in 2D horizontal layers — no random 3D flight</text>
  <text x="330" y="422" text-anchor="middle" fill="#7a8a9a" font-size="12px" font-family="Georgia">Reduces collision probability from 3D to effectively 0</text>
  <text x="330" y="460" text-anchor="middle" fill="#5a9ec8" font-size="12px" font-family="Georgia" font-style="italic">Engineering exploits dimension reduction deliberately</text>
`

window._scenes['sc4'] = `
  <text x="330" y="48" text-anchor="middle" fill="#8aaac8" font-size="15px" font-family="Georgia">Figure 9.I — Pythagorean Distance</text>
  <!-- 3D box isometric -->
  <polygon points="200,355 200,205 340,142 340,292" fill="#0a1a2a" stroke="#1a3a5a" stroke-width="1.5"/>
  <polygon points="200,355 340,292 480,355 340,418" fill="#0d1f30" stroke="#1a3a5a" stroke-width="1.5"/>
  <polygon points="340,142 480,205 480,355 340,292" fill="#0b1c2c" stroke="#1a3a5a" stroke-width="1.5"/>
  <!-- Axis labels -->
  <text x="192" y="278" text-anchor="end" fill="#4aff9e" font-size="14px" font-family="Georgia" font-style="italic">y</text>
  <text x="418" y="388" text-anchor="middle" fill="#4a9eff" font-size="14px" font-family="Georgia" font-style="italic">x</text>
  <text x="418" y="166" fill="#ff9e4a" font-size="14px" font-family="Georgia" font-style="italic">z</text>
  <!-- Hidden diagonals -->
  <line x1="200" y1="355" x2="480" y2="355" stroke="#334455" stroke-width="1" stroke-dasharray="4,3"/>
  <line x1="480" y1="355" x2="480" y2="205" stroke="#334455" stroke-width="1" stroke-dasharray="4,3"/>
  <!-- Face diagonal d1 -->
  <line x1="200" y1="355" x2="480" y2="205" stroke="#4a9eff" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text x="355" y="298" fill="#4a9eff" font-size="11px" font-family="Georgia" font-style="italic">d₁</text>
  <!-- Space diagonal D -->
  <line x1="200" y1="355" x2="340" y2="142" stroke="#ff9e4a" stroke-width="2.5" stroke-dasharray="7,3"/>
  <text x="255" y="228" fill="#ff9e4a" font-size="13px" font-family="Georgia" font-style="italic">D</text>
  <!-- Formula -->
  <rect x="95" y="440" width="470" height="45" rx="4" fill="#0d1a2a" stroke="#1a3a5a" stroke-width="1"/>
  <text x="330" y="468" text-anchor="middle" fill="#b8cce0" font-size="17px" font-family="Georgia">D² = x² + y² + z² = Σ xᵢ²</text>
`
