"use client";

import React, { useRef, useEffect, useState } from 'react';

interface TreeNode {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  parentIndex: number | null;
  label?: string;
  pulseSpeed?: number;
  pulsePhase?: number;
}

export default function InteractiveTree() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer to only animate when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return; // Don't run animation if not visible

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 600;
    let height = 500;

    const resize = () => {
      if (containerRef.current && canvas) {
        width = containerRef.current.clientWidth || 600;
        height = containerRef.current.clientHeight || 500;
        canvas.width = width;
        canvas.height = height;
        initTree();
      }
    };

    let nodes: TreeNode[] = [];
    const mouse = { x: -1000, y: -1000, active: false };
    const styles = getComputedStyle(document.documentElement);
    const themeColor = (token: string, fallback: string) =>
      styles.getPropertyValue(token).trim() || fallback;
    const coreHighlight = themeColor('--primary-foreground', '#ffffff');

    const initTree = () => {
      nodes = [];
      const centerX = width / 2;
      const baseTargetY = height - 50;
      const accent = themeColor('--accent', '#2454c6');
      const accentSecondary = themeColor('--accent-secondary', '#0b756d');
      const accentTertiary = themeColor('--accent-tertiary', '#a66f21');
      const success = themeColor('--success', '#0d9488');

      // 1. Root Node (Trunk Base)
      nodes.push({
        x: centerX,
        y: height,
        targetX: centerX,
        targetY: baseTargetY,
        vx: 0,
        vy: 0,
        radius: 8,
        color: accent,
        parentIndex: null,
      });

      // 2. Lower Trunk
      nodes.push({
        x: centerX,
        y: height,
        targetX: centerX,
        targetY: baseTargetY - 80,
        vx: 0,
        vy: 0,
        radius: 7,
        color: accent,
        parentIndex: 0,
      });

      // 3. Middle Trunk Splitting Point
      nodes.push({
        x: centerX,
        y: height,
        targetX: centerX,
        targetY: baseTargetY - 160,
        vx: 0,
        vy: 0,
        radius: 7,
        color: accent,
        parentIndex: 1,
      });

      // 4. Main Branch Left
      nodes.push({
        x: centerX - 50,
        y: height,
        targetX: centerX - 90,
        targetY: baseTargetY - 220,
        vx: 0,
        vy: 0,
        radius: 6,
        color: accentSecondary,
        parentIndex: 2,
      });

      // 5. Main Branch Right
      nodes.push({
        x: centerX + 50,
        y: height,
        targetX: centerX + 90,
        targetY: baseTargetY - 220,
        vx: 0,
        vy: 0,
        radius: 6,
        color: accent,
        parentIndex: 2,
      });

      // 6. Left Branch Sub-splits
      nodes.push({
        x: centerX - 100,
        y: height,
        targetX: centerX - 160,
        targetY: baseTargetY - 280,
        vx: 0,
        vy: 0,
        radius: 5,
        color: accentSecondary,
        parentIndex: 3,
        label: 'M&A Advisory',
      });
      nodes.push({
        x: centerX - 80,
        y: height,
        targetX: centerX - 80,
        targetY: baseTargetY - 290,
        vx: 0,
        vy: 0,
        radius: 5,
        color: success,
        parentIndex: 3,
        label: 'Growth GTM',
      });

      // 7. Right Branch Sub-splits
      nodes.push({
        x: centerX + 80,
        y: height,
        targetX: centerX + 80,
        targetY: baseTargetY - 290,
        vx: 0,
        vy: 0,
        radius: 5,
        color: accentTertiary,
        parentIndex: 4,
        label: 'GCC Hubs',
      });
      nodes.push({
        x: centerX + 100,
        y: height,
        targetX: centerX + 160,
        targetY: baseTargetY - 280,
        vx: 0,
        vy: 0,
        radius: 5,
        color: accentTertiary,
        parentIndex: 4,
        label: 'IPO Advisory',
      });

      // 8. Dynamic Leaves (Glowing Tech Nodes)
      const leafSpecs = [
        { px: 5, dx: -200, dy: -330, color: success, lbl: 'Tech Scale' },
        { px: 5, dx: -130, dy: -340, color: accentSecondary, lbl: 'Exit Mandates' },
        { px: 6, dx: -60, dy: -350, color: accentSecondary, lbl: 'Capital Pool' },
        { px: 7, dx: 60, dy: -350, color: accent, lbl: 'Sourcing Engine' },
        { px: 7, dx: 130, dy: -340, color: accent, lbl: 'Hyperscalers' },
        { px: 8, dx: 200, dy: -330, color: accentTertiary, lbl: 'Delivery Pipeline' },
      ];

      leafSpecs.forEach((leaf) => {
        nodes.push({
          x: centerX + leaf.dx,
          y: height,
          targetX: centerX + leaf.dx,
          targetY: baseTargetY + leaf.dy,
          vx: 0,
          vy: 0,
          radius: 12,
          color: leaf.color,
          parentIndex: leaf.px,
          label: leaf.lbl,
          pulseSpeed: 0.02 + Math.random() * 0.03,
          pulsePhase: Math.random() * Math.PI * 2,
        });
      });
    };

    window.addEventListener('resize', resize);
    resize();

    // Loop
    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Mouse interactive sway
      let activeLabel: string | null = null;

      nodes.forEach((node) => {
        // Compute displacement from target
        const dx = node.targetX - node.x;
        const dy = node.targetY - node.y;

        // Apply soft spring forces to return home
        node.vx += dx * 0.035;
        node.vy += dy * 0.035;

        // Apply mouse physics (repulse slightly if hovered)
        if (mouse.active) {
          const mdx = node.x - mouse.x;
          const mdy = node.y - mouse.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          
          if (dist < 120) {
            const force = (120 - dist) / 120;
            // Push away
            node.vx += (mdx / dist) * force * 4.5;
            node.vy += (mdy / dist) * force * 4.5;

            // Check if leaf node is directly hovered
            if (node.label && dist < node.radius + 15) {
              activeLabel = node.label;
            }
          }
        }

        // Apply friction/damping
        node.vx *= 0.82;
        node.vy *= 0.82;

        // Update position
        node.x += node.vx;
        node.y += node.vy;
      });

      setHoveredLabel(activeLabel);

      // Render branches (lines)
      ctx.lineWidth = 2.5;
      nodes.forEach((node) => {
        if (node.parentIndex !== null) {
          const parent = nodes[node.parentIndex];
          
          // Gradient between parent and child
          const grad = ctx.createLinearGradient(parent.x, parent.y, node.x, node.y);
          grad.addColorStop(0, parent.color);
          grad.addColorStop(1, node.color);

          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(parent.x, parent.y);
          
          // Draw slightly curved bezier branches for an organic feel
          const midX = (parent.x + node.x) / 2;
          const midY = (parent.y + node.y) / 2 - 10;
          ctx.quadraticCurveTo(midX, midY, node.x, node.y);
          
          ctx.stroke();
        }
      });

      // Render glowing nodes
      nodes.forEach((node) => {
        // Add dynamic glow to leaves
        ctx.save();
        ctx.beginPath();
        
        let r = node.radius;
        if (node.pulseSpeed !== undefined && node.pulsePhase !== undefined) {
          node.pulsePhase += node.pulseSpeed;
          const pulse = Math.sin(node.pulsePhase) * 2;
          r += pulse;

          // Drawing outer aura glow
          const radialGrad = ctx.createRadialGradient(node.x, node.y, 2, node.x, node.y, r * 2.2);
          radialGrad.addColorStop(0, node.color);
          radialGrad.addColorStop(0.3, node.color + '44');
          radialGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = radialGrad;
          ctx.arc(node.x, node.y, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // White core highlight for premium feel
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = coreHighlight;
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Mouse events
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
      mouse.active = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [isVisible]); // Add isVisible dependency

  return (
    <div ref={containerRef} className="w-full h-[500px] relative overflow-hidden flex items-center justify-center select-none bg-secondary/40 border border-border rounded-3xl backdrop-blur-3xl shadow-inner">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent pointer-events-none" />
      
      <canvas ref={canvasRef} className="block w-full h-full cursor-crosshair z-10" />

      {/* Floating dynamic label displays */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 transition-all duration-300 pointer-events-none text-center">
        {hoveredLabel ? (
          <div className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest border border-accent shadow-2xl backdrop-blur-md animate-bounce">
            {hoveredLabel}
          </div>
        ) : (
          <div className="px-4 py-2 rounded-full bg-secondary/80 text-muted-foreground text-[10px] font-bold uppercase tracking-wider border border-border">
            Hover branches to inspect nodes
          </div>
        )}
      </div>
    </div>
  );
}
