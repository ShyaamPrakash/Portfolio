'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { chipParticles, chipParticleMaterial } from './ChipParticles';

type Box = { at: [number, number, number]; size: [number, number, number] };
const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export function Flight() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = host.current;
    const story = container?.closest<HTMLElement>('.processor-story');
    if (!container || !story) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch { return; }

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 24, 85);
    const camera = new THREE.PerspectiveCamera(46, 1, .1, 420);
    const metal = new THREE.MeshPhongMaterial({ color: 0x838994, shininess: 80, specular: 0xffffff });
    const signal = new THREE.MeshPhongMaterial({ color: 0x244bff, emissive: 0x1939bf, shininess: 110 });
    const trace = new THREE.MeshBasicMaterial({ color: 0xa9c8ff });
    const materials: THREE.Material[] = [metal, signal, trace];
    const geometries = new Set<THREE.BufferGeometry>();
    const cube = new THREE.BoxGeometry(1, 1, 1);
    geometries.add(cube);
    const dummy = new THREE.Object3D();
    function boxes(parent: THREE.Group, material: THREE.Material, items: Box[]) {
      if (!items.length) return;
      const mesh = new THREE.InstancedMesh(cube, material, items.length);
      items.forEach(({ at, size }, i) => {
        dummy.position.set(...at); dummy.scale.set(...size); dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      parent.add(mesh);
    }
    function frame(size: number, thickness: number, depth: number) {
      const outer = size / 2, inner = outer - thickness;
      const shape = new THREE.Shape();
      shape.moveTo(-outer, -outer); shape.lineTo(outer, -outer); shape.lineTo(outer, outer); shape.lineTo(-outer, outer); shape.closePath();
      const hole = new THREE.Path();
      hole.moveTo(-inner, -inner); hole.lineTo(-inner, inner); hole.lineTo(inner, inner); hole.lineTo(inner, -inner); hole.closePath();
      shape.holes.push(hole);
      const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: .055, bevelSize: .055, bevelSegments: 2 });
      geometries.add(geometry);
      return geometry;
    }
    scene.add(new THREE.AmbientLight(0xffffff, .65));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(-6, 9, 12); scene.add(key);
    const rim = new THREE.DirectionalLight(0x8ab6ff, 1.1);
    rim.position.set(8, -4, 4); scene.add(rim);
    const light = new THREE.PointLight(0xb5d1ff, 65, 42, 1.3);
    camera.add(light); scene.add(camera);


    // Exposed silicon die, circuit substrate and a raised metal socket.
    const chip = new THREE.Group();
    // Keep the chip out of the first paint. GSAP sets the camera's initial
    // position on the next frame, so the default group position must not flash.
    chip.visible = false;
    const chipMetal = new THREE.MeshBasicMaterial({ color: 0xb1c6dd });
    const chipBoard = new THREE.MeshBasicMaterial({ color: 0x142338 });
    const chipCeramic = new THREE.MeshBasicMaterial({ color: 0xe1e9f8 });
    const substrate = new THREE.Mesh(frame(8.2, 2.3, .34), chipBoard);
    chip.add(substrate);
    const foundation = new THREE.Mesh(frame(8.3, .16, .18), chipMetal);
    foundation.position.z = -.18; chip.add(foundation);
    const bezel = new THREE.Mesh(frame(8.22, .36, .25), chipMetal);
    bezel.position.z = .28; chip.add(bezel);
    const dieSocket = new THREE.Mesh(frame(4.46, .48, .24), chipCeramic);
    dieSocket.position.z = .4; chip.add(dieSocket);
    const alloy = new THREE.MeshBasicMaterial({ color: 0x9db9ee });
    const board = new THREE.MeshBasicMaterial({ color: 0x728aa6 });
    materials.push(chipMetal, chipBoard, chipCeramic, alloy, board);
    const pins: Box[] = [], circuits: Box[] = [], pads: Box[] = [], components: Box[] = [];
    for (let i = 0; i < 48; i++) {
      const v = (i - 23.5) * .154;
      for (const side of [-1, 1]) {
        pins.push({ at: [v, side * 4.17, -.03], size: [.074, .48, .08] },
          { at: [side * 4.17, v, -.03], size: [.48, .074, .08] });
        if (Math.abs(v) < 1.75) {
          const length = .75 + (i % 5) * .13;
          circuits.push({ at: [v, side * (2.15 + length / 2), .38], size: [.022, length, .025] },
            { at: [side * (2.15 + length / 2), v, .38], size: [length, .022, .025] });
        }
      }
    }
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const u = x * (2.6 + i * .23);
        components.push({ at: [u, y * 3.15, .44], size: [.13, .38, .19] },
          { at: [x * 3.15, y * (2.1 + i * .17), .44], size: [.32, .1, .19] });
        pads.push({ at: [u, y * 3.38, .42], size: [.14, .08, .06] },
          { at: [u, y * 2.92, .42], size: [.14, .08, .06] });
      }
      pads.push({ at: [x * 3.68, y * 3.68, .43], size: [.31, .31, .09] });
    }
    boxes(chip, alloy, pins); boxes(chip, alloy, circuits);
    boxes(chip, chipCeramic, pads); boxes(chip, board, components);

    // Dense surface-mount banks, staggered alloy vias and fine substrate routing.
    const vias: Box[] = [], routes: Box[] = [], packages: Box[] = [], terminals: Box[] = [];
    for (let side = 0; side < 4; side++) {
      const bank = new THREE.Group();
      bank.rotation.z = side * Math.PI / 2;
      for (let i = 0; i < 30; i++) {
        const x = (i - 14.5) * .225;
        const y = 2.37 + (i % 4) * .085;
        vias.push({ at: [x, y, .365], size: [.065, .065, .035] });
        routes.push({ at: [x, y + .32, .36], size: [.015, .61, .017] },
          { at: [x + .07, y + .63, .36], size: [.15, .015, .017] });
        if (i % 2 === 0) {
          packages.push({ at: [x, 3.19, .44], size: [.125, .29, .14] });
          terminals.push({ at: [x, 3.055, .46], size: [.13, .055, .11] },
            { at: [x, 3.325, .46], size: [.13, .055, .11] });
        }
      }
      boxes(bank, alloy, vias); boxes(bank, alloy, routes);
      boxes(bank, board, packages); boxes(bank, chipCeramic, terminals);
      vias.length = routes.length = packages.length = terminals.length = 0;
      chip.add(bank);
    }
    // Extra concentric metal rims catch light around the exposed die.
    const trim = new THREE.Mesh(frame(4.52, .055, .055), chipMetal);
    trim.position.z = .69; chip.add(trim);
    const outerTrim = new THREE.Mesh(frame(7.55, .035, .035), alloy);
    outerTrim.position.z = .39; chip.add(outerTrim);
    // One uninterrupted die surface with a lithographic pattern.
    const silicon = new THREE.Group();
    const dieRim = new THREE.Mesh(frame(3.72, .105, .4), chipMetal);
    dieRim.position.z = .46; silicon.add(dieRim);
    const dieCanvas = document.createElement('canvas');
    dieCanvas.width = dieCanvas.height = 1024;
    const ctx = dieCanvas.getContext('2d');
    if (ctx) {
      ctx.scale(2, 2);
      const sheen = ctx.createLinearGradient(0, 0, 512, 512);
      sheen.addColorStop(0, '#07182e'); sheen.addColorStop(.3, '#274d8c');
      sheen.addColorStop(.65, '#0a1e4e'); sheen.addColorStop(1, '#5e8eb0');
      ctx.fillStyle = sheen; ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#9db5eb'; ctx.lineWidth = 2; ctx.strokeRect(17, 17, 478, 478);
      // A lithographic floorplan with dense memory banks and separate logic cores.
      for (let bank = 0; bank < 4; bank++) {
        const px = 33 + (bank % 2) * 260, py = 33 + Math.floor(bank / 2) * 228;
        ctx.fillStyle = '#152c4c'; ctx.fillRect(px, py, 186, 212);
        ctx.strokeStyle = '#809ed1'; ctx.lineWidth = .8; ctx.strokeRect(px, py, 186, 212);
        for (let row = 0; row < 6; row++) for (let col = 0; col < 3; col++) {
          const x = px + 5 + col * 60, y = py + 5 + row * 34;
          ctx.fillStyle = ['#153d85', '#5789c3', '#2457a3'][(col + row + bank) % 3];
          ctx.fillRect(x, y, 56, 30);
          ctx.strokeStyle = '#b1d1ed'; ctx.lineWidth = .65;
          for (let line = 0; line < 15; line++) {
            ctx.beginPath(); ctx.moveTo(x + 2, y + 1 + line * 1.9);
            ctx.lineTo(x + 54, y + 1 + line * 1.9); ctx.stroke();
          }
          ctx.fillStyle = '#10243f'; ctx.fillRect(x + 22, y, 4, 30);
        }
      }
      ctx.fillStyle = '#4c72aa'; ctx.fillRect(225, 33, 62, 440);
      for (let i = 0; i < 42; i++) {
        const y = 38 + i * 10.2;
        ctx.strokeStyle = i % 3 === 0 ? '#c2d1f4' : '#6788b8'; ctx.lineWidth = .7;
        ctx.beginPath(); ctx.moveTo(219, y); ctx.lineTo(238 + (i % 5) * 4, y);
        ctx.lineTo(263 - (i % 3) * 3, y + 5); ctx.lineTo(294, y + 5); ctx.stroke();
      }
      ctx.fillStyle = '#061329'; ctx.fillRect(74, 137, 364, 66);
      ctx.strokeStyle = '#9dbfff'; ctx.lineWidth = 1.5; ctx.strokeRect(74, 137, 364, 66);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#e3edff'; ctx.font = '700 23px "IBM Plex Mono", monospace';
      ctx.fillText('SOFTWARE SYSTEMS', 256, 165);
      ctx.fillStyle = '#90b4ff'; ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('ALGORITHMS  /  AI  /  BACKEND', 256, 187);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#131e38'; ctx.fillRect(35, 249, 440, 9);
      ctx.strokeStyle = '#c4ddfa'; ctx.lineWidth = .7;
      for (let i = 0; i < 82; i++) {
        const x = 39 + i * 5.3;
        ctx.beginPath(); ctx.moveTo(x, 249); ctx.lineTo(x, 258); ctx.stroke();
      }
      ctx.fillStyle = '#d9e9ff'; ctx.font = '13px monospace'; ctx.fillText('SP  /  SOFTWARE SYSTEMS', 25, 505);
    }
    const dieTexture = new THREE.CanvasTexture(dieCanvas);
    dieTexture.colorSpace = THREE.SRGBColorSpace;
    const dieMaterial = new THREE.MeshBasicMaterial({ map: dieTexture, color: 0x93b9ed });
    materials.push(dieMaterial);
    const dieSurface = new THREE.PlaneGeometry(3.51, 3.51);
    geometries.add(dieSurface);
    const siliconFace = new THREE.Mesh(dieSurface, dieMaterial);
    siliconFace.position.z = .865; silicon.add(siliconFace);

    const particleUniforms = {
      uPointer: { value: new THREE.Vector2(-10000, -10000) },
      uViewport: { value: new THREE.Vector2(1, 1) },
      uRadius: { value: 135 },
      uBreak: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uHover: { value: 0 },
      uMotion: { value: 1 },
    };
    const chipParticleInk = chipParticleMaterial(particleUniforms);
    for (const part of [chip, silicon]) {
      const geometry = chipParticles(part);
      // Retain the source geometry for sampling and disposal only. The visible
      // processor is made entirely from the independently moving points.
      part.traverse(object => {
        if (object instanceof THREE.Mesh) object.visible = false;
      });
      const cloud = new THREE.Points(geometry, chipParticleInk);
      cloud.frustumCulled = false;
      part.add(cloud);
      geometries.add(geometry);
    }
    materials.push(chipParticleInk);
    chip.add(silicon);
    scene.add(chip);

    const GATE_COUNT = 9;
    const GATE_FIRST = -14;
    const GATE_SPACING = 16;
    const gates = new THREE.Group();
    gates.visible = false;
    const frameGeometry = frame(8.2, .48, .75);
    const innerGeometry = frame(7.1, .075, .14);
    const trimGeometry = frame(8.7, .045, .1);
    for (let layer = 0; layer < GATE_COUNT; layer++) {
      const gate = new THREE.Group();
      gate.position.z = GATE_FIRST - layer * GATE_SPACING;
      gate.rotation.z = [-.12, .18, -.24, .34, -.1, .2, -.16, .26, -.08][layer];
      gate.add(new THREE.Mesh(frameGeometry, metal));
      const inner = new THREE.Mesh(innerGeometry, trace); inner.position.z = .83; gate.add(inner);
      const trim = new THREE.Mesh(trimGeometry, trace); trim.position.z = -.2; gate.add(trim);
      const contacts: Box[] = [], wires: Box[] = [], modules: Box[] = [];
      for (const side of [-1, 1]) {
        for (let i = 0; i < 17; i++) {
          const p = (i - 8) * .36;
          contacts.push({ at: [p, side * 4.07, 1], size: [.13, .25, .25] },
            { at: [side * 4.07, p, 1], size: [.25, .13, .25] });
        }
        for (const x of [-3.3, 3.3]) wires.push({ at: [x, side * 3.3, -8], size: [.025, .025, 16] });
        if (layer % 3 === 0) {
          for (let i = 0; i < 7; i++) modules.push({ at: [side * 4.65, (i - 3) * 1.1, .4], size: [.85, .72, .65] });
        } else if (layer % 3 === 1) {
          for (let i = 0; i < 13; i++) modules.push({ at: [(i - 6) * .6, side * 4.65, .4], size: [.3, .85, .7] });
        } else {
          modules.push({ at: [side * 4.7, 0, .4], size: [.35, 6.4, .6] });
        }
      }
      boxes(gate, trace, contacts); boxes(gate, trace, wires); boxes(gate, signal, modules);
      if (layer % 3 === 2) {
        const ring = new THREE.TorusGeometry(5.15, .04, 6, 96);
        geometries.add(ring); gate.add(new THREE.Mesh(ring, trace));
      }
      gates.add(gate);
    }
    scene.add(gates);
    const particlePositions = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      const angle = i * 2.399963;
      const radius = 4.7 + (i % 9) * .22;
      particlePositions.set([Math.cos(angle) * radius, Math.sin(angle) * radius, -10 - (i * 13.7) % 178], i * 3);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0x82a8ee, size: .038, transparent: true, opacity: .6 });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    gates.add(particles); geometries.add(particleGeometry); materials.push(particleMaterial);

    const PROJECTS_Z = -236;

    const resolution = container.clientWidth < 650 ? .19 : .23;
    const ascii = new AsciiEffect(renderer, ' .,:;+=itfLCG08@', { resolution, invert: true });
    renderer.domElement.className = 'processor-canvas';
    ascii.domElement.className = 'processor-ascii';
    ascii.domElement.style.color = '#b8d2ff';
    ascii.domElement.style.backgroundColor = '#101114';
    container.append(renderer.domElement, ascii.domElement);
    const measure = document.createElement('canvas').getContext('2d');
    let mobile = false;
    const travel = { z: 21, tilt: -.51, yaw: -.39, roll: -.24, opening: 0, blend: 0, mist: 0, zoom: 0, intro: 0 };
    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      mobile = width < 650;
      const pixelRatio = Math.min(devicePixelRatio || 1, mobile ? 1.6 : 2.2);
      renderer.setPixelRatio(pixelRatio);
      ascii.setSize(Math.max(1, width), Math.max(1, height));
      renderer.getDrawingBufferSize(particleUniforms.uViewport.value);
      particleUniforms.uPixelRatio.value = pixelRatio;
      particleUniforms.uRadius.value = Math.min(width * .3, 135) * pixelRatio;
      const table = ascii.domElement.querySelector('table');
      if (table && measure) {
        measure.font = `${2 / resolution}px Courier New`;
        table.style.letterSpacing = `${1 / resolution - measure.measureText('M').width}px`;
      }
      camera.aspect = width / Math.max(1, height);
      camera.fov = mobile ? 80 : 46;
      camera.updateProjectionMatrix();
      needsDraw = true;
    };
    let needsDraw = true;
    resize();
    const observer = new ResizeObserver(resize); observer.observe(container);
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    gsap.registerPlugin(ScrollTrigger);
    // One shared pacing factor slows every stage of the journey equally while
    // the story track in CSS adds extra scroll room on top of it.
    const journey = gsap.timeline({ scrollTrigger: {
      trigger: story, start: 'top top', end: 'bottom bottom', scrub: .7,
    } });
    // The name lockup lifts away before the camera arrives at the cobalt chip.
    journey.to(travel, { intro: 1, duration: .3, ease: 'none' }, 0)
      .to(travel, { tilt: 0, yaw: 0, roll: 0, z: 11, duration: .85, ease: 'sine.inOut' }, 0)
      .to(travel, { z: 2.4, opening: 1, blend: 1, duration: .55, ease: 'sine.inOut' })
      .to(travel, { z: -7, duration: .45, ease: 'sine.inOut' })
      .to(travel, { z: -13, duration: .35, ease: 'none' });
    for (let i = 0; i < GATE_COUNT; i++) journey
      .to(travel, { z: -22 - i * GATE_SPACING, roll: i % 2 ? -.055 : .055, duration: .5, ease: 'sine.inOut' })
      .to(travel, { z: -25 - i * GATE_SPACING, duration: .28, ease: 'none' });
    // Clear the last gate, let the ASCII pass dissolve, and approach one title
    // plane before the project reel takes over.
    journey
      .to(travel, { z: -184, blend: 0, mist: 1, roll: 0, duration: 1.15, ease: 'sine.inOut' })
      .to(travel, { z: -203, duration: 1, ease: 'sine.inOut' })
      .to(travel, { z: -218, duration: .55, ease: 'sine.inOut' })
      .to(travel, { zoom: 1, duration: 1.15, ease: 'sine.inOut' })
      .to(travel, { zoom: 1.04, duration: .35, ease: 'sine.inOut' })
      // Hold on the single title card for a beat before the project reel covers it.
      .to(travel, { zoom: 1.04, duration: 1.25, ease: 'none' });
    let visible = true, frameId = 0, last = 0;
    let pointerX = -10000, pointerY = -10000;
    const pointer = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    const leave = () => { pointerX = pointerY = -10000; };
    window.addEventListener('pointermove', pointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; needsDraw = true; });
    intersection.observe(container);
    const syncMotionPreference = () => {
      if (preference.matches) { journey.scrollTrigger?.disable(false); journey.pause(); }
      else { journey.scrollTrigger?.enable(); ScrollTrigger.refresh(); journey.scrollTrigger?.update(); }
      needsDraw = true;
    };
    syncMotionPreference();
    preference.addEventListener('change', syncMotionPreference);
    const draw = (time: number) => {
      frameId = requestAnimationFrame(draw);
      if (!visible || document.hidden || time - last < (mobile ? 50 : 40) || (preference.matches && !needsDraw)) return;
      last = time; needsDraw = false;
      const reduced = preference.matches;
      const state = reduced
        ? { z: 21, tilt: -.51, yaw: -.39, roll: -.24, opening: 0, blend: 0, mist: 0, zoom: 0, intro: 0 }
        : travel;
      story.style.setProperty('--intro-out', state.intro.toFixed(3));
      story.style.setProperty('--layer', ((GATE_FIRST - state.z) / GATE_SPACING).toFixed(3));
      chip.rotation.set(state.tilt, state.yaw, state.roll);
      silicon.position.set(state.opening * 7, state.opening * 2, state.opening * .6);
      chip.visible = state.z < 18.4 && state.z > -.8;
      gates.visible = state.opening > .24;
      story.style.setProperty('--project-word', smoothstep(-200, -218, state.z).toFixed(3));

      // Frame the title plane across phone and desktop aspect ratios.
      let cameraZ = state.z;
      if (state.zoom > 0) {
        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const wordDistance = Math.max(6.5, 5.5 / Math.tan(halfFov));
        const targetZ = PROJECTS_Z + wordDistance;
        cameraZ = -218 + (targetZ + 218) * Math.min(1, state.zoom);
      }
      camera.position.set(0, (1 - state.opening) * (mobile ? -.7 : 1.0), cameraZ - (mobile ? (1 - state.opening) * 2.5 : 0));
      camera.rotation.set(0, 0, state.opening > .9 ? state.roll : 0);

      const seconds = time * .001;
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.near = 24 + state.mist * 26;
        scene.fog.far = 85 + state.mist * 235;
      }

      const rect = container.getBoundingClientRect();
      const ratio = particleUniforms.uPixelRatio.value;
      const interactive = !reduced && !mobile && state.opening < .12;
      const hovering = interactive && pointerX >= rect.left && pointerX <= rect.right &&
        pointerY >= rect.top && pointerY <= rect.bottom;
      if (hovering) {
        const targetX = (pointerX - rect.left) * ratio;
        const targetY = (rect.bottom - pointerY) * ratio;
        const current = particleUniforms.uPointer.value;
        if (particleUniforms.uHover.value < .05) current.set(targetX, targetY);
        else current.set(current.x + (targetX - current.x) * .45, current.y + (targetY - current.y) * .45);
      }
      particleUniforms.uHover.value = reduced ? 0 :
        particleUniforms.uHover.value + ((hovering ? 1 : 0) - particleUniforms.uHover.value) * .32;
      particleUniforms.uBreak.value = reduced ? 0 : Math.sin(Math.PI * state.opening) * .6;
      particleUniforms.uTime.value = reduced ? 0 : seconds;
      particleUniforms.uMotion.value = reduced ? 0 : 1;
      renderer.setClearColor(0x000000, state.blend > .05 ? 1 : 0);
      renderer.domElement.style.opacity = String(1 - state.blend);
      ascii.domElement.style.opacity = String(state.blend);
      story.style.setProperty('--inside', String(state.blend));
      if (state.blend > .02) ascii.render(scene, camera);
      else renderer.render(scene, camera);
      container.dataset.ready = 'true';
    };
    frameId = requestAnimationFrame(draw);
    const onContextLost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frameId); container.dataset.ready = 'false'; };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    return () => {
      cancelAnimationFrame(frameId); journey.scrollTrigger?.kill(); journey.kill();
      observer.disconnect(); intersection.disconnect();
      window.removeEventListener('pointermove', pointer);
      document.documentElement.removeEventListener('pointerleave', leave);
      preference.removeEventListener('change', syncMotionPreference);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      geometries.forEach(geometry => geometry.dispose()); materials.forEach(material => material.dispose());
      scene.traverse(object => { if (object instanceof THREE.InstancedMesh) object.dispose(); });
      dieTexture.dispose(); renderer.dispose(); renderer.domElement.remove(); ascii.domElement.remove();
      story.style.removeProperty('--inside');
      story.style.removeProperty('--intro-out');
      story.style.removeProperty('--layer');
      story.style.removeProperty('--project-word');
    };
  }, []);

  return <div className="processor-render" ref={host} aria-hidden="true" />;
}
