# DOOM Arcade

A browser-based DOOM classic port powered by **Emscripten** and **WebAssembly**, wrapped in a custom arcade interface.

## Play
https://andradevinicius742.github.io/doom-web/

## Stack
- C / DOOM Generic runtime
- Emscripten
- WebAssembly
- JavaScript, HTML5 Canvas and CSS

## Run locally
Serve the repository over HTTP because the runtime fetches WebAssembly assets. Do not open `index.html` directly from the filesystem.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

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

## GitHub Actions
- **DOOM Web CI** checks JavaScript syntax, required runtime files and the WebAssembly binary.
- **Deploy DOOM Arcade to GitHub Pages** publishes the site when changes reach `main`.

Configure **Settings → Pages → Build and deployment → Source → GitHub Actions** for workflow-based deployment.

## Runtime files
The original Emscripten files remain at the repository root: `doomgeneric.js`, `doomgeneric.wasm` and `doomgeneric.data`. The redesign does not rebuild or modify the engine binaries.

## Credits
DOOM is a trademark of id Software. This fan-made browser project is not affiliated with or endorsed by id Software.
