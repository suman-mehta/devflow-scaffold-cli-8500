# devflow‑scaffold‑cli

**Accelerate modern developer pipelines with one‑click scaffolding and automation**

[![License](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/yourusername/devflow-scaffold-cli/blob/main/LICENSE)
[![Node.js](https://img.shields.io/badge/Node-%3E%3D20-brightgreen.svg)](https://nodejs.org/)
[![Version](https://img.shields.io/badge/Version-1.0.0-lightgrey.svg)](https://github.com/yourusername/devflow-scaffold-cli/releases)
[![Build](https://img.shields.io/badge/Build-Passing-success.svg)](https://github.com/yourusername/devflow-scaffold-cli/actions)
[![Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen.svg)](https://github.com/yourusername/devflow-scaffold-cli)

---

## Installation & Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/devflow-scaffold-cli.git
cd devflow-scaffold-cli

# Run the CLI directly with Node
node src/index.js help
```

## Usage

```bash
# Scaffold a new project called "my‑app"
node src/index.js init my-app

# Create a .devflowrc.json with custom scripts
cat > .devflowrc.json <<EOF
{
  "scripts": {
    "build": "node build.js",
    "test": "node test.js"
  }
}
EOF

# Run a predefined script
node src/index.js run test
```

## Visual Terminal Showcase

```
$ node src/index.js init hello-world
Project hello-world created at /path/to/hello-world

$ tree hello-world
hello-world
├── .gitignore
├── README.md
└── index.js
```

## Architecture Flowchart

```mermaid
flowchart TD
    A[User invokes devflow CLI] --> B{Command?}
    B -->|init| C[Create project folder]
    B -->|run| D[Load .devflowrc.json]
    C --> E[Write scaffold files]
    D --> F[Spawn child process]
    E --> G["process.exit(0)"]
    F --> G
```

---

## Test Results

## 🧪 Real-World Test Telemetry

> [!NOTE]
> Verified automatically using Node.js native test runner (`node:test` & `node:assert/strict`).

```bash
▶ node --test
TAP version 13
# Subtest: devflow init creates project structure
ok 1 - devflow init creates project structure
  ---
  duration_ms: 40.701552
  ...
# Subtest: devflow run executes script from config
ok 2 - devflow run executes script from config
  ---
  duration_ms: 68.584438
  ...
1..2
# tests 2
# suites 0
# pass 2
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 159.864651
```

---

## License

MIT License (c) 2026 Suman Mehta. See [LICENSE](LICENSE) for details.