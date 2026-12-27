"""Bygger examples/index.html från index.src.html och den kompilerade CSS:en."""
from pathlib import Path
src = Path("examples/index.src.html").read_text(encoding="utf-8")
css = Path("examples/out.css").read_text(encoding="utf-8")
Path("examples/index.html").write_text(src.replace("/*CSS*/", css), encoding="utf-8")
