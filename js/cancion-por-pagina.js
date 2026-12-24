(function () {
  const audio = document.querySelector('[data-cancion]');
  if (!audio) return;
  audio.volume = Number(audio.dataset.volumen || 1);

  function reproducir() {
    audio.play().then(() => {
      document.removeEventListener('pointerdown', reproducir);
      document.removeEventListener('keydown', reproducir);
    }).catch(() => {});
  }

  reproducir();
  document.addEventListener('pointerdown', reproducir);
  document.addEventListener('keydown', reproducir);
})();
