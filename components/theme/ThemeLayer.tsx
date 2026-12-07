'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Theme } from '@/lib/themes';
import Snowfall from './Snowfall';
import FairyLights from './FairyLights';

/**
 * Applies the active quiz's theme: sets <html data-theme> (CSS tokens in globals.css)
 * and renders the theme's ambient effects. Every page renders one of these.
 */
export function ThemeLayer({ theme, title, lights }: { theme: Theme; title?: string; lights?: 'sm' | 'lg' }) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme.id;
  }, [theme.id]);

  // The browser tab (visible on the projector) follows the active quiz
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);

  return (
    <>
      {theme.effects.snow && <Snowfall />}
      {theme.effects.fairyLights && lights && <FairyLights size={lights} />}
    </>
  );
}

/** The theme's mark above the title: an image (classic quiz icon) or a big emoji. */
export function Hero({ theme, size, className = '' }: { theme: Theme; size: number; className?: string }) {
  const { hero } = theme;
  if (hero.kind === 'image') {
    return <Image src={hero.src} alt="" width={size} height={size} className={`mx-auto ${className}`} />;
  }
  return (
    <div
      aria-hidden
      className={`mx-auto leading-none animate-sway ${className}`}
      style={{ fontSize: size * 0.9, filter: 'drop-shadow(0 0 24px rgba(245,197,66,0.45))' }}
    >
      {hero.char}
    </div>
  );
}
