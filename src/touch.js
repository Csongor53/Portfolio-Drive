export function bindTouchControls(buttons, activePointers) {
  for (const button of buttons) {
    function release(event) {
      // TODO 3b: Delete this pointer ID and refresh this button's pressed state.
    }

    button.addEventListener('pointerdown', (event) => {
      // TODO 3a: Capture this pointer, map its ID to button.dataset.drive,
      // and mark the button as pressed.
    });

    button.addEventListener('pointerup', release);
    button.addEventListener('pointercancel', release);
    button.addEventListener('lostpointercapture', release);
  }
}
