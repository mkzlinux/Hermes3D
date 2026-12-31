"""Synthesise the narration with Kokoro-82M and write src/timeline.json.

Usage: narrate.py <kokoro.onnx> <voices.bin>   (pip install kokoro-onnx soundfile)
"""
import json, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
VOICE, SPEED, TOTAL, TAIL = "am_michael", 0.95, 60.0, 2.6

def trim(a, sr):
    loud = np.where(np.abs(a) > 0.008)[0]
    return a[max(0, loud[0] - sr // 50): loud[-1] + sr // 12]

def main():
    kokoro = Kokoro(sys.argv[1], sys.argv[2])
    lines = json.loads((ROOT / "scripts/narration.json").read_text())
    def speak(line):
        audio, sr = kokoro.create(line["text"], voice=VOICE, speed=SPEED, lang="en-us")
        return trim(audio, sr), sr
    with ThreadPoolExecutor(2) as pool:
        clips = list(pool.map(speak, lines))
    sr = clips[0][1]
    spoken = sum(len(a) for a, _ in clips) / sr
    stretch = (TOTAL - TAIL - spoken) / sum(l["gap"] for l in lines)
    track, timeline, t = np.zeros(int(TOTAL * sr), np.float32), {}, 0.0
    for line, (audio, _) in zip(lines, clips):
        t += line["gap"] * stretch
        i = int(t * sr)
        track[i:i + len(audio)] = audio
        timeline[line["id"]] = {"start": round(t, 3), "end": round(t + len(audio) / sr, 3)}
        t += len(audio) / sr
    sf.write(ROOT / "public/audio/voice.wav", track * 0.9 / np.abs(track).max(), sr)
    (ROOT / "src/timeline.json").write_text(json.dumps(timeline, indent=2) + "\n")
    print("gap stretch", round(stretch, 2)); print(json.dumps(timeline))

main()
