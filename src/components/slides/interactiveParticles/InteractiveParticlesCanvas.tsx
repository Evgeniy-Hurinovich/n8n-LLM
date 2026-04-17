"use client";

import * as THREE from "three";
import { useEffect, useRef } from "react";
import { useSlideShellBounds } from "@/components/slides/slide-shell-bounds-context";
import { ParticlesLayer } from "./particlesLayer";

const TEXTURE = "/particle-sample.png";

/**
 * Интерактивные частицы по мотивам Codrops / Bruno Imbrizi.
 * https://github.com/brunoimbrizi/interactive-particles
 */
export function InteractiveParticlesCanvas({ className }: { className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const boundsRef = useSlideShellBounds();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const interactionRoot = boundsRef?.current ?? root;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 10000);
    camera.position.z = 300;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.pointerEvents = "none";
    root.appendChild(renderer.domElement);

    const host = {
      camera,
      fovHeight: 600,
    };

    const layer = new ParticlesLayer(host, interactionRoot);
    scene.add(layer.container);

    const clock = new THREE.Clock();
    let raf = 0;

    function setSize() {
      const el = rootRef.current;
      if (!el) return;
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      host.fovHeight =
        2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * camera.position.z;
      renderer.setSize(w, h);
      layer.resize();
    }

    function loop() {
      raf = requestAnimationFrame(loop);
      const delta = clock.getDelta();
      layer.update(delta);
      renderer.render(scene, camera);
    }

    const ro = new ResizeObserver(() => setSize());
    ro.observe(root);

    layer.init(TEXTURE, () => {
      setSize();
      loop();
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      layer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === root) {
        root.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- boundsRef стабилен; interactionRoot читается при mount
  }, []);

  return (
    <div
      ref={rootRef}
      className={className}
      aria-hidden
    />
  );
}
