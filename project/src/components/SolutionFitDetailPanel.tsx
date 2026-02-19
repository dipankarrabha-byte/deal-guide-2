import { X, Layers } from 'lucide-react';
import { solutionFitDetails } from '../data/solutionFitData';

interface SolutionFitDetailPanelProps {
  onClose: () => void;
}

export default function SolutionFitDetailPanel({ onClose }: SolutionFitDetailPanelProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-5xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Tools stack</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <ul className="space-y-4">
            {solutionFitDetails.toolsStack.map((tool, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <div className="flex-1">
                  <span className="text-sm text-gray-700">
                    <strong>{tool.name}</strong> – {tool.description}{' '}
                    <span className="text-blue-600">{tool.source}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
