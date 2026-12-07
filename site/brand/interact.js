(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || new URLSearchParams(location.search).has('still')) return;
  document.documentElement.classList.add('lf-choreography');
  let sequence = 0;
  const seen = new WeakSet();
  async function play(picture) {
    const pair = picture.parentElement, word = picture.querySelector('img');
    try {
      // Independent SVG clocks use same-origin image URLs on every site page.
      const asset = new URL(word.dataset.motion, location.href);
      asset.searchParams.set('play', String(++sequence));
      word.src = asset.href;
      await word.decode();
      if (!word.isConnected || reduced.matches) return;
      pair.classList.add('lf-playing');
      setTimeout(() => {
        pair.classList.remove('lf-playing');
        pair.classList.add('lf-finished');
      }, 3300);
    } catch {
      word.src = word.dataset.still;
      pair.classList.add('lf-finished');
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      observer.unobserve(entry.target);
      play(entry.target);
    }
  });
  function register(root) {
    if (!(root instanceof Element || root instanceof Document)) return;
    for (const pic of root.querySelectorAll('.lf-word-picture')) {
      if (!seen.has(pic)) { seen.add(pic); observer.observe(pic); }
    }
  }
  const watch = new MutationObserver(entries => {
    for (const entry of entries) for (const node of entry.addedNodes) register(node);
  });
  function init() { register(document); watch.observe(document.body, {childList:true, subtree:true}); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
  reduced.addEventListener('change', () => {
    if (reduced.matches) document.documentElement.classList.remove('lf-choreography');
  });
})();
