import * as THREE from 'three'

export function createSky(scene) {
  // Gradient sky via background color + fog
  scene.background = new THREE.Color(0xf0d9b5)
  scene.fog = new THREE.FogExp2(0xe8cfa0, 0.04)

  // Ambient + directional light
  const ambient = new THREE.AmbientLight(0xfff5e0, 1.2)
  scene.add(ambient)

  const sun = new THREE.DirectionalLight(0xffd580, 2.5)
  sun.position.set(5, 8, -3)
  sun.castShadow = true
  scene.add(sun)

  return { ambient, sun }
}