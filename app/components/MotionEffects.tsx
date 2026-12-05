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

/* 3. SECÇÃO DE PROJETOS: UM CARTÃO DE CADA VEZ AO FAZER SCROLL */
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
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      const index = Math.min(
        items.length - 1,
        Math.floor(progress * items.length)
      );

      setActiveIndex(index);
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

      {/* Versão Desktop: mostra 1 projeto de cada vez com transição lateral */}
      <div className="hidden h-[260vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center">
          {header}

          {/* Área do cartão único centrado */}
          <div className="relative mt-10 min-h-[340px] w-full">
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              const isPast = idx < activeIndex;

              return (
                <div
                  key={idx}
                  className={`transition-all duration-500 ease-out ${
                    isCurrent
                      ? "relative translate-x-0 scale-100 opacity-100"
                      : isPast
                      ? "pointer-events-none absolute inset-0 -translate-x-12 scale-95 opacity-0"
                      : "pointer-events-none absolute inset-0 translate-x-12 scale-95 opacity-0"
                  }`}
                >
                  <div className="mx-auto max-w-2xl">{item}</div>
                </div>
              );
            })}
          </div>

          {/* Indicadores de progresso (01, 02, 03) */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {items.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-10 bg-[#9A6B4A]"
                    : "w-3 bg-zinc-600/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}