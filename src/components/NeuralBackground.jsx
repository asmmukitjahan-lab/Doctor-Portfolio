import { useEffect, useRef } from "react";
// Rotating 3D neural network: points on a brain-shaped ellipsoid joined by nearby links.
export default function NeuralBackground({ className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current,
      ctx = c.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let w,
      h,
      raf,
      a = 0;
    const N = window.innerWidth < 640 ? 70 : 130;
    const pts = Array.from({ length: N }, () => {
      const u = Math.random() * 2 - 1,
        t = Math.random() * Math.PI * 2,
        r = Math.sqrt(1 - u * u);
      return [r * Math.cos(t) * 1.25, u * 0.9, r * Math.sin(t)];
    });
    const size = () => {
      const b = c.getBoundingClientRect();
      w = c.width = b.width * devicePixelRatio;
      h = c.height = b.height * devicePixelRatio;
    };
    size();
    addEventListener("resize", size);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      a += reduce ? 0 : 0.003;
      const s = Math.min(w, h) * 0.36,
        cs = Math.cos(a),
        sn = Math.sin(a);
      const p = pts.map(([x, y, z]) => {
        const X = x * cs - z * sn,
          Z = x * sn + z * cs;
        return [w / 2 + X * s, h / 2 + y * s, Z];
      });
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++) {
          const d = Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1]);
          if (d < s * 0.42) {
            ctx.strokeStyle = `rgba(92,184,255,${(1 - d / (s * 0.42)) * 0.5})`;
            ctx.lineWidth = devicePixelRatio;
            ctx.beginPath();
            ctx.moveTo(p[i][0], p[i][1]);
            ctx.lineTo(p[j][0], p[j][1]);
            ctx.stroke();
          }
        }
      p.forEach(([x, y, z]) => {
        ctx.fillStyle = `rgba(190,225,255,${0.55 + z * 0.35})`;
        ctx.beginPath();
        ctx.arc(x, y, (2.2 + z) * devicePixelRatio, 0, 7);
        ctx.fill();
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`w-full h-full ${className}`}
    />
  );
}
