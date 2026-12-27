'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const Confetti = dynamic(() => import('react-confetti'), { ssr: false });

export default function ConfettiOverlay() {
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let idleCallback;
    let timeout;
    const enable = () => setReady(true);

    if ('requestIdleCallback' in window) {
      idleCallback = window.requestIdleCallback(enable, { timeout: 2000 });
    } else {
      timeout = window.setTimeout(enable, 500);
    }

    return () => {
      if (idleCallback !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleCallback);
      }
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;

    const updateSize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    return () => window.removeEventListener('resize', updateSize);
  }, [ready]);

  if (!ready || size.width === 0) return null;

  return (
    <div className="confetti-overlay" aria-hidden="true">
      <Confetti
        width={size.width}
        height={size.height}
        numberOfPieces={220}
        recycle={false}
        gravity={0.22}
      />
    </div>
  );
}
