import { useEffect, useRef } from 'react';

interface Vector2D {
  x: number;
  y: number;
}

class Particle {
  pos: Vector2D = { x: 0, y: 0 };
  vel: Vector2D = { x: 0, y: 0 };
  acc: Vector2D = { x: 0, y: 0 };
  target: Vector2D = { x: 0, y: 0 };
  closeEnoughTarget = 100;
  maxSpeed = 1.0;
  maxForce = 0.1;
  particleSize = 10;
  startColor = { r: 0, g: 0, b: 0 };
  targetColor = { r: 197, g: 160, b: 89 };
  colorWeight = 0;
  colorBlendRate = 0.01;
  idlePulse = 0;
  idleSpeed = 0.02 + Math.random() * 0.03;

  move(targetMode: boolean) {
    if (targetMode) {
      // Move towards target (text formation)
      const distance = Math.hypot(this.pos.x - this.target.x, this.pos.y - this.target.y);
      let proximityMult = distance < this.closeEnoughTarget ? distance / this.closeEnoughTarget : 1;
      const towardsTarget = {
        x: this.target.x - this.pos.x,
        y: this.target.y - this.pos.y,
      };
      const mag = Math.hypot(towardsTarget.x, towardsTarget.y);
      if (mag > 0) {
        towardsTarget.x = (towardsTarget.x / mag) * this.maxSpeed * proximityMult;
        towardsTarget.y = (towardsTarget.y / mag) * this.maxSpeed * proximityMult;
      }
      const steer = {
        x: towardsTarget.x - this.vel.x,
        y: towardsTarget.y - this.vel.y,
      };
      const steerMag = Math.hypot(steer.x, steer.y);
      if (steerMag > 0) {
        steer.x = (steer.x / steerMag) * this.maxForce;
        steer.y = (steer.y / steerMag) * this.maxForce;
      }
      this.acc.x += steer.x;
      this.acc.y += steer.y;
    } else {
      // IDLE MODE: no movement, just stay at target position
      // but we add a small micro-oscillation for premium feel (optional)
      // here we set position to target exactly to avoid drift
      this.pos.x = this.target.x;
      this.pos.y = this.target.y;
      this.vel.x = 0;
      this.vel.y = 0;
      // Gentle pulse for size/opacity (will be handled in draw)
      this.idlePulse += this.idleSpeed;
    }

    this.vel.x += this.acc.x;
    this.vel.y += this.acc.y;
    this.pos.x += this.vel.x;
    this.pos.y += this.vel.y;
    this.acc.x = 0;
    this.acc.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    if (this.colorWeight < 1.0) {
      this.colorWeight = Math.min(this.colorWeight + this.colorBlendRate, 1.0);
    }
    const r = Math.round(this.startColor.r + (this.targetColor.r - this.startColor.r) * this.colorWeight);
    const g = Math.round(this.startColor.g + (this.targetColor.g - this.startColor.g) * this.colorWeight);
    const b = Math.round(this.startColor.b + (this.targetColor.b - this.startColor.b) * this.colorWeight);
    
    // Idle pulse effect (size and opacity modulation)
    const pulseFactor = 0.8 + Math.sin(this.idlePulse * Math.PI) * 0.2;
    const drawSize = this.particleSize * (this.isKilled ? 1 : pulseFactor);
    const alpha = 0.7 + Math.sin(this.idlePulse * Math.PI * 1.5) * 0.2;
    
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    ctx.beginPath();
    ctx.arc(this.pos.x, this.pos.y, drawSize / 2, 0, Math.PI * 2);
    ctx.fill();
  }
}

interface ParticleFormingBackgroundProps {
  text: string;
  onComplete?: () => void;
}

