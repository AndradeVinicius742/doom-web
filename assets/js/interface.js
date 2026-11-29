(() => {
  const canvas = document.getElementById('canvas');
  const consolePanel = document.getElementById('consolePanel');
  const output = document.getElementById('output');
  document.getElementById('focusGame').addEventListener('click', () => { canvas.focus(); canvas.scrollIntoView({behavior:'smooth',block:'center'}); });
  document.getElementById('fullscreenButton').addEventListener('click', () => {
    if (typeof Module !== 'undefined' && Module.requestFullscreen) Module.requestFullscreen(document.getElementById('pointerLock').checked, document.getElementById('resize').checked);
    else if (document.getElementById('screenWrap').requestFullscreen) document.getElementById('screenWrap').requestFullscreen();
  });
  document.getElementById('consoleToggle').addEventListener('click', () => { consolePanel.hidden = !consolePanel.hidden; if (!consolePanel.hidden) output.scrollTop = output.scrollHeight; });
  document.getElementById('restartButton').addEventListener('click', () => window.location.reload());
  canvas.addEventListener('click', () => canvas.focus());
})();