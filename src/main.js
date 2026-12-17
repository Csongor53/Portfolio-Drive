import './style.css';
import { bounds, createScene, spawn, zone } from './scene.js';
import { updateCar } from './driving.js';
import { isNearProject } from './landmark.js';
import { bindTouchControls } from './touch.js';
import { updateCar as SolutionUpdateCar } from '../solutions/driving.js';
import { isNearProject as SolutionIsNearProject } from '../solutions/landmark.js';
import { bindTouchControls as SolutionBindTouchControls } from '../solutions/touch.js';

const viewport = document.querySelector('#viewport');
const status = document.querySelector('#status');
const fallback = document.querySelector('#fallback');
const card = document.querySelector('#project-card');
const browse = document.querySelector('#browse');
const reset = document.querySelector('#reset');
const buttons = document.querySelectorAll('[data-drive]');
const showSolution = new URLSearchParams(location.search).has('solution');

let nearProject = false;
let browseOpen = false;

function updateCard() {
  card.hidden = !nearProject && !browseOpen;
  browse.setAttribute('aria-expanded', String(!card.hidden));
  browse.textContent = browseOpen ? 'Return to proximity view' : 'Show project without driving';
  status.textContent = nearProject ? 'Inside the project zone.' : 'Outside the project zone.';
}

browse.addEventListener('click', () => {
  browseOpen = !browseOpen;
  updateCard();
});

function start() {
  let world;
  try {
    world = createScene(viewport);
  } catch (error) {
    console.error(error);
    fallback.hidden = false;
    status.hidden = true;
    reset.disabled = true;
    for (const button of buttons) button.disabled = true;
    return;
  }

  const { scene, camera, renderer, car } = world;
  const keys = new Set();
  const activePointers = new Map();
  const keyActions = new Map([
    ['ArrowUp', 'forward'], ['KeyW', 'forward'],
    ['ArrowDown', 'reverse'], ['KeyS', 'reverse'],
    ['ArrowLeft', 'left'], ['KeyA', 'left'],
    ['ArrowRight', 'right'], ['KeyD', 'right'],
  ]);

  function clearInput() {
    keys.clear();
    activePointers.clear();
    for (const button of buttons) button.removeAttribute('data-pressed');
  }

  function resetCar() {
    clearInput();
    car.position.set(spawn.x, 0, spawn.z);
    car.rotation.y = 0;
  }

  function onKey(event) {
    if (!keyActions.has(event.code)) return;
    if (event.type === 'keydown' && (event.altKey || event.ctrlKey || event.metaKey)) return;
    event.preventDefault();
    if (event.type === 'keydown') keys.add(event.code);
    else keys.delete(event.code);
  }

  function readControls() {
    const actions = new Set(activePointers.values());
    for (const key of keys) actions.add(keyActions.get(key));
    return {
      throttle: Number(actions.has('forward')) - Number(actions.has('reverse')),
      steer: Number(actions.has('left')) - Number(actions.has('right')),
    };
  }

  window.addEventListener('keydown', onKey);
  window.addEventListener('keyup', onKey);
  window.addEventListener('blur', clearInput);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearInput();
  });
  reset.addEventListener('click', resetCar);
  resetCar();

  const drive = showSolution ? SolutionUpdateCar : updateCar;
  const checkZone = showSolution ? SolutionIsNearProject : isNearProject;
  const connectTouch = showSolution ? SolutionBindTouchControls : bindTouchControls;
  connectTouch(buttons, activePointers);

  let previousTime;
  renderer.setAnimationLoop((time) => {
    const dt = Math.min((time - (previousTime ?? time)) / 1000, 0.05);
    previousTime = time;
    drive(car, readControls(), dt, bounds);
    const inside = checkZone(car.position, zone);
    if (inside !== nearProject) {
      nearProject = inside;
      updateCard();
    }
    renderer.render(scene, camera);
  });
}

start();
