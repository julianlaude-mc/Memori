import { useEffect, useRef, type HTMLAttributes } from "react";
import type { BufferGeometry, PerspectiveCamera, Points, PointsMaterial, Scene, WebGLRenderer } from "three";

type DottedSurfaceProps = HTMLAttributes<HTMLDivElement>;

export function DottedSurface({ className = "", ...props }: DottedSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let initialized = false;
    let inView = false;
    let animationId = 0;
    let count = 0;
    let renderer: WebGLRenderer | null = null;
    let scene: Scene | null = null;
    let camera: PerspectiveCamera | null = null;
    let points: Points | null = null;
    let geometry: BufferGeometry | null = null;
    let material: PointsMaterial | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const stop = () => {
      if (animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = 0;
      }
    };

    const render = () => {
      if (!geometry || !renderer || !scene || !camera) return;

      const positionAttribute = geometry.getAttribute("position");
      const positions = positionAttribute.array as Float32Array;
      const columns = Number(geometry.userData.columns);
      const rows = Number(geometry.userData.rows);

      let index = 0;
      for (let x = 0; x < columns; x += 1) {
        for (let z = 0; z < rows; z += 1) {
          positions[index + 1] = Math.sin((x + count) * 0.34) * 24 + Math.sin((z + count) * 0.42) * 22;
          index += 3;
        }
      }

      positionAttribute.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const animate = () => {
      if (disposed || !inView || motionQuery.matches) {
        stop();
        return;
      }

      render();
      count += 0.045;
      animationId = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (!animationId && inView && !motionQuery.matches) animationId = window.requestAnimationFrame(animate);
    };

    const initialize = async () => {
      if (initialized || disposed) return;
      initialized = true;

      const THREE = await import("three");
      if (disposed) return;

      const setSize = () => {
        if (!renderer || !camera) return;
        const width = Math.max(container.clientWidth, 1);
        const height = Math.max(container.clientHeight, 1);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(width, height, false);
        render();
      };

      const isMobile = container.clientWidth <= 700;
      const columns = isMobile ? 24 : 38;
      const rows = isMobile ? 28 : 38;
      const separation = isMobile ? 42 : 48;
      const positions: number[] = [];

      for (let x = 0; x < columns; x += 1) {
        for (let z = 0; z < rows; z += 1) {
          positions.push((x - (columns - 1) / 2) * separation, 0, (z - (rows - 1) / 2) * separation);
        }
      }

      scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0x030713, 530, 1380);

      camera = new THREE.PerspectiveCamera(52, 1, 1, 2200);
      camera.position.set(0, 355, isMobile ? 590 : 675);
      camera.lookAt(0, 0, -60);

      geometry = new THREE.BufferGeometry();
      geometry.userData = { columns, rows };
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

      material = new THREE.PointsMaterial({
        color: 0x438ff4,
        size: isMobile ? 3.5 : 4.2,
        transparent: true,
        opacity: isMobile ? 0.44 : 0.5,
        sizeAttenuation: true,
        depthWrite: false
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "low-power" });
      renderer.setClearColor(0x030713, 0);
      container.appendChild(renderer.domElement);

      resizeObserver = new ResizeObserver(setSize);
      resizeObserver.observe(container);
      setSize();
      start();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          void initialize().then(start);
        } else {
          stop();
        }
      },
      { rootMargin: "180px 0px" }
    );

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stop();
        render();
      } else {
        start();
      }
    };

    observer.observe(container);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      resizeObserver?.disconnect();
      if (points && scene) scene.remove(points);
      geometry?.dispose();
      material?.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return <div ref={containerRef} className={`dotted-surface ${className}`.trim()} aria-hidden="true" {...props} />;
}
