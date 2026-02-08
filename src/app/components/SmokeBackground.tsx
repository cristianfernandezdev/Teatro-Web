'use client';

import React, { useEffect, useRef } from 'react';

const SmokeBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        window.addEventListener('resize', resize);
        resize();

        // --- 1. Procedural Cloud Sprite Generation ---
        // We create a "perfect" cloud texture in memory to avoid "simple circle" look
        const cloudCanvas = document.createElement('canvas');
        cloudCanvas.width = 512;
        cloudCanvas.height = 512;
        const cloudCtx = cloudCanvas.getContext('2d');

        if (cloudCtx) {
            // clear
            cloudCtx.clearRect(0, 0, 512, 512);

            // Create a complex, organic shape by layering multiple soft gradients
            // Center puff
            const drawPuff = (x: number, y: number, r: number, opacity: number) => {
                const grad = cloudCtx.createRadialGradient(x, y, 0, x, y, r);
                grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
                grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
                cloudCtx.fillStyle = grad;
                cloudCtx.globalCompositeOperation = 'screen'; // Additive for density
                cloudCtx.beginPath();
                cloudCtx.arc(x, y, r, 0, Math.PI * 2);
                cloudCtx.fill();
            };

            // Main body
            drawPuff(256, 256, 180, 0.2);
            // Lumps for texture
            drawPuff(200, 220, 120, 0.15);
            drawPuff(320, 280, 130, 0.15);
            drawPuff(280, 180, 100, 0.15);
            drawPuff(220, 320, 110, 0.15);
            drawPuff(350, 220, 90, 0.1);
        }

        // --- 2. Particle System ---
        const particles: Particle[] = [];
        const particleCount = 25; // Fewer, huge particles for "fog" look

        class Particle {
            x: number;
            y: number;
            size: number;
            vx: number;
            vy: number;
            life: number;
            maxLife: number;
            rotation: number;
            vRotation: number;
            opacity: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 400 + 400; // HUGE particles (400-800px)
                this.vx = Math.random() * 0.2 - 0.1; // Very slow drift
                this.vy = Math.random() * -0.3 - 0.1; // Slow upward drift
                this.life = Math.random() * 1000;
                this.maxLife = 1000 + Math.random() * 1000;
                this.rotation = Math.random() * Math.PI * 2;
                this.vRotation = Math.random() * 0.002 - 0.001; // Slow rotation
                this.opacity = 0; // Start invisible
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.rotation += this.vRotation;
                this.life++;

                // Wrap around with buffer
                if (this.x < -this.size) this.x = width + this.size;
                if (this.x > width + this.size) this.x = -this.size;
                if (this.y < -this.size) {
                    this.y = height + this.size;
                    this.life = 0; // Reset lifecycle on loop
                }
            }

            draw(ctx: CanvasRenderingContext2D) {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);

                // Fade in/out logic
                // Sine wave based opacity for breathing effect
                // or simple linear fade in/out
                let alpha = 0;
                // Fade in first 20% of life
                if (this.life < 200) alpha = (this.life / 200) * 0.15;
                // Fade out last 20%
                else if (this.life > this.maxLife - 200) alpha = ((this.maxLife - this.life) / 200) * 0.15;
                else alpha = 0.15; // Max opacity (subtle)

                if (alpha < 0) alpha = 0;

                ctx.globalAlpha = alpha;
                ctx.globalCompositeOperation = 'screen'; // CRITICAL: Makes it look like light/smoke

                // Draw the pre-rendered cloud sprite
                ctx.drawImage(cloudCanvas, -this.size / 2, -this.size / 2, this.size, this.size);

                ctx.restore();
            }
        }

        // Init
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        const animate = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            // Background
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, width, height);

            particles.forEach(p => {
                p.update();
                p.draw(ctx);
            });

            requestAnimationFrame(animate);
        };

        animate();

        return () => window.removeEventListener('resize', resize);
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none',
                // No blur filter needed, the sprite is already soft
            }}
        />
    );
};

export default SmokeBackground;
