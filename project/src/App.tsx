import { Routes, Route } from 'react-router-dom';
import { DealHealthProvider } from './contexts/DealHealthContext';
import DealGuideHome from './components/DealGuideHome';
import StakeholderDetailPage from './pages/StakeholderDetailPage';
import CompetitorDetailPage from './pages/CompetitorDetailPage';
import CompanyInsightsPage from './pages/CompanyInsightsPage';
import DealContextPage from './pages/DealContextPage';
import SalesMethodologyPage from './pages/SalesMethodologyPage';
import DealTimelinePage from './pages/DealTimelinePage';

function App() {
  return (
    <DealHealthProvider>
      <Routes>
        <Route path="/" element={<DealGuideHome />} />
        <Route path="/stakeholders" element={<StakeholderDetailPage />} />
        <Route path="/stakeholders/:id" element={<StakeholderDetailPage />} />
        <Route path="/competitors" element={<CompetitorDetailPage />} />
        <Route path="/competitors/:id" element={<CompetitorDetailPage />} />
        <Route path="/company-insights" element={<CompanyInsightsPage />} />
        <Route path="/deal-context" element={<DealContextPage />} />
        <Route path="/sales-methodology" element={<SalesMethodologyPage />} />
        <Route path="/deal-timeline" element={<DealTimelinePage />} />
      </Routes>
    </DealHealthProvider>
  );
}

export default App;
