import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

export const GlobalAnimatedBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check device capabilities and user preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // Theme-adaptive colors
    const contrastColor = isDark ? 0xEFEDE6 : 0x000000;
    const contrastOpacity = isDark ? 0.38 : 0.28;

    // Initialize Three.js Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      container.appendChild(renderer.domElement);
    } catch {
      // Fallback silently without throwing
      return;
    }

    // Strict Brand Lighting: Warm White (#EFEDE6), Black (#000000), Cherry Red (#CD0000)
    const ambientLight = new THREE.AmbientLight(0xEFEDE6, isDark ? 1.5 : 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xCD0000, isDark ? 2.4 : 2.0);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(contrastColor, 0.8);
    dirLight2.position.set(-6, -8, 4);
    scene.add(dirLight2);

    // Global World Group containing all distributed sculptures along the vertical scroll corridor
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Track disposables for clean teardown
    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // Helper to register disposable items
    const track = <G extends THREE.BufferGeometry, M extends THREE.Material>(geo: G, mat: M) => {
      geometriesToDispose.push(geo);
      materialsToDispose.push(mat);
    };

    // -------------------------------------------------------------
    // SECTION 0: HERO (y = 0)
    // Abstract wireframe icosahedron with dual orbiting torus rings
    // -------------------------------------------------------------
    const heroGroup = new THREE.Group();
    heroGroup.position.set(0, 0, 0);

    const icoGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const icoWireGeo = new THREE.WireframeGeometry(icoGeo);
    const icoMat = new THREE.LineBasicMaterial({
      color: contrastColor,
      transparent: true,
      opacity: contrastOpacity + 0.04,
    });
    track(icoGeo, icoMat);
    geometriesToDispose.push(icoWireGeo);
    const icoWire = new THREE.LineSegments(icoWireGeo, icoMat);
    heroGroup.add(icoWire);

    // Cherry Red Node Vertices on Icosahedron
    const icoPointsGeo = new THREE.BufferGeometry();
    icoPointsGeo.setAttribute('position', icoGeo.getAttribute('position'));
    const icoPointsMat = new THREE.PointsMaterial({
      color: 0xCD0000,
      size: 0.08,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.65,
    });
    track(icoPointsGeo, icoPointsMat);
    const icoPoints = new THREE.Points(icoPointsGeo, icoPointsMat);
    heroGroup.add(icoPoints);

    // Orbiting Torus Ring 1
    const ring1Geo = new THREE.TorusGeometry(2.3, 0.016, 12, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity });
    track(ring1Geo, ring1Mat);
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    heroGroup.add(ring1);

    // Orbiting Torus Ring 2 (Cherry Red)
    const ring2Geo = new THREE.TorusGeometry(2.6, 0.018, 12, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.45 });
    track(ring2Geo, ring2Mat);
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 4;
    heroGroup.add(ring2);

    worldGroup.add(heroGroup);

    // -------------------------------------------------------------
    // SECTION 1: ABOUT (y = -4.5)
    // Wireframe dodecahedron & architectural planes
    // -------------------------------------------------------------
    const aboutGroup = new THREE.Group();
    aboutGroup.position.set(1.5, -4.5, -0.5);

    const dodecaGeo = new THREE.DodecahedronGeometry(1.4, 0);
    const dodecaWireGeo = new THREE.WireframeGeometry(dodecaGeo);
    const dodecaMat = new THREE.LineBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity });
    track(dodecaGeo, dodecaMat);
    geometriesToDispose.push(dodecaWireGeo);
    const dodecaMesh = new THREE.LineSegments(dodecaWireGeo, dodecaMat);
    aboutGroup.add(dodecaMesh);

    // Cherry Red Ring Frame around Dodecahedron
    const aboutRingGeo = new THREE.RingGeometry(1.9, 1.94, 48);
    const aboutRingMat = new THREE.MeshBasicMaterial({
      color: 0xCD0000,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    track(aboutRingGeo, aboutRingMat);
    const aboutRing = new THREE.Mesh(aboutRingGeo, aboutRingMat);
    aboutGroup.add(aboutRing);

    worldGroup.add(aboutGroup);

    // -------------------------------------------------------------
    // SECTION 2: SKILLS & TECH (y = -9.0)
    // 3D Matrix & Tech Cube Coordinate Grid
    // -------------------------------------------------------------
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(-1.6, -9.0, -0.4);

    const cubeGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const cubeWireGeo = new THREE.WireframeGeometry(cubeGeo);
    const cubeMat = new THREE.LineBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity + 0.04 });
    track(cubeGeo, cubeMat);
    geometriesToDispose.push(cubeWireGeo);
    const cubeMesh = new THREE.LineSegments(cubeWireGeo, cubeMat);
    skillsGroup.add(cubeMesh);

    // Nested Inner Cherry Red Cube
    const innerCubeGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
    const innerCubeWireGeo = new THREE.WireframeGeometry(innerCubeGeo);
    const innerCubeMat = new THREE.LineBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.5 });
    track(innerCubeGeo, innerCubeMat);
    geometriesToDispose.push(innerCubeWireGeo);
    const innerCubeMesh = new THREE.LineSegments(innerCubeWireGeo, innerCubeMat);
    skillsGroup.add(innerCubeMesh);

    worldGroup.add(skillsGroup);

    // -------------------------------------------------------------
    // SECTION 3: SERVICES (y = -13.5)
    // Diamond Octahedron & Gyroscopic Interlocking Rings
    // -------------------------------------------------------------
    const servicesGroup = new THREE.Group();
    servicesGroup.position.set(1.6, -13.5, -0.6);

    const octGeo = new THREE.OctahedronGeometry(1.5, 0);
    const octWireGeo = new THREE.WireframeGeometry(octGeo);
    const octMat = new THREE.LineBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity + 0.02 });
    track(octGeo, octMat);
    geometriesToDispose.push(octWireGeo);
    const octMesh = new THREE.LineSegments(octWireGeo, octMat);
    servicesGroup.add(octMesh);

    const gyroRingGeo = new THREE.TorusGeometry(2.1, 0.018, 12, 60);
    const gyroRingMat = new THREE.MeshBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.4 });
    track(gyroRingGeo, gyroRingMat);
    const gyroRing = new THREE.Mesh(gyroRingGeo, gyroRingMat);
    gyroRing.rotation.x = Math.PI / 4;
    servicesGroup.add(gyroRing);

    worldGroup.add(servicesGroup);

    // -------------------------------------------------------------
    // SECTION 4: PROJECTS (y = -18.0)
    // 3D Perspective Wireframe Frames & Orbital Nodes
    // -------------------------------------------------------------
    const projectsGroup = new THREE.Group();
    projectsGroup.position.set(-1.4, -18.0, -0.5);

    const frameGeo = new THREE.BoxGeometry(2.2, 1.4, 0.4);
    const frameWireGeo = new THREE.WireframeGeometry(frameGeo);
    const frameMat = new THREE.LineBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity + 0.07 });
    track(frameGeo, frameMat);
    geometriesToDispose.push(frameWireGeo);
    const frameMesh = new THREE.LineSegments(frameWireGeo, frameMat);
    projectsGroup.add(frameMesh);

    // Floating Cherry Red Prism
    const prismGeo = new THREE.ConeGeometry(0.7, 1.2, 4);
    const prismWireGeo = new THREE.WireframeGeometry(prismGeo);
    const prismMat = new THREE.LineBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.55 });
    track(prismGeo, prismMat);
    geometriesToDispose.push(prismWireGeo);
    const prismMesh = new THREE.LineSegments(prismWireGeo, prismMat);
    prismMesh.position.set(1.5, 0.3, 0.2);
    projectsGroup.add(prismMesh);

    worldGroup.add(projectsGroup);

    // -------------------------------------------------------------
    // SECTION 5: DATA LAB (y = -22.5)
    // 3D Data Constellation & Metric Lattice
    // -------------------------------------------------------------
    const dataGroup = new THREE.Group();
    dataGroup.position.set(1.3, -22.5, -0.4);

    const dataNodeCount = 18;
    const dataPositions = new Float32Array(dataNodeCount * 3);
    const dataNodeGroup = new THREE.Group();

    for (let i = 0; i < dataNodeCount; i++) {
      const x = (Math.sin(i * 1.3) * 1.4) + (Math.random() - 0.5) * 0.4;
      const y = (Math.cos(i * 0.9) * 1.1) + (Math.random() - 0.5) * 0.4;
      const z = (Math.sin(i * 0.7) * 0.9) + (Math.random() - 0.5) * 0.3;
      dataPositions[i * 3] = x;
      dataPositions[i * 3 + 1] = y;
      dataPositions[i * 3 + 2] = z;

      // Cherry Red vs Contrast Node Spheres
      const isCherry = i % 3 === 0;
      const sGeo = new THREE.SphereGeometry(isCherry ? 0.07 : 0.045, 8, 8);
      const sMat = new THREE.MeshBasicMaterial({
        color: isCherry ? 0xCD0000 : contrastColor,
        transparent: true,
        opacity: isCherry ? 0.8 : (isDark ? 0.6 : 0.45),
      });
      track(sGeo, sMat);
      const sMesh = new THREE.Mesh(sGeo, sMat);
      sMesh.position.set(x, y, z);
      dataNodeGroup.add(sMesh);
    }
    dataGroup.add(dataNodeGroup);

    // Connected Lattice Lines Between Nearby Nodes
    const lineIndices: number[] = [];
    for (let i = 0; i < dataNodeCount; i++) {
      for (let j = i + 1; j < dataNodeCount; j++) {
        const dx = dataPositions[i * 3] - dataPositions[j * 3];
        const dy = dataPositions[i * 3 + 1] - dataPositions[j * 3 + 1];
        const dz = dataPositions[i * 3 + 2] - dataPositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.35) {
          lineIndices.push(i, j);
        }
      }
    }

    const latticeGeo = new THREE.BufferGeometry();
    latticeGeo.setAttribute('position', new THREE.BufferAttribute(dataPositions, 3));
    latticeGeo.setIndex(lineIndices);
    const latticeMat = new THREE.LineBasicMaterial({
      color: contrastColor,
      transparent: true,
      opacity: isDark ? 0.32 : 0.22,
    });
    track(latticeGeo, latticeMat);
    const latticeLines = new THREE.LineSegments(latticeGeo, latticeMat);
    dataGroup.add(latticeLines);

    worldGroup.add(dataGroup);

    // -------------------------------------------------------------
    // SECTION 6: JOURNEY & EDUCATION (y = -27.0)
    // 3D Timeline Spline & Orbiting Milestones
    // -------------------------------------------------------------
    const journeyGroup = new THREE.Group();
    journeyGroup.position.set(-1.2, -27.0, -0.5);

    const spineGeo = new THREE.CylinderGeometry(0.015, 0.015, 3.2, 8);
    const spineMat = new THREE.MeshBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity + 0.07 });
    track(spineGeo, spineMat);
    const spine = new THREE.Mesh(spineGeo, spineMat);
    journeyGroup.add(spine);

    // Milestone Nodes orbiting the timeline
    const milestoneGroup = new THREE.Group();
    for (let m = 0; m < 4; m++) {
      const my = (m - 1.5) * 0.8;
      const mGeo = new THREE.TorusGeometry(0.4, 0.014, 8, 32);
      const mMat = new THREE.MeshBasicMaterial({
        color: m === 0 || m === 3 ? 0xCD0000 : contrastColor,
        transparent: true,
        opacity: 0.5,
      });
      track(mGeo, mMat);
      const mRing = new THREE.Mesh(mGeo, mMat);
      mRing.position.y = my;
      mRing.rotation.x = Math.PI / 2;
      milestoneGroup.add(mRing);
    }
    journeyGroup.add(milestoneGroup);

    worldGroup.add(journeyGroup);

    // -------------------------------------------------------------
    // SECTION 7: WHY ME & PROCESS (y = -31.5)
    // Interlocking Engineering Polyhedra
    // -------------------------------------------------------------
    const processGroup = new THREE.Group();
    processGroup.position.set(1.4, -31.5, -0.6);

    const tetraGeo = new THREE.TetrahedronGeometry(1.4, 0);
    const tetraWireGeo = new THREE.WireframeGeometry(tetraGeo);
    const tetraMat = new THREE.LineBasicMaterial({ color: contrastColor, transparent: true, opacity: contrastOpacity + 0.02 });
    track(tetraGeo, tetraMat);
    geometriesToDispose.push(tetraWireGeo);
    const tetraMesh = new THREE.LineSegments(tetraWireGeo, tetraMat);
    processGroup.add(tetraMesh);

    const processRingGeo = new THREE.TorusGeometry(1.8, 0.016, 10, 48);
    const processRingMat = new THREE.MeshBasicMaterial({ color: 0xCD0000, transparent: true, opacity: 0.45 });
    track(processRingGeo, processRingMat);
    const processRing = new THREE.Mesh(processRingGeo, processRingMat);
    processGroup.add(processRing);

    worldGroup.add(processGroup);

    // -------------------------------------------------------------
    // SECTION 8: CONTACT & FOOTER (y = -36.0)
    // Dark Scene Monolith with Glowing Cherry Red Wireframes
    // -------------------------------------------------------------
    const contactGroup = new THREE.Group();
    contactGroup.position.set(0, -36.0, -0.2);

    const darkIcoGeo = new THREE.IcosahedronGeometry(1.8, 1);
    const darkIcoWireGeo = new THREE.WireframeGeometry(darkIcoGeo);
    const darkIcoMat = new THREE.LineBasicMaterial({
      color: 0xCD0000,
      transparent: true,
      opacity: 0.75,
    });
    track(darkIcoGeo, darkIcoMat);
    geometriesToDispose.push(darkIcoWireGeo);
    const darkIcoMesh = new THREE.LineSegments(darkIcoWireGeo, darkIcoMat);
    contactGroup.add(darkIcoMesh);

    // Inner Warm White Core Wireframe
    const darkCoreGeo = new THREE.OctahedronGeometry(0.9, 0);
    const darkCoreWireGeo = new THREE.WireframeGeometry(darkCoreGeo);
    const darkCoreMat = new THREE.LineBasicMaterial({
      color: 0xEFEDE6,
      transparent: true,
      opacity: 0.5,
    });
    track(darkCoreGeo, darkCoreMat);
    geometriesToDispose.push(darkCoreWireGeo);
    const darkCoreMesh = new THREE.LineSegments(darkCoreWireGeo, darkCoreMat);
    contactGroup.add(darkCoreMesh);

    // Dual Glowing Cherry Red Concentric Rings
    const darkRingGeo = new THREE.TorusGeometry(2.6, 0.022, 12, 64);
    const darkRingMat = new THREE.MeshBasicMaterial({
      color: 0xCD0000,
      transparent: true,
      opacity: 0.8,
    });
    track(darkRingGeo, darkRingMat);
    const darkRing = new THREE.Mesh(darkRingGeo, darkRingMat);
    darkRing.rotation.x = Math.PI / 3;
    contactGroup.add(darkRing);

    worldGroup.add(contactGroup);

    // -------------------------------------------------------------
    // GLOBAL 3D PARTICLE FIELD (Drifting along entire scroll height)
    // -------------------------------------------------------------
    const particleCount = isMobile ? 60 : 130;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cherryRGB = new THREE.Color(0xCD0000);
    const contrastRGB = new THREE.Color(isDark ? 0xEFEDE6 : 0x000000);

    for (let i = 0; i < particleCount; i++) {
      // Spread across x [-4, 4], y [3, -39], z [-2, 2]
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = 3 - Math.random() * 42;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4;

      const isCherry = Math.random() < 0.25;
      const c = isCherry ? cherryRGB : contrastRGB;
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.045 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    track(particleGeo, particleMat);
    const globalParticles = new THREE.Points(particleGeo, particleMat);
    scene.add(globalParticles);

    // -------------------------------------------------------------
    // INTERACTION & SCROLL LERP ENGINE
    // -------------------------------------------------------------
    let targetScroll = 0;
    let currentScroll = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, scrollY / maxScroll));
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    handleScroll(); // Initial position

    // -------------------------------------------------------------
    // ANIMATION RAF LOOP
    // -------------------------------------------------------------
    let frameId: number;
    const clock = new THREE.Clock();
    let isVisible = true;

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth Lerp scroll progress (scroll-linked travel down the 3D corridor)
      currentScroll += (targetScroll - currentScroll) * 0.06;

      // Smooth Lerp cursor parallax
      if (!isMobile && !prefersReducedMotion) {
        currentMouseX += (targetMouseX - currentMouseX) * 0.05;
        currentMouseY += (targetMouseY - currentMouseY) * 0.05;
      }

      // Camera coordinates linked to scroll & mouse
      const scrollYTarget = -currentScroll * 36.0;
      camera.position.y = scrollYTarget;
      camera.position.x = currentMouseX * 0.7;
      camera.position.z = 8.5 + currentMouseY * 0.4;
      camera.lookAt(0, scrollYTarget, 0);

      if (!prefersReducedMotion) {
        // Continuous slow rotations of individual sculptures
        heroGroup.rotation.y = elapsed * 0.12;
        ring1.rotation.z = elapsed * 0.16;
        ring2.rotation.x = elapsed * -0.14;

        aboutGroup.rotation.y = elapsed * -0.1;
        aboutGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.15;
        aboutRing.rotation.z = elapsed * 0.18;

        skillsGroup.rotation.y = elapsed * 0.14;
        skillsGroup.rotation.x = elapsed * 0.1;
        innerCubeMesh.rotation.y = -elapsed * 0.22;

        servicesGroup.rotation.y = elapsed * -0.15;
        gyroRing.rotation.z = elapsed * 0.25;

        projectsGroup.rotation.y = elapsed * 0.11;
        prismMesh.rotation.x = elapsed * 0.3;

        dataGroup.rotation.y = elapsed * 0.08;
        dataGroup.position.x = 1.3 + Math.sin(elapsed * 0.7) * 0.1;

        milestoneGroup.rotation.y = elapsed * 0.2;

        processGroup.rotation.y = elapsed * -0.12;
        processRing.rotation.x = elapsed * 0.18;

        contactGroup.rotation.y = elapsed * 0.15;
        darkRing.rotation.z = -elapsed * 0.2;
        darkCoreMesh.rotation.x = elapsed * 0.25;

        // Subtle particle drift
        globalParticles.rotation.y = elapsed * 0.015;
      }

      renderer.render(scene, camera);
    };

    animate();

    // -------------------------------------------------------------
    // RESIZE LISTENER
    // -------------------------------------------------------------
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // -------------------------------------------------------------
    // CLEANUP DISPOSAL
    // -------------------------------------------------------------
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(frameId);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());

      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer?.dispose();
    };
  }, [theme, isDark]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    />
  );
};
