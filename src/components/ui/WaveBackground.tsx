'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { isWebGLAvailable } from '../../utils/webgl';

interface WaveBackgroundProps {
  theme?: 'light' | 'dark';
  scale?: number;
  coverage?: number;
  cameraDistance?: number;
  backgroundColor?: string;
}

export function WaveBackground({
  theme = 'dark',
  scale = 1,
  coverage = 1,
  cameraDistance = 70,
  backgroundColor = ""
}: WaveBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !isWebGLAvailable()) return;

    let scene: THREE.Scene,
        camera: THREE.PerspectiveCamera,
        renderer: THREE.WebGLRenderer,
        plane: THREE.Points,
        geometry: THREE.PlaneGeometry,
        clock: THREE.Clock;

    let lastWidth = window.innerWidth;
    let lastHeight = window.innerHeight;
    let resizeTimeout: NodeJS.Timeout | null = null;

    const init = () => {
      scene = new THREE.Scene();

      // Get background color - use forest green theme colors
      const bgColor = backgroundColor || (theme === 'light'
        ? '#FAF8F3'  // cream-100
        : '#0F1F11'); // forest-900

      scene.background = new THREE.Color(bgColor);

      camera = new THREE.PerspectiveCamera(
        35,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.set(0, 20, cameraDistance);
      camera.lookAt(0, 0, 0);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
      });
      renderer.setSize(window.innerWidth, window.innerHeight);

      renderer.domElement.style.display = 'block';
      renderer.domElement.style.verticalAlign = 'top';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';

      containerRef.current?.appendChild(renderer.domElement);

      clock = new THREE.Clock();

      const basePlaneWidth = 120;
      const basePlaneHeight = 80;
      const baseWidthSegments = 150;
      const baseHeightSegments = 100;

      const planeWidth = basePlaneWidth * coverage * scale;
      const planeHeight = basePlaneHeight * coverage * scale;
      const widthSegments = Math.floor(baseWidthSegments * coverage);
      const heightSegments = Math.floor(baseHeightSegments * coverage);

      geometry = new THREE.PlaneGeometry(
        planeWidth,
        planeHeight,
        widthSegments,
        heightSegments
      );

      geometry.rotateX(-Math.PI / 3);

      // Use forest green theme colors for points
      const pointColor = theme === 'light'
        ? '#1F3D22'  // forest-700
        : '#5C8A5F'; // forest-400

      const material = new THREE.PointsMaterial({
        color: new THREE.Color(pointColor),
        size: 0.15,
        transparent: true,
        opacity: 0.6,
        fog: true
      });

      plane = new THREE.Points(geometry, material);
      scene.add(plane);

      scene.fog = new THREE.Fog(bgColor, 50, 120);
    };

    const onWindowResize = () => {
      if (!camera || !renderer) return;

      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
        resizeTimeout = null;
      }

      resizeTimeout = setTimeout(() => {
        const newWidth = window.innerWidth;
        const newHeight = window.innerHeight;

        const widthChange = Math.abs(newWidth - lastWidth);
        const heightChange = Math.abs(newHeight - lastHeight);

        if (widthChange > 50 || heightChange > 100) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);

          lastWidth = newWidth;
          lastHeight = newHeight;
        }
      }, 150);
    };

    const animate = () => {
      if (!geometry || !renderer || !scene || !camera) return;
      requestAnimationFrame(animate);
      const time = clock.getElapsedTime() * 0.5;
      const positions = geometry.attributes.position.array as Float32Array;

      const t1 = time * 0.25;
      const t2 = time * 0.35;
      const t3 = time * 0.5;
      const t4 = time * 0.1;
      const t5 = time * 0.15;
      const baseWave = 1.2 * Math.sin(t4);

      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const z = positions[i + 2];

        positions[i + 1] =
          1.0 * Math.sin(t1 + z * 0.2) +
          0.8 * Math.sin(x * 0.3 + t2) +
          0.4 * Math.sin(z * 0.5 + x * 0.5 + t3) +
          baseWave +
          0.5 * Math.cos(x * 0.2 + z * 0.2 + t5);
      }

      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    init();
    animate();
    window.addEventListener('resize', onWindowResize);

    return () => {
      if (resizeTimeout) {
        clearTimeout(resizeTimeout);
        resizeTimeout = null;
      }
      window.removeEventListener('resize', onWindowResize);
      renderer?.dispose();
      geometry?.dispose();
      if (containerRef.current && renderer?.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [theme, scale, coverage, cameraDistance, backgroundColor]);

  return <div ref={containerRef} style={{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    overflow: 'hidden'
  }} />;
}
