#!/usr/bin/env python3
"""Транскрибация украинской аудиозаписи (.m4a) в чистый текст.

Использование:
    python transcribe_uk.py запись.m4a
    python transcribe_uk.py запись.m4a -o текст.txt
    python transcribe_uk.py запись.m4a --model medium

Требуется:
    pip install faster-whisper
    ffmpeg в системе (Mac: brew install ffmpeg, Ubuntu: sudo apt install ffmpeg)
"""

import argparse
import sys
from pathlib import Path

from faster_whisper import WhisperModel


def transcribe(audio_path: str, model_size: str = "large-v3") -> str:
    # int8 на CPU — компромисс скорости и памяти; для GPU поставьте device="cuda"
    model = WhisperModel(model_size, device="cpu", compute_type="int8")

    # language="uk" фиксирует украинский, чтобы модель не путала его с русским
    segments, _info = model.transcribe(audio_path, language="uk")

    # склеиваем сегменты в сплошной текст, без таймкодов
    return " ".join(seg.text.strip() for seg in segments).strip()


def main() -> int:
    parser = argparse.ArgumentParser(description="Транскрибация укр. аудио в текст")
    parser.add_argument("audio", help="путь к аудиофайлу (.m4a и др.)")
    parser.add_argument(
        "-o", "--output",
        help="файл для сохранения текста (по умолчанию — рядом, .txt)",
    )
    parser.add_argument(
        "--model", default="large-v3",
        help="модель: small / medium / large-v3 (по умолчанию large-v3)",
    )
    args = parser.parse_args()

    audio = Path(args.audio)
    if not audio.exists():
        print(f"Файл не найден: {audio}", file=sys.stderr)
        return 1

    print(f"Транскрибирую «{audio.name}» (модель {args.model})…", file=sys.stderr)
    text = transcribe(str(audio), args.model)

    out_path = Path(args.output) if args.output else audio.with_suffix(".txt")
    out_path.write_text(text, encoding="utf-8")

    print(f"Готово. Текст сохранён в: {out_path}", file=sys.stderr)
    print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
