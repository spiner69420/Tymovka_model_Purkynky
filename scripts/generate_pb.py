import os
import sys
from pathlib import Path
from subprocess import run
from typing import Any


env: Any = None

try:
    from SCons.Script import Import  # type: ignore

    Import("env")
except ImportError:
    pass


project_dir = Path(env["PROJECT_DIR"]) if env else Path.cwd()
proto_dir = project_dir / "lib" / "proto" / "src"
proto_file = proto_dir / "led.proto"
nanopb_generator = project_dir / "lib" / "nanopb" / "generator" / "nanopb_generator.py"


if not proto_file.exists():
    print(f"Proto file not found: {proto_file}")
    sys.exit(1)

if not nanopb_generator.exists():
    print(f"Nanopb generator not found: {nanopb_generator}")
    sys.exit(1)

# Run nanopb generator
command = [
    sys.executable,
    str(nanopb_generator),
    "-I",
    str(proto_dir),
    str(proto_file),
]

result = run(command, cwd=str(proto_dir))

if result.returncode != 0:
    raise SystemExit(result.returncode)

print(f"[nanopb] Generated C/H files from {proto_file.name}")
