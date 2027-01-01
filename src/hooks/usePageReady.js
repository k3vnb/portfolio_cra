import { useEffect, useState } from "react";
import {
  CRITICAL_FONTS,
  CRITICAL_IMAGES,
  PAGE_READY_TIMEOUT_MS,
} from "../constants";
import { preloadFont, preloadImage } from "../lib/pageLoad";

// True once the above-the-fold fonts and images have settled (loaded or
// failed), or once the failsafe timeout elapses, whichever comes first.
const usePageReady = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const markReady = () => {
      if (!cancelled) setIsReady(true);
    };
    const timeoutId = setTimeout(markReady, PAGE_READY_TIMEOUT_MS);

    Promise.all([
      ...CRITICAL_IMAGES.map(preloadImage),
      ...CRITICAL_FONTS.map(preloadFont),
    ]).then(markReady);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  return isReady;
};

export default usePageReady;