export function ParticleFormingBackground({ text, onComplete }: ParticleFormingBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);
  const targetModeRef = useRef(true);
  const transitionStartedRef = useRef(false);
  const completeCalledRef = useRef(false);

  const generateRandomPos = (x: number, y: number, mag: number): Vector2D => {
    const angle = Math.random() * Math.PI * 2;
    return { x: x + Math.cos(angle) * mag, y: y + Math.sin(angle) * mag };
  };

  const drawTextToCanvas = (canvas: HTMLCanvasElement) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const offCtx = offscreen.getContext('2d')!;
    offCtx.fillStyle = 'white';
    const fontSize = Math.min(64, canvas.width / 12);
    offCtx.font = `${fontSize}px "Cormorant Garamond", serif`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'middle';
    offCtx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    const newColor = { r: 197, g: 160, b: 89 };

    const particles = particlesRef.current;
    let particleIndex = 0;

    const coords: number[] = [];
    for (let i = 0; i < pixels.length; i += 6 * 4) {
      coords.push(i);
    }
    for (let i = coords.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [coords[i], coords[j]] = [coords[j], coords[i]];
    }

    for (const idx of coords) {
      const alpha = pixels[idx + 3];
      if (alpha > 0) {
        const x = (idx / 4) % canvas.width;
        const y = Math.floor(idx / 4 / canvas.width);
        let particle: Particle;
        if (particleIndex < particles.length) {
          particle = particles[particleIndex];
          particle.isKilled = false;
          particleIndex++;
        } else {
          particle = new Particle();
          const randomPos = generateRandomPos(canvas.width / 2, canvas.height / 2, (canvas.width + canvas.height) / 2);
          particle.pos = randomPos;
          particle.maxSpeed = Math.random() * 6 + 4;
          particle.maxForce = particle.maxSpeed * 0.05;
          particle.particleSize = Math.random() * 6 + 6;
          particle.colorBlendRate = Math.random() * 0.0275 + 0.0025;
          particles.push(particle);
        }
        particle.startColor = {
          r: particle.startColor.r + (particle.targetColor.r - particle.startColor.r) * particle.colorWeight,
          g: particle.startColor.g + (particle.targetColor.g - particle.startColor.g) * particle.colorWeight,
          b: particle.startColor.b + (particle.targetColor.b - particle.startColor.b) * particle.colorWeight,
        };
        particle.targetColor = newColor;
        particle.colorWeight = 0;
        particle.target = { x, y };
      }
    }

    // Kill extra particles
    for (let i = particleIndex; i < particles.length; i++) {
      particles[i].isKilled = true;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initial random particles
    const initialCount = 600;
    for (let i = 0; i < initialCount; i++) {
      const p = new Particle();
      p.pos = generateRandomPos(canvas.width / 2, canvas.height / 2, (canvas.width + canvas.height) / 2);
      p.target = generateRandomPos(canvas.width / 2, canvas.height / 2, (canvas.width + canvas.height) / 1.2);
      p.maxSpeed = Math.random() * 6 + 4;
      p.maxForce = p.maxSpeed * 0.05;
      p.particleSize = Math.random() * 6 + 6;
      p.colorBlendRate = Math.random() * 0.0275 + 0.0025;
      particlesRef.current.push(p);
    }

    // After a short delay, form the text
    const timeout = setTimeout(() => {
      drawTextToCanvas(canvas);
    }, 500);

    const animate = () => {
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = 'rgba(7, 7, 7, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      let allArrived = true;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.move(targetModeRef.current);
        p.draw(ctx);
        if (targetModeRef.current && !p.isKilled && Math.hypot(p.pos.x - p.target.x, p.pos.y - p.target.y) > 10) {
          allArrived = false;
        }
        if (p.isKilled && (p.pos.x < 0 || p.pos.x > canvas.width || p.pos.y < 0 || p.pos.y > canvas.height)) {
          particles.splice(i, 1);
        }
      }

      // When all particles have reached their text positions, switch to idle mode (no movement)
      if (targetModeRef.current && allArrived && !transitionStartedRef.current) {
        transitionStartedRef.current = true;
        targetModeRef.current = false; // idle mode – particles stay at targets
        if (!completeCalledRef.current) {
          completeCalledRef.current = true;
          onComplete?.();
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      clearTimeout(timeout);
    };
  }, [text, onComplete]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover"
      style={{ background: '#070707' }}
    />
  );
}