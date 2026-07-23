import React, { useEffect, useRef } from 'react';

export default function FireworksCanvas({ active = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = [
      '#ffffff', '#ffffff', '#ffffff',
      '#ff4d6d', '#ff758f', '#ffb703', '#ffd166',
      '#38bdf8', '#4895ef', '#a855f7', '#c084fc'
    ];

    class GentleFireworkParticle {
      constructor(x, y, color, isCore = false) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.isCore = isCore;

        const angle = Math.random() * Math.PI * 2;
        // Calm, romantic burst velocity
        const speed = isCore ? (Math.random() * 12 + 4) : (Math.random() * 8 + 2);

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.size = Math.random() * 4 + 2;
        this.alpha = 1;
        this.friction = 0.96;
        this.gravity = 0.08; // Soft graceful float
        this.decay = Math.random() * 0.008 + 0.005; // Fades out slowly & smoothly
      }

      update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(this.alpha, 0);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.size / 1.5;

        // Sparkle Head
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Trail Line
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.vx * 2, this.y - this.vy * 2);
        ctx.stroke();

        ctx.restore();
      }
    }

    class ShootingStar {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width * 0.8;
        this.y = Math.random() * (height * 0.3);
        this.length = Math.random() * 100 + 70;
        this.speed = Math.random() * 10 + 6;
        this.size = Math.random() * 2 + 1;
        this.alpha = 1;
      }

      update() {
        this.x += this.speed;
        this.y += this.speed * 0.6;
        this.alpha -= 0.015;

        if (this.alpha <= 0 || this.x > width || this.y > height) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(this.alpha, 0);
        const gradient = ctx.createLinearGradient(
          this.x, this.y,
          this.x - this.length, this.y - this.length * 0.6
        );
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.5, '#38bdf8');
        gradient.addColorStop(1, 'transparent');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = this.size;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.length, this.y - this.length * 0.6);
        ctx.stroke();
        ctx.restore();
      }
    }

    let particles = [];
    const shootingStars = Array.from({ length: 2 }, () => new ShootingStar());

    const createGentleBurst = (x, y) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      const count = 70;
      for (let i = 0; i < count; i++) {
        particles.push(new GentleFireworkParticle(x, y, color, true));
      }
      for (let i = 0; i < 20; i++) {
        particles.push(new GentleFireworkParticle(x, y, '#ffffff', false));
      }
    };

    let burstTimer = 0;

    // Initial bursts
    for (let i = 0; i < 2; i++) {
      createGentleBurst(
        Math.random() * (width * 0.7) + width * 0.15,
        Math.random() * (height * 0.4) + height * 0.08
      );
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'lighter';

      // Shooting stars
      shootingStars.forEach((star) => {
        star.update();
        star.draw();
      });

      // Relaxed burst frequency every 36 frames (chậm rãi & nhịp nhàng)
      burstTimer++;
      if (burstTimer % 36 === 0) {
        createGentleBurst(
          Math.random() * (width * 0.8) + width * 0.1,
          Math.random() * (height * 0.4) + height * 0.06
        );
      }

      // Render & update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw();
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
    />
  );
}
