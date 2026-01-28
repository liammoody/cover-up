import { useRef, useCallback } from "react";

export function useSwipe(onLeft: () => void, onRight: () => void) {
  const startX = useRef(0);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  }, []);

  const onTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      const deltaX = e.changedTouches[0].clientX - startX.current;
      const threshold = 50;
      if (deltaX > threshold) onRight();
      if (deltaX < -threshold) onLeft();
    },
    [onLeft, onRight]
  );

  return { onTouchStart, onTouchEnd };
}
