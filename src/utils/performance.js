let cachedProfile = null

export function getPerformanceProfile() {
  if (cachedProfile) return cachedProfile

  if (typeof window === 'undefined') {
    return {
      tier: 'medium',
      isMobile: false,
      hasFinePointer: true,
      prefersReducedMotion: false,
      enableWebGL: true,
      webglDpr: [1, 1],
      webglAntialias: false,
      enableParticles: false,
      enableLenis: false,
      enableCustomCursor: false,
      enableBackdropBlur: false,
    }
  }

  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  const hasFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false
  const isMobile = !hasFinePointer || window.innerWidth < 768

  const cores = navigator.hardwareConcurrency ?? 4
  const memory = navigator.deviceMemory ?? 4
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  const saveData = Boolean(connection?.saveData)

  let tier = 'high'
  if (
    prefersReducedMotion ||
    saveData ||
    cores <= 2 ||
    memory <= 2 ||
    (isMobile && (cores <= 4 || memory <= 4))
  ) {
    tier = 'low'
  } else if (isMobile || cores <= 4 || memory <= 4) {
    tier = 'medium'
  }

  cachedProfile = {
    tier,
    isMobile,
    hasFinePointer,
    prefersReducedMotion,
    enableWebGL: tier !== 'low',
    webglDpr: tier === 'high' ? [1, 1.5] : [1, 1],
    webglAntialias: tier === 'high',
    enableParticles: tier !== 'low' && !isMobile,
    enableLenis: tier === 'high' && hasFinePointer && !prefersReducedMotion,
    enableCustomCursor: hasFinePointer && !prefersReducedMotion,
    enableBackdropBlur: tier === 'high',
  }

  return cachedProfile
}

export function supportsWebGL() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}
