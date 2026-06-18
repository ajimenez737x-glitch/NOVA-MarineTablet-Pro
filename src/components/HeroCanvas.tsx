import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 40;
const FRAME_PATH = "/frames/23456_";

function getFrameSrc(index: number): string {
  return `${FRAME_PATH}${String(index).padStart(3, "0")}.jpg`;
}

interface HeroCanvasProps {
  /** Callback with scroll progress (0–1) so the parent can fade text */
  onProgress?: (progress: number) => void;
  /** Overlay content (text, buttons, badges) rendered above the canvas */
  children?: ReactNode;
}

export function HeroCanvas({ onProgress, children }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const prefersReducedMotion = useRef(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotion.current = mq.matches;
    const handler = (e: MediaQueryListEvent) => {
      prefersReducedMotion.current = e.matches;
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Draw a frame onto the canvas with cover-fit logic
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[frameIndex];
    if (!canvas || !ctx || !img || !img.complete || !img.naturalWidth) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Cover-fit: scale image to cover the entire canvas
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // Resize canvas to match viewport
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          loaded++;
          setLoadProgress(loaded / FRAME_COUNT);
          resolve(img);
        };
        img.onerror = reject;
        img.src = getFrameSrc(index);
      });
    };

    // Load first frame immediately for instant display
    loadImage(0).then((firstImg) => {
      images[0] = firstImg;
      imagesRef.current = images;
      // Draw first frame immediately
      resizeCanvas();
      drawFrame(0);
    });

    // Load remaining frames
    const loadRemaining = async () => {
      const promises = [];
      for (let i = 1; i < FRAME_COUNT; i++) {
        promises.push(
          loadImage(i).then((img) => {
            images[i] = img;
          })
        );
      }
      await Promise.all(promises);
      imagesRef.current = images;
      setIsLoaded(true);
    };

    loadRemaining();

    return () => {
      // Cleanup
      images.length = 0;
    };
  }, [drawFrame, resizeCanvas]);

  // Setup GSAP ScrollTrigger + resize listener
  useEffect(() => {
    if (!isLoaded) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    resizeCanvas();

    // Handle window resize
    const handleResize = () => resizeCanvas();
    window.addEventListener("resize", handleResize);

    // For prefers-reduced-motion: just show first frame, no pinning
    if (prefersReducedMotion.current) {
      drawFrame(0);
      return () => window.removeEventListener("resize", handleResize);
    }

    // GSAP ScrollTrigger animation
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=200%",
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const frameIndex = Math.min(
          Math.floor(progress * FRAME_COUNT),
          FRAME_COUNT - 1
        );

        // Only redraw if frame actually changed
        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;

          // Use rAF for smooth rendering
          if (rafIdRef.current !== null) {
            cancelAnimationFrame(rafIdRef.current);
          }
          rafIdRef.current = requestAnimationFrame(() => {
            drawFrame(frameIndex);
          });
        }

        // Report progress to parent for text fading
        onProgress?.(progress);
      },
    });

    return () => {
      trigger.kill();
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isLoaded, drawFrame, resizeCanvas, onProgress]);

  return (
    <div ref={containerRef} className="hero-canvas-container">
      {/* Loading indicator */}
      {!isLoaded && (
        <div className="hero-loader">
          <div className="hero-loader__track">
            <div
              className="hero-loader__bar"
              style={{ width: `${loadProgress * 100}%` }}
            />
          </div>
          <span className="hero-loader__text">
            {Math.round(loadProgress * 100)}%
          </span>
        </div>
      )}

      <canvas
        ref={canvasRef}
        className="hero-canvas"
        aria-hidden="true"
      />

      {/* Overlay content (gradient, text, buttons, badges) */}
      {children}
    </div>
  );
}
