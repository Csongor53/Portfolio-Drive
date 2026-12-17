export function updateCar(car, input, dt, bounds) {
  const speed = 5; // World units per second.
  const turnSpeed = 2.4; // Radians per second.

  car.rotation.y += input.steer * turnSpeed * dt;
  car.translateZ(-input.throttle * speed * dt);

  const { position } = car;
  position.x = Math.min(bounds.maxX, Math.max(bounds.minX, position.x));
  position.z = Math.min(bounds.maxZ, Math.max(bounds.minZ, position.z));
}
