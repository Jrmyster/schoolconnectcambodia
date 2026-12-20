# Dara’s shift

The published MP4 has English narration (Piper, en_US-lessac-medium). The VTT files are separate so viewers can switch languages. Each row of story.txt contains a scene number, English, Khmer and an optional spoken rendering for numbers and names. The regional employment estimates are from the [World Bank](https://www.worldbank.org/en/news/feature/2025/08/05/how-new-technologies-are-reshaping-work-in-east-asia-and-pacific). The household and workshop are fictional.

## Re-rendering

Use a clean working copy with Node, @napi-rs/canvas, sharp, FFmpeg and the Piper Python API. Put the voice and config in voice.onnx and voice.onnx.json. Register Plus Jakarta Sans static weights 600 and 800 as Jak600.ttf and Jak800.ttf in this directory. The renderer uses the included WebP illustrations by default. Original production used the equivalent uncompressed hero.png and sheet.png when available.

Run record.py in the working copy to synthesize lines, concatenate audio and update the WebVTT files and timing.json. Some Piper releases use the module name piper instead of piper_tts. Remove cached line*.wav files before changing the text. Listen to the new recording before release, as speech durations can vary. Check the chapter offsets in ../build.mjs after timing changes.

```sh
ffmpeg -i read.wav -af loudnorm=I=-16:TP=-1.5:LRA=9 -ar 44100 voice.wav
node film.cjs --proof
node film.cjs 2>draw.log | ffmpeg -loglevel warning -y -f rawvideo -pix_fmt rgba -video_size 1280x720 -framerate 20 -i - -i voice.wav -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset slow -crf 23 -threads 6 -g 360 -force_key_frames 4.8,19.1,30.3,38.8,48.5,61.5,80.5,89.3,102.1,124.7,131.2,147.4 -x264-params scenecut=0 -c:a aac -b:a 74k -ar 44100 -movflags +faststart -metadata title="Automation, wages and the future of money | School Connect Cambodia" -metadata artist="School Connect Cambodia" -progress final.log Automation-and-Wages.mp4 2>final.err
```

Release the media first. Use a new versioned route, immutable commit reference and matching byte length in ../serve.js for every replacement so browser caches and byte range requests keep working.
