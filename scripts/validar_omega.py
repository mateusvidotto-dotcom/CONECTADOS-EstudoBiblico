#!/usr/bin/env python3
"""Validação estática local do CONECTADOS após a instalação."""
from __future__ import annotations

import argparse
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse


class AssetChecker(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.duplicates: list[str] = []
        self.assets: list[str] = []

    def handle_starttag(self, tag: str, attrs) -> None:
        attr = dict(attrs)
        value = attr.get("id")
        if value:
            if value in self.ids:
                self.duplicates.append(value)
            self.ids.add(value)
        keys = ("src",) if tag in {"script", "img", "source", "video", "audio"} else ("href",) if tag == "link" else ()
        for key in keys:
            ref = attr.get(key, "")
            if not ref or ref.startswith(("#", "data:", "mailto:", "tel:", "javascript:")):
                continue
            parsed = urlparse(ref)
            if parsed.scheme or parsed.netloc:
                continue
            if parsed.path:
                self.assets.append(parsed.path)


def run_node_check(path: Path, module: bool = True) -> None:
    command = ["node", "--input-type=module", "--check"] if module else ["node", "--check"]
    result = subprocess.run(command, input=path.read_text(encoding="utf-8"), text=True, capture_output=True)
    if result.returncode:
        raise RuntimeError(f"Falha de sintaxe em {path.name}:\n{result.stderr}")
    print(f"OK · sintaxe JavaScript: {path.name}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Valida sintaxe JS, IDs e assets locais do CONECTADOS.")
    parser.add_argument("--target", type=Path, default=Path.cwd(), help="Raiz da cópia local do repositório.")
    args = parser.parse_args()
    root = args.target.resolve()
    required = [root / name for name in ("index.html", "app.js", "data.js", "omega.js", "omega.css", "sw.js", "styles.css", "conectados-logo.webp")]
    missing = [str(path.relative_to(root)) for path in required if not path.is_file()]
    if missing:
        print("Arquivos ausentes: " + ", ".join(missing), file=sys.stderr)
        return 2
    for path in (root / "app.js", root / "data.js", root / "omega.js", root / "sw.js"):
        run_node_check(path, module=path.name != "sw.js")
    checker = AssetChecker()
    checker.feed((root / "index.html").read_text(encoding="utf-8"))
    if checker.duplicates:
        raise RuntimeError("IDs HTML duplicados: " + ", ".join(sorted(set(checker.duplicates))))
    missing_assets = [ref for ref in checker.assets if not (root / ref).is_file()]
    if missing_assets:
        raise RuntimeError("Assets locais ausentes: " + ", ".join(missing_assets))
    print(f"OK · HTML: {len(checker.ids)} IDs únicos; {len(checker.assets)} assets locais verificados.")
    html = (root / "index.html").read_text(encoding="utf-8")
    if 'href="omega.css"' not in html or 'src="omega.js"' not in html:
        raise RuntimeError("index.html não registra omega.css e omega.js.")
    print("OK · CSS e módulo OMEGA registrados no index.html.")
    print("AVISO · validação estática não substitui testes funcionais em navegador, leitor de tela ou auditoria de segurança do backend.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as exc:
        print(f"FALHA · {exc}", file=sys.stderr)
        raise SystemExit(1)
