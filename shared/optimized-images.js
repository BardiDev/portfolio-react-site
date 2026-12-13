// Bundled WebP copies keep the original paths available to the editor and older browsers.
export const optimizedImageFiles = [
  '/images/avatar-small.webp',
  '/images/avatar.webp',
  '/images/demo/character.webp',
  '/images/demo/environment.webp',
  '/images/demo/lighting.webp',
  '/images/demo/props.webp',
  '/images/story/basalt.webp',
  '/images/story/cairn.webp',
  '/images/story/damavand-dawn.webp',
  '/images/story/devils-tower.webp',
  '/images/story/fukang.webp',
  '/images/story/games/alan-wake-2.webp',
  '/images/story/games/baldurs-gate-3.webp',
  '/images/story/games/bioshock-infinite.webp',
  '/images/story/games/brothers.webp',
  '/images/story/games/dave-the-diver.webp',
  '/images/story/games/disco-elysium.webp',
  '/images/story/games/final-fantasy-vii.webp',
  '/images/story/games/god-of-war.webp',
  '/images/story/games/half-life.webp',
  '/images/story/games/heavy-rain.webp',
  '/images/story/games/inside.webp',
  '/images/story/games/little-nightmares.webp',
  '/images/story/games/metal-gear-solid-3.webp',
  '/images/story/games/metal-gear-solid-4.webp',
  '/images/story/games/metal-gear.webp',
  '/images/story/games/ocarina-of-time.webp',
  '/images/story/games/san-andreas.webp',
  '/images/story/games/space-marine-2.webp',
  '/images/story/games/stormwreck.webp',
  '/images/story/games/tears-of-the-kingdom.webp',
  '/images/story/games/witcher-3.webp',
  '/images/story/little-space-rock.webp',
  '/images/story/pebble.webp'
];
const variants = new Set(optimizedImageFiles);

export function webpVariant(path) {
  if (!path || !/\.(?:jpg|png)$/.test(path)) return '';
  const optimized = path.replace(/\.(?:jpg|png)$/, '.webp');
  return variants.has(optimized) ? optimized : '';
}
