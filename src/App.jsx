import { useEffect, useMemo, useState } from 'react';
import AppHeader from './components/AppHeader.jsx';
import ConfettiLayer from './components/ConfettiLayer.jsx';
import NameEditorPanel from './components/NameEditorPanel.jsx';
import PickerStage from './components/PickerStage.jsx';
import SecretRigModal from './components/SecretRigModal.jsx';
import { CHEAT_CODES, DEFAULT_COHORT_NAMES } from './constants/picker.js';
import useCheatCode from './hooks/useCheatCode.js';
import usePickerMachine from './hooks/usePickerMachine.js';
import { parseNameList } from './utils/nameUtils.js';
import './styles/app.css';

const NAMES_STORAGE_KEY = 'random-name-picker:names';
const RIGGED_QUEUE_STORAGE_KEY = 'random-name-picker:rigged-queue';
const RIGGED_MODE_STORAGE_KEY = 'random-name-picker:rigged-mode';

export default function App() {
  const [namesText, setNamesText] = useState(() => {
    try {
      const stored = window.localStorage.getItem(NAMES_STORAGE_KEY);
      return stored ?? DEFAULT_COHORT_NAMES.join('\n');
    } catch {
      return DEFAULT_COHORT_NAMES.join('\n');
    }
  });
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSecretMenuOpen, setIsSecretMenuOpen] = useState(false);
  const [riggedText, setRiggedText] = useState(() => {
    try {
      return window.localStorage.getItem(RIGGED_QUEUE_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [isRiggedMode, setIsRiggedMode] = useState(() => {
    try {
      return window.localStorage.getItem(RIGGED_MODE_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const namesList = useMemo(() => parseNameList(namesText), [namesText]);
  const riggedQueue = useMemo(() => parseNameList(riggedText), [riggedText]);
  const activeRiggedQueue = isRiggedMode ? riggedQueue : [];

  useEffect(() => {
    try {
      window.localStorage.setItem(NAMES_STORAGE_KEY, namesText);
    } catch {
      // Ignore storage failures (private mode, blocked storage).
    }
  }, [namesText]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RIGGED_QUEUE_STORAGE_KEY, riggedText);
    } catch {
      // Ignore storage failures (private mode, blocked storage).
    }
  }, [riggedText]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RIGGED_MODE_STORAGE_KEY, isRiggedMode ? '1' : '0');
    } catch {
      // Ignore storage failures (private mode, blocked storage).
    }
  }, [isRiggedMode]);

  const {
    reelItems,
    reelPosition,
    isSpinning,
    isPicking,
    winner,
    isCelebrating,
    canSpin,
    pickWinner,
    resetPicker,
  } = usePickerMachine({
    namesList,
    riggedQueue: activeRiggedQueue,
    onConsumeRiggedQueue(nextQueue) {
      if (!isRiggedMode) return;
      setRiggedText(nextQueue.join('\n'));
    },
  });

  useCheatCode(CHEAT_CODES, () => {
    setIsSecretMenuOpen((prev) => !prev);
  });

  const handleClearNames = () => {
    if (!window.confirm('Are you sure you want to clear all names?')) return;
    setNamesText('');
    resetPicker();
  };

  return (
    <div className="page-shell min-h-screen overflow-hidden text-slate-950">
      <div className="page-backdrop pointer-events-none absolute inset-0" />
      <ConfettiLayer active={isCelebrating} />
      <SecretRigModal
        isOpen={isSecretMenuOpen}
        isRiggedMode={isRiggedMode}
        riggedText={riggedText}
        onClose={() => setIsSecretMenuOpen(false)}
        onChange={setRiggedText}
        onClear={() => setRiggedText('')}
        onToggleRiggedMode={() => setIsRiggedMode((prev) => !prev)}
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <AppHeader
          isEditorOpen={isEditorOpen}
          onToggleEditor={() => setIsEditorOpen((prev) => !prev)}
        />

        <main className="app-shell mx-auto flex w-full max-w-[2048px] flex-1 flex-col overflow-hidden border-4 border-slate-950 bg-white lg:grid lg:grid-cols-[460px_minmax(0,1fr)]">
            <NameEditorPanel
              isOpen={isEditorOpen}
              isPicking={isPicking}
              namesCount={namesList.length}
              namesText={namesText}
              onClear={handleClearNames}
              onChange={setNamesText}
              riggedQueueCount={activeRiggedQueue.length}
            />
            <PickerStage
              canSpin={canSpin}
              isPicking={isPicking}
              isSpinning={isSpinning}
              onPick={pickWinner}
              reelItems={reelItems}
              reelPosition={reelPosition}
              winner={winner}
            />
        </main>
      </div>
    </div>
  );
}
