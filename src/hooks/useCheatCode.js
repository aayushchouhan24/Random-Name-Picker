import { useEffect } from 'react';

export default function useCheatCode(codes, onMatch) {
  useEffect(() => {
    let sequence = '';
    const normalizedCodes = codes.map((code) => code.toLowerCase());
    const maxLength = Math.max(...normalizedCodes.map((code) => code.length));

    const handleKeyDown = (event) => {
      if (event.key.length !== 1) return;

      sequence += event.key.toLowerCase();
      if (sequence.length > maxLength) {
        sequence = sequence.slice(-maxLength);
      }

      if (normalizedCodes.includes(sequence)) {
        sequence = '';
        onMatch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [codes, onMatch]);
}
