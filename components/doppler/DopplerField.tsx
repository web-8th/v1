'use client';

import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { useTheme } from 'next-themes';

import { cn } from '@/lib/utils';

const WAVE_SPEED = 62; // px per second
const EMIT_EVERY = 0.34; // seconds between rings
const LAP = 36; // seconds for one figure 8
const MAX_AGE = 15; // seconds a ring lives
const SOURCE_RADIUS = 34; // px, also the size of a newborn ring
const POINTER_HOLD = 1500; // ms the source keeps following after the pointer stops

type Point = { x: number; y: number };
type Wave = Point & { vx: number; vy: number; born: number };
type Size = { width: number; height: number };

// Same breakpoint as the text layout: beside the text on wide screens, above it on phones.
const isWide = (width: number) => width >= 1024;

/** A point on an upright figure 8. */
function pathPoint(time: number, phase: number, { width, height }: Size): Point {
  const t = (time / LAP) * Math.PI * 2 + phase;
  const wide = isWide(width);
  const cx = width * (wide ? 0.74 : 0.5);
  const cy = height * (wide ? 0.5 : 0.24);
  const rx = Math.min(width * (wide ? 0.15 : 0.3), 210);
  const ry = height * (wide ? 0.29 : 0.13);
  return { x: cx + rx * Math.sin(2 * t), y: cy + ry * Math.cos(t) };
}

interface DopplerFieldProps {
  className?: string;
  /** One moving source per entry. The entry is drawn on the source. */
  sources: ReactNode[];
  followPointer?: boolean;
}

/**
 * Sources fly a figure 8 and give off rings at a steady beat. Rings bunch up ahead of a
 * source (blue) and spread out behind it (orange). Parent must be `relative`.
 */
