import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js hero sculpture (MSK-DESIGNS palette: #FF5C00 + charcoal/white).
 * Unfurls smoothly on page load, reacts to cursor tilt and scroll progress, and adapts to dark mode.
 */
export function ThreeHeroScene({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);

    const fitCameraToSculpture = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      const boundingRadius = 2.45; // outer torus ring (2.05) + tilt & particle margin
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const fitV = boundingRadius / Math.sin(vFov / 2);
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
      const fitH = boundingRadius / Math.sin(hFov / 2);
      camera.position.z = Math.max(fitV, fitH);
      camera.updateProjectionMatrix();
    };
    fitCameraToSculpture(width, height);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const root = new THREE.Group();
    root.scale.set(0.35, 0.35, 0.35);
    scene.add(root);

    // 1. Central electric-orange wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.45, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xff5c00,
      wireframe: true,
      transparent: true,
      opacity: 0.72,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    root.add(ico);

    // 2. Inner crisp core facet
    const coreGeo = new THREE.OctahedronGeometry(0.72, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff5c00,
      transparent: true,
      opacity: 0.16,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    // 3. Outer tilted charcoal/white torus orbit ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.022, 16, 100);
    const getInkHex = () =>
      document.documentElement.classList.contains('dark') ? 0xf5f4f0 : 0x111110;
    const ringMat = new THREE.MeshBasicMaterial({
      color: getInkHex(),
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.38;
    root.add(ring);

    // 4. Floating particle constellation
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xff5c00,
      size: 0.055,
      transparent: true,
      opacity: 0.78,
    });
    const points = new THREE.Points(pGeo, pMat);
    root.add(points);

    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.9;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.7;
    };
    const onScroll = () => {
      scrollFactor = Math.min(window.scrollY / 900, 1.5);
    };
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 240;
      fitCameraToSculpture(w, h);
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const themeObserver = new MutationObserver(() => {
      ringMat.color.setHex(getInkHex());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let scale = reduceMotion ? 1 : 0.35;
    const startTime = performance.now();

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const t = (now - startTime) * 0.001;

      scale += (1 - scale) * 0.065;
      root.scale.set(scale, scale, scale);

      if (!reduceMotion) {
        ico.rotation.y = t * 0.24 + scrollFactor * 1.4;
        ico.rotation.x = t * 0.14 + scrollFactor * 0.6;
        core.rotation.y = -t * 0.45;
        core.rotation.z = t * 0.3;
        ring.rotation.z = t * 0.28 + scrollFactor * 0.9;
        points.rotation.y = -t * 0.08 + scrollFactor * 0.4;
      }

      root.rotation.y += (targetX - root.rotation.y) * 0.06;
      root.rotation.x += (targetY - root.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      icoGeo.dispose();
      icoMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none mx-auto h-[180px] w-full max-w-[260px] sm:h-[220px] sm:max-w-[320px] md:h-[260px] md:max-w-[380px] lg:h-[440px] lg:max-w-none xl:h-[500px] ${className}`}
    />
  );
}
