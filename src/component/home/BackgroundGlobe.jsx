import { useEffect, useRef } from "react";

const size = 240;
const mapWidth = 720;
const mapHeight = 360;

export default function BackgroundGlobe({ realistic = false, className = "home-centered-globe" }) {
  const canvas = useRef(null);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    const texture = document.createElement("canvas");
    texture.width = mapWidth;
    texture.height = mapHeight;
    const map = texture.getContext("2d", { willReadFrequently: true });
    if (!map) return;
    const world = new Image();
    let stop = () => {};
    const drawTexture = () => {
      map.drawImage(world, 0, 0, mapWidth, mapHeight);
      stop = startGlobe(map.getImageData(0, 0, mapWidth, mapHeight).data);
    };
    let photoTexture = realistic;
    function loadLandMask() {
      photoTexture = false;
      world.onerror = null;
      world.src = "/assets/Img/globe-land.svg";
    }
    world.onload = drawTexture;
    if (realistic) {
      world.crossOrigin = "anonymous";
      world.onerror = loadLandMask;
      world.src = "https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg";
    } else {
      loadLandMask();
    }

    function startGlobe(texturePixels) {
    const image = ctx.createImageData(size, size);
    const pixels = [];
    for (let row = 0; row < size; row++) {
      const y = (row + .5 - size / 2) / (size / 2);
      for (let col = 0; col < size; col++) {
        const x = (col + .5 - size / 2) / (size / 2);
        const radius = x * x + y * y;
        if (radius >= 1) continue;
        const z = Math.sqrt(1 - radius);
        pixels.push({
          index: (row * size + col) * 4,
          lon: Math.atan2(x, z) / (2 * Math.PI) + .5,
          lat: Math.min(mapHeight - 1, Math.floor((Math.asin(y) / Math.PI + .5) * mapHeight)),
          shade: Math.max(0, -.32 * x - .42 * y + .79 * z),
          alpha: Math.min(255, (1 - Math.sqrt(radius)) * size * 128),
        });
      }
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = -Infinity;
    function draw(now) {
      if (!document.hidden && now - last >= (realistic ? 30 : 42)) {
        last = now;
        const initialRotation = realistic ? -.07 : .28;
        const spin = motion.matches ? initialRotation : (now / 30000 + initialRotation) % 1;
        for (const { index, lon, lat, shade, alpha } of pixels) {
          const sample = (lat * mapWidth + Math.floor(((lon + spin + 1) % 1) * mapWidth)) * 4;
          const landAlpha = texturePixels[sample + 3] / 255;
          if (realistic) {
            const light = .46 + shade * .66;
            image.data[index] = (photoTexture ? texturePixels[sample] : 19 + landAlpha * 93) * light + 5;
            image.data[index + 1] = (photoTexture ? texturePixels[sample + 1] : 66 + landAlpha * 72) * light + 9;
            image.data[index + 2] = (photoTexture ? texturePixels[sample + 2] : 142 - landAlpha * 65) * light + 20;
          } else {
            image.data[index] = 188 + shade * 48 - landAlpha * 62;
            image.data[index + 1] = 204 + shade * 40 - landAlpha * 42;
            image.data[index + 2] = 223 + shade * 27 - landAlpha * 21;
          }
          image.data[index + 3] = alpha;
        }
        ctx.putImageData(image, 0, 0);
      }
      if (!motion.matches) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = -Infinity;
      draw(performance.now());
    }
    restart();
    motion.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", restart);
    };
    }

    return () => {
      world.onload = null;
      world.onerror = null;
      stop();
    };
  }, [realistic]);

  return <canvas ref={canvas} width={size} height={size} className={className} aria-hidden="true" />;
}

