import { useEffect, useRef } from 'react';
import styles from './HeroBackdrop.module.css';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const MAX_PARTICLES = 70;
const LINK_DISTANCE = 130;

/**
 * Fundo decorativo do Hero: partículas discretas conectadas por linhas,
 * desenhadas em canvas. A animação é desligada com prefers-reduced-motion;
 * nesse caso o desenho permanece estático. Pausa fora da viewport e com a
 * aba oculta para não consumir CPU à toa.
 */
export function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvasRef.current;
    if (!element) return;
    const context2d = element.getContext('2d');
    if (!context2d) return;
    const canvas: HTMLCanvasElement = element;
    const context: CanvasRenderingContext2D = context2d;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let color = '#a78bfa';
    let visible = true;
    let lastTime = 0;

    function readAccent(): string {
      const value = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-primary-light')
        .trim();
      return value || '#a78bfa';
    }

    function createParticles(): Particle[] {
      const target = Math.max(18, Math.min(MAX_PARTICLES, Math.round((width * height) / 24_000)));
      return Array.from({ length: target }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        radius: Math.random() * 1.4 + 0.7,
      }));
    }

    function draw(): void {
      context.clearRect(0, 0, width, height);

      for (let index = 0; index < particles.length; index += 1) {
        const first = particles[index];
        if (!first) continue;
        for (let other = index + 1; other < particles.length; other += 1) {
          const second = particles[other];
          if (!second) continue;
          const distance = Math.hypot(first.x - second.x, first.y - second.y);
          if (distance === 0 || distance > LINK_DISTANCE) continue;
          context.globalAlpha = (1 - distance / LINK_DISTANCE) * 0.22;
          context.strokeStyle = color;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(first.x, first.y);
          context.lineTo(second.x, second.y);
          context.stroke();
        }
      }

      context.fillStyle = color;
      for (const particle of particles) {
        context.globalAlpha = 0.6;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalAlpha = 1;
    }

    function step(time: number): void {
      frame = 0;
      if (!visible || motionQuery.matches) return;
      if (lastTime === 0) lastTime = time;
      const delta = Math.min(48, time - lastTime);
      lastTime = time;

      for (const particle of particles) {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        if (particle.x < -10) particle.x = width + 10;
        else if (particle.x > width + 10) particle.x = -10;

        if (particle.y < -10) particle.y = height + 10;
        else if (particle.y > height + 10) particle.y = -10;
      }

      draw();
      frame = window.requestAnimationFrame(step);
    }

    function stop(): void {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
    }

    function start(): void {
      if (motionQuery.matches || !visible || document.hidden) {
        draw();
        return;
      }
      if (!frame) frame = window.requestAnimationFrame(step);
    }

    function resize(): void {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = createParticles();
      color = readAccent();
      draw();
    }

    function handleMotionChange(): void {
      stop();
      start();
    }

    function handleVisibility(): void {
      if (document.hidden) stop();
      else start();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      color = readAccent();
      // Redesenha imediatamente: o tema pode mudar com a aba em segundo plano,
      // quando o requestAnimationFrame está pausado.
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    motionQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibility);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.backdrop} aria-hidden="true" />;
}
