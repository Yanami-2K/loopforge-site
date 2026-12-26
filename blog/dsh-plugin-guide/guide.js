// Keep the media fragment links usable without JavaScript.
document.querySelectorAll('.dsh-seek').forEach(link => {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const demo = document.getElementById('demo');
    demo.currentTime = Number(link.hash.slice('#t='.length));
    demo.scrollIntoView({ block: 'center' });
    demo.focus({ preventScroll: true });
    demo.play().catch(() => {
      // Native controls are available if the browser requires a second tap.
    });
  });
});
