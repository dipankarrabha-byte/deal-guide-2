import { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import DealHeader from './DealHeader';
import DealHealthScoreCard from './DealHealthScoreCard';
import TopPrioritiesCard from './TopPrioritiesCard';
import TopRisksCard from './TopRisksCard';
import CategoryOverviewList from './CategoryOverviewList';
import NavigationTabs from './NavigationTabs';
import NextBestActions from './NextBestActions';

type ViewMode = 'categories' | 'actions';

export default function DealGuideHome() {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [highlightedActionId, setHighlightedActionId] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string, actionId: string) => {
    setViewMode('categories');
    setExpandedCategoryId(categoryId);
    setHighlightedActionId(actionId);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <DealHeader />

      <div className="flex-shrink-0 mt-[73px]">
        <NavigationTabs />
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-96 flex-shrink-0 bg-white p-6 space-y-4 overflow-y-auto border-r border-gray-200">
          <DealHealthScoreCard />
          <TopPrioritiesCard onCategoryClick={handleCategoryClick} />
          <TopRisksCard onCategoryClick={handleCategoryClick} />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-end gap-2 px-6 py-3 bg-white border-b border-gray-200">
            <button
              onClick={() => setViewMode('categories')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border-2 transition-all ${
                viewMode === 'categories'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-transparent bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Category View
            </button>
            <button
              onClick={() => setViewMode('actions')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md border-2 transition-all ${
                viewMode === 'actions'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-transparent bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <List className="w-4 h-4" />
              Next Best Actions
            </button>
          </div>

          <div className="flex-1 overflow-hidden">
            {viewMode === 'categories' ? (
              <CategoryOverviewList
                expandedCategoryId={expandedCategoryId}
                setExpandedCategoryId={setExpandedCategoryId}
                highlightedActionId={highlightedActionId}
                setHighlightedActionId={setHighlightedActionId}
              />
            ) : (
              <NextBestActions />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
