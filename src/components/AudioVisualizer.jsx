import React, { useEffect, useRef } from "react";

export default function AudioVisualizer() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = (canvas.clientHeight || 420) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw() {
      const analyser = window.__ANALYSER__;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight || 420;

      // background
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(4,9,20,0.35)";
      ctx.fillRect(0, 0, width, height);

      if (!analyser) {
        ctx.fillStyle = "#89c2ff";
        ctx.font = "14px sans-serif";
        ctx.fillText("Click 'Start Mic' to see visualizer...", 18, 30);
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      const freqSize = analyser.frequencyBinCount;
      const data = new Uint8Array(freqSize);
      analyser.getByteFrequencyData(data);

      // compute average volume to scale visuals
      let sum = 0;
      for (let i = 0; i < data.length; i++) sum += data[i];
      const avg = sum / data.length / 255; // 0..1

      const cx = width / 2;
      const cy = height / 2;
      const minSide = Math.min(width, height);
      const baseRadius = minSide * 0.18 + avg * (minSide * 0.05);

      const bars = 120; // number of radial bars
      const slice = (Math.PI * 2) / bars;

      for (let i = 0; i < bars; i++) {
        // pick frequency index mapped non-linearly for more variety toward lower freq
        const idx = Math.floor(Math.pow(i / bars, 1.6) * data.length);
        const v = data[idx] / 255; // 0..1
        const angle = i * slice - Math.PI / 2;

        const r1 = baseRadius;
        const r2 = baseRadius + v * (minSide * 0.42) + avg * (minSide * 0.12);

        const x1 = cx + r1 * Math.cos(angle);
        const y1 = cy + r1 * Math.sin(angle);
        const x2 = cx + r2 * Math.cos(angle);
        const y2 = cy + r2 * Math.sin(angle);

        ctx.beginPath();
        // variable width for depth
        ctx.lineWidth = Math.max(1, v * 3.5 + 0.8);
        // color gradient based on angle and amplitude
        const hue = 200 + Math.round(v * 120);
        const light = 50 + Math.round(v * 30);
        ctx.strokeStyle = `hsl(${hue}, 85%, ${light}%)`;
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // inner circle (center)
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 0.78, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(2,6,23,0.75)`;
      ctx.fill();

      // small glow ring
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * (0.78 + 0.02 + avg * 0.06), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(110,231,183, ${0.09 + avg * 0.2})`;
      ctx.lineWidth = 6;
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div style={{ width: "100%", height: 480 }}>
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
