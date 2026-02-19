interface Priority {
  id: number;
  text: string;
  categoryId: string;
  actionId: string;
}

const priorities: Priority[] = [
  {
    id: 1,
    text: 'Request intro to VP Finance through Sarah',
    categoryId: 'stakeholders',
    actionId: 'stakeholders-1',
  },
  {
    id: 2,
    text: 'Start security review process immediately',
    categoryId: 'risk-clearance',
    actionId: 'risk-1',
  },
  {
    id: 3,
    text: 'Schedule decision meeting with full buying committee',
    categoryId: 'momentum',
    actionId: 'momentum-1',
  },
];

interface TopPrioritiesCardProps {
  onCategoryClick: (categoryId: string, actionId: string) => void;
}

export default function TopPrioritiesCard({ onCategoryClick }: TopPrioritiesCardProps) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg shadow-sm p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-4">Top 3 Priorities This Week</h2>
      <div className="space-y-3 -mx-2">
        {priorities.map((priority) => (
          <button
            key={priority.id}
            onClick={() => onCategoryClick(priority.categoryId, priority.actionId)}
            className="w-full flex items-start gap-3 text-left hover:bg-amber-100/50 p-2 rounded-lg transition-colors"
          >
            <div className="flex items-center justify-center w-5 h-5 rounded-full bg-amber-600 text-white text-xs font-bold flex-shrink-0 mt-0.5">
              {priority.id}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">{priority.text}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
