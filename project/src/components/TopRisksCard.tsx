interface Risk {
  id: number;
  text: string;
  categoryId: string;
  actionId: string;
}

const risks: Risk[] = [
  {
    id: 1,
    text: 'Request intro to VP Finance through Sarah',
    categoryId: 'stakeholders',
    actionId: 'stakeholders-1',
  },
  {
    id: 2,
    text: 'Confirm budget authority and FY26 allocation',
    categoryId: 'commercial-readiness',
    actionId: 'commercial-1',
  },
  {
    id: 3,
    text: 'Re-engage with stakeholders - no meetings in 12 days',
    categoryId: 'momentum',
    actionId: 'momentum-2',
  },
];

interface TopRisksCardProps {
  onCategoryClick: (categoryId: string, actionId: string) => void;
}

export default function TopRisksCard({ onCategoryClick }: TopRisksCardProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg shadow-sm p-6">
      <h2 className="text-sm font-bold text-gray-900 mb-4">Top 3 Risks to Mitigate</h2>
      <div className="space-y-3 -mx-2">
        {risks.map((risk) => (
          <button
            key={risk.id}
            onClick={() => onCategoryClick(risk.categoryId, risk.actionId)}
            className="w-full flex items-start gap-3 text-left hover:bg-red-100/50 p-2 rounded-lg transition-colors"
          >
            <div className="flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-white text-xs font-bold flex-shrink-0 mt-0.5">
              {risk.id}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-900">{risk.text}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
