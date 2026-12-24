import { useEffect, useState } from "react";
import content from "../../content/settings.json";

// Optional: the admin may leave a setting out of the file when it is off
const settings: { snow?: boolean; snowUntil?: string; santa?: boolean; floatingIcons?: boolean } = content;

// The last day (YYYY-MM-DD) still has snow. No date means no end.
function isSnowSeason() {
  if (!settings.snow) return false;
  if (!settings.snowUntil) return true;
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
  return today <= settings.snowUntil.slice(0, 10);
}

const snowSeason = isSnowSeason();

const KEY = "snow";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function getSavedChoice() {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

// Background effects, set in /admin (Site settings). Only one can run: the floating
// skill icons stay away while snow is turned on there and its end date has not passed. Visitors can switch the snow off.
// Nothing runs for visitors whose device asks for reduced motion.
export function useEffects() {
  const [allowed, setAllowed] = useState(() => !window.matchMedia(REDUCED_MOTION).matches);
  const [snowOn, setSnowOn] = useState(getSavedChoice);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION);
    const update = () => setAllowed(!query.matches);
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  function toggleSnow() {
    try {
      localStorage.setItem(KEY, snowOn ? "off" : "on");
    } catch {}
    setSnowOn(!snowOn);
  }

  const hasSnow = snowSeason && allowed;

  return {
    hasSnow,
    snowOn: hasSnow && snowOn,
    toggleSnow,
    santa: Boolean(settings.santa) && hasSnow && snowOn,
    floatingIcons: Boolean(settings.floatingIcons) && !snowSeason && allowed,
  };
}
