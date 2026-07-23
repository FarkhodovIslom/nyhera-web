import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, useMotionValue, animate } from 'framer-motion';

/**
 * iOS 26-style Liquid Glass slider.
 *
 * - Liquid-glass thumb: translucent, backdrop-blur, specular highlight
 * - Spring scale-up on drag (1.0 → 1.18)
 * - Snap to nearest `step` on release with momentum projection
 * - Optional tick marks
 * - Pointer events (works for mouse + touch + pen)
 * - Keyboard: ←/→ step, Home/End jump to ends
 * - Controlled `value` / `onChange` API
 */
export function Slider({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  showTicks = false,
  tickCount,
  ariaLabel = 'Slider',
  className = '',
}) {
  const trackRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [trackWidth, setTrackWidth] = useState(0);

  // Raw pointer position (0..trackWidth) — used for momentum projection
  const rawX = useMotionValue(0);
  const lastSampleAt = useRef(0);

  const thumbSize = 28;
  const range = max - min;
  const percent = range === 0 ? 0 : ((value - min) / range) * 100;

  // Resize observer for track width
  useEffect(() => {
    if (!trackRef.current) return;
    const update = () => {
      if (trackRef.current) setTrackWidth(trackRef.current.offsetWidth);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(trackRef.current);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const valueFromClientX = useCallback(
    (clientX) => {
      if (!trackRef.current) return value;
      const rect = trackRef.current.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const raw = min + ratio * range;
      const snapped = Math.round(raw / step) * step;
      return Math.max(min, Math.min(max, snapped));
    },
    [min, max, step, range, value]
  );

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    lastSampleAt.current = performance.now();
    rawX.set(e.clientX);
    onChange(valueFromClientX(e.clientX));
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const now = performance.now();
    // sample raw x for velocity calculation
    if (now - lastSampleAt.current > 8) {
      rawX.set(e.clientX);
      lastSampleAt.current = now;
    }
    onChange(valueFromClientX(e.clientX));
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    // Momentum projection: extrapolate ~180ms of motion and snap to nearest tick
    const releaseAt = performance.now();
    const dt = releaseAt - lastSampleAt.current;
    const velocity = dt > 0 ? (e.clientX - rawX.get()) / dt : 0; // px / ms
    const projectedX = e.clientX + velocity * 180;
    const projected = valueFromClientX(projectedX);
    if (projected !== value) onChange(projected);

    setIsDragging(false);
  };

  const handlePointerCancel = () => setIsDragging(false);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(Math.max(min, value - step));
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(Math.min(max, value + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(min);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(max);
    }
  };

  // Build ticks array
  const ticks =
    showTicks && tickCount
      ? Array.from({ length: tickCount }, (_, i) => ({
          percent: tickCount === 1 ? 50 : (i / (tickCount - 1)) * 100,
        }))
      : [];

  return (
    <div className={`relative h-10 flex items-center select-none ${className}`}>
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${value}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        className="slider-track relative w-full h-1.5 rounded-full bg-white/10 cursor-pointer touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
      >
        {/* Fill */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-accent"
          style={{ width: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 500, damping: 40 }}
        />

        {/* Ticks */}
        {ticks.map((tick, i) => {
          const isActive = (i / Math.max(1, tickCount - 1)) * 100 <= percent + 0.5;
          return (
            <div
              key={i}
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-1.5 h-1.5 bg-text shadow-[0_0_8px_rgba(255,42,95,0.6)]'
                  : 'w-1 h-1 bg-white/30'
              }`}
              style={{ left: `${tick.percent}%` }}
            />
          );
        })}

        {/* Thumb */}
        <motion.div
          className="liquid-glass-thumb absolute top-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: `${percent}%`,
            x: '-50%',
            width: thumbSize,
            height: thumbSize,
          }}
          animate={{
            scale: isDragging ? 1.18 : 1,
            boxShadow: isDragging
              ? '0 0 0 0.5px rgba(0,0,0,0.04), 0 2px 4px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.25), 0 0 0 6px rgba(255,42,95,0.15), inset 0 1px 1px rgba(255,255,255,0.8)'
              : '0 0 0 0.5px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.15), inset 0 1px 1px rgba(255,255,255,0.8)',
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        />
      </div>
    </div>
  );
}
