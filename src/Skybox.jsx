import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'

function Skybox() {
  const { scene } = useThree()

  useEffect(() => {
    const loader = new THREE.CubeTextureLoader()
    const texture = loader.load([
      '/skybox/5.png',
      '/skybox/2.png',
      '/skybox/1.png',
      '/skybox/4.png',
      '/skybox/3.png', 
      '/skybox/6.png',
    ])

    scene.background = texture
  }, [scene])

  return null
}

export default Skybox