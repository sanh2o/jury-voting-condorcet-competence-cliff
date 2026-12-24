#!/usr/bin/env python3
"""Generate web/data/study.json for jury-voting-condorcet-competence-cliff."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "condorcet-jury-v1",
  "ps": [
    0.35,
    0.45,
    0.5,
    0.55,
    0.65,
    0.75
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
