import { layoutWithLines, prepareWithSegments } from '@chenglou/pretext';
import { useEffect, useRef, useState } from 'react';

const MIN_FONT_SIZE = 28;
const MAX_FONT_SIZE = 124;
const FONT_FAMILY = 'Bangers';
const LINE_HEIGHT_RATIO = 0.9;
const MAX_LINES = 2;

export default function useFittedSlotText(text) {
  const containerRef = useRef(null);
  const [fitted, setFitted] = useState({
    fontSize: 56,
    lineHeight: 50,
    lines: [text],
  });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;

    let isDisposed = false;

    const computeLayout = () => {
      if (!element) return;

      const width = Math.max(0, element.clientWidth - 24);
      const height = Math.max(0, element.clientHeight - 24);
      if (width === 0 || height === 0) return;

      let low = MIN_FONT_SIZE;
      let high = MAX_FONT_SIZE;
      let best = {
        fontSize: MIN_FONT_SIZE,
        lineHeight: Math.round(MIN_FONT_SIZE * LINE_HEIGHT_RATIO),
        lines: [text],
      };

      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const lineHeight = Math.max(24, Math.round(mid * LINE_HEIGHT_RATIO));
        const prepared = prepareWithSegments(text, `${mid}px ${FONT_FAMILY}`);
        const result = layoutWithLines(prepared, width, lineHeight);

        if (result.height <= height && result.lineCount <= MAX_LINES) {
          best = {
            fontSize: mid,
            lineHeight,
            lines: result.lines.map((line) => line.text),
          };
          low = mid + 1;
        } else {
          high = mid - 1;
        }
      }

      if (!isDisposed) {
        setFitted(best);
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      computeLayout();
    });

    resizeObserver.observe(element);
    computeLayout();
    document.fonts?.ready.then(() => {
      computeLayout();
    });

    return () => {
      isDisposed = true;
      resizeObserver.disconnect();
    };
  }, [text]);

  return {
    containerRef,
    ...fitted,
  };
}
