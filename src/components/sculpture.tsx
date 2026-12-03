"use client";
import { useEffect, useRef, useState } from "react";
export function Sculpture() {
  const canvas = useRef<HTMLDivElement>(null),
    host = useRef<HTMLDivElement>(null),
    worker = useRef<Worker | null>(null);
  const [playing, setPlaying] = useState(true),
    [ready, setReady] = useState(false);
  const playback = useRef(true),
    visible = useRef(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) setPlaying(false);
    const change = () => setPlaying(!media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    playback.current = playing;
    worker.current?.postMessage({
      type: "state",
      playing,
      active: visible.current && !document.hidden,
    });
  }, [playing]);
  useEffect(() => {
    const holder = canvas.current,
      box = host.current;
    if (!holder || !box || !("OffscreenCanvas" in window)) return;
    const el = document.createElement("canvas");
    if (!el.transferControlToOffscreen) return;
    holder.appendChild(el);
    let engine: Worker;
    try {
      engine = new Worker("/sculpture-worker.js");
      const surface = el.transferControlToOffscreen();
      engine.postMessage({ type: "init", canvas: surface }, [surface]);
    } catch {
      el.remove();
      return;
    }
    worker.current = engine;
    engine.onmessage = () => setReady(true);
    engine.onerror = () => {
      setReady(false);
      engine.terminate();
    };
    const update = () =>
      engine.postMessage({
        type: "state",
        playing: playback.current,
        active: visible.current && !document.hidden,
      });
    update();
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      engine.postMessage({
        type: "size",
        width,
        height,
        dpr: Math.min(devicePixelRatio, 1.5),
      });
    });
    resize.observe(box);
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        update();
      },
      { rootMargin: "50px" },
    );
    observer.observe(box);
    document.addEventListener("visibilitychange", update);
    const move = (e: PointerEvent) => {
      if (!playback.current) return;
      const r = box.getBoundingClientRect();
      engine.postMessage({
        type: "pointer",
        x: (e.clientX - r.left) / r.width - 0.5,
        y: (e.clientY - r.top) / r.height - 0.5,
      });
    };
    box.addEventListener("pointermove", move, { passive: true });
    return () => {
      engine.terminate();
      worker.current = null;
      el.remove();
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      box.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <div className="sculpture-wrap">
      <div ref={host} className="sculpture" aria-hidden="true">
        <div className="orbital orbital-one" />
        <div className="orbital orbital-two" />
        <span className="art-cross cross-one">+</span>
        <span className="art-cross cross-two">+</span>
        <svg
          className={`sculpture-fallback ${ready ? "hidden" : ""}`}
          viewBox="0 0 500 500"
        >
          <defs>
            <linearGradient id="metal">
              <stop stopColor="#404040" />
              <stop offset=".4" stopColor="#e4e0db" />
              <stop offset=".6" stopColor="#64605b" />
              <stop offset="1" stopColor="#191918" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#metal)" strokeWidth="34">
            <ellipse
              cx="250"
              cy="250"
              rx="155"
              ry="80"
              transform="rotate(-40 250 250)"
            />
            <ellipse
              cx="250"
              cy="250"
              rx="155"
              ry="80"
              transform="rotate(60 250 250)"
            />
          </g>
        </svg>
        <div
          ref={canvas}
          className={ready ? "sculpture-render" : "sculpture-render hidden"}
        />
        <span className="art-dot" />
      </div>
      <div className="art-caption">
        <span>FORM / FUNCTION / POSSIBILITY</span>
        <button
          style={{ visibility: ready ? "visible" : "hidden" }}
          onClick={() => setPlaying((v) => !v)}
          aria-label={
            playing
              ? "Pause decorative sculpture"
              : "Animate decorative sculpture"
          }
        >
          {playing ? "Ⅱ PAUSE" : "▷ PLAY"}
        </button>
      </div>
    </div>
  );
}
