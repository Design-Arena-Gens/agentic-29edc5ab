'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Particle system for dust and incense smoke
    const particles = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -Math.random() * 0.5 - 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        life: Math.random() * 200 + 100
      });
    }

    // Smoke particles
    const smokeParticles = [];
    for (let i = 0; i < 30; i++) {
      smokeParticles.push({
        x: width * 0.45 + Math.random() * 20 - 10,
        y: height * 0.55 + Math.random() * 20,
        size: Math.random() * 15 + 5,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: -Math.random() * 0.8 - 0.3,
        opacity: Math.random() * 0.15 + 0.05,
        life: Math.random() * 150 + 100
      });
    }

    let time = 0;

    function animate() {
      time += 0.01;

      // Create gradient background - golden hour kitchen
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, '#2a1810');
      bgGradient.addColorStop(0.3, '#3d2415');
      bgGradient.addColorStop(0.7, '#4a2f1a');
      bgGradient.addColorStop(1, '#2a1810');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Window light beam
      ctx.save();
      const lightGradient = ctx.createRadialGradient(width * 0.8, height * 0.2, 50, width * 0.6, height * 0.4, width * 0.5);
      lightGradient.addColorStop(0, 'rgba(255, 200, 120, 0.4)');
      lightGradient.addColorStop(0.5, 'rgba(255, 180, 80, 0.15)');
      lightGradient.addColorStop(1, 'rgba(255, 160, 60, 0)');
      ctx.fillStyle = lightGradient;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Mystical yantra patterns (glowing sacred geometry)
      ctx.save();
      ctx.globalAlpha = 0.08 + Math.sin(time * 2) * 0.03;
      ctx.strokeStyle = '#ffcc66';
      ctx.lineWidth = 1;

      // Draw sacred geometric patterns
      for (let i = 0; i < 3; i++) {
        const centerX = width * 0.5 + Math.cos(time + i * 2) * 100;
        const centerY = height * 0.3 + Math.sin(time + i * 2) * 80;
        const radius = 40 + i * 15;

        ctx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 6) {
          const x = centerX + Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius;
          if (angle === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Woman's silhouette (elegant figure)
      ctx.save();
      const womanGradient = ctx.createLinearGradient(width * 0.35, height * 0.3, width * 0.55, height * 0.85);
      womanGradient.addColorStop(0, '#4a1810');
      womanGradient.addColorStop(0.3, '#6b2020');
      womanGradient.addColorStop(0.7, '#8b2828');
      womanGradient.addColorStop(1, '#3a1212');

      // Head
      ctx.fillStyle = womanGradient;
      ctx.beginPath();
      ctx.ellipse(width * 0.48, height * 0.35, 35, 45, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body and saree silhouette
      ctx.beginPath();
      ctx.moveTo(width * 0.45, height * 0.38);
      ctx.quadraticCurveTo(width * 0.40, height * 0.5, width * 0.38, height * 0.7);
      ctx.lineTo(width * 0.42, height * 0.85);
      ctx.lineTo(width * 0.54, height * 0.85);
      ctx.quadraticCurveTo(width * 0.56, height * 0.5, width * 0.51, height * 0.38);
      ctx.closePath();
      ctx.fill();

      // Golden border on saree
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width * 0.42, height * 0.45);
      ctx.quadraticCurveTo(width * 0.40, height * 0.55, width * 0.42, height * 0.7);
      ctx.stroke();

      // Arm holding clove
      ctx.fillStyle = '#6b3020';
      ctx.beginPath();
      ctx.ellipse(width * 0.50, height * 0.52, 15, 40, Math.PI * 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Hand
      ctx.beginPath();
      ctx.ellipse(width * 0.53, height * 0.55, 12, 18, Math.PI * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Clove (single spice) with glow
      ctx.save();
      const cloveGlow = ctx.createRadialGradient(width * 0.55, height * 0.54, 0, width * 0.55, height * 0.54, 20);
      cloveGlow.addColorStop(0, 'rgba(255, 200, 100, 0.6)');
      cloveGlow.addColorStop(1, 'rgba(255, 200, 100, 0)');
      ctx.fillStyle = cloveGlow;
      ctx.fillRect(width * 0.535, height * 0.52, 30, 30);

      ctx.fillStyle = '#3d2010';
      ctx.beginPath();
      ctx.ellipse(width * 0.555, height * 0.545, 4, 8, Math.PI * 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Clove head
      ctx.fillStyle = '#5a3520';
      ctx.beginPath();
      ctx.arc(width * 0.555, height * 0.538, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Brass diya (oil lamp) with flame
      const diyaX = width * 0.44;
      const diyaY = height * 0.58;

      // Diya body
      ctx.save();
      const brassGradient = ctx.createLinearGradient(diyaX - 20, diyaY - 10, diyaX + 20, diyaY + 10);
      brassGradient.addColorStop(0, '#b8860b');
      brassGradient.addColorStop(0.5, '#d4af37');
      brassGradient.addColorStop(1, '#8b6914');
      ctx.fillStyle = brassGradient;
      ctx.beginPath();
      ctx.ellipse(diyaX, diyaY, 25, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Diya spout
      ctx.beginPath();
      ctx.moveTo(diyaX + 20, diyaY);
      ctx.lineTo(diyaX + 30, diyaY - 2);
      ctx.lineTo(diyaX + 30, diyaY + 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Flame with glow
      const flameFlicker = Math.sin(time * 8) * 2;
      ctx.save();
      const flameGlow = ctx.createRadialGradient(diyaX + 25, diyaY - 15, 0, diyaX + 25, diyaY - 15, 40);
      flameGlow.addColorStop(0, 'rgba(255, 200, 100, 0.8)');
      flameGlow.addColorStop(0.4, 'rgba(255, 150, 50, 0.4)');
      flameGlow.addColorStop(1, 'rgba(255, 100, 0, 0)');
      ctx.fillStyle = flameGlow;
      ctx.fillRect(diyaX - 15, diyaY - 55, 80, 80);

      // Flame shape
      ctx.fillStyle = '#ff9933';
      ctx.beginPath();
      ctx.moveTo(diyaX + 25, diyaY - 5);
      ctx.quadraticCurveTo(diyaX + 30 + flameFlicker, diyaY - 15, diyaX + 25, diyaY - 25 + flameFlicker);
      ctx.quadraticCurveTo(diyaX + 20 - flameFlicker, diyaY - 15, diyaX + 25, diyaY - 5);
      ctx.fill();

      // Inner flame
      ctx.fillStyle = '#ffe680';
      ctx.beginPath();
      ctx.moveTo(diyaX + 25, diyaY - 8);
      ctx.quadraticCurveTo(diyaX + 27, diyaY - 13, diyaX + 25, diyaY - 18 + flameFlicker * 0.5);
      ctx.quadraticCurveTo(diyaX + 23, diyaY - 13, diyaX + 25, diyaY - 8);
      ctx.fill();
      ctx.restore();

      // Brass utensils reflection
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#d4af37';
      ctx.beginPath();
      ctx.arc(width * 0.25, height * 0.65, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(width * 0.70, height * 0.70, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Update and draw smoke particles
      smokeParticles.forEach((particle, index) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.life--;
        particle.opacity *= 0.99;

        if (particle.life <= 0) {
          particle.x = width * 0.45 + Math.random() * 20 - 10;
          particle.y = height * 0.55;
          particle.life = Math.random() * 150 + 100;
          particle.opacity = Math.random() * 0.15 + 0.05;
        }

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = '#cccccc';
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Update and draw dust particles
      particles.forEach((particle, index) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.life--;

        if (particle.life <= 0 || particle.y < 0) {
          particle.x = Math.random() * width;
          particle.y = height;
          particle.life = Math.random() * 200 + 100;
        }

        ctx.save();
        ctx.globalAlpha = particle.opacity * (0.8 + Math.sin(time * 3 + particle.x) * 0.2);
        const particleGlow = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 3);
        particleGlow.addColorStop(0, '#ffe680');
        particleGlow.addColorStop(1, 'rgba(255, 230, 128, 0)');
        ctx.fillStyle = particleGlow;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }, []);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#000',
      overflow: 'hidden'
    }}>
      <canvas
        ref={canvasRef}
        width={1080}
        height={1920}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain'
        }}
      />
    </div>
  );
}
