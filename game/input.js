// Anagram Avalanche — mouse and keyboard input.
// Click a tile to add its letter to the word (click again to take it back).
// Type letters to pick matching tiles, Enter to submit, Backspace to undo,
// Escape to clear the word.
export function attachInput(doc, game, onChange) {
  const well = doc.getElementById('well');

  well.addEventListener('click', (event) => {
    const tileEl = event.target.closest('.tile');
    if (!tileEl) return;
    const id = Number(tileEl.dataset.id);
    if (Number.isFinite(id)) {
      game.selectTile(id);
      onChange();
    }
  });

  doc.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (/^[a-zA-Z]$/.test(key)) {
      if (game.selectLetter(key)) {
        onChange();
      }
    } else if (key === 'Enter') {
      event.preventDefault();
      game.submit();
      onChange();
    } else if (key === 'Backspace') {
      event.preventDefault();
      game.deselectLast();
      onChange();
    } else if (key === 'Escape') {
      game.clearSelection();
      onChange();
    }
  });

  doc.getElementById('submitBtn').addEventListener('click', () => {
    game.submit();
    onChange();
  });
  doc.getElementById('clearBtn').addEventListener('click', () => {
    game.clearSelection();
    game.message = '';
    onChange();
  });
  doc.getElementById('shuffleBtn').addEventListener('click', () => {
    game.shuffle();
    onChange();
  });
}
