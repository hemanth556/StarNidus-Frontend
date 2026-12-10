import { useEffect, useState } from "react";
import PhotoBackdrop from "./PhotoBackdrop";

function closestVisiblePhoto(carousels, viewportHeight) {
  const center = viewportHeight / 2;
  let nearest;
  let nearestDistance = Infinity;

  for (const carousel of carousels) {
    const { top, bottom } = carousel.getBoundingClientRect();
    if (bottom <= 0 || top >= viewportHeight || bottom <= top) continue;

    const visibleCenter = (Math.max(top, 0) + Math.min(bottom, viewportHeight)) / 2;
    const distance = Math.abs(visibleCenter - center);
    if (distance < nearestDistance) {
      nearest = carousel.dataset.activePhoto;
      nearestDistance = distance;
    }
  }

  return nearest;
}

export default function CarouselPhotoBackdrop({ scopeRef }) {
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    let frame = 0;
    function scheduleUpdate() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const carousels = scope.querySelectorAll("[data-active-photo]");
        const visiblePhoto = closestVisiblePhoto(carousels, window.innerHeight);
        setPhoto((previous) => {
          if (!carousels.length) return null;
          if (carousels.length === 1) return carousels[0].dataset.activePhoto;
          return visiblePhoto || previous || carousels[0].dataset.activePhoto;
        });
      });
    }

    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(scope, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-active-photo"] });
    window.addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate, true);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [scopeRef]);

  return <PhotoBackdrop photo={photo} />;
}
