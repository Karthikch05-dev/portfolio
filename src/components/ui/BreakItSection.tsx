import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Trophy } from 'lucide-react';

interface Brick {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  row: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

// 5x5 crisp dot-matrix font glyphs
const GLYPHS: Record<string, string[]> = {
  C: ['01110', '10001', '10000', '10001', '01110'],
  O: ['01110', '10001', '10001', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '11110', '10000', '11111'],
  T: ['11111', '00100', '00100', '00100', '00100'],
  H: ['10001', '10001', '11111', '10001', '10001'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  S: ['01111', '10000', '01110', '00001', '11110'],
  I: ['11111', '00100', '00100', '00100', '11111'],
  P: ['11110', '10001', '11110', '10000', '10000'],
  ' ': ['00', '00', '00', '00', '00'],
};

const LINES = ['CODE THAT', 'SHIPS'];

function buildBricks(width: number, height: number): Brick[] {
  const bricks: Brick[] = [];
  const gap = Math.max(2, Math.round(width * 0.004));
  const maxCols = 9 * 5 + 8; // "CODE THAT" width with 1-col spacing
  const usableW = width * 0.84;
  const cell = Math.max(4, Math.floor((usableW - gap * maxCols) / maxCols));
  const blockH = Math.max(4, Math.min(12, cell + 1));

  const startYBase = height * 0.14;
  const lineGap = blockH * 7.2;

  LINES.forEach((line, lineIdx) => {
    const chars = line.split('');
    const totalCols =
      chars.reduce((sum, ch) => sum + (GLYPHS[ch]?.[0].length ?? 5), 0) +
      Math.max(0, chars.length - 1);
    const lineWidth = totalCols * (cell + gap) - gap;
    let cursorX = (width - lineWidth) / 2;
    const lineTop = startYBase + lineIdx * lineGap;

    chars.forEach((ch) => {
      const glyph = GLYPHS[ch];
      if (!glyph) return;
      const gCols = glyph[0].length;
      glyph.forEach((rowStr, r) => {
        for (let c = 0; c < gCols; c++) {
          if (rowStr[c] === '1') {
            bricks.push({
              x: cursorX + c * (cell + gap),
              y: lineTop + r * (blockH + gap),
              w: cell,
              h: blockH,
              alive: true,
              row: lineIdx,
            });
          }
        }
      });
      cursorX += (gCols + 1) * (cell + gap);
    });
  });

  return bricks;
}

export function BreakItSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [score, setScore] = useState(0);
  const [totalBricks, setTotalBricks] = useState(0);

  const gameRef = useRef({
    w: 760,
    h: 360,
    bricks: [] as Brick[],
    sparks: [] as Spark[],
    trail: [] as { x: number; y: number }[],
    paddleX: 380,
    paddleW: 112,
    paddleH: 9,
    ballX: 380,
    ballY: 292,
    vx: 3.1,
    vy: -3.9,
    ballR: 6,
    running: false,
    score: 0,
    keys: { left: false, right: false },
  });

  const resetGame = useCallback((autoStart = false) => {
    const g = gameRef.current;
    g.bricks = buildBricks(g.w, g.h);
    g.sparks = [];
    g.trail = [];
    g.paddleW = Math.max(76, Math.min(132, g.w * 0.16));
    g.paddleX = g.w / 2;
    g.ballX = g.w / 2;
    g.ballY = g.h - 56;
    const speedScale = Math.max(0.85, Math.min(1.25, g.w / 760));
    g.vx = (Math.random() > 0.5 ? 1 : -1) * 3.0 * speedScale;
    g.vy = -4.0 * speedScale;
    g.score = 0;
    g.running = autoStart;
    setTotalBricks(g.bricks.length);
    setScore(0);
    setWon(false);
    setStarted(autoStart);
  }, []);

  // Size canvas cleanly to container
  useEffect(() => {
    const resize = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(250, Math.min(400, Math.round(w * 0.45)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const g = gameRef.current;
      g.w = w;
      g.h = h;
      resetGame(false);
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resetGame]);

  // Keyboard controls
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = true;
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') gameRef.current.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') gameRef.current.keys.right = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const g = gameRef.current;
      const dpr = canvas.width / g.w;
      ctx.save();
      ctx.scale(dpr, dpr);

      // Pure obsidian background with faint scan grid
      ctx.fillStyle = '#03050a';
      ctx.fillRect(0, 0, g.w, g.h);

      // Subtle inner glow near paddle
      const bgGrad = ctx.createRadialGradient(
        g.paddleX,
        g.h - 24,
        12,
        g.paddleX,
        g.h - 24,
        190
      );
      bgGrad.addColorStop(0, 'rgba(249, 115, 22, 0.14)');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, g.w, g.h);

      // Keyboard paddle glide
      const keySpeed = 7.2;
      if (g.keys.left) g.paddleX -= keySpeed;
      if (g.keys.right) g.paddleX += keySpeed;
      g.paddleX = Math.max(g.paddleW / 2 + 12, Math.min(g.w - g.paddleW / 2 - 12, g.paddleX));

      // Physics update
      if (g.running) {
        g.ballX += g.vx;
        g.ballY += g.vy;

        // Trail
        g.trail.push({ x: g.ballX, y: g.ballY });
        if (g.trail.length > 12) g.trail.shift();

        // Walls
        if (g.ballX - g.ballR <= 6) {
          g.ballX = 6 + g.ballR;
          g.vx = Math.abs(g.vx);
        } else if (g.ballX + g.ballR >= g.w - 6) {
          g.ballX = g.w - 6 - g.ballR;
          g.vx = -Math.abs(g.vx);
        }
        if (g.ballY - g.ballR <= 6) {
          g.ballY = 6 + g.ballR;
          g.vy = Math.abs(g.vy);
        }

        // Paddle collision
        const pTop = g.h - 32;
        if (
          g.vy > 0 &&
          g.ballY + g.ballR >= pTop &&
          g.ballY - g.ballR <= pTop + g.paddleH &&
          g.ballX >= g.paddleX - g.paddleW / 2 - 6 &&
          g.ballX <= g.paddleX + g.paddleW / 2 + 6
        ) {
          const hit = (g.ballX - g.paddleX) / (g.paddleW / 2);
          const speed = Math.min(7.2, Math.hypot(g.vx, g.vy) * 1.015);
          const angle = hit * 0.95;
          g.vx = Math.sin(angle) * speed;
          g.vy = -Math.max(2.6, Math.cos(angle) * speed);
          g.ballY = pTop - g.ballR;
        }

        // Missed bottom -> gentle bounce back onto paddle so play feels effortless & fun
        if (g.ballY - g.ballR > g.h + 10) {
          g.ballX = g.paddleX;
          g.ballY = pTop - 16;
          g.vy = -Math.abs(g.vy);
          g.trail = [];
        }

        // Brick collisions
        let hitCount = 0;
        let remaining = 0;
        for (let i = 0; i < g.bricks.length; i++) {
          const b = g.bricks[i];
          if (!b.alive) continue;
          remaining++;
          if (
            g.ballX + g.ballR >= b.x &&
            g.ballX - g.ballR <= b.x + b.w &&
            g.ballY + g.ballR >= b.y &&
            g.ballY - g.ballR <= b.y + b.h
          ) {
            b.alive = false;
            remaining--;
            hitCount++;
            g.score++;

            const overlapLeft = g.ballX + g.ballR - b.x;
            const overlapRight = b.x + b.w - (g.ballX - g.ballR);
            const overlapTop = g.ballY + g.ballR - b.y;
            const overlapBottom = b.y + b.h - (g.ballY - g.ballR);
            const minX = Math.min(overlapLeft, overlapRight);
            const minY = Math.min(overlapTop, overlapBottom);
            if (minX < minY) g.vx = -g.vx;
            else g.vy = -g.vy;

            // Spawn pixel sparks
            for (let s = 0; s < 5; s++) {
              g.sparks.push({
                x: b.x + b.w / 2,
                y: b.y + b.h / 2,
                vx: (Math.random() - 0.5) * 4.5,
                vy: (Math.random() - 0.5) * 4.5,
                life: 1,
                color: s % 2 === 0 ? '#fb923c' : b.row === 0 ? '#f8fafc' : '#38bdf8',
              });
            }
            break;
          }
        }

        if (hitCount > 0) {
          setScore(g.score);
        }
        if (g.bricks.length > 0 && remaining === 0) {
          g.running = false;
          setWon(true);
        }
      }

      // Draw pixel bricks
      g.bricks.forEach((b) => {
        if (!b.alive) return;
        ctx.fillStyle = b.row === 0 ? '#f8fafc' : '#e0f2fe';
        ctx.shadowColor = b.row === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(56,189,248,0.35)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      // Draw sparks
      for (let i = g.sparks.length - 1; i >= 0; i--) {
        const s = g.sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          g.sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x, s.y, 3, 3);
      }
      ctx.globalAlpha = 1;

      // Draw ball trail
      g.trail.forEach((pt, idx) => {
        const a = (idx / g.trail.length) * 0.45;
        ctx.fillStyle = `rgba(249, 115, 22, ${a})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, g.ballR * (0.35 + (idx / g.trail.length) * 0.65), 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw ball
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, g.ballR, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Draw paddle
      const pTop = g.h - 32;
      ctx.shadowColor = '#f97316';
      ctx.shadowBlur = 18;
      const pGrad = ctx.createLinearGradient(
        g.paddleX - g.paddleW / 2,
        0,
        g.paddleX + g.paddleW / 2,
        0
      );
      pGrad.addColorStop(0, '#f97316');
      pGrad.addColorStop(0.5, '#fbbf24');
      pGrad.addColorStop(1, '#f97316');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.roundRect(g.paddleX - g.paddleW / 2, pTop, g.paddleW, g.paddleH, 999);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePaddleFromClientX = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const g = gameRef.current;
    g.paddleX = Math.max(g.paddleW / 2 + 12, Math.min(g.w - g.paddleW / 2 - 12, x));
  };

  const handleToggleStart = () => {
    if (won) {
      resetGame(true);
      return;
    }
    const next = !started;
    gameRef.current.running = next;
    setStarted(next);
  };

  const pct = totalBricks > 0 ? Math.round((score / totalBricks) * 100) : 0;

  return (
    <section
      id="playground"
      className="relative w-full px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.24em] text-orange-300">
            Interactive Playground
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-5xl">
            Break it <span className="text-orange-400">if you can</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400">
            Move your cursor, drag on touch, or use arrow keys to smash every pixel out of{' '}
            <span className="font-mono-tech text-slate-200">CODE THAT SHIPS</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="glass-panel-strong relative mt-10 overflow-hidden rounded-[2rem] border border-orange-500/20 p-3 sm:p-4"
        >
          <div
            ref={containerRef}
            className="relative w-full overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-[#03050a]"
          >
            <canvas
              ref={canvasRef}
              onMouseMove={(e) => updatePaddleFromClientX(e.clientX)}
              onTouchMove={(e) => {
                if (e.touches[0]) updatePaddleFromClientX(e.touches[0].clientX);
              }}
              onClick={() => {
                if (!started && !won) {
                  gameRef.current.running = true;
                  setStarted(true);
                }
              }}
              className="block w-full cursor-pointer select-none touch-none"
            />

            {!started && !won && (
              <button
                type="button"
                onClick={handleToggleStart}
                className="group absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-orange-400/50 bg-[#04060b]/85 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-orange-200 backdrop-blur-md transition hover:bg-orange-500 hover:text-slate-950"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Click to play</span>
              </button>
            )}

            {won && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#04060b]/80 backdrop-blur-sm">
                <Trophy className="h-10 w-10 text-amber-400" />
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  You broke the code!
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  100% shattered — {totalBricks} pixels cleared.
                </p>
                <button
                  type="button"
                  onClick={() => resetGame(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-slate-950 transition hover:bg-orange-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Play again
                </button>
              </div>
            )}
          </div>

          {/* Controls footer bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2 py-1">
            <div className="flex items-center gap-4 font-mono-tech text-[11px] uppercase tracking-wider text-slate-400">
              <span>
                Shattered: <strong className="text-white">{score}</strong> / {totalBricks}
              </span>
              <span className="text-orange-400">{pct}%</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => resetGame(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-slate-300 transition hover:border-white/25 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
              <button
                type="button"
                onClick={handleToggleStart}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-4 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-950 transition hover:shadow-[0_8px_24px_-6px_rgba(249,115,22,0.7)]"
              >
                {started ? 'Pause' : 'Launch'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
