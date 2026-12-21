import * as THREE from 'three';

// Sample the constructed chip itself, including its pins, capacitor banks,
// socket and silicon face. Instanced components share geometry but have their
// own surface transforms.
export function chipParticles(root: THREE.Group) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert();
  const positions: number[] = [];
  const colors: number[] = [];
  const seeds: number[] = [];
  const instance = new THREE.Matrix4();
  const transform = new THREE.Matrix4();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const edge = new THREE.Vector3(), normal = new THREE.Vector3();
  const point = new THREE.Vector3();
  const tint = new THREE.Color();
  const ice = new THREE.Color(0xb6d7ff);
  let seed = 8723;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  root.traverse(object => {
    if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
    const material = object.material as THREE.MeshStandardMaterial;
    const vertices = object.geometry.getAttribute('position');
    const index = object.geometry.index;
    const count = object instanceof THREE.InstancedMesh ? object.count : 1;
    for (let i = 0; i < count; i++) {
      transform.multiplyMatrices(inverse, object.matrixWorld);
      if (object instanceof THREE.InstancedMesh) {
        object.getMatrixAt(i, instance);
        transform.multiply(instance);
      }
      for (let j = 0; j < (index?.count ?? vertices.count); j += 3) {
        a.fromBufferAttribute(vertices, index ? index.getX(j) : j).applyMatrix4(transform);
        b.fromBufferAttribute(vertices, index ? index.getX(j + 1) : j + 1).applyMatrix4(transform);
        c.fromBufferAttribute(vertices, index ? index.getX(j + 2) : j + 2).applyMatrix4(transform);
        normal.subVectors(b, a).cross(edge.subVectors(c, a));
        const area = normal.length() * .5;
        normal.normalize();
        const samples = Math.floor(area * 130 + random());
        for (let k = 0; k < samples; k++) {
          let u = random(), v = random();
          if (u + v > 1) { u = 1 - u; v = 1 - v; }
          point.copy(a).multiplyScalar(1 - u - v).addScaledVector(b, u).addScaledVector(c, v);
          point.addScaledVector(normal, .008);
          positions.push(point.x, point.y, point.z);
          tint.copy(material.color).lerp(ice, .45 + random() * .35);
          tint.multiplyScalar(.45 + Math.max(0, normal.z) * .45 + random() * .2);
          colors.push(tint.r, tint.g, tint.b);
          seeds.push(random());
        }
      }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
  return geometry;
}

export function chipParticleMaterial(uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    vertexShader: `
      uniform vec2 uPointer;
      uniform vec2 uViewport;
      uniform float uRadius;
      uniform float uBreak;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uHover;
      attribute float aSeed;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        vec4 clip = projectionMatrix * view;
        vec2 pixel = (clip.xy / clip.w * .5 + .5) * uViewport;
        vec2 delta = pixel - uPointer;
        float distanceToPointer = length(delta);
        float hover = (1. - smoothstep(0., uRadius, distanceToPointer)) * uHover;
        float spread = max(hover, uBreak * (.35 + .65 * aSeed));
        float angle = aSeed * 138.27 + uTime * .35;
        vec2 direction = delta / max(distanceToPointer, 1.);
        vec2 drift = vec2(cos(angle), sin(angle));
        vec2 offset = (direction * 32. * hover + drift * (5. + 24. * aSeed)) * spread;
        clip.xy += offset * uPixelRatio * 2. / uViewport * clip.w;
        clip.z -= .012 * spread * clip.w;
        gl_Position = clip;
        gl_PointSize = clamp((1.12 + aSeed * .48 + spread * .22) * uPixelRatio, 1., 2.8);
        vAlpha = spread * (.42 + aSeed * .58);
        vColor = color;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float r = length(gl_PointCoord - .5);
        float alpha = 1. - smoothstep(.15, .5, r);
        if (alpha * vAlpha < .01) discard;
        gl_FragColor = vec4(vColor, alpha * vAlpha);
        #include <colorspace_fragment>
      }
    `,
  });
}

// A soft local highlight gives the lifted surface particles contrast.
export function shadeChipSurface(material: THREE.Material, uniforms: Record<string, THREE.IUniform>) {
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = `
      uniform vec2 uPointer;
      uniform float uRadius;
      uniform float uBreak;
      uniform float uHover;
      ${shader.fragmentShader}
    `.replace('#include <dithering_fragment>', `
      float hover = (1. - smoothstep(0., uRadius, distance(gl_FragCoord.xy, uPointer))) * uHover;
      gl_FragColor.rgb *= 1. - max(hover * hover * .24, uBreak * .22);
      #include <dithering_fragment>
    `);
  };
  material.customProgramCacheKey = () => 'chip-particle-shading';
}
