import os
import shutil
from pathlib import Path
from subprocess import run
from typing import Any


env: Any = None

try:
    from SCons.Script import Import  # type: ignore

    Import("env")
except ImportError:
    pass


project_dir = Path(env["PROJECT_DIR"])
frontend_dir = project_dir / "frontend"
output_file = project_dir / "include" / "webpage.h"


def find_node_executable() -> Path:
    candidates = [
        shutil.which("node"),
        os.environ.get("NODE_EXE"),
        os.environ.get("NVM_SYMLINK") and Path(os.environ["NVM_SYMLINK"]) / "node.exe",
        Path(r"C:\nvm4w\nodejs\node.exe"),
        Path(r"C:\Program Files\nodejs\node.exe"),
        Path(r"C:\Program Files (x86)\nodejs\node.exe"),
    ]

    for candidate in candidates:
        if not candidate:
            continue

        node_path = Path(candidate)
        if node_path.is_file():
            return node_path

    raise FileNotFoundError("Unable to locate node.exe for generating webpage.h")


node_executable = find_node_executable()
npx_cli = node_executable.parent / "node_modules" / "npm" / "bin" / "npx-cli.js"

if not npx_cli.is_file():
    raise FileNotFoundError(f"Unable to locate npx CLI at {npx_cli}")

command = [
    str(node_executable),
    str(npx_cli),
    "svelteesp32",
    "-e",
    "webserver",
    "-s",
    str(frontend_dir),
    "-o",
    str(output_file),
    "--etag=always",
]

result = run(command, cwd=str(project_dir))

if result.returncode != 0:
    raise SystemExit(result.returncode)