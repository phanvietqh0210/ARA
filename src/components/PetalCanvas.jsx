import React, { useEffect, useRef } from 'react';

export default function PetalCanvas({ currentStage = 0 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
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

    // Particle color palettes depending on current story stage
    // 0: Intro (Mixed/Starry), 1: Rose (Red), 2: Marigold (Gold), 3: Iris (Indigo/Blue), 4: Dahlia (Pink/Sky), 5: All (Rainbow bloom)
    const getParticleProps = (stage) => {
      switch (stage) {
        case 1: // Rose
          return {
            color: ['#ff4d6d', '#ff758f', '#ff85a2', '#c9184a'],
            type: 'petal',
            count: 55,
            speedY: 1.5,
          };
        case 2: // Marigold
          return {
            color: ['#ffb703', '#fb8500', '#ffd166', '#f77f00'],
            type: 'sparkle',
            count: 65,
            speedY: -1.2,
          };
        case 3: // Iris
          return {
            color: ['#4361ee', '#3f37c9', '#4895ef', '#7209b7'],
            type: 'star',
            count: 70,
            speedY: 0.8,
          };
        case 4: // Dahlia
          return {
            color: ['#a855f7', '#c084fc', '#e879f9', '#38bdf8'],
            type: 'bubble',
            count: 50,
            speedY: -0.9,
          };
        case 5: // Eternal Love
          return {
            color: ['#ff4d6d', '#ffb703', '#4361ee', '#a855f7', '#38bdf8', '#ffffff'],
            type: 'mix',
            count: 90,
            speedY: 1.2,
          };
        default: // Intro
          return {
            color: ['#ff85a2', '#ffd166', '#4895ef', '#ffffff'],
            type: 'mix',
            count: 45,
            speedY: 0.6,
          };
      }
    };

    const props = getParticleProps(currentStage);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 8 + 4;
        this.color = props.color[Math.floor(Math.random() * props.color.length)];
        this.speedX = Math.random() * 1.5 - 0.75;
        this.speedY = props.speedY + (Math.random() * 0.8 - 0.4);
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.04;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.oscillationSpeed = Math.random() * 0.03 + 0.01;
        this.oscillationOffset = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += Math.sin(this.oscillationOffset) * 0.8 + this.speedX;
        this.y += this.speedY;
        this.oscillationOffset += this.oscillationSpeed;
        this.rotation += this.rotationSpeed;

        // Wrap around bounds
        if (this.y > height + 20) {
          this.y = -20;
          this.x = Math.random() * width;
        } else if (this.y < -20) {
          this.y = height + 20;
          this.x = Math.random() * width;
        }

        if (this.x > width + 20) this.x = -20;
        if (this.x < -20) this.x = width + 20;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;

        if (props.type === 'petal' || (props.type === 'mix' && Math.random() > 0.5)) {
          // Draw romantic flower petal shape
          ctx.beginPath();
          ctx.moveTo(0, -this.size);
          ctx.bezierCurveTo(this.size, -this.size, this.size * 1.2, this.size, 0, this.size * 1.4);
          ctx.bezierCurveTo(-this.size * 1.2, this.size, -this.size, -this.size, 0, -this.size);
          ctx.fill();
        } else if (props.type === 'star') {
          // Draw sparkling star
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            ctx.lineTo(
              Math.cos(((18 + i * 72) * Math.PI) / 180) * this.size,
              -Math.sin(((18 + i * 72) * Math.PI) / 180) * this.size
            );
            ctx.lineTo(
              Math.cos(((54 + i * 72) * Math.PI) / 180) * (this.size / 2),
              -Math.sin(((54 + i * 72) * Math.PI) / 180) * (this.size / 2)
            );
          }
          ctx.closePath();
          ctx.fill();
        } else {
          // Glowing orb particle
          ctx.beginPath();
          ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    const particles = Array.from({ length: props.count }, () => new Particle());

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [currentStage]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
}
