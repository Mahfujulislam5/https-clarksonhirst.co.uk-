import { useEffect, useRef, useState } from 'react';

interface PointerAuraProps {
  accentHex: string;
  glowColor: string;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  kind: 'ripple' | 'trail';
}

export default function PointerAura({ accentHex, glowColor }: PointerAuraProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isPointerHoveringInteractive, setIsPointerHoveringInteractive] =
    useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setHasFinePointer(finePointer);

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };
    let rafId = 0;
    let visible = false;
    let rippleCounter = 0;
    let lastTrailAt = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
        ringRef.current.style.opacity = visible ? '1' : '0';
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
        dotRef.current.style.opacity = visible ? '1' : '0';
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = visible ? '1' : '0';
      }

      rafId = requestAnimationFrame(tick);
    };

    const spawnEffect = (x: number, y: number, kind: 'ripple' | 'trail') => {
      const id = ++rippleCounter;
      setRipples((prev) => [...prev.slice(-14), { id, x, y, kind }]);
      window.setTimeout(
        () => {
          setRipples((prev) => prev.filter((item) => item.id !== id));
        },
        kind === 'ripple' ? 700 : 480
      );
    };

    const updateCardGlow = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('.pointer-card');
      if (el instanceof HTMLElement) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      visible = true;

      if (e.pointerType === 'mouse') {
        const interactive = !!(e.target as HTMLElement | null)?.closest(
          'a, button, input, select, textarea, [role="tab"]'
        );
        setIsPointerHoveringInteractive(interactive);
        updateCardGlow(e);
      } else {
        const now = performance.now();
        if (now - lastTrailAt > 36) {
          lastTrailAt = now;
          spawnEffect(e.clientX, e.clientY, 'trail');
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      visible = true;
      spawnEffect(e.clientX, e.clientY, 'ripple');
    };

    const handlePointerLeave = () => {
      visible = false;
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {hasFinePointer && (
        <div
          ref={glowRef}
          className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full opacity-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle, ${glowColor} 0%, rgba(255,255,255,0.03) 42%, transparent 72%)`,
          }}
        />
      )}

      {hasFinePointer && (
        <>
          <div
            ref={ringRef}
            className={`fixed top-0 left-0 rounded-full border transition-[width,height,border-color,background-color,opacity] duration-200 opacity-0 ${
              isPointerHoveringInteractive ? 'w-11 h-11' : 'w-7 h-7'
            }`}
            style={{
              borderColor: isPointerHoveringInteractive
                ? accentHex
                : 'rgba(248, 250, 252, 0.42)',
              backgroundColor: isPointerHoveringInteractive
                ? glowColor
                : 'transparent',
            }}
          />
          <div
            ref={dotRef}
            className={`fixed top-0 left-0 rounded-full transition-[width,height,opacity,background-color] duration-150 opacity-0 ${
              isPointerHoveringInteractive ? 'w-1.5 h-1.5' : 'w-1 h-1'
            }`}
            style={{ backgroundColor: accentHex }}
          />
        </>
      )}

      {ripples.map((r) =>
        r.kind === 'ripple' ? (
          <span
            key={r.id}
            className="animate-touch-ripple fixed rounded-full border"
            style={{
              left: r.x,
              top: r.y,
              width: 44,
              height: 44,
              borderColor: accentHex,
              backgroundColor: glowColor,
            }}
          />
        ) : (
          <span
            key={r.id}
            className="animate-finger-trail fixed rounded-full blur-[1px]"
            style={{
              left: r.x,
              top: r.y,
              width: 14,
              height: 14,
              backgroundColor: accentHex,
              opacity: 0.55,
            }}
          />
        )
      )}
    </div>
  );
}
