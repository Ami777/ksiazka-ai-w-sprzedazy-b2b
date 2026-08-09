"""Build numbered contact sheets from rendered PDF page images."""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("input_dir", type=Path)
    parser.add_argument("output_dir", type=Path)
    parser.add_argument("--columns", type=int, default=4)
    parser.add_argument("--rows", type=int, default=3)
    parser.add_argument("--thumb-width", type=int, default=240)
    args = parser.parse_args()

    pages = sorted(args.input_dir.glob("page-*.png"))
    if not pages:
        raise SystemExit(f"No rendered pages found in {args.input_dir}")

    args.output_dir.mkdir(parents=True, exist_ok=True)
    font = ImageFont.load_default()
    gutter = 16
    label_height = 24
    per_sheet = args.columns * args.rows

    with Image.open(pages[0]) as sample:
        thumb_height = round(sample.height * args.thumb_width / sample.width)

    sheet_width = gutter + args.columns * (args.thumb_width + gutter)
    sheet_height = gutter + args.rows * (thumb_height + label_height + gutter)

    for sheet_index in range(0, len(pages), per_sheet):
        batch = pages[sheet_index : sheet_index + per_sheet]
        sheet = Image.new("RGB", (sheet_width, sheet_height), "#d9d9d9")
        draw = ImageDraw.Draw(sheet)
        for slot, page_path in enumerate(batch):
            row, column = divmod(slot, args.columns)
            x = gutter + column * (args.thumb_width + gutter)
            y = gutter + row * (thumb_height + label_height + gutter)
            with Image.open(page_path) as page:
                thumbnail = page.convert("RGB")
                thumbnail.thumbnail((args.thumb_width, thumb_height), Image.Resampling.LANCZOS)
                sheet.paste(thumbnail, (x, y))
            page_number = sheet_index + slot + 1
            draw.text((x, y + thumb_height + 5), f"Strona {page_number}", fill="black", font=font)
        first = sheet_index + 1
        last = sheet_index + len(batch)
        sheet.save(args.output_dir / f"contact-{first:03d}-{last:03d}.png")


if __name__ == "__main__":
    main()
