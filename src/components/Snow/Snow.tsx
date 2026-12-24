import { useEffect, useRef } from "react";
import { Canvas } from "./styles";

export function Snow() {
  const flakes = useRef<HTMLCanvasElement>(null);
  const piles = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    import("./engine")
      .then(({ startSnow }) => {
        if (!cancelled && flakes.current && piles.current) {
          stop = startSnow(flakes.current, piles.current);
        }
      })
      .catch(() => {
        // The snow is only decoration: if it fails to load, the site carries on without it
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <>
      <Canvas ref={flakes} className="snow flakes" aria-hidden="true" />
      <Canvas ref={piles} className="snow" aria-hidden="true" />
    </>
  );
}
