import * as THREE from 'three'

export function createParticles() {
  const count = 600
  const geometry = new THREE.BufferGeometry()
  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 30  // x
    positions[i * 3 + 1] = Math.random() * 3            // y
    positions[i * 3 + 2] = (Math.random() - 0.5) * 30  // z
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

  const material = new THREE.PointsMaterial({
    color: 0xd4b896,
    size: 0.04,
    transparent: true,
    opacity: 0.6,
  })

  const points = new THREE.Points(geometry, material)
  return points
}