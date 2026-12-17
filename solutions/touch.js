export function bindTouchControls(buttons, activePointers) {
  for (const button of buttons) {
    const action = button.dataset.drive;

    function release(event) {
      activePointers.delete(event.pointerId);
      const stillHeld = [...activePointers.values()].includes(action);
      button.toggleAttribute('data-pressed', stillHeld);
    }

    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      button.setPointerCapture(event.pointerId);
      activePointers.set(event.pointerId, action);
      button.toggleAttribute('data-pressed', true);
    });

    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  }
}
