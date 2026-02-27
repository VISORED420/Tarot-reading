'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  twinkleSpeed: number;
  twinkleOffset: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let stars: Star[] = [];

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const starCount = isMobile ? 60 : 140;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }

    function initStars() {
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas!.width,
        y: Math.random() * canvas!.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.15 + 0.02,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    }

    function drawNebula(time: number) {
      // Subtle purple nebula blob
      const gradient1 = ctx!.createRadialGradient(
        canvas!.width * 0.3 + Math.sin(time * 0.0001) * 30,
        canvas!.height * 0.4,
        0,
        canvas!.width * 0.3,
        canvas!.height * 0.4,
        canvas!.width * 0.3
      );
      gradient1.addColorStop(0, 'rgba(124, 58, 237, 0.03)');
      gradient1.addColorStop(0.5, 'rgba(76, 29, 149, 0.015)');
      gradient1.addColorStop(1, 'transparent');
      ctx!.fillStyle = gradient1;
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);

      // Subtle gold nebula blob
      const gradient2 = ctx!.createRadialGradient(
        canvas!.width * 0.7 + Math.cos(time * 0.00008) * 40,
        canvas!.height * 0.6,
        0,
        canvas!.width * 0.7,
        canvas!.height * 0.6,
        canvas!.width * 0.25
      );
      gradient2.addColorStop(0, 'rgba(212, 160, 23, 0.02)');
      gradient2.addColorStop(0.5, 'rgba(184, 134, 11, 0.01)');
      gradient2.addColorStop(1, 'transparent');
      ctx!.fillStyle = gradient2;
      ctx!.fillRect(0, 0, canvas!.width, canvas!.height);
    }

    function animate(time: number) {
      if (document.hidden) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      drawNebula(time);

      // Draw and update stars
      for (const star of stars) {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.3 + 0.7;
        const currentOpacity = star.opacity * twinkle;

        ctx!.beginPath();
        ctx!.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(230, 220, 255, ${currentOpacity})`;
        ctx!.fill();

        // Glow effect for larger stars
        if (star.size > 1.2) {
          ctx!.beginPath();
          ctx!.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx!.fillStyle = `rgba(167, 139, 250, ${currentOpacity * 0.15})`;
          ctx!.fill();
        }

        // Slow drift
        star.y += star.speed;
        star.x += Math.sin(time * 0.0003 + star.twinkleOffset) * 0.1;

        // Wrap around
        if (star.y > canvas!.height + 5) {
          star.y = -5;
          star.x = Math.random() * canvas!.width;
        }
        if (star.x < -5) star.x = canvas!.width + 5;
        if (star.x > canvas!.width + 5) star.x = -5;
      }

      animationId = requestAnimationFrame(animate);
    }

    resize();
    initStars();
    animationId = requestAnimationFrame(animate);

    window.addEventListener('resize', () => {
      resize();
      initStars();
    });

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ willChange: 'transform' }}
    />
  );
}
