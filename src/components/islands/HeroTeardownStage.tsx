import React, { useEffect, useRef, useState } from 'react';

export interface TeardownPin {
  id: string;
  title: string;
  detail: string;
}

export interface HeroTeardownStageProps {
  pins: TeardownPin[];
  alt: string;
}

const PIN_COORDS: Record<string, { left: string; top: string; cardPos: string }> = {
  camera: {
    left: '59.3%',
    top: '38.5%',
    cardPos: 'bottom-full left-1/2 -translate-x-1/2 mb-3',
  },
  battery: {
    left: '57.6%',
    top: '59.2%',
    cardPos: 'top-full left-1/2 -translate-x-1/2 mt-3',
  },
  board: {
    left: '64.0%',
    top: '56.0%',
    cardPos: 'bottom-full left-1/2 -translate-x-1/2 mb-3',
  },
};

export default function HeroTeardownStage({ pins, alt }: HeroTeardownStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || pins.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pins.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused, pins.length]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (prefersReduced || isTouch || !isDesktop) return;

    const handleMove = (e: MouseEvent) => {
      if (!stageRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      const tx = (-nx * 4).toFixed(2);
      const ty = (-ny * 3).toFixed(2);
      stageRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.01)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const pinElements = pins.map((pin, idx) => {
    const coord = PIN_COORDS[pin.id] || PIN_COORDS.camera;
    const isActive = idx === activeIdx;

    return (
      <div
        key={pin.id}
        style={{ left: coord.left, top: coord.top }}
        className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
        onMouseEnter={() => {
          setPaused(true);
          setActiveIdx(idx);
        }}
        onMouseLeave={() => setPaused(false)}
      >
        <button
          type="button"
          onClick={() => {
            setPaused(true);
            setActiveIdx(idx);
          }}
          onFocus={() => {
            setPaused(true);
            setActiveIdx(idx);
          }}
          onBlur={() => setPaused(false)}
          aria-label={`${pin.title}: ${pin.detail}`}
          aria-expanded={isActive}
          className="relative flex items-center justify-center w-8 h-8 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
        >
          <span
            aria-hidden="true"
            className={`absolute w-6 h-6 rounded-full bg-white/30 ${isActive ? 'animate-ping' : ''}`}
          />
          <span
            aria-hidden="true"
            className={`relative w-3 h-3 rounded-full bg-white shadow-[0_0_0_4px_rgba(255,255,255,0.28)] transition-transform duration-300 ${
              isActive ? 'scale-125 ring-2 ring-[#1D5FD6]' : 'hover:scale-110'
            }`}
          />
        </button>

        {isActive && (
          <div
            role="status"
            className={`absolute ${coord.cardPos} z-30 bg-white/95 backdrop-blur-md border border-white/80 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.28)] rounded-xl px-3.5 py-2.5 min-w-[195px] pointer-events-none transition-all duration-300`}
          >
            <p className="text-xs font-bold text-[#0F172A] leading-tight">{pin.title}</p>
            <p className="text-[11px] font-medium text-[#475569] mt-0.5 leading-snug">{pin.detail}</p>
          </div>
        )}
      </div>
    );
  });

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-900/10 shadow-sm bg-[#124B8A] lg:rounded-none lg:border-0 lg:shadow-none lg:bg-transparent lg:w-auto lg:h-full lg:overflow-visible">
      <div
        ref={stageRef}
        className="relative w-[182%] max-w-none -ml-[82%] aspect-[16/9] lg:w-auto lg:max-w-none lg:ml-auto lg:h-full lg:transition-transform lg:duration-200 lg:ease-out lg:will-change-transform lg:scale-[1.01]"
      >
        <img
          src="/images/hero-teardown-studio.jpg"
          alt={alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        {/* Desktop left-edge seamless feather into #EFF3F6 studio background */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#EFF3F6] via-[#EFF3F6]/75 to-transparent pointer-events-none"
        />
        {pinElements}
      </div>
    </div>
  );
}
