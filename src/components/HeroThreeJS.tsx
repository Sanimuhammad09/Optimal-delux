import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function HeroThreeJS() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationFrameId: number
    const devicePixelRatio = window.devicePixelRatio || 1
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })

    renderer.setSize(width, height)
    renderer.setPixelRatio(devicePixelRatio)
    container.appendChild(renderer.domElement)

    // Create a stylized agricultural "data seed" or growth symbol
    const group = new THREE.Group()

    const sphereGeom = new THREE.SphereGeometry(1, 32, 32)
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x1b5e20,
      shininess: 100,
      transparent: true,
      opacity: 0.8,
    })
    const core = new THREE.Mesh(sphereGeom, sphereMat)
    group.add(core)

    // Ring system to represent connectivity and global reach
    const ringGeom = new THREE.TorusGeometry(1.5, 0.05, 16, 100)
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x81c784 })

    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(ringGeom, ringMat)
      ring.rotation.x = (Math.PI / 3) * i
      ring.rotation.y = (Math.PI / 4) * i
      group.add(ring)
    }

    scene.add(group)

    const light = new THREE.PointLight(0xffffff, 1, 100)
    light.position.set(5, 5, 5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0x404040))

    camera.position.z = 5

    function animate() {
      animationFrameId = requestAnimationFrame(animate)
      group.rotation.y += 0.005
      group.rotation.x += 0.003

      // Subtle pulsing effect linked to "growth"
      const scale = 1 + Math.sin(Date.now() * 0.001) * 0.05
      group.scale.set(scale, scale, scale)

      renderer.render(scene, camera)
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', onResize)

    animate()

    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(animationFrameId)
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      renderer.dispose()
    }
  }, [])

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
}
