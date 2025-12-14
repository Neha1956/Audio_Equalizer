import React, { useState } from "react";
import { useAnalyser } from "../hooks/useAnalyser";

export default function MicControls() {
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState(null);
  const [sampleRate, setSampleRate] = useState(48000);
  const { startMic, stopMic, isMicActive } = useAnalyser();

  async function handleStart() {
    setError(null);
    try {
      await startMic({ sampleRate: Number(sampleRate), bufferSize: 2048 });
      setRecording(true);
    } catch (e) {
      console.error(e);
      setError(e.message || "Could not start mic");
      setRecording(false);
    }
  }

  async function handleStop() {
    await stopMic();
    setRecording(false);
  }

  return (
    <div>
      <h3>Microphone</h3>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        {!recording ? (
          <button className="btn" onClick={handleStart}>Start Mic</button>
        ) : (
          <button className="btn stop" onClick={handleStop}>Stop</button>
        )}
      </div>

      <label style={{ display: "block", fontSize: 13, marginBottom: 8, color: "#9fb0c8" }}>
        Sample Rate:
      </label>
      <select value={sampleRate} onChange={e => setSampleRate(e.target.value)} style={{ padding: "6px 8px", borderRadius: 8 }}>
        <option value={48000}>48,000 Hz (default)</option>
        <option value={44100}>44,100 Hz</option>
        <option value={24000}>24,000 Hz</option>
      </select>

      <div style={{ marginTop: 12 }}>
        <strong>Status:</strong>
        <div style={{ marginTop: 6, color: "#9fb0c8" }}>
          {recording ? "Microphone active — visualizer running" : "Idle"}
        </div>
        {error && <div style={{ marginTop: 8, color: "#ff6b6b" }}>Error: {error}</div>}
      </div>
    </div>
  );
}
