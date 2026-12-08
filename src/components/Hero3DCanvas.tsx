import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const Hero3DCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGLError, setHasWebGLError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
      container.appendChild(renderer.domElement);
    } catch {
      setHasWebGLError(true);
      return;
    }

    // Studio Lighting in warm white, black depth, cherry red highlights
    const ambientLight = new THREE.AmbientLight(0xEFEDE6, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xCD0000, 2.5);
    dirLight1.position.set(4, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x000000, 1.2);
    dirLight2.position.set(-4, -3, 2);
    scene.add(dirLight2);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Central Architectural Polyhedron (Wireframe in Black & Cherry Red vertices)
    const icoGeo = new THREE.IcosahedronGeometry(1.65, 1);
    
    // Solid core (Translucent warm white with subtle black shade)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xEFEDE6,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(icoGeo, coreMat);
    group.add(coreMesh);

    // Crisp wireframe in Black (#000000)
    const wireGeo = new THREE.WireframeGeometry(icoGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x000000,
      linewidth: 1.5,
      transparent: true,
      opacity: 0.65,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wireMesh);

    // Cherry Red Node Vertices (#CD0000)
    const vertGeo = new THREE.BufferGeometry();
    const posAttr = icoGeo.getAttribute('position');
    vertGeo.setAttribute('position', posAttr);
    const vertMat = new THREE.PointsMaterial({
      color: 0xCD0000,
      size: 0.12,
      sizeAttenuation: true,
    });
    const vertPoints = new THREE.Points(vertGeo, vertMat);
    group.add(vertPoints);

    // 2. Orbital Torus Ring 1 (Black, inclined)
    const ringGeo1 = new THREE.TorusGeometry(2.3, 0.02, 16, 80);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.5 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    group.add(ring1);

    // 3. Orbital Torus Ring 2 (Cherry Red, perpendicular)
    const ringGeo2 = new THREE.TorusGeometry(2.6, 0.022, 16, 80);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.75 });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    group.add(ring2);

    // 4. Floating 3D Data Bars / Columns around the sculpture
    const barHeights = [0.5, 0.9, 1.4, 0.7, 1.1];
    const barsGroup = new THREE.Group();
    barsGroup.position.set(1.9, -1.3, -0.4);

    const barGeometries: THREE.BoxGeometry[] = [];
    const barMaterials: THREE.MeshStandardMaterial[] = [];
    const bars: THREE.Mesh[] = [];

    barHeights.forEach((h, i) => {
      const bGeo = new THREE.BoxGeometry(0.16, h, 0.16);
      barGeometries.push(bGeo);
      const isCherry = i === 2 || i === 4;
      const bMat = new THREE.MeshStandardMaterial({
        color: isCherry ? 0xCD0000 : 0x000000,
        roughness: 0.3,
        metalness: 0.2,
      });
      barMaterials.push(bMat);
      const bar = new THREE.Mesh(bGeo, bMat);
      bar.position.set(i * 0.22 - 0.44, h / 2, 0);
      barsGroup.add(bar);
      bars.push(bar);
    });
    group.add(barsGroup);

    // 5. Floating Coordinate Marker Particles
    const particleCount = isMobile ? 35 : 70;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 10;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x000000,
      size: 0.04,
      transparent: true,
      opacity: 0.35,
    });
    const particles = new THREE.Points(particleGeo, pMat);
    scene.add(particles);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const w = rect.width || 1;
      const h = rect.height || 1;
      const nx = (e.clientX - rect.left) / w - 0.5;
      const ny = (e.clientY - rect.top) / h - 0.5;
      targetX = nx * 0.6;
      targetY = -ny * 0.5;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        group.rotation.y += (targetX - group.rotation.y) * 0.05 + 0.003;
        group.rotation.x += (targetY - group.rotation.x) * 0.05;

        ring1.rotation.z = elapsed * 0.15;
        ring2.rotation.x = elapsed * -0.18;

        bars.forEach((b, idx) => {
          b.position.y = barHeights[idx] / 2 + Math.sin(elapsed * 2.2 + idx * 0.7) * 0.05;
        });

        particles.rotation.y = elapsed * 0.01;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 400;
      const newHeight = container.clientHeight || 400;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);

      // Thorough WebGL disposal
      icoGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      vertGeo.dispose();
      vertMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      pMat.dispose();
      barGeometries.forEach((g) => g.dispose());
      barMaterials.forEach((m) => m.dispose());

      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer?.dispose();
    };
  }, []);

  if (hasWebGLError) {
    return (
      <div className="w-full h-full min-h-[380px] flex items-center justify-center p-6 border-2 border-dashed border-[#000000]/20 text-center font-mono text-xs text-[#000000]/60">
        <div>
          <span className="block text-[#CD0000] font-bold mb-1">ARCHITECTURAL MATRIX ACTIVE</span>
          <span>Zubair Ali // Web Development &amp; Data Analysis</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] select-none"
    />
  );
};
