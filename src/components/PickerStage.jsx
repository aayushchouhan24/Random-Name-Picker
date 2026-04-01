import { Shuffle } from 'lucide-react';
import SlotText from './SlotText.jsx';

export default function PickerStage({
  canSpin,
  isPicking,
  isSpinning,
  onPick,
  reelItems,
  reelPosition,
  winner,
}) {
  return (
    <section className="stage-area relative flex h-full min-h-0 flex-col items-center justify-center gap-8 overflow-hidden px-6 py-8 md:px-10">
      <div className="stage-bg absolute inset-0" />
      <div className="screen-frame relative z-10 h-[160px] w-full max-w-[920px] md:h-[240px]">
        <div className="screen-glare absolute inset-0" />
        <div className="screen-fade screen-fade-top absolute inset-x-0 top-0" />
        <div className="screen-fade screen-fade-bottom absolute inset-x-0 bottom-0" />

        <div
          className={`relative z-10 flex h-full w-full flex-col ${isSpinning ? 'reel-stack-spinning' : ''}`}
          style={{
            transform: `translate3d(0, calc(var(--slot-row-height) * ${-reelPosition}), 0)`,
            willChange: isSpinning ? 'transform' : 'auto',
          }}
        >
          {reelItems.map((label, index) => (
            <div
              key={`${index}-${label}`}
              className="flex h-[160px] w-full shrink-0 items-center justify-center px-4 md:h-[240px]"
            >
              <SlotText text={label} winner={Boolean(winner) && label === winner && index === reelItems.length - 1 && !isPicking} />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex min-h-24 items-center justify-center">
        {winner ? (
          <div className="winner-banner">
            <span className="winner-kicker">Boom! Lets Call!</span>
            <strong className="winner-name">{winner}</strong>
          </div>
        ) : null}
      </div>

      <div className="relative z-10 flex justify-center">
        <button className="spin-button" disabled={!canSpin || isPicking} onClick={onPick} type="button">
          <Shuffle className={`h-6 w-6 ${isPicking ? 'animate-spin' : ''}`} strokeWidth={2.8} />
          {isPicking ? 'Spinning!!' : 'Smash to spin!'}
        </button>
      </div>
    </section>
  );
}
