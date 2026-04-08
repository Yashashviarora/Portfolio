import gsap from 'gsap'
import * as THREE from 'three'

export function animateCameraToRoom(
  camera: THREE.Camera,
  targetPos: THREE.Vector3,
  onComplete?: () => void
) {
  gsap.to(camera.position, {
    x: targetPos.x,
    y: targetPos.y,
    z: targetPos.z,
    duration: 1.2,
    ease: 'power3.inOut',
    onComplete,
  })
}

export function pulseObject(mesh: THREE.Mesh, color: THREE.Color) {
  const mat = mesh.material as THREE.MeshStandardMaterial
  gsap.to(mat, {
    emissiveIntensity: 1.2,
    duration: 0.3,
    yoyo: true,
    repeat: 1,
    onComplete: () => {
      mat.emissiveIntensity = 0.4
    },
  })
}

export function floatAnimation(
  obj: THREE.Object3D,
  baseY: number,
  amplitude = 0.15,
  speed = 0.8,
  phase = 0
) {
  gsap.to(obj.position, {
    y: baseY + amplitude,
    duration: speed,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: phase * 0.2,
  })
}

export function glowPulse(light: THREE.PointLight, baseIntensity: number) {
  gsap.to(light, {
    intensity: baseIntensity * 1.6,
    duration: 1.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  })
}

export function introAnimation(
  group: THREE.Group,
  delay = 0,
  onComplete?: () => void
) {
  group.scale.set(0, 0, 0)
  group.position.y -= 2
  gsap.to(group.scale, {
    x: 1, y: 1, z: 1,
    duration: 0.8,
    ease: 'back.out(1.7)',
    delay,
    onComplete,
  })
  gsap.to(group.position, {
    y: group.position.y + 2,
    duration: 0.8,
    ease: 'power2.out',
    delay,
  })
}
