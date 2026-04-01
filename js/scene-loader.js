/*
  Scene loader: injects SVG <g> groups into #vis svg from window._scenes[]
  Each scene file sets window._scenes['scN'] = '...svg content...'
  Call after all scene scripts have loaded.
*/
(function () {
  var svg = document.querySelector('#vis svg')
  if (!svg || !window._scenes) return
  Object.keys(window._scenes).forEach(function (id) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    g.setAttribute('id', id)
    g.setAttribute('display', 'none')
    g.style.opacity = '0'
    g.innerHTML = window._scenes[id]
    svg.appendChild(g)
  })
})()
