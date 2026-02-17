import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    THREE?: any;
  }
}

const THREE_SCRIPT_URL = 'https://unpkg.com/three@0.179.1/build/three.min.js';
let threeLoaderPromise: Promise<any> | null = null;

function loadThree(): Promise<any> {
  if (window.THREE) {
    return Promise.resolve(window.THREE);
  }

  if (threeLoaderPromise) {
    return threeLoaderPromise;
  }

  threeLoaderPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[data-three-loader="true"]`
    );

    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(window.THREE), { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Falha ao carregar Three.js')), {
        once: true,
      });
      return;
    }

    const script = document.createElement('script');
    script.src = THREE_SCRIPT_URL;
    script.async = true;
    script.dataset.threeLoader = 'true';
    script.onload = () => resolve(window.THREE);
    script.onerror = () => reject(new Error('Falha ao carregar Three.js'));
    document.head.appendChild(script);
  });

  return threeLoaderPromise;
}

interface ThreePlanBackdropProps {
  className?: string;
}

export function ThreePlanBackdrop({ className = '' }: ThreePlanBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frameId = 0;
    let renderer: any;
    let scene: any;
    let camera: any;
    let points: any;
    let lines: any[] = [];
    let flares: any[] = [];
    let resizeHandler: (() => void) | null = null;
    let fadeTween: gsap.core.Tween | null = null;
    let cameraTween: gsap.core.Tween | null = null;
    let disposed = false;

    const setup = async () => {
      const THREE = await loadThree();
      if (!containerRef.current || disposed || !THREE) return;

      const container = containerRef.current;
      const parentSection = container.closest('section');
      const width = container.clientWidth || 1200;
      const height = container.clientHeight || 600;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 1000);
      camera.position.set(0, 0, 28);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.opacity = '0';
      renderer.domElement.style.mixBlendMode = 'screen';
      renderer.domElement.style.pointerEvents = 'none';
      container.appendChild(renderer.domElement);

      const particles = new THREE.BufferGeometry();
      const particleCount = 220;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i += 1) {
        positions[i * 3] = (Math.random() - 0.5) * 44;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      }
      particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: new THREE.Color('#8ad8ff'),
        size: 0.24,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      points = new THREE.Points(particles, particleMaterial);
      points.position.y = -1.1;
      scene.add(points);

      lines = [];
      for (let i = 0; i < 4; i += 1) {
        const radius = 6 + i * 2.4;
        const torusGeometry = new THREE.TorusGeometry(radius, 0.045, 12, 180);
        const torusMaterial = new THREE.MeshBasicMaterial({
          color: new THREE.Color(i % 2 === 0 ? '#6bc7ff' : '#3f8fff'),
          transparent: true,
          opacity: 0.22 - i * 0.035,
          blending: THREE.AdditiveBlending,
        });
        const ring = new THREE.Mesh(torusGeometry, torusMaterial);
        ring.rotation.x = Math.PI / 2;
        ring.rotation.z = i * 0.24;
        ring.position.y = -2.4 + i * 0.65;
        scene.add(ring);
        lines.push(ring);
      }

      const makeGlowTexture = () => {
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = 128;
        glowCanvas.height = 128;
        const ctx = glowCanvas.getContext('2d');
        if (!ctx) return null;
        const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
        gradient.addColorStop(0, 'rgba(184,233,255,0.95)');
        gradient.addColorStop(0.45, 'rgba(94,173,255,0.48)');
        gradient.addColorStop(1, 'rgba(94,173,255,0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 128, 128);
        return new THREE.CanvasTexture(glowCanvas);
      };

      flares = [];
      for (let i = 0; i < 6; i += 1) {
        const spriteMaterial = new THREE.SpriteMaterial({
          map: makeGlowTexture(),
          transparent: true,
          opacity: 0.35,
          blending: THREE.AdditiveBlending,
        });
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.position.set((Math.random() - 0.5) * 34, (Math.random() - 0.5) * 12, -1 + Math.random() * 2);
        const scale = 2.8 + Math.random() * 2.4;
        sprite.scale.set(scale, scale, 1);
        scene.add(sprite);
        flares.push(sprite);
      }

      fadeTween = gsap.to(renderer.domElement, {
        opacity: 0.92,
        duration: 1.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: parentSection ?? container,
          start: 'top 84%',
          once: true,
        },
      });

      if (parentSection) {
        cameraTween = gsap.to(camera.position, {
          z: 24,
          y: -0.6,
          scrollTrigger: {
            trigger: parentSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
      }

      const tick = () => {
        if (disposed) return;

        const now = performance.now() * 0.0012;
        points.rotation.y = now * 0.16;
        points.rotation.x = Math.sin(now * 0.45) * 0.06;

        lines.forEach((ring, idx) => {
          ring.rotation.z += 0.0016 + idx * 0.00024;
          ring.position.x = Math.sin(now * 0.4 + idx * 0.9) * (0.2 + idx * 0.06);
        });

        flares.forEach((flare, idx) => {
          flare.position.x += Math.sin(now * 0.75 + idx) * 0.007;
          flare.position.y = flare.position.y + Math.cos(now * 0.65 + idx * 0.4) * 0.006;
          flare.material.opacity = 0.16 + (Math.sin(now * 1.2 + idx) + 1) * 0.13;
        });

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(tick);
      };

      tick();

      resizeHandler = () => {
        if (!container || !renderer || !camera) return;
        const nextWidth = container.clientWidth || 1200;
        const nextHeight = container.clientHeight || 600;
        renderer.setSize(nextWidth, nextHeight);
        camera.aspect = nextWidth / nextHeight;
        camera.updateProjectionMatrix();
      };

      window.addEventListener('resize', resizeHandler);
    };

    setup().catch(() => {
      // graceful fallback if Three.js fails to load
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
      }
      fadeTween?.kill();
      cameraTween?.kill();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement?.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
      if (points) {
        points.geometry?.dispose?.();
        points.material?.dispose?.();
      }
      lines.forEach((ring) => {
        ring.geometry?.dispose?.();
        ring.material?.dispose?.();
      });
      flares.forEach((flare) => {
        flare.material?.map?.dispose?.();
        flare.material?.dispose?.();
      });
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
