import { useRef } from "react";

export function useAnalyser() {
  const audioContextRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const sourceRef = useRef(null);
  const processorRef = useRef(null);

  async function startMic({ sampleRate = 48000, bufferSize = 2048 } = {}) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("getUserMedia not supported in this browser");
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaStreamRef.current = stream;

    // create AudioContext with fallback
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioContextRef.current = new AudioContext({ sampleRate });

    sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);

    // create analyser
    const analyser = audioContextRef.current.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.85; // smooth values
    sourceRef.current.connect(analyser);

    // small ScriptProcessor to keep node chain alive on some browsers
    const proc = audioContextRef.current.createScriptProcessor(bufferSize, 1, 1);
    proc.onaudioprocess = () => { /* no-op: ensures continuous processing */ };
    analyser.connect(proc);
    proc.connect(audioContextRef.current.destination);

    processorRef.current = proc;

    // expose analyser for visualizer
    window.__ANALYSER__ = analyser;
    return { analyser, audioContext: audioContextRef.current };
  }

  async function stopMic() {
    try {
      if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
        processorRef.current = null;
      }
      if (sourceRef.current) {
        sourceRef.current.disconnect();
        sourceRef.current = null;
      }
      if (audioContextRef.current) {
        await audioContextRef.current.close();
        audioContextRef.current = null;
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(t => t.stop());
        mediaStreamRef.current = null;
      }
    } finally {
      window.__ANALYSER__ = null;
    }
  }

  return {
    startMic,
    stopMic,
    isMicActive: () => !!window.__ANALYSER__
  };
}
