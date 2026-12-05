"use client";

import React, { useEffect, useRef, useState } from "react";

/* 1. ANIMAÇÃO DE ENTRADA SUAVE AO FAZER SCROLL */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* 2. CARTÃO INTERATIVO COM BRILHO QUE SEGUE O RATO */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(180, 124, 85, 0.18), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* 3. SECÇÃO QUE DESLIZA PARA O LADO AO FAZER SCROLL PARA BAIXO */
export function HorizontalScrollSection({
  header,
  items,
  borderClass,
}: {
  header: React.ReactNode;
  items: React.ReactNode[];
  borderClass: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      const maxTranslate = Math.max(0, track.scrollWidth - track.clientWidth);

      setTranslateX(progress * maxTranslate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [items.length]);

  return (
    <section
      id="projetos"
      ref={containerRef}
      className={`relative mx-5 max-w-[calc(100%-2.5rem)] scroll-mt-20 border-t sm:mx-6 sm:max-w-[calc(100%-3rem)] md:mx-auto md:max-w-6xl md:px-6 ${borderClass}`}
    >
      {/* Versão Mobile: lista vertical normal */}
      <div className="py-12 md:hidden">
        {header}
        <div className="mt-6 grid gap-4">{items}</div>
      </div>

      {/* Versão Desktop: prende no ecrã e desliza para o lado ao dar scroll */}
      <div className="hidden h-[230vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          {header}
          <div className="mt-10 overflow-hidden py-2">
            <div
              ref={trackRef}
              style={{ transform: `translate3d(-${translateX}px, 0, 0)` }}
              className="flex gap-6 will-change-transform"
            >
              {items.map((item, idx) => (
                <div key={idx} className="w-[440px] shrink-0">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}