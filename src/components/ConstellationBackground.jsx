import React, { useEffect, useRef } from 'react';

/**
 * ConstellationBackground: full-page WebGL-style network of drifting gold nodes.
 * Renders as a fixed layer behind all site content (canvas + depth gradient).
 */
export default function ConstellationBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const LINK = 160;
    const MAX_NODES = window.innerWidth < 768 ? 40 : 85;
    const pointer = { x: -1000, y: -1000 };

    let width = 0;
    let height = 0;
    let frameId = null;
    let nodes = [];

    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initNodes = () => {
      nodes = [];
      const count = window.innerWidth < 768 ? 40 : MAX_NODES;
      for (let i = 0; i < count; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2.4 + 1.8
        });
      }
    };

    const draw = (animate) => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'butt';
      ctx.lineJoin = 'miter';

      // Links first so nodes sit crisp on top
      ctx.strokeStyle = '#E6C879';
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const d = dist(nodes[i], nodes[j]);
          if (d < LINK) {
            ctx.globalAlpha = 0.22 + (1 - d / LINK) * 0.55;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((node) => {
        if (animate) {
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;

          // Gentle pointer gravity
          const pd = dist(node, pointer);
          if (pd < 220) {
            node.x -= (node.x - pointer.x) * 0.005;
            node.y -= (node.y - pointer.y) * 0.005;
          }
        }

        const pulse = 0.78 + Math.sin(Date.now() * 0.001 + node.x) * 0.22;

        // Core + soft halo so particles read at retina scale
        ctx.fillStyle = '#E6C879';
        ctx.globalAlpha = pulse * 0.28;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = pulse;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw(true);
      frameId = requestAnimationFrame(loop);
    };

    const handleResize = () => {
      resize();
      initNodes();
      if (!frameId) draw(false);
    };

    const handleMouseMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const handleMouseLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    resize();
    initNodes();

    if (prefersReducedMotion) {
      draw(false);
    } else {
      loop();
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #0E1222 0%, #070914 100%)'
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0E1222]/40 to-[#070914] opacity-80" />
    </div>
  );
}
