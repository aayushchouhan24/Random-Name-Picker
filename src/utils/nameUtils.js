import { DEFAULT_REEL_LABEL } from '../constants/picker.js';

export function parseNameList(text) {
  return text
    .split('\n')
    .map((name) => name.trim())
    .filter(Boolean);
}

export function getRandomItem(items) {
  if (items.length === 0) return '';
  return items[Math.floor(Math.random() * items.length)];
}

export function pickFinalWinner({ namesList, customQueue }) {
  if (customQueue.length > 0) {
    return {
      winner: customQueue[0],
      remainingCustomQueue: customQueue.slice(1),
    };
  }

  return {
    winner: getRandomItem(namesList),
    remainingCustomQueue: customQueue,
  };
}

export function buildSpinTrack({
  currentLabel = DEFAULT_REEL_LABEL,
  fillerPool,
  winner,
  spinCount = 30,
}) {
  const safePool = fillerPool.length > 0 ? fillerPool : [winner];
  const track = [currentLabel || DEFAULT_REEL_LABEL];
  let previous = track[0];

  const pushStep = (preferredValue) => {
    let label = preferredValue ?? getRandomItem(safePool);
    if (safePool.length > 1) {
      let guard = 0;
      while (label === previous && guard < 6) {
        label = getRandomItem(safePool);
        guard += 1;
      }
    }
    track.push(label);
    previous = label;
  };

  for (let index = 0; index < spinCount; index += 1) {
    pushStep();
  }

  pushStep(winner);

  return track;
}
