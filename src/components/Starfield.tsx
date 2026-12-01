import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  speedY: number;
  alpha: number;
  twinkle: number;
}

interface ShootingStar {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const stars: Star[] = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.4,
      speedY: Math.random() * 0.25 + 0.08,
      alpha: Math.random() * 0.6 + 0.2,
      twinkle: Math.random() * 0.02 + 0.005,
    }));

    const staticStars = Array.from({ length: 140 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.1 + 0.3,
      alpha: Math.random() * 0.55 + 0.15,
    }));

    const shooters: ShootingStar[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Twinkling & gently falling starfield dots
      for (const s of stars) {
        s.y += s.speedY;
        if (s.y > h) {
          s.y = -2;
          s.x = Math.random() * w;
        }
        s.alpha += s.twinkle;
        if (s.alpha > 0.85 || s.alpha < 0.15) s.twinkle *= -1;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 243, 255, ${s.alpha.toFixed(2)})`;
        ctx.fill();
      }

      for (const st of staticStars) {
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 243, 255, ${st.alpha})`;
        ctx.fill();
      }

      // Occasional falling shooting star
      if (Math.random() < 0.012 && shooters.length < 2) {
        shooters.push({
          x: Math.random() * w * 0.8,
          y: Math.random() * h * 0.35,
          len: Math.random() * 60 + 50,
          speed: Math.random() * 5 + 6,
          alpha: 0.9,
        });
      }

      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i];
        const grad = ctx.createLinearGradient(
          sh.x,
          sh.y,
          sh.x - sh.len,
          sh.y - sh.len * 0.6
        );
        grad.addColorStop(0, `rgba(255, 160, 220, ${sh.alpha})`);
        grad.addColorStop(1, "rgba(255, 160, 220, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.len, sh.y - sh.len * 0.6);
        ctx.stroke();

        sh.x += sh.speed;
        sh.y += sh.speed * 0.6;
        sh.alpha -= 0.015;
        if (sh.alpha <= 0 || sh.x > w + 100 || sh.y > h + 100) {
          shooters.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
