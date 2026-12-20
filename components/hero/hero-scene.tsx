"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type HeroSceneProps = {
  onReady?: () => void;
  onError?: () => void;
};

type Theme = "dark" | "light";

type Palette = {
  orb: number;
  ring: number;
  ringFine: number;
  bead: number;
  dust: number;
  dustOpacity: number;
  additive: boolean;
  exposure: number;
  key: number;
  rim: number;
};

/**
 * "The Meridian" — a polished champagne sphere held inside a set of slowly
 * turning armillary rings. Built with raw three.js so the bundle stays small
 * and the React tree stays untouched.
 */
const PALETTE: Record<Theme, Palette> = {
  dark: {
    orb: 0xc4a261,
    ring: 0xd9bf8d,
    ringFine: 0xa98c56,
    bead: 0xf3ede0,
    dust: 0xd8be8c,
    dustOpacity: 0.58,
    additive: true,
    exposure: 1.12,
    key: 0xffe7c2,
    rim: 0xbcd0ff,
  },
  light: {
    orb: 0x7c6030,
    ring: 0x96773f,
    ringFine: 0x6f5a2e,
    bead: 0x4c3a18,
    dust: 0x6f5a2e,
    dustOpacity: 0.5,
    additive: false,
    exposure: 1.0,
    key: 0xfff2dc,
    rim: 0xdfe7ff,
  },
};

