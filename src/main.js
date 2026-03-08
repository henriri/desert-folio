import * as THREE from 'three'
import './style.css'
import { createTerrain } from './world/terrain.js'
import { createSky } from './world/sky.js'
import { createParticles } from './world/particles.js'

// Scene
const scene = new THREE.Scene()
const canvas = document.getElementById('canvas')

// Camera
const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  100
)
camera.position.set(0, 2.5, 6)
camera.lookAt(0, 0, 0)

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.shadowMap.enabled = true

// World
createSky(scene)
const terrain = createTerrain()
scene.add(terrain)
const particles = createParticles()
scene.add(particles)

// Resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})

// Animate
const clock = new THREE.Clock()

function animate() {
  requestAnimationFrame(animate)
  const t = clock.getElapsedTime()

  // Slow camera drift
  camera.position.x = Math.sin(t * 0.08) * 1.5
  camera.position.y = 2.5 + Math.sin(t * 0.12) * 0.15
  camera.lookAt(0, 0.5, 0)

  // Wind : drift particles
  const pos = particles.geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    pos.setX(i, pos.getX(i) + 0.003)
    if (pos.getX(i) > 15) pos.setX(i, -15)
  }
  pos.needsUpdate = true

  renderer.render(scene, camera)
}

animate()