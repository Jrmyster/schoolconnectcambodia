# Automation and deflation

This classroom story imagines widespread low-cost automation in a future Cambodia. The numerical shock, firms, characters and policy outcomes are fictional. The example measures prices with a constant illustrative weekly basket. A 25% decline over a year is an extreme scenario. A single cheaper good is insufficient evidence of general deflation.

- [Bank of England on deflation, spending and debt](https://www.bankofengland.co.uk/explainers/what-is-deflation)
- [IMF on productivity, distribution and fiscal responses to automation](https://www.imf.org/en/Blogs/Articles/2021/11/18/sharing-the-gains-of-automation-the-role-of-fiscal-policy)

## Check the model

- Weekly wages change from 40 × 10,000 = 400,000 to 25 × 8,000 = 200,000 riel. The hourly rate falls 20%. The combination of fewer hours and a lower rate cuts weekly wages 50%.
- The same basket falls from 200,000 to 150,000 riel. Real weekly wages fall from 2 baskets to 1⅓, a decline of ⅓.
- A 100,000 riel payment absorbs 25% and then 50% of weekly pay. The new gap for one basket plus the payment is 50,000 riel. The activity holds prices and loan terms fixed to isolate the effect of income support.

## Production

Story rows contain scene number, English, Khmer, and optional spoken rendering. The 40 timed cues in both tracks follow the audio. Use a clean offline work folder with en_US-lessac-medium as voice.onnx, the matching voice.onnx.json, and Plus Jakarta Sans static weights 600 and 800 as Jak600.ttf and Jak800.ttf. Use Piper with the piper_tts module, Node with @napi-rs/canvas and sharp, and FFmpeg with libx264. Keep the illustration sources in this folder and ../film. Remove stale line caches before recording changed lines. Timing can vary on resynthesis. Review the proof frames, narration and chapter times before publishing.

```sh
python ../../cloudflare/money/deflation/record.py
ffmpeg -i read.wav -af loudnorm=I=-16:TP=-1.5:LRA=9 -ar 44100 mix.wav
node ../../cloudflare/money/deflation/render.cjs --proof
node ../../cloudflare/money/deflation/render.cjs 2>draw.log | ffmpeg -loglevel warning -y -f rawvideo -pix_fmt rgba -video_size 1280x720 -framerate 20 -i - -i mix.wav -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset slow -crf 24 -threads 6 -g 360 -force_key_frames 8.7,17.7,28.8,39.9,51,64,73.9,84.2,94.5,104.8,116,125.4,137.2,149.1,160.3,170.7,177.7,188.2,200.3,212.5 -x264-params scenecut=0 -c:a aac -b:a 74k -ar 44100 -movflags +faststart -metadata title="Automation and deflation | When wages fall faster than prices | School Connect Cambodia" -metadata artist="School Connect Cambodia" -progress final.log Automation-and-Deflation.mp4
```

Release media before changing the player. Use a fresh versioned path and pin the exact commit and byte length in ../serve.js. Preserve older releases for saved links.
