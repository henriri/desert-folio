import * as THREE from 'three'

export function createTerrain() {
  const geometry = new THREE.PlaneGeometry(40, 40, 128, 128)
  geometry.rotateX(-Math.PI / 2)

  // Subtle vertex displacement for dune feel
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i)
    const z = positions.getZ(i)
    const y = 
      Math.sin(x * 0.3) * 0.4 +
      Math.sin(z * 0.2) * 0.3 +
      Math.sin((x + z) * 0.15) * 0.2
    positions.setY(i, y)
  }
  geometry.computeVertexNormals()

  const material = new THREE.MeshStandardMaterial({
    color: 0xc4a882,
    roughness: 0.95,
    metalness: 0.0,
  })

  const mesh = new THREE.Mesh(geometry, material)
  mesh.receiveShadow = true

  return mesh
}