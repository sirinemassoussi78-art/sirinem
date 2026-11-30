import {useEffect, useRef} from 'react';

interface WaveformCanvasProps {
  isListening: boolean;
  isSpeaking: boolean;
  micLevels: number[];
}

export function WaveformCanvas({isListening, isSpeaking, micLevels}: WaveformCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const micLevelsRef = useRef<number[]>(micLevels);

  useEffect(() => {
    micLevelsRef.current = micLevels;
  }, [micLevels]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    let phase = 0;

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(200, Math.floor(rect.width));
      const height = Math.max(48, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const barCount = 32;
      const gap = 4;
      const barWidth = Math.max(2, (width - gap * (barCount - 1)) / barCount);
      const centerY = height / 2;

      for (let i = 0; i < barCount; i++) {
        let amp = 0.08;
        if (isListening) {
          const level = micLevelsRef.current[i] ?? 0;
          amp = Math.max(0.12, level);
        } else if (isSpeaking) {
          if (reducedMotion) {
            amp = 0.35;
          } else {
            const wave =
              Math.sin(phase * 1.4 + i * 0.45) * 0.32 +
              Math.cos(phase * 0.9 - i * 0.28) * 0.22;
            amp = Math.max(0.14, 0.42 + wave);
          }
        }

        const barHeight = Math.max(4, amp * (height - 10));
        const x = i * (barWidth + gap);
        const y = centerY - barHeight / 2;

        ctx.fillStyle = isListening
          ? '#2563EB'
          : isSpeaking
            ? '#0F172A'
            : '#CBD5E1';

        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 2);
        ctx.fill();
      }

      ctx.restore();

      if ((isSpeaking || isListening) && !reducedMotion) {
        phase += 0.08;
        frameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [isListening, isSpeaking, micLevels]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-14 w-full block"
    />
  );
}