export function DopplerField({ className, sources, followPointer }: DopplerFieldProps) {
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const size = useRef<Size>({ width: 0, height: 0 });
  const colors = useRef({ ink: '#888', approach: '#888', recede: '#888' });
  const waves = useRef<Wave[]>([]);
  const clock = useRef({ now: 0, lastEmit: 0 });
  const pointer = useRef<(Point & { at: number }) | null>(null);

  const inView = useInView(container);
  const reduceMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();

  const spring = { stiffness: 14, damping: 9 };
  const leadX = useSpring(0, spring);
  const leadY = useSpring(0, spring);
  const twinX = useMotionValue(0);
  const twinY = useMotionValue(0);
  const intro = useMotionValue(0);
  const positions = [
    { x: leadX, y: leadY },
    { x: twinX, y: twinY },
  ].slice(0, sources.length);
  const count = positions.length;

  const draw = useCallback(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    const { width, height } = size.current;
    const { ink, approach, recede } = colors.current;
    const { now } = clock.current;
    const reach = intro.get() * MAX_AGE;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1.5;

    for (const wave of waves.current) {
      const age = now - wave.born;
      if (age > reach) continue;
      const radius = SOURCE_RADIUS + age * WAVE_SPEED;
      const fade = (1 - age / MAX_AGE) ** 1.6;
      const speed = Math.hypot(wave.vx, wave.vy);

      ctx.beginPath();
      ctx.arc(wave.x, wave.y, radius, 0, Math.PI * 2);
      ctx.globalAlpha = fade * 0.4;
      ctx.strokeStyle = ink;
      ctx.stroke();

      if (speed < 4) continue;
      const dx = (wave.vx / speed) * radius;
      const dy = (wave.vy / speed) * radius;
      const shift = ctx.createLinearGradient(
        wave.x + dx,
        wave.y + dy,
        wave.x - dx,
        wave.y - dy
      );
      shift.addColorStop(0, approach);
      shift.addColorStop(0.42, 'transparent');
      shift.addColorStop(0.58, 'transparent');
      shift.addColorStop(1, recede);
      ctx.globalAlpha = fade * Math.min(1, speed / (WAVE_SPEED * 0.6));
      ctx.strokeStyle = shift;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, [intro]);

  // Size the canvas, and fill in the rings already in the air so the first frame is full.
  useEffect(() => {
    const el = container.current;
    const cv = canvas.current;
    if (!el || !cv) return;

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (width === size.current.width && height === size.current.height) return;
      size.current = { width, height };
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(width * ratio);
      cv.height = Math.round(height * ratio);
      cv.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0);

      const { now } = clock.current;
      waves.current = [];
      for (let source = 0; source < count; source++) {
        const phase = source * Math.PI;
        for (let born = now - MAX_AGE; born <= now; born += EMIT_EVERY) {
          const at = pathPoint(born, phase, size.current);
          const next = pathPoint(born + 0.05, phase, size.current);
          waves.current.push({
            ...at,
            vx: (next.x - at.x) / 0.05,
            vy: (next.y - at.y) / 0.05,
            born,
          });
        }
      }
      clock.current.lastEmit = now;
      const lead = pathPoint(now, 0, size.current);
      leadX.jump(lead.x);
      leadY.jump(lead.y);
      const twin = pathPoint(now, Math.PI, size.current);
      twinX.jump(twin.x);
      twinY.jump(twin.y);
      draw();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    return () => observer.disconnect();
  }, [count, draw, leadX, leadY, twinX, twinY]);

  // Rings travel out from the source on load.
  useEffect(() => {
    if (reduceMotion) {
      intro.jump(1);
      draw();
      return;
    }
    const controls = animate(intro, 1, { duration: 2.2, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [draw, intro, reduceMotion]);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    // Wait a frame: next-themes updates the class on <html> in its own effect.
    const frame = requestAnimationFrame(() => {
      const style = getComputedStyle(el);
      colors.current = {
        ink: style.color,
        approach: style.getPropertyValue('--approach'),
        recede: style.getPropertyValue('--recede'),
      };
      draw();
    });
    return () => cancelAnimationFrame(frame);
  }, [draw, resolvedTheme]);

  // Listens on the parent, because the text sits on top of the canvas.
  useEffect(() => {
    const parent = container.current?.parentElement;
    if (!parent || !followPointer) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const box = parent.getBoundingClientRect();
      pointer.current = {
        x: event.clientX - box.left,
        y: event.clientY - box.top,
        at: performance.now(),
      };
    };
    const onLeave = () => {
      pointer.current = null;
    };
    parent.addEventListener('pointermove', onMove);
    parent.addEventListener('pointerleave', onLeave);
    return () => {
      parent.removeEventListener('pointermove', onMove);
      parent.removeEventListener('pointerleave', onLeave);
    };
  }, [followPointer]);

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion || !size.current.width) return;
    const time = clock.current;
    time.now += Math.min(delta, 50) / 1000;

    const held = pointer.current;
    const following = held && performance.now() - held.at < POINTER_HOLD;
    const lead = following ? held : pathPoint(time.now, 0, size.current);
    leadX.set(lead.x);
    leadY.set(lead.y);
    const twin = pathPoint(time.now, Math.PI, size.current);
    twinX.set(twin.x);
    twinY.set(twin.y);

    if (time.now - time.lastEmit >= EMIT_EVERY) {
      time.lastEmit = time.now;
      for (const { x, y } of positions) {
        waves.current.push({
          x: x.get(),
          y: y.get(),
          vx: x.getVelocity(),
          vy: y.getVelocity(),
          born: time.now,
        });
      }
      waves.current = waves.current.filter((wave) => time.now - wave.born < MAX_AGE);
    }
    draw();
  });

  return (
    <div
      ref={container}
      aria-hidden='true'
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      {/* Rings are fainter where the text sits. */}
      <canvas
        ref={canvas}
        className='size-full mask-[linear-gradient(black_45%,rgb(0_0_0/0.35)_65%)]
          lg:mask-[linear-gradient(to_right,rgb(0_0_0/0.35)_35%,black_60%)]'
      />
      {positions.map((position, index) => (
        <motion.div
          key={index}
          style={{
            x: position.x,
            y: position.y,
            width: SOURCE_RADIUS * 2,
            height: SOURCE_RADIUS * 2,
            marginLeft: -SOURCE_RADIUS,
            marginTop: -SOURCE_RADIUS,
          }}
          className='bg-background absolute top-0 left-0 flex items-center justify-center
            rounded-full'
        >
          {sources[index]}
        </motion.div>
      ))}
    </div>
  );
}
