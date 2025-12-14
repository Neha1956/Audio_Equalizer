# Circular Audio Equalizer UI (React JS)

## Overview
This project is a frontend-only circular audio equalizer built using React JS.
It visualizes real-time microphone audio using the Web Audio API.

## Features
- Microphone access using MediaDevices API
- Frequency analysis using AnalyserNode
- Circular audio equalizer using HTML Canvas
- Smooth animation (~60 FPS)
- Clean and reusable component structure
- Responsive UI

## Technologies Used
- React JS
- Web Audio API
- HTML Canvas
- JavaScript
- CSS

## How It Works
1. Microphone audio is captured using the MediaDevices API.
2. AudioContext processes the incoming audio stream.
3. AnalyserNode extracts frequency data in real time.
4. Frequency values are mapped into a circular visualizer.
5. The animation updates using requestAnimationFrame.

## Performance
- Instant response to volume and frequency changes
- Runs smoothly at ~60 FPS
- Lightweight and efficient rendering

## Conclusion
This assignment demonstrates real-time audio processing and visualization using modern frontend web technologies.
