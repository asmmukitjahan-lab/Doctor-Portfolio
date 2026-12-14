import { useEffect, useRef } from "react";

/**
 * Animated Medicine & Neuromedicine Canvas Background:
 * 1. Dual-hemisphere 3D neural brain network with traveling synaptic pulses.
 * 2. Smooth flowing ECG + EEG vital waveform along the bottom layer.
 * 3. Subtle floating medical bio-particles & interactive mouse highlight.
 */
export default function NeuralBackground({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let angle = 0;
    let waveOffset = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const isMobile = window.innerWidth < 640;
    const count = isMobile ? 76 : 136;

    // Build dual-hemisphere brain-shaped 3D node cloud
    const pts = Array.from({ length: count }, (_, idx) => {
      const hemisphere = idx % 2 === 0 ? -1 : 1;
      const u = Math.random() * 2 - 1;
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const localX = r * Math.cos(t) * 0.62 + hemisphere * 0.42;
      const localY = u * 0.78 + (Math.random() - 0.5) * 0.08;
      const localZ = r * Math.sin(t) * 0.85;
      return {
        x: localX,
        y: localY,
        z: localZ,
        phase: Math.random() * Math.PI * 2,
      };
    });

    // Ambient floating bio-particles
    const particles = Array.from({ length: isMobile ? 16 : 32 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1 + Math.random() * 2,
      vy: 0.00025 + Math.random() * 0.0004,
      alpha: 0.15 + Math.random() * 0.35,
    }));

    // Synaptic pulses traveling along edges
    const pulses = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      h = canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) * dpr;
      mouse.y = (e.clientY - rect.top) * dpr;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    // Combined ECG + EEG waveform height
    const getEcgY = (xNorm, offset) => {
      const cycle = ((xNorm * 3.2 + offset) % 1 + 1) % 1;
      // Sharp QRS medical heartbeat spike + subtle neural alpha wave
      let spike = Math.sin(xNorm * 28 + offset * 12) * 0.06;
      if (cycle > 0.18 && cycle < 0.24) {
        spike += Math.sin(((cycle - 0.18) / 0.06) * Math.PI) * 0.16; // P wave
      } else if (cycle >= 0.32 && cycle < 0.35) {
        spike -= ((cycle - 0.32) / 0.03) * 0.22; // Q dip
      } else if (cycle >= 0.35 && cycle < 0.39) {
        spike += Math.sin(((cycle - 0.35) / 0.04) * Math.PI) * 0.95; // R peak
      } else if (cycle >= 0.39 && cycle < 0.43) {
        spike -= Math.sin(((cycle - 0.39) / 0.04) * Math.PI) * 0.32; // S dip
      } else if (cycle > 0.54 && cycle < 0.65) {
        spike += Math.sin(((cycle - 0.54) / 0.11) * Math.PI) * 0.24; // T wave
      }
      return spike;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      if (!reduce) {
        angle += 0.0024;
        waveOffset -= 0.0032;
      }

      // 1. Subtle medical ECG/EEG pulse line across lower background
      const waveBaseY = h * 0.82;
      const waveAmp = Math.min(h * 0.085, 52 * dpr);
      ctx.save();
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "rgba(92, 184, 255, 0.04)");
      grad.addColorStop(0.5, "rgba(92, 184, 255, 0.28)");
      grad.addColorStop(1, "rgba(125, 226, 255, 0.06)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6 * dpr;
      ctx.beginPath();
      const step = Math.max(4, Math.floor(w / 180));
      for (let px = 0; px <= w; px += step) {
        const y = waveBaseY - getEcgY(px / w, waveOffset) * waveAmp;
        if (px === 0) ctx.moveTo(px, y);
        else ctx.lineTo(px, y);
      }
      ctx.stroke();
      ctx.restore();

      // 2. Ambient floating bio-particles
      for (const pt of particles) {
        if (!reduce) {
          pt.y -= pt.vy;
          if (pt.y < -0.02) pt.y = 1.02;
        }
        ctx.fillStyle = `rgba(147, 213, 255, ${pt.alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, pt.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Project 3D dual-hemisphere brain network
      const cx = w >= 900 * dpr ? w * 0.56 : w * 0.5;
      const cy = h * 0.46;
      const scale = Math.min(w, h) * 0.36;
      const cs = Math.cos(angle);
      const sn = Math.sin(angle);

      const projected = pts.map((pt) => {
        const X = pt.x * cs - pt.z * sn;
        const Z = pt.x * sn + pt.z * cs;
        const perspective = 1 / (1 - Z * 0.18);
        return {
          sx: cx + X * scale * perspective,
          sy: cy + pt.y * scale * perspective,
          z: Z,
          phase: pt.phase,
        };
      });

      const maxDist = scale * 0.42;
      const edges = [];

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            let boost = 0;
            if (mouse.active) {
              const md = Math.hypot(
                (a.sx + b.sx) / 2 - mouse.x,
                (a.sy + b.sy) / 2 - mouse.y
              );
              if (md < 140 * dpr) boost = (1 - md / (140 * dpr)) * 0.35;
            }
            ctx.strokeStyle = `rgba(92, 184, 255, ${
              strength * 0.38 + boost
            })`;
            ctx.lineWidth = (0.9 + boost * 1.4) * dpr;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();

            if (!reduce && edges.length < 220 && Math.random() < 0.06) {
              edges.push([i, j]);
            }
          }
        }
      }

      // Spawn synaptic impulses occasionally
      if (!reduce && edges.length > 0 && pulses.length < 14 && Math.random() < 0.18) {
        const [from, to] = edges[Math.floor(Math.random() * edges.length)];
        pulses.push({
          from,
          to,
          t: 0,
          speed: 0.02 + Math.random() * 0.025,
        });
      }

      // Draw & advance synaptic pulses
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pulse = pulses[k];
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulses.splice(k, 1);
          continue;
        }
        const a = projected[pulse.from];
        const b = projected[pulse.to];
        const px = a.sx + (b.sx - a.sx) * pulse.t;
        const py = a.sy + (b.sy - a.sy) * pulse.t;

        ctx.fillStyle = "rgba(224, 247, 255, 0.95)";
        ctx.beginPath();
        ctx.arc(px, py, 2.4 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw brain nodes
      for (const node of projected) {
        const pulseGlow = reduce
          ? 0.7
          : 0.55 + Math.sin(angle * 4 + node.phase) * 0.18 + node.z * 0.25;
        const radius = Math.max(1.2, 2.1 + node.z * 0.9) * dpr;
        ctx.fillStyle = `rgba(185, 228, 255, ${Math.min(1, Math.max(0.25, pulseGlow))})`;
        ctx.beginPath();
        ctx.arc(node.sx, node.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`h-full w-full ${className}`}
    />
  );
}
