export function isNearProject(position, zone) {
  const dx = position.x - zone.x;
  const dz = position.z - zone.z;
  return Math.hypot(dx, dz) <= zone.radius;
}
