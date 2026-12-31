# Genesis 1 in 60 seconds

A 1920x1080, 30 fps explainer built with [Remotion](https://remotion.dev). All artwork is SVG in `src/`; sound effects and music are synthesised in `scripts/sound.py`.

```bash
npm install
pip install numpy scipy soundfile && python scripts/sound.py   # effects.wav + music.wav, not in git
npm run studio   # preview
npm run render   # out/genesis-1.mp4
```

To change the narration, edit `scripts/narration.json`, then:

```bash
pip install kokoro-onnx soundfile scipy
python scripts/narrate.py kokoro.onnx voices.bin   # voice.wav + src/timeline.json
python scripts/sound.py                            # effects.wav + music.wav
```

Picture cues live in `CUE` (`src/scenes.tsx`) and the matching sound times in `scripts/sound.py`; adjust both if the timing moves.

Created by `@tinomelchizedek`.

Credits: narration by Kokoro-82M (Apache-2.0), voice `am_michael`; font Patrick Hand (OFL). Remotion has its own licence, which requires a paid company licence for larger for-profit organisations.
