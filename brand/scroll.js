/* Shift + mouse wheel pans boards; regular wheel keeps scrolling the lane. */
(() => {
  document.addEventListener('wheel', (event) => {
    if (!event.shiftKey || event.ctrlKey || event.metaKey || event.defaultPrevented || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const board = event.target instanceof Element ? event.target.closest('.p-kit-board') : null;
    if (!board || board.scrollWidth <= board.clientWidth + 1 || !event.deltaY) return;
    const step = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? board.clientWidth : 1;
    event.preventDefault();
    event.stopPropagation();
    board.scrollLeft += event.deltaY * step;
  }, { capture: true, passive: false });
})();