function readTheme(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

function createDustTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.55)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroScene({ onReady, onError }: HeroSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onError?.();
      return;
    }

    const canvas = renderer.domElement;
    canvas.className = "hero-canvas";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);

    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = PALETTE[readTheme()].exposure;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
    camera.position.set(0, 0, 8.8);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.035);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 1.05;
    room.dispose();
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbcd0ff, 1.0);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const palette = PALETTE[readTheme()];

    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color: palette.orb,
      metalness: 1,
      roughness: 0.16,
      clearcoat: 0.55,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.35,
    });

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: palette.ring,
      metalness: 1,
      roughness: 0.22,
      envMapIntensity: 1.25,
    });

    const ringFineMaterial = new THREE.MeshStandardMaterial({
      color: palette.ringFine,
      metalness: 1,
      roughness: 0.3,
      envMapIntensity: 1.15,
    });

    const beadMaterial = new THREE.MeshStandardMaterial({
      color: palette.bead,
      metalness: 0.85,
      roughness: 0.18,
      envMapIntensity: 1.2,
    });

    // world handles viewport layout; parallax handles pointer tilt;
    // pivot handles the entrance scale and floating motion.
    const world = new THREE.Group();
    const parallax = new THREE.Group();
    const pivot = new THREE.Group();
    world.add(parallax);
    parallax.add(pivot);
    scene.add(world);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.86, 96, 64), orbMaterial);
    pivot.add(orb);

    function addRing(
      radius: number,
      tube: number,
      tilt: [number, number, number],
      material: THREE.Material,
      dotRadius: number,
      dotAngle: number,
    ) {
      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.set(tilt[0], tilt[1], tilt[2]);
      const spin = new THREE.Group();
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 18, 220),
        material,
      );
      spin.add(torus);

      if (dotRadius > 0) {
        const bead = new THREE.Mesh(
          new THREE.SphereGeometry(dotRadius, 24, 18),
          beadMaterial,
        );
        bead.position.set(Math.cos(dotAngle) * radius, Math.sin(dotAngle) * radius, 0);
        spin.add(bead);
      }

      tiltGroup.add(spin);
      pivot.add(tiltGroup);
      return { tiltGroup, spin };
    }

    const ringA = addRing(1.32, 0.018, [1.24, 0.2, 0.1], ringMaterial, 0.058, 2.35);

    // Double ring: a thick rail with a fine outer companion.
    const ringB = addRing(1.86, 0.013, [-0.55, 0.88, 0.2], ringMaterial, 0.042, 0.6);
    const ringBOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.0045, 10, 200),
      ringFineMaterial,
    );
    ringB.spin.add(ringBOuter);

    const ringC = addRing(2.48, 0.008, [1.5, -0.42, -0.32], ringFineMaterial, 0.036, 3.6);

    // Graduation ring: evenly spaced tiny beads, like markings on an astrolabe.
    const tickTilt = new THREE.Group();
    tickTilt.rotation.set(1.38, 0.16, -0.24);
    const tickSpin = new THREE.Group();
    const tickCount = 56;
    const tickGeometry = new THREE.SphereGeometry(0.017, 8, 6);
    const ticks = new THREE.InstancedMesh(tickGeometry, ringFineMaterial, tickCount);
    const matrix = new THREE.Matrix4();
    for (let index = 0; index < tickCount; index += 1) {
      const angle = (index / tickCount) * Math.PI * 2;
      matrix.makeTranslation(Math.cos(angle) * 2.8, Math.sin(angle) * 2.8, 0);
      ticks.setMatrixAt(index, matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    tickSpin.add(ticks);
    tickTilt.add(tickSpin);
    pivot.add(tickTilt);

    // Fine drifting dust.
    const dustTexture = createDustTexture();
    const dustCount = 170;
    const dustPositions = new Float32Array(dustCount * 3);
    let seed = 20261220;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    for (let index = 0; index < dustCount; index += 1) {
      const radius = 2.75 + random() * 1.5;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      dustPositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.86;
      dustPositions[index * 3 + 2] = radius * Math.cos(phi) * 0.8;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({
      color: palette.dust,
      map: dustTexture,
      size: 0.085,
      sizeAttenuation: true,
      transparent: true,
      opacity: palette.dustOpacity,
      depthWrite: false,
      blending: palette.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    pivot.add(dust);

    let targetScale = 1;
    let elapsed = 0;
    let ready = false;
    let running = false;
    let frame = 0;
    let last = 0;
    let inView = true;
    const pointer = { x: 0, y: 0 };

    const markReady = () => {
      if (ready) return;
      ready = true;
      canvas.dataset.ready = "true";
      onReady?.();
    };

    const renderOnce = () => {
      renderer.render(scene, camera);
      markReady();
    };

    const poseStatic = () => {
      ringA.spin.rotation.z = 0.9;
      ringB.spin.rotation.z = -0.55;
      ringC.spin.rotation.z = 0.7;
      tickSpin.rotation.z = 0.3;
      orb.rotation.set(0.15, 0.5, 0.05);
      dust.rotation.set(0.1, 0.4, 0);
      parallax.rotation.set(0.08, -0.2, 0);
    };

    const layout = () => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visibleHeight =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visibleWidth = visibleHeight * camera.aspect;
      const wide = window.matchMedia("(min-width: 768px)").matches;

      if (wide) {
        // Right-hand sculpture, mirroring the CSS glow and fallback. Kept in
        // the open upper-right field so the headline never crosses the orb.
        world.position.set((0.78 - 0.5) * visibleWidth, (0.5 - 0.36) * visibleHeight, 0);
        targetScale = visibleHeight * 0.09;
      } else {
        world.position.set(0, 0, 0);
        targetScale = (visibleWidth * 0.6) / 5.7;
      }

      if (reduce) {
        pivot.scale.setScalar(targetScale);
        renderOnce();
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      frame = requestAnimationFrame(tick);
      // rAF timestamps can precede the performance.now() captured in start()
      // on the first frame. Seed from `now` and never let the clock run back.
      if (!last) last = now;
      const delta = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      elapsed += delta;

      const intro = reduce ? 1 : Math.min(1, elapsed / 1.9);
      const eased = 1 - Math.pow(1 - intro, 3);

      pivot.scale.setScalar(targetScale * (0.82 + 0.18 * eased));
      pivot.position.y = Math.sin(elapsed * 0.55) * 0.05;

      parallax.rotation.y = THREE.MathUtils.lerp(
        parallax.rotation.y,
        pointer.x * 0.32,
        0.045,
      );
      parallax.rotation.x = THREE.MathUtils.lerp(
        parallax.rotation.x,
        pointer.y * 0.2,
        0.045,
      );

      orb.rotation.y += delta * 0.14;
      orb.rotation.x = Math.sin(elapsed * 0.3) * 0.12;
      ringA.spin.rotation.z += delta * 0.17;
      ringB.spin.rotation.z -= delta * 0.1;
      ringC.spin.rotation.z += delta * 0.06;
      tickSpin.rotation.z -= delta * 0.03;
      dust.rotation.y -= delta * 0.02;
      dust.rotation.x += delta * 0.005;

      renderer.render(scene, camera);
      markReady();
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const syncRunning = () => {
      if (inView && !document.hidden) start();
      else stop();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onVisibility = () => syncRunning();

    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      onError?.();
    };

    const applyTheme = (theme: Theme, rerender = true) => {
      const next = PALETTE[theme];
      orbMaterial.color.setHex(next.orb);
      ringMaterial.color.setHex(next.ring);
      ringFineMaterial.color.setHex(next.ringFine);
      beadMaterial.color.setHex(next.bead);
      dustMaterial.color.setHex(next.dust);
      dustMaterial.opacity = next.dustOpacity;
      dustMaterial.blending = next.additive
        ? THREE.AdditiveBlending
        : THREE.NormalBlending;
      dustMaterial.needsUpdate = true;
      keyLight.color.setHex(next.key);
      rimLight.color.setHex(next.rim);
      renderer.toneMappingExposure = next.exposure;
      if (reduce && rerender) renderOnce();
    };

    if (reduce) poseStatic();

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        syncRunning();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(host);

    const themeObserver = new MutationObserver(() => {
      applyTheme(readTheme());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    canvas.addEventListener("webglcontextlost", onContextLost, false);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduce) window.addEventListener("pointermove", onPointerMove, { passive: true });

    applyTheme(readTheme(), false);
    layout();
    if (reduce) renderOnce();
    else syncRunning();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost, false);
      document.removeEventListener("visibilitychange", onVisibility);
      if (!reduce) window.removeEventListener("pointermove", onPointerMove);

      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = (mesh as THREE.Mesh).material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else if (material) material.dispose();
      });
      // InstancedMesh geometry/material are covered above; dispose the dust sprite too.
      dustTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />;
}
