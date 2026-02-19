import DealGuideLayout from '../components/DealGuideLayout';
import LatestUpdates from '../components/LatestUpdates';

export default function LatestUpdatesPage() {
  return (
    <DealGuideLayout>
      <div className="max-w-[1400px] mx-auto px-8 pb-8 pt-16">
        <LatestUpdates />
      </div>
    </DealGuideLayout>
  );
}
