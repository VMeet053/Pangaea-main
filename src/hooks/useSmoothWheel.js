import { useEffect } from "react";

const RESPONSE_TIME = 105;
const VERTICAL_OVERFLOW = /^(auto|scroll|overlay)$/;
const LOCKED_OVERFLOW = /^(hidden|clip)$/;

export default function useSmoothWheel(locationKey) {
  useEffect(() => {
    const root = document.scrollingElement;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let destination = 0;
    let position = 0;
    let lastWritten = 0;
    let previousTime = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    }

    function advance(time) {
      if (Math.abs(root.scrollTop - lastWritten) > 1) {
        stop();
        return;
      }

      destination = Math.min(destination, Math.max(0, root.scrollHeight - root.clientHeight));
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
      previousTime = time;
      position += (destination - position) * (1 - Math.exp(-elapsed / RESPONSE_TIME));
      const finished = Math.abs(destination - position) < 1;
      window.scrollTo({ top: finished ? destination : position, behavior: "instant" });
      lastWritten = root.scrollTop;

      if (finished) stop();
      else frame = requestAnimationFrame(advance);
    }

    function onWheel(event) {
      const mode = event.deltaMode;
      if (
        reducedMotion.matches || !event.cancelable || event.defaultPrevented ||
        event.ctrlKey || event.metaKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        LOCKED_OVERFLOW.test(getComputedStyle(root).overflowY) ||
        LOCKED_OVERFLOW.test(getComputedStyle(document.body).overflowY)
      ) {
        stop();
        return;
      }

      for (const element of event.composedPath()) {
        if (element === document.body || element === root) break;
        if (!(element instanceof Element)) continue;
        if (
          element.matches("select, textarea, input, [role='dialog'], dialog, [contenteditable='true']") ||
          (element.scrollHeight > element.clientHeight && VERTICAL_OVERFLOW.test(getComputedStyle(element).overflowY))
        ) {
          stop();
          return;
        }
      }

      const maximum = root.scrollHeight - root.clientHeight;
      if (maximum <= 0) return;
      if (!frame || Math.abs(root.scrollTop - lastWritten) > 1) {
        stop();
        position = lastWritten = destination = root.scrollTop;
      }

      const distance = event.deltaY * (mode === 1 ? 16 : mode === 2 ? root.clientHeight : 1);
      const continuing = Math.sign(destination - position) === Math.sign(distance);
      destination = Math.max(0, Math.min(maximum, (continuing ? destination : position) + distance));
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(advance);
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("keydown", stop);
    reducedMotion.addEventListener("change", stop);

    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      reducedMotion.removeEventListener("change", stop);
    };
  }, [locationKey]);
}
