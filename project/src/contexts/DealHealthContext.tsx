import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { categories as initialCategories, Category } from '../data/categoriesData';

const categoryNameMapping: Record<string, string> = {
  'Stakeholders': 'Account & Stakeholder Coverage',
  'Value Alignment': 'Problem & Value Alignment',
  'Solution Fit': 'Solution Fit & Proof',
  'Budget & Procurement': 'Commercial Readiness',
  'Risk Clearance': 'Risk & Objection Clearance',
  'Momentum': 'Momentum & Process Control',
};

interface DealHealthContextType {
  categories: Category[];
  healthScore: number;
  updateCategoryScore: (categoryName: string, healthImpact: number) => void;
}

const DealHealthContext = createContext<DealHealthContextType | undefined>(undefined);

export function DealHealthProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  const updateCategoryScore = (categoryName: string, healthImpact: number) => {
    const mappedCategoryName = categoryNameMapping[categoryName] || categoryName;

    setCategories(prev => {
      return prev.map(cat => {
        if (cat.name === mappedCategoryName) {
          const newScore = Math.min(cat.score + healthImpact, cat.maxPoints);
          return { ...cat, score: newScore };
        }
        return cat;
      });
    });
  };

  const healthScore = useMemo(() => {
    const weightedScore = categories.reduce((sum, cat) => {
      const categoryPercentage = (cat.score / cat.maxPoints);
      const weightedContribution = categoryPercentage * cat.weight;
      return sum + weightedContribution;
    }, 0);
    return Math.round(weightedScore);
  }, [categories]);

  return (
    <DealHealthContext.Provider value={{ categories, healthScore, updateCategoryScore }}>
      {children}
    </DealHealthContext.Provider>
  );
}

export function useDealHealth() {
  const context = useContext(DealHealthContext);
  if (context === undefined) {
    throw new Error('useDealHealth must be used within a DealHealthProvider');
  }
  return context;
}
