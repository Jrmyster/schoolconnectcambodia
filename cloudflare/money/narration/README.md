# Automation and deflation • narration revision

This version uses a synthetic English voice. No human narrator was recorded or cloned. The offline Kokoro model combines the stock Heart, Bella and Nicole styles. The English captions divide sentences at pauses in the recorded audio. Khmer captions are timed by passage. Each scene keeps the original classroom example.

To reproduce, copy these scripts and lines.txt to a clean sound folder at the root of the project on Linux with libseccomp. Install kokoro-onnx 0.6.1, numpy, fonttools, brotli, FFmpeg, Node, @napi-rs/canvas and sharp. Download the full kokoro-v1.0.onnx (as full.onnx) and voices-v1.0.bin (as voices.bin) from the [release](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0). Run the following from sound. Remove obsolete c*.wav takes when changing lines.

```sh
python font.py
python read.py
python mix.py
ffmpeg -i dry.wav -af loudnorm=I=-16:TP=-1.6:LRA=8 -ar 48000 mix.wav
bash encode.sh
```

Review the film and both VTT files, check the new chapter times and pin the new media commit and measured file size in the player before switching versions.
