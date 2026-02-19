import { Sparkles } from 'lucide-react';

interface LatestUpdatesProps {
  showAsSection?: boolean;
}

export default function LatestUpdates({ showAsSection = false }: LatestUpdatesProps) {
  const content = (
    <>
      <div className={`flex items-start justify-between ${showAsSection ? 'mb-3' : 'mb-4'}`}>
        <div className="flex items-center gap-2">
          {!showAsSection && <Sparkles className="w-5 h-5 text-purple-600" />}
          {!showAsSection && <h3 className="text-base font-semibold text-gray-900">Latest updates</h3>}
          <span className="text-sm text-gray-500">5:30 pm Aug 8, 2025</span>
        </div>
      </div>

      <ul className="space-y-3 text-sm text-gray-800">
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Jun 10 demo completed:</strong> Business case handed over, C-level decision timelines confirmed for early July</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>SCORM concern identified:</strong> Need to confirm SCORM acceptance and migration feasibility to remove blockers</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Hard ROI numbers required:</strong> Critical for proposal justification to secure budget</span>
        </li>
        <li className="flex gap-2">
          <span>•</span>
          <span><strong>Decision timeline:</strong> Kathryn confirmed C-level decision by Jul 3 based on business case</span>
        </li>
      </ul>
    </>
  );

  if (showAsSection) {
    return content;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      {content}
    </div>
  );
}
