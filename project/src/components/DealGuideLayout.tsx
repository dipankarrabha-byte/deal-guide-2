import { ReactNode, useState, useEffect } from 'react';
import DealHeader from './DealHeader';
import LeftNavigation from './LeftNavigation';
import DealTimeline from './DealTimeline';

interface DealGuideLayoutProps {
  children: ReactNode;
}

export default function DealGuideLayout({ children }: DealGuideLayoutProps) {
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);

  useEffect(() => {
    const handleOpenTimeline = () => setIsTimelineOpen(true);
    window.addEventListener('openTimeline', handleOpenTimeline);
    return () => window.removeEventListener('openTimeline', handleOpenTimeline);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <DealHeader />
      <LeftNavigation />

      <div className="ml-64 pt-[120px]">
        {children}
      </div>

      <DealTimeline
        isOpen={isTimelineOpen}
        onClose={() => setIsTimelineOpen(false)}
      />
    </div>
  );
}
