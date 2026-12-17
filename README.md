# Portfolio Drive

**Three.js workshop · Mobile Masterclass · 90 minutes**

Start with a rendered 3D scene, make the car drive, use its position to reveal an HTML project card, then add held touch controls that feed the same movement logic.

## Before class

1. Extract the ZIP and open the `Portfolio-Drive` folder containing `package.json`.
2. Run the following in that folder in the Terminal. Use Node.js **24 LTS or newer**.

   ```sh
   node -v
   npm -v
   npm ci
   npm run dev
   ```

3. Open the **Local** URL printed by Vite, usually `http://localhost:5173`, in your browser. You should see a cream car, a road and an orange marker. In the starter the car is stationary. **Show project without driving** should reveal the card. Stop the server with Ctrl+C and keep the installed folder.
4. There are no separate models, textures or CDN assets to download. (On Windows, if PowerShell blocks `npm.ps1`, use Command Prompt or run `npm.cmd ci` and `npm.cmd run dev`. Use the Vite URL from the terminal to load the JavaScript modules.)

**Demo links**  
[Csongor Jánosi’s portfolio](https://csongor-janosi-portfolio.netlify.app/) · [Bruno Simon’s 2019 source](https://github.com/brunosimon/folio-2019) · [Bruno Simon’s 2025 source](https://github.com/brunosimon/folio-2025)

## During class

### 1. Drive the car (minutes 21–38)

Edit `src/driving.js`. The loop already calls `updateCar(car, input, dt, bounds)` every frame.

- Rotate `car.rotation.y` using `input.steer × turnSpeed × dt`. Try 2.4 radians per second.
- Call `car.translateZ(...)` using the throttle and a speed of 5 world units per second. Forward is the car's **local negative Z**. At the spawn point that sends it towards the marker.
- Clamp world `position.x` and `position.z` to the corresponding min and max values supplied in `bounds`. Save and use the plain URL.

**Check** Hold ↑ to move, release to stop, and hold ↑+← to turn while moving. Check that the car stays on the terrain, then reset it.

**Hint** The input axes are −1, 0 or +1. `dt` is measured in seconds. Use `Math.min(max, Math.max(min, value))` to clamp each axis.

### 2. Reveal a project card (minutes 38–52)

Edit `src/landmark.js`. `isNearProject(position, zone)` returns a boolean. The loop connects it to the supplied HTML card and only updates the UI when the result changes.

- Compute the differences between the car and the marker centre in X and Z.
- Compare their horizontal distance to `zone.radius` (2.4 world units). Count the boundary as inside.

**Check** Reset, hold ↑ until the card appears and then stop. Hold ↓ until the card hides. Test **Show project without driving** from outside the ring.

**Hint** `Math.hypot(dx, dz)` calculates the distance on the driving plane. There is no collision detection in this exercise.

### 3. Add hold-to-drive touch controls (minutes 57–76)

Edit `src/touch.js`. Each HTML button already has a `data-drive` action. The provided `readControls()` in `src/main.js` combines the keyboard inputs and the values in `activePointers`.

- On `pointerdown`, capture the pointer with `button.setPointerCapture(event.pointerId)`. Store its ID and `button.dataset.drive` in `activePointers`. Set the `data-pressed` attribute for visual feedback.
- In the existing `release` function, delete that pointer ID. Refresh `data-pressed` based on whether any remaining pointer still holds that button’s action. The starter wires this function to `pointerup`, `pointercancel` and `lostpointercapture`.
- Check the provided `touch-action: none` in `src/style.css`. It applies to the driving buttons so the surrounding page can still scroll.

**Check** Hold ↑ and release. Drag outside the button before releasing and check that motion stops. On a real phone, hold ↑ and ← with two fingers, then release one finger and check that the other action continues. Test reset and return from a backgrounded tab.

**Hint** A `Map` keyed by pointer ID allows two fingers to hold separate actions. `button.toggleAttribute('data-pressed', held)` sets the visual state.

### Test on a phone (minutes 76–85)

- Stop the dev server and run `npm run dev -- --host`. Join the same trusted Wi-Fi with both devices. Enter the **Network** URL Vite prints in iOS Safari or Android Chrome. The phone's `localhost` points back to the phone.
- Start with one phone and laptop on the university Wi-Fi. If they cannot connect, move a laptop and the phones to the same trusted hotspot, restart Vite and use the new Network URL. Take turns in pairs. On Windows, run Node and Vite in a native Windows terminal for this test or pair with another laptop. If phones still cannot connect, hold the on-screen buttons with a mouse. The two-finger test remains pending.
- On the phone, hold ↑ and slide away before releasing. Then hold ↑ and ← together and lift ← first. The car should continue forward until ↑ is released. Reset, drive into the orange ring and check that the card opens. Stop the LAN server with Ctrl+C after testing.

## Catch up or troubleshoot

| Symptom | Check |
| --- | --- |
| The car doesn't move even though the starter renders | Implement task 1 and use the plain URL. Hold a key for several frames. Check the console for errors. |
| The card is always visible outside the ring | Turn off the HTML-only view with **Return to proximity view** and test from spawn. |
| Motion sticks after a release | Delete only the released `pointerId` in each cleanup path. Keep the existing blur and page-visibility reset in `main.js`. |
| Blank scene or WebGL message | Use the Vite URL, check DevTools Console and try another current browser on the machine. The renderer needs a working WebGL 2 context. The HTML card button also works if WebGL fails. |
| The port is already in use | Use the new URL Vite prints or stop the older server. |
| Behind after one exercise | Copy only the matching module's code from `solutions/` into `src/`. Keep working at the plain URL. |
| Need to see the finished behaviour | Append `?solution` to the local URL and open a second tab. The reference tab always uses the supplied answers. |

**Stretch exercise**  
Add another landmark with its own X/Z position. Decide what to show when two zones overlap, then change the HTML card's text based on the selected landmark.

## Presenter rehearsal

1. Open a clean starter tab at Vite's Local URL and a second tab at that URL with `?solution`. Run the showcase using the second tab. Reset, hold ↑ into the ring, release, reverse until the card closes, then use **Show project without driving**.
2. In `src/scene.js`, set the background colour to `0xdce9f4`. Save and check the browser. Restore `0xbfcec7` and save again.
3. Complete the three TODO exercises in a separate extracted copy. Use the plain URL for learner checks. If needed, copy a matching module from `solutions/` into `src/`. Keep the clean copy for class.
4. Run the phone check above with your actual phone and the finished version. A separate browser tab with `?solution` is useful for repeating just the demo. When timing the full rehearsal, use Presenter View and keep the Word protocol beside it.

## Where the pieces live

| File | Purpose |
| --- | --- |
| `src/scene.js` | Car group, road, marker, lights, camera and renderer |
| `src/main.js` | Keyboard input, frame loop, reset and HTML card |
| `src/driving.js` | Movement and bounds |
| `src/landmark.js` | Proximity check |
| `src/touch.js` | Pointer controls |
| `solutions/` | Working modules for all three tasks |

[Three.js scene tutorial](https://threejs.org/manual/pages/creating-a-scene) · [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer) · [MDN Pointer Events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events) · [Vite server options](https://vite.dev/config/server-options)
