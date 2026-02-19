import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ExploreMoreProps {
  onOpenTimeline?: () => void;
}

export default function ExploreMore({ onOpenTimeline }: ExploreMoreProps) {
  const navigate = useNavigate();

  const handleClick = (title: string, path: string) => {
    if (title === 'Deal timeline' && onOpenTimeline) {
      onOpenTimeline();
    } else if (path !== '#') {
      navigate(path);
    }
  };

  const links = [
    { title: 'Company insights', color: 'text-purple-600', path: '/company-insights' },
    { title: 'Deal timeline', color: 'text-purple-600', path: '#' },
    { title: 'Relevant assets', color: 'text-purple-600', path: '#' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-4 h-4 text-purple-600" />
        <h3 className="text-sm font-semibold text-gray-900">Explore more</h3>
      </div>

      <div className="space-y-2">
        {links.map((link, index) => (
          <button
            key={index}
            onClick={() => handleClick(link.title, link.path)}
            className={`block text-sm ${link.color} hover:underline text-left`}
            disabled={link.path === '#' && link.title !== 'Deal timeline'}
          >
            {link.title}
          </button>
        ))}
      </div>
    </div>
  );
}
