import { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_REEL_LABEL,
  EMPTY_REEL_LABEL,
  FALLBACK_FILLER_NAMES,
} from '../constants/picker.js';
import { buildSpinTrack, pickFinalWinner } from '../utils/nameUtils.js';

const CONFETTI_DURATION_MS = 2600;
const SPIN_DURATION_MS = 3600;

export default function usePickerMachine({ namesList, customQueue, onConsumeCustomQueue }) {
  const [currentLabel, setCurrentLabel] = useState(DEFAULT_REEL_LABEL);
  const [reelItems, setReelItems] = useState([DEFAULT_REEL_LABEL]);
  const [reelPosition, setReelPosition] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const [winner, setWinner] = useState(null);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const timersRef = useRef([]);
  const animationFrameRef = useRef(null);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      timersRef.current = [];
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, []);

  const queueTimeout = (callback, delay) => {
    const timerId = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((activeId) => activeId !== timerId);
      callback();
    }, delay);

    timersRef.current.push(timerId);
    return timerId;
  };

  const resetPicker = () => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setCurrentLabel(DEFAULT_REEL_LABEL);
    setReelItems([DEFAULT_REEL_LABEL]);
    setReelPosition(0);
    setIsSpinning(false);
    setIsPicking(false);
    setWinner(null);
    setIsCelebrating(false);
  };

  const canSpin = namesList.length > 0 || customQueue.length > 0;

  const pickWinner = () => {
    if (!canSpin) {
      setCurrentLabel(EMPTY_REEL_LABEL);
      setReelItems([EMPTY_REEL_LABEL]);
      setReelPosition(0);
      setWinner(null);
      return;
    }

    const { winner: finalWinner, remainingCustomQueue } = pickFinalWinner({ namesList, customQueue });
    if (!finalWinner) return;

    onConsumeCustomQueue(remainingCustomQueue);
    setIsPicking(true);
    setIsSpinning(true);
    setIsCelebrating(false);
    setWinner(null);
    setReelPosition(0);

    const track = buildSpinTrack({
      currentLabel,
      fillerPool: namesList.length > 0 ? namesList : FALLBACK_FILLER_NAMES,
      winner: finalWinner,
    });
    const finalIndex = track.length - 1;
    setReelItems(track);

    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    const startedAt = performance.now();
    const easeSlotSpin = (value) => {
      if (value < 0.12) {
        const local = value / 0.12;
        return 0.08 * local * local;
      }

      if (value < 0.72) {
        const local = (value - 0.12) / 0.6;
        return 0.08 + local * 0.76;
      }

      const local = (value - 0.72) / 0.28;
      return 0.84 + 0.16 * (1 - (1 - local) ** 4);
    };

    const animate = (now) => {
      const elapsed = now - startedAt;
      const progress = Math.min(1, elapsed / SPIN_DURATION_MS);
      const eased = easeSlotSpin(progress);
      setReelPosition(eased * finalIndex);

      if (progress < 1) {
        animationFrameRef.current = window.requestAnimationFrame(animate);
        return;
      }

      animationFrameRef.current = null;
      setReelPosition(finalIndex);
      setCurrentLabel(finalWinner);
      setIsSpinning(false);
      setIsPicking(false);
      setWinner(finalWinner);
      setIsCelebrating(true);
      queueTimeout(() => setIsCelebrating(false), CONFETTI_DURATION_MS);
    };

    animationFrameRef.current = window.requestAnimationFrame(animate);
  };

  return {
    currentLabel,
    reelItems,
    reelPosition,
    isSpinning,
    isPicking,
    winner,
    isCelebrating,
    canSpin,
    pickWinner,
    resetPicker,
  };
}
