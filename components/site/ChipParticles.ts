import * as THREE from 'three';

// Sample the constructed chip itself, including its pins, capacitor banks,
// socket and silicon face. Instanced components share geometry but have their
// own surface transforms.
export function chipParticles(root: THREE.Group) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert();
  const positions: number[] = [];
  const colors: number[] = [];
  const normals: number[] = [];
  const seeds: number[] = [];
  const instance = new THREE.Matrix4();
  const transform = new THREE.Matrix4();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const edge = new THREE.Vector3(), normal = new THREE.Vector3();
  const point = new THREE.Vector3();
  const tint = new THREE.Color();
  const ice = new THREE.Color(0xb6d7ff);
  const siliconBlue = new THREE.Color(0x2868cd);
  const deepBlue = new THREE.Color(0x244fa3);
  const base = new THREE.Color();
  const uvA = new THREE.Vector2(), uvB = new THREE.Vector2(), uvC = new THREE.Vector2();
  let seed = 8723;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  root.traverse(object => {
    if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
    const material = object.material as THREE.MeshBasicMaterial;
    const vertices = object.geometry.getAttribute('position');
    const uv = object.geometry.getAttribute('uv');
    const index = object.geometry.index;
    const image = material.map?.image;
    const texture = image instanceof HTMLCanvasElement
      ? image.getContext('2d')?.getImageData(0, 0, image.width, image.height)
      : undefined;
    const count = object instanceof THREE.InstancedMesh ? object.count : 1;
    const density = object instanceof THREE.InstancedMesh ? 430 : texture ? 340 : 220;
    for (let i = 0; i < count; i++) {
      transform.multiplyMatrices(inverse, object.matrixWorld);
      if (object instanceof THREE.InstancedMesh) {
        object.getMatrixAt(i, instance);
        transform.multiply(instance);
      }
      for (let j = 0; j < (index?.count ?? vertices.count); j += 3) {
        const ia = index ? index.getX(j) : j;
        const ib = index ? index.getX(j + 1) : j + 1;
        const ic = index ? index.getX(j + 2) : j + 2;
        a.fromBufferAttribute(vertices, ia).applyMatrix4(transform);
        b.fromBufferAttribute(vertices, ib).applyMatrix4(transform);
        c.fromBufferAttribute(vertices, ic).applyMatrix4(transform);
        if (texture) {
          uvA.fromBufferAttribute(uv, ia);
          uvB.fromBufferAttribute(uv, ib);
          uvC.fromBufferAttribute(uv, ic);
        }
        normal.subVectors(b, a).cross(edge.subVectors(c, a));
        const area = normal.length() * .5;
        normal.normalize();
        const samples = Math.floor(area * density * (.65 + .35 * Math.abs(normal.z)) + random());
        const offsetU = random(), offsetV = random();
        const jitter = .65 / Math.sqrt(Math.max(1, samples));
        for (let k = 0; k < samples; k++) {
          // A low-discrepancy pattern keeps particles evenly distributed,
          // including on long, narrow surfaces like the processor pins.
          let u = (1 + offsetU + k * .754877666 + (random() - .5) * jitter) % 1;
          let v = (1 + offsetV + k * .569840296 + (random() - .5) * jitter) % 1;
          if (u + v > 1) { u = 1 - u; v = 1 - v; }
          const w = 1 - u - v;
          point.copy(a).multiplyScalar(w).addScaledVector(b, u).addScaledVector(c, v);
          positions.push(point.x, point.y, point.z);
          normals.push(normal.x, normal.y, normal.z);
          base.copy(material.color);
          if (texture) {
            const x = Math.min(texture.width - 1, Math.max(0, Math.floor((uvA.x * w + uvB.x * u + uvC.x * v) * texture.width)));
            const y = Math.min(texture.height - 1, Math.max(0, Math.floor((1 - uvA.y * w - uvB.y * u - uvC.y * v) * texture.height)));
            const pixel = (y * texture.width + x) * 4;
            const brightness = (texture.data[pixel] * .22 + texture.data[pixel + 1] * .68 + texture.data[pixel + 2] * .1) / 255;
            tint.copy(siliconBlue).lerp(ice, THREE.MathUtils.clamp((brightness - .12) * 2.1 + random() * .08, .08, .95));
          } else {
            const brightness = (base.r + base.g + base.b) / 3;
            tint.copy(deepBlue).lerp(ice, .14 + brightness * .62 + random() * .14);
          }
          tint.multiplyScalar(.72 + Math.max(0, normal.z) * .28 + random() * .15);
          colors.push(tint.r, tint.g, tint.b);
          seeds.push(random());
        }
      }
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('aSurfaceNormal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1));
  return geometry;
}

export function chipParticleMaterial(uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: true,
    vertexColors: true,
    vertexShader: `
      uniform vec2 uPointer;
      uniform vec2 uViewport;
      uniform float uRadius;
      uniform float uBreak;
      uniform float uTime;
      uniform float uPixelRatio;
      uniform float uHover;
      uniform float uMotion;
      attribute float aSeed;
      attribute vec3 aSurfaceNormal;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        vec4 clip = projectionMatrix * view;
        vec3 surfaceNormal = normalize(normalMatrix * aSurfaceNormal);
        float facing = dot(surfaceNormal, normalize(-view.xyz));
        vec2 pixel = (clip.xy / clip.w * .5 + .5) * uViewport;
        vec2 delta = pixel - uPointer;
        float distanceToPointer = length(delta);
        float hover = (1. - smoothstep(0., uRadius, distanceToPointer)) * uHover;
        float force = hover * hover;
        float angle = aSeed * 138.27 + uTime * .8;
        vec2 direction = delta / max(distanceToPointer, 1.);
        vec2 drift = vec2(cos(angle), sin(angle));
        // The particle positions themselves bend, drift and reform.
        vec2 ripple = vec2(sin(position.y * 2.5 + position.x + uTime * 1.55),
                           cos(position.x * 2.4 - position.y + uTime * 1.2));
        vec2 tangent = vec2(-direction.y, direction.x);
        vec2 offset = ripple * (1.35 + aSeed * .8) * uMotion
          + direction * force * (10. + aSeed * aSeed * 84.)
          + tangent * force * sin(position.x * 2. + uTime * 2.) * 18.
          + drift * (force * 12. + uBreak * (18. + aSeed * 65.));
        clip.xy += offset * uPixelRatio * 2. / uViewport * clip.w;
        gl_Position = clip;
        float pixelsPerUnit = projectionMatrix[1][1] * uViewport.y / max(2. * -view.z, .01);
        gl_PointSize = clamp(pixelsPerUnit * (.04 + .012 * aSeed), 1., 3.0 * uPixelRatio);
        vAlpha = smoothstep(-.04, .16, facing) * (.83 + aSeed * .17);
        vColor = color;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float r = length(gl_PointCoord - .5);
        float alpha = 1. - smoothstep(.23, .5, r);
        if (alpha * vAlpha < .01) discard;
        gl_FragColor = vec4(vColor, alpha * vAlpha);
        #include <colorspace_fragment>
      }
    `,
  });
}

