// Round two polish: show the next prayer in the top strip.
// It only copies what the live prayer board has already loaded, so the times always come from the
// masjid's official schedule. If the board has nothing to show, the strip keeps its plain link.

const board = document.querySelector('[data-prayer-panel]');
const link = document.querySelector('.worship-utility a[href="#prayer"]');

if (board && link) {
  const slot = document.createElement('bdi');
  slot.className = 'next-prayer-time';
  slot.hidden = true;
  const arrow = link.lastChild && link.lastChild.nodeType === Node.TEXT_NODE ? link.lastChild : null;
  const arrowMatch = arrow ? arrow.textContent.match(/\s*([↓↑])\s*$/) : null;
  if (arrowMatch) {
    arrow.textContent = arrow.textContent.slice(0, arrowMatch.index);
    const arrowSpan = document.createElement('span');
    arrowSpan.className = 'next-prayer-arrow';
    arrowSpan.textContent = arrowMatch[1];
    link.append(slot, arrowSpan);
  } else {
    link.append(slot);
  }

  const text = (selector) => (board.querySelector(selector)?.textContent || '').trim();
  const shown = (selector) => {
    const el = board.querySelector(selector);
    return !!el && !el.hidden && !el.closest('[hidden]');
  };

  const update = () => {
    let label = '';
    if (shown('[data-prayer-ready]')) {
      if (shown('[data-prayer-upcoming]')) {
        const name = text('[data-prayer-upcoming-name]');
        const time = text('[data-prayer-upcoming-time]');
        if (name && time) label = `${name} ${time}`;
      } else if (shown('[data-prayer-friday]')) {
        // On Friday before Jumuah the board hides the "next" box and shows the Jumuah line instead.
        const line = board.querySelector('[data-prayer-friday]');
        const word = (line.firstChild?.nodeType === Node.TEXT_NODE ? line.firstChild.textContent : '').trim();
        const time = text('[data-prayer-jumuah]');
        if (word && time) label = `${word} ${time}`;
      }
    }
    if (slot.textContent !== label) slot.textContent = label;
    slot.hidden = !label;
  };

  new MutationObserver(update).observe(board, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  update();
}
