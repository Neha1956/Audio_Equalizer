import React from "react";
import MicControls from "./components/MicControls";
import AudioVisualizer from "./components/AudioVisualizer";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Circular Audio Equalizer</h1>
        <p className="subtitle">React + Web Audio API — Smooth 60 FPS visualizer</p>
      </header>

      <div className="layout">
        <aside className="controls">
          <MicControls />
        </aside>

        <section className="visual">
          <AudioVisualizer />
        </section>
      </div>

      <footer className="footer">Assignment 1 — Audio Equalizer UI</footer>
    </div>
  );
}
