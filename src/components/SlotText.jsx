import useFittedSlotText from '../hooks/useFittedSlotText.js';

export default function SlotText({ text, winner = false }) {
  const { containerRef, fontSize, lineHeight, lines } = useFittedSlotText(text);

  return (
    <div ref={containerRef} className={`slot-text-frame ${winner ? 'slot-text-frame-winner' : ''}`}>
      <div
        className={`slot-name max-w-full text-center uppercase ${winner ? 'slot-name-winner' : 'slot-name-idle'}`}
        style={{ fontSize: `${fontSize}px`, lineHeight: `${lineHeight}px` }}
      >
        {lines.map((line, index) => (
          <span key={`${text}-${index}`} className="slot-line">
            {line}
          </span>
        ))}
      </div>
    </div>
  );
}
