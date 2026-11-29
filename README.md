# DOOM Arcade — AI-Assisted Development & CI/CD

A classic DOOM experience running in the browser, presented through a custom arcade-style interface. This repository is also a practical experiment in **collaborative software development with GPT as an AI coding assistant**, using GitHub branches, Pull Requests and automated validation before changes are merged into `main`.

<p align="center">
  <a href="https://andradevinicius742.github.io/doom-web/"><strong>▶ PLAY DOOM ARCADE</strong></a>
</p>

<p align="center">
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml/badge.svg" alt="DOOM Web CI"></a>
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml/badge.svg" alt="GitHub Pages Deploy"></a>
</p>

## Project goals

This project has two connected goals:

1. **Build and publish DOOM for the browser**, keeping the original Emscripten/WebAssembly runtime and developing a custom interface around it.
2. **Demonstrate an AI-assisted development workflow** in which GPT helps with implementation and technical reasoning, while GitHub provides version control, review and automated checks before code reaches the production branch.

The objective is not to have an AI make unchecked changes. It is to use the assistant as a development partner inside a workflow where changes remain inspectable, testable and subject to human approval.

## Live project

**[Open DOOM Arcade on GitHub Pages](https://andradevinicius742.github.io/doom-web/)**

## Technology

| Technology | Purpose |
|---|---|
| C / DOOM Generic | Original game runtime |
| Emscripten | Compiles the native code for the web |
| WebAssembly (WASM) | Runs the game engine in the browser |
| JavaScript | Runtime integration and interface interactions |
| HTML5 Canvas | Game rendering surface |
| HTML / CSS | Arcade interface and responsive layout |
| GitHub Actions | Automated validation and deployment |
| GPT | AI assistant for planning, implementation support and technical review |

## How the development workflow works

Changes are developed on a separate branch. A Pull Request is opened against `main`, where the proposed changes can be inspected and the CI workflow runs. The change is merged only after it has been reviewed and approved.

```mermaid
flowchart TD
    A[Development task] --> B[GPT-assisted planning and implementation]
    B --> C[Feature or documentation branch]
    C --> D[Pull Request to main]
    D --> E[GitHub Actions CI validation]
    E --> F{Checks pass and change reviewed?}
    F -- No --> G[Fix issues and update branch]
    G --> D
    F -- Yes --> H[Human approval and merge]
    H --> I[Deploy workflow]
    I --> J[GitHub Pages]
```

### GPT as a development assistant

GPT is used as a collaborative assistant throughout the development process. Depending on the task, it can help to:

- Break a feature or improvement into implementation steps.
- Explain existing code and suggest changes.
- Draft or modify HTML, CSS, JavaScript and GitHub Actions workflows.
- Help investigate errors and interpret validation results.
- Prepare documentation and summarize proposed changes for a Pull Request.

The developer remains responsible for defining the goal, reviewing the diff, testing the result and deciding whether the Pull Request should be merged. GPT assistance does not replace code review or project ownership.

### Branch and Pull Request strategy

- `main`: stable branch used for the published version.
- `feat/*`, `docs/*` and other task-specific branches: isolated changes.
- Pull Requests: the review point before merging into `main`.
- GitHub Actions: automated checks provide feedback on the proposed changes.

The CI workflow is configured to run for Pull Requests targeting `main`, as well as pushes to `main` and `feat/**`. The merge decision remains a human review step. To make passing checks a hard GitHub merge requirement, configure a branch protection rule or repository ruleset for `main`.

## GitHub Actions

### 1. DOOM Web CI

Workflow: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

Runs validation on pushes to `main` and `feat/**`, Pull Requests targeting `main`, and manual dispatch.

Current checks:

- **JavaScript syntax:** runs `node --check` against `doomgeneric.js` and `assets/js/interface.js`.
- **Required files:** verifies that the HTML, CSS, JavaScript and Emscripten runtime files exist and are not empty.
- **WebAssembly signature:** checks the WASM magic header (`\\x00asm`).
- **HTML references:** verifies that the page references the game runtime, canvas and stylesheet.

### 2. Deploy DOOM Arcade to GitHub Pages

Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

Runs when changes are pushed to `main` or manually dispatched. It configures GitHub Pages, uploads the site artifact and deploys the published site.

This separation keeps validation and publication as distinct automation steps: CI checks the project, while the deployment workflow publishes the version that reaches `main`.

> **Scope of the current pipeline:** these workflows perform structural and syntax checks. They do not currently run automated gameplay tests, browser-based end-to-end tests, dependency vulnerability scans or static application security testing.

## Run locally

The Emscripten runtime loads WebAssembly assets over HTTP, so serve the repository instead of opening `index.html` directly from the filesystem.

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Controls

| Action | Key |
|---|---|
| Move | W A S D / Arrow keys |
| Turn | Left / Right arrows or mouse |
| Fire | Ctrl / Mouse 1 |
| Use / Open | Space |
| Run | Shift |
| Menu | Esc |

Click the game screen before using the keyboard.

## Repository structure

```text
.
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── interface.js
├── index.html
├── doomgeneric.js
├── doomgeneric.wasm
├── doomgeneric.data
└── README.md
```

The original Emscripten runtime files remain at the repository root. The interface redesign does not rebuild or replace the game engine binaries.

## Roadmap

- [x] Run the DOOM port in the browser using WebAssembly.
- [x] Create a custom arcade-style interface.
- [x] Add GitHub Actions validation.
- [x] Automate GitHub Pages deployment from `main`.
- [x] Use a Pull Request-based workflow for reviewing changes before merging.
- [ ] Add browser-based smoke or end-to-end tests.
- [ ] Add dependency and security analysis to the CI pipeline.

## Credits and disclaimer

DOOM is a trademark of id Software. This fan-made browser project is not affiliated with, endorsed by or sponsored by id Software. The project is intended as a technical and educational demonstration.
