import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

type GlassSceneModule = {
  mountGlassPrism: (canvas: HTMLCanvasElement, reducedMotion: boolean) => () => void;
};

const GlassPrismScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    let dispose: (() => void) | undefined;

    const sceneUrl = `${window.location.origin}/glass/scene.js`;
    import(/* @vite-ignore */ sceneUrl)
      .then((module: GlassSceneModule) => {
        const canvas = canvasRef.current;
        if (!active || !canvas) return;
        dispose = module.mountGlassPrism(canvas, prefersReducedMotion ?? false);
      })
      .catch((error: unknown) => {
        console.error('Unable to start the portfolio glass scene.', error);
      });

    return () => {
      active = false;
      dispose?.();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="hero-glass-canvas" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default GlassPrismScene;
