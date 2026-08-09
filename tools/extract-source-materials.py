from __future__ import annotations

import argparse
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET


WORD_NS = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
DRAWING_NS = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}


def natural_key(path: str) -> list[object]:
    return [int(part) if part.isdigit() else part for part in re.split(r"(\d+)", path)]


def word_text(element: ET.Element) -> str:
    chunks: list[str] = []
    for node in element.iter():
        if node.tag == f"{{{WORD_NS['w']}}}t" and node.text:
            chunks.append(node.text)
        elif node.tag == f"{{{WORD_NS['w']}}}tab":
            chunks.append("\t")
        elif node.tag in {
            f"{{{WORD_NS['w']}}}br",
            f"{{{WORD_NS['w']}}}cr",
        }:
            chunks.append("\n")
    return "".join(chunks).strip()


def extract_docx(path: Path) -> str:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))

    body = root.find("w:body", WORD_NS)
    if body is None:
        return ""

    lines = [f"# {path.stem}", ""]
    for child in body:
        if child.tag == f"{{{WORD_NS['w']}}}p":
            text = word_text(child)
            if not text:
                continue
            style = child.find("w:pPr/w:pStyle", WORD_NS)
            style_name = style.get(f"{{{WORD_NS['w']}}}val", "") if style is not None else ""
            if style_name.lower().startswith(("heading", "nagwek")):
                level_match = re.search(r"(\d+)$", style_name)
                level = min(int(level_match.group(1)), 6) if level_match else 2
                lines.extend([f"{'#' * level} {text}", ""])
            else:
                lines.extend([text, ""])
        elif child.tag == f"{{{WORD_NS['w']}}}tbl":
            rows: list[list[str]] = []
            for row in child.findall("w:tr", WORD_NS):
                cells = [word_text(cell).replace("\n", " ") for cell in row.findall("w:tc", WORD_NS)]
                rows.append(cells)
            if rows:
                width = max(len(row) for row in rows)
                rows = [row + [""] * (width - len(row)) for row in rows]
                lines.append("| " + " | ".join(rows[0]) + " |")
                lines.append("| " + " | ".join(["---"] * width) + " |")
                lines.extend("| " + " | ".join(row) + " |" for row in rows[1:])
                lines.append("")

    return "\n".join(lines).strip() + "\n"


def drawing_text(xml_bytes: bytes) -> list[str]:
    root = ET.fromstring(xml_bytes)
    return [node.text.strip() for node in root.findall(".//a:t", DRAWING_NS) if node.text and node.text.strip()]


def extract_pptx(path: Path) -> str:
    with zipfile.ZipFile(path) as archive:
        slide_names = sorted(
            (name for name in archive.namelist() if re.fullmatch(r"ppt/slides/slide\d+\.xml", name)),
            key=natural_key,
        )
        note_names = sorted(
            (name for name in archive.namelist() if re.fullmatch(r"ppt/notesSlides/notesSlide\d+\.xml", name)),
            key=natural_key,
        )
        lines = [f"# {path.stem}", ""]
        for index, slide_name in enumerate(slide_names, start=1):
            lines.extend([f"## Slajd {index}", ""])
            lines.extend(drawing_text(archive.read(slide_name)) or ["[Brak tekstu na slajdzie]"])
            lines.append("")
            if index <= len(note_names):
                notes = drawing_text(archive.read(note_names[index - 1]))
                notes = [note for note in notes if note not in {str(index)}]
                if notes:
                    lines.extend(["### Notatki prelegenta", "", *notes, ""])
        media_count = len([name for name in archive.namelist() if name.startswith("ppt/media/")])
        lines.extend(["## Metadane ekstrakcji", "", f"- Liczba slajdów: {len(slide_names)}", f"- Liczba osadzonych plików multimedialnych: {media_count}", ""])
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract author source documents into reviewable Markdown.")
    parser.add_argument("source_dir", type=Path)
    parser.add_argument("output_dir", type=Path)
    args = parser.parse_args()

    args.output_dir.mkdir(parents=True, exist_ok=True)
    for source in sorted(args.source_dir.iterdir(), key=lambda item: natural_key(item.name)):
        if source.suffix.lower() == ".docx":
            content = extract_docx(source)
        elif source.suffix.lower() == ".pptx":
            content = extract_pptx(source)
        else:
            continue
        output = args.output_dir / f"{source.stem}.md"
        output.write_text(content, encoding="utf-8", newline="\n")
        print(f"Extracted {source.name} -> {output}")


if __name__ == "__main__":
    main()
