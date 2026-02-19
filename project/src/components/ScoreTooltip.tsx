import { Check, Circle } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useEffect, useState, useRef } from 'react';
import { ScoreCriteria } from '../data/categoryScoreCriteria';

interface ScoreTooltipProps {
  criteria: ScoreCriteria;
  triggerRef: React.RefObject<HTMLDivElement>;
}

export default function ScoreTooltip({ criteria, triggerRef }: ScoreTooltipProps) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [showBelow, setShowBelow] = useState(true);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (triggerRef.current && tooltipRef.current) {
      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipHeight = tooltipRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      const spaceAbove = triggerRect.top;
      const spaceBelow = viewportHeight - triggerRect.bottom;

      const shouldShowBelow = spaceBelow >= tooltipHeight + 20 || spaceBelow > spaceAbove;
      setShowBelow(shouldShowBelow);

      const top = shouldShowBelow
        ? triggerRect.bottom + 12
        : triggerRect.top - tooltipHeight - 12;

      setPosition({
        top,
        left: triggerRect.right - 384
      });
    }
  }, [triggerRef]);

  return createPortal(
    <div
      ref={tooltipRef}
      className="fixed w-96 bg-gray-900 text-white rounded-lg shadow-2xl p-5 z-[9999] pointer-events-none"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`
      }}
    >
      {showBelow ? (
        <div className="absolute bottom-full right-8 -mb-2">
          <div className="border-8 border-transparent border-b-gray-900"></div>
        </div>
      ) : (
        <div className="absolute top-full right-8 -mt-2">
          <div className="border-8 border-transparent border-t-gray-900"></div>
        </div>
      )}

      <h3 className="text-base font-semibold mb-3">What makes a good score?</h3>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Check className="w-4 h-4 text-green-400" />
          <span className="text-sm font-semibold text-green-400">Covered</span>
        </div>
        <ul className="space-y-1.5 ml-6">
          {criteria.covered.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-200">
              <Check className="w-3.5 h-3.5 text-green-400 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-orange-400 text-lg">×</span>
          <span className="text-sm font-semibold text-orange-400">Still needed</span>
        </div>
        <ul className="space-y-1.5 ml-6">
          {criteria.stillNeeded.map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-200">
              <Circle className="w-3.5 h-3.5 text-orange-400 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
}
