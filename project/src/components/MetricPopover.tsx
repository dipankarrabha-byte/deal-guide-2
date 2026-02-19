import { useState, useRef, useEffect } from 'react';
import { Filter } from 'lucide-react';

interface MetricPopoverProps {
  trigger: React.ReactNode;
  title: string;
  bullets: Array<string | { text: string; isRisk: boolean; score: number }>;
  onFilterClick?: () => void;
  filterLabel?: string;
}

export default function MetricPopover({ trigger, title, bullets, onFilterClick, filterLabel }: MetricPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        triggerRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block">
      <div
        ref={triggerRef}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        className="cursor-help"
      >
        {trigger}
      </div>

      {isOpen && (
        <div
          ref={popoverRef}
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className="absolute z-50 w-96 mt-2 left-1/2 transform -translate-x-1/2"
        >
          <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4">
            <h4 className="text-sm font-bold text-gray-900 mb-3">{title}</h4>
            <ul className="space-y-2 text-sm text-gray-700 mb-3">
              {bullets.map((bullet, idx) => {
                if (typeof bullet === 'string') {
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  );
                } else {
                  return (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-0.5">•</span>
                      <span>
                        {bullet.text}{' '}
                        <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full border bg-red-100 text-red-700 border-red-200 whitespace-nowrap">
                          Risk Score {bullet.score}/100
                        </span>
                      </span>
                    </li>
                  );
                }
              })}
            </ul>
            {onFilterClick && filterLabel && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFilterClick();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition-colors"
              >
                <Filter className="w-4 h-4" />
                {filterLabel}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
