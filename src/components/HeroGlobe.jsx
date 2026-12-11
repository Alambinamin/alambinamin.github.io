import { useEffect, useRef } from 'react';

export default function HeroGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Build deterministic spherical pixel lattice
    const points = [];
    const latStep = 6.5;
    for (let latDeg = -82; latDeg <= 82; latDeg += latStep) {
      const lat = (latDeg * Math.PI) / 180;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const count = Math.max(8, Math.round(52 * cosLat));
      for (let i = 0; i < count; i++) {
        const lon = (i / count) * Math.PI * 2;
        const hash = Math.sin(latDeg * 12.9898 + i * 78.233) * 43758.5453;
        const frac = hash - Math.floor(hash);

        const nearPole = Math.abs(latDeg) > 66;
        const clusterBand =
          (latDeg < -34 && latDeg > -68 && Math.sin(lon * 2.2) > 0.45) ||
          (nearPole && frac > 0.42);

        let kind = 'base';
        if (clusterBand && frac > 0.35) {
          kind = frac > 0.72 ? 'cyan' : 'indigo';
        } else if (frac > 0.965 && Math.abs(latDeg) < 48) {
          kind = 'beacon';
        }

        points.push({
          x: cosLat * Math.cos(lon),
          y: sinLat,
          z: cosLat * Math.sin(lon),
          kind,
        });
      }
    }

    // Two 4-pixel white constellation markers on front hemisphere
    const constellations = [
      { lat: 0.12, lon: 0.45 },
      { lat: -0.05, lon: 1.35 },
    ].map(({ lat, lon }) => ({
      x: Math.cos(lat) * Math.cos(lon),
      y: Math.sin(lat),
      z: Math.cos(lat) * Math.sin(lon),
    }));

    const orbitNodes = [0, 0.85, 1.75, 2.65, 3.7, 4.85];

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let angle = 0.4;
    let orbitPhase = 0;
    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const rotatePoint = (px, py, pz, rotY, tiltX, tiltZ) => {
      // Y-axis spin
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      let x1 = px * cosY - pz * sinY;
      let z1 = px * sinY + pz * cosY;
      let y1 = py;

      // X-axis tilt
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      let y2 = y1 * cosX - z1 * sinX;
      let z2 = y1 * sinX + z1 * cosX;

      // Subtle Z-axis axial tilt
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);
      let x3 = x1 * cosZ - y2 * sinZ;
      let y3 = x1 * sinZ + y2 * cosZ;

      return { x: x3, y: y3, z: z2 };
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.cx += (pointer.tx - pointer.cx) * 0.04;
      pointer.cy += (pointer.ty - pointer.cy) * 0.04;

      const cx = width * 0.54;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.37;
      const tiltX = 0.22 + pointer.cy * 0.14;
      const tiltZ = -0.18 + pointer.cx * 0.08;

      // Soft ambient sphere glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.12, cx, cy, radius * 1.28);
      glow.addColorStop(0, 'rgba(34, 65, 146, 0.30)');
      glow.addColorStop(0.65, 'rgba(49, 88, 184, 0.10)');
      glow.addColorStop(1, 'rgba(11, 22, 54, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Orbit helper (-24 deg inclined plane)
      const orbitR = radius * 1.38;
      const orbitTiltX = 1.18 + pointer.cy * 0.1;
      const orbitTiltZ = -0.34;
      const projectOrbit = (theta) => {
        const ox = Math.cos(theta);
        const oz = Math.sin(theta);
        // X tilt then Z tilt
        const y1 = -oz * Math.sin(orbitTiltX);
        const z1 = oz * Math.cos(orbitTiltX);
        const x2 = ox * Math.cos(orbitTiltZ) - y1 * Math.sin(orbitTiltZ);
        const y2 = ox * Math.sin(orbitTiltZ) + y1 * Math.cos(orbitTiltZ);
        return { sx: cx + x2 * orbitR, sy: cy + y2 * orbitR, z: z1 };
      };

      // Draw back half of orbital ring (behind globe)
      ctx.beginPath();
      let startedBack = false;
      for (let i = 0; i <= 120; i++) {
        const t = (i / 120) * Math.PI * 2;
        const p = projectOrbit(t);
        if (p.z < 0) {
          if (!startedBack) {
            ctx.moveTo(p.sx, p.sy);
            startedBack = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        } else {
          startedBack = false;
        }
      }
      ctx.strokeStyle = 'rgba(0, 198, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Project and depth-sort sphere pixels
      const projected = points.map((pt) => {
        const r = rotatePoint(pt.x, pt.y, pt.z, angle, tiltX, tiltZ);
        return {
          sx: cx + r.x * radius,
          sy: cy + r.y * radius,
          z: r.z,
          kind: pt.kind,
        };
      });
      projected.sort((a, b) => a.z - b.z);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depth = (p.z + 1) * 0.5; // 0 (back) -> 1 (front)

        if (p.z < -0.15) {
          ctx.fillStyle = `rgba(49, 88, 184, ${(0.08 + depth * 0.14).toFixed(3)})`;
          ctx.fillRect(Math.round(p.sx - 1), Math.round(p.sy - 1), 2, 2);
          continue;
        }

        if (p.kind === 'cyan') {
          const sz = p.z > 0.25 ? 5 : 4;
          ctx.fillStyle = `rgba(0, 198, 255, ${(0.35 + depth * 0.52).toFixed(3)})`;
          ctx.fillRect(Math.round(p.sx - sz / 2), Math.round(p.sy - sz / 2), sz, sz);
        } else if (p.kind === 'indigo') {
          const sz = p.z > 0.2 ? 5 : 3.5;
          ctx.fillStyle = `rgba(70, 87, 232, ${(0.3 + depth * 0.48).toFixed(3)})`;
          ctx.fillRect(Math.round(p.sx - sz / 2), Math.round(p.sy - sz / 2), sz, sz);
        } else if (p.kind === 'beacon' && p.z > 0.15) {
          ctx.fillStyle = 'rgba(0, 198, 255, 0.22)';
          ctx.fillRect(Math.round(p.sx - 5), Math.round(p.sy - 5), 10, 10);
          ctx.fillStyle = '#f0f7ff';
          ctx.fillRect(Math.round(p.sx - 2), Math.round(p.sy - 2), 4, 4);
        } else {
          const sz = p.z > 0.45 ? 3 : 2.4;
          ctx.fillStyle = `rgba(58, 102, 214, ${(0.2 + depth * 0.48).toFixed(3)})`;
          ctx.fillRect(Math.round(p.sx - sz / 2), Math.round(p.sy - sz / 2), sz, sz);
        }
      }

      // Draw 4-square white pixel constellation clusters on front hemisphere
      for (const c of constellations) {
        const r = rotatePoint(c.x, c.y, c.z, angle * 0.65, tiltX, tiltZ);
        if (r.z > 0.1) {
          const bx = Math.round(cx + r.x * radius * 0.94);
          const by = Math.round(cy + r.y * radius * 0.94);
          const offsets = [
            [0, -10],
            [-11, 0],
            [11, -1],
            [-1, 11],
          ];
          ctx.fillStyle = `rgba(240, 247, 255, ${(0.45 + r.z * 0.45).toFixed(2)})`;
          for (const [ox, oy] of offsets) {
            ctx.fillRect(bx + ox - 3, by + oy - 3, 6, 6);
          }
        }
      }

      // Draw front half of orbital ring
      ctx.beginPath();
      let startedFront = false;
      for (let i = 0; i <= 120; i++) {
        const t = (i / 120) * Math.PI * 2;
        const p = projectOrbit(t);
        if (p.z >= 0) {
          if (!startedFront) {
            ctx.moveTo(p.sx, p.sy);
            startedFront = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        } else {
          startedFront = false;
        }
      }
      ctx.strokeStyle = 'rgba(0, 198, 255, 0.34)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Glowing orbital packet nodes
      for (let i = 0; i < orbitNodes.length; i++) {
        const p = projectOrbit(orbitNodes[i] + orbitPhase);
        if (p.z < -0.15) continue;
        const alpha = p.z >= 0 ? 0.95 : 0.45;
        ctx.fillStyle = `rgba(0, 198, 255, ${(alpha * 0.28).toFixed(2)})`;
        ctx.fillRect(Math.round(p.sx - 6), Math.round(p.sy - 6), 12, 12);
        ctx.fillStyle = `rgba(240, 247, 255, ${alpha})`;
        ctx.fillRect(Math.round(p.sx - 2), Math.round(p.sy - 2), 4, 4);
      }
    };

    const tick = () => {
      if (visible) {
        angle += 0.0028;
        orbitPhase += 0.0036;
        renderFrame();
      }
      rafId = requestAnimationFrame(tick);
    };

    renderFrame();
    if (!reduced) {
      rafId = requestAnimationFrame(tick);
    }

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) visible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    if (!reduced) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-full overflow-hidden lg:w-[66%]"
    >
      <canvas ref={canvasRef} className="h-full w-full opacity-55 sm:opacity-80 lg:opacity-95" />
      {/* Directional gradient mask keeping left hero copy 100% crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, #0b1636 4%, rgba(11, 22, 54, 0.78) 28%, rgba(11, 22, 54, 0.15) 58%, transparent 100%), linear-gradient(180deg, #0b1636 0%, transparent 16%, transparent 82%, #0b1636 100%)',
        }}
      />
    </div>
  );
}
