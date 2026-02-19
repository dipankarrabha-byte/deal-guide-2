import DealHeader from '../components/DealHeader';
import NavigationTabs from '../components/NavigationTabs';
import ActivityEngagementGraph from '../components/ActivityEngagementGraph';
import { Phone, Mail, Eye, Download, Clock, ExternalLink, TrendingUp } from 'lucide-react';
import { useState } from 'react';

type FilterType = 'All' | 'Email' | 'Call' | 'Room' | 'Asset';

interface TimelineEvent {
  id: string;
  type: 'call' | 'email' | 'room' | 'asset';
  title: string;
  date: string;
  time: string;
  details?: string;
  participants?: string;
  link?: string;
  stats?: {
    duration?: string;
    count?: number;
  };
  actionLink?: string;
  actionText?: string;
}

export default function DealTimelinePage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const timelineEvents: TimelineEvent[] = [
    {
      id: '1',
      type: 'call',
      title: 'Call completed',
      date: 'Jul 7',
      time: '2:30 pm',
      link: 'Mindtickle <> Expedient - Sync with Ben Gallo',
      participants: 'Kathryn Macrina, Ben Gallo, John Smith + 3 more',
    },
    {
      id: '2',
      type: 'email',
      title: 'Email',
      date: 'Jul 7',
      time: '2:30 pm',
      details: 'Subject: Mindtickle <> Expedient Discovery Call',
    },
    {
      id: '3',
      type: 'email',
      title: 'Email',
      date: 'Jul 7',
      time: '2:30 pm',
      details: 'Subject: Mindtickle <> Expedient Discovery Call',
    },
    {
      id: '4',
      type: 'room',
      title: 'Room visited',
      date: 'Jul 7',
      time: '2:30 pm',
      details: 'Ben Gallo viewed 6 items.',
      stats: {
        duration: '3m 40s',
        count: 5,
      },
      actionLink: '#',
      actionText: 'View room statistics',
    },
    {
      id: '5',
      type: 'asset',
      title: 'Assets viewed',
      date: 'Jul 7',
      time: '2:30 pm',
      details: 'Ben Gallo viewed 3 assets.',
      stats: {
        duration: '3m 40s',
        count: 5,
      },
      actionLink: '#',
      actionText: 'View interaction',
    },
    {
      id: '6',
      type: 'call',
      title: 'Call completed',
      date: 'Jul 6',
      time: '10:30 am',
      link: 'Mindtickle <> Expedient - Sync with Ben Gallo',
      participants: 'Kathryn Macrina, Ben Gallo, John Smith + 3 more',
    },
    {
      id: '7',
      type: 'call',
      title: 'Call completed',
      date: 'Jul 2',
      time: '2:30 pm',
      link: 'Mindtickle <> Expedient - Sync with Ben Gallo',
      participants: 'Kathryn Macrina, Ben Gallo, John Smith + 3 more',
    },
    {
      id: '8',
      type: 'call',
      title: 'Call completed',
      date: 'Jul 1',
      time: '1:30 pm',
      link: 'Mindtickle <> Expedient - Sync with Kathryn Macrina',
      participants: 'Kathryn Macrina, Ben Gallo, John Smith + 3 more',
    },
  ];

  const filters: FilterType[] = ['All', 'Email', 'Call', 'Room', 'Asset'];

  const filteredEvents = timelineEvents.filter(event => {
    if (activeFilter === 'All') return true;
    return event.type.toLowerCase() === activeFilter.toLowerCase();
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone className="w-5 h-5 text-gray-600" />;
      case 'email':
        return <Mail className="w-5 h-5 text-gray-600" />;
      case 'room':
        return <Eye className="w-5 h-5 text-gray-600" />;
      case 'asset':
        return <Eye className="w-5 h-5 text-gray-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <DealHeader />

      <div className="flex-shrink-0 mt-[73px]">
        <NavigationTabs />
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-8 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Activity Timeline</h1>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Engagement Overview</h4>
              <div className="text-sm text-gray-700 space-y-1.5 leading-relaxed">
                <p>
                  <span className="font-semibold text-blue-900">Momentum:</span> Strong engagement with <span className="font-semibold">8 touchpoints</span> over the past 7 days - significant increase from previous period
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Key Activities:</span> 4 calls completed, 2 emails exchanged, 1 room visit (6 items viewed), 3 assets reviewed - multi-channel engagement indicates serious evaluation
                </p>
                <p>
                  <span className="font-semibold text-blue-900">Participation:</span> Ben Gallo (highly active - 5 interactions), Kathryn Macrina (engaged - 3 interactions) - core decision makers are consistently involved
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Activity timeline</h2>
          </div>

          <ActivityEngagementGraph />

          <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="divide-y divide-gray-200">
            {filteredEvents.map((event) => (
              <div key={event.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    {getIcon(event.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-gray-900">
                        {event.title}
                      </h3>
                      <span className="text-sm text-gray-500 ml-4 whitespace-nowrap">
                        {event.date}, {event.time}
                      </span>
                    </div>

                    {event.link && (
                      <a
                        href="#"
                        className="text-blue-600 hover:text-blue-700 font-medium mb-2 block break-words"
                      >
                        {event.link}
                      </a>
                    )}

                    {event.details && (
                      <p className="text-sm text-gray-700 mb-2">{event.details}</p>
                    )}

                    {event.participants && (
                      <p className="text-sm text-gray-600">
                        {event.participants.split('+ 3 more')[0]}
                        {event.participants.includes('+ 3 more') && (
                          <button className="text-blue-600 hover:text-blue-700 border-b border-blue-600 border-dashed ml-1">
                            + 3 more
                          </button>
                        )}
                      </p>
                    )}

                    {event.stats && (
                      <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{event.stats.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          <span>{event.stats.count}</span>
                        </div>
                      </div>
                    )}

                    {event.actionLink && event.actionText && (
                      <a
                        href={event.actionLink}
                        className="inline-flex items-center gap-1 mt-3 text-blue-600 hover:text-blue-700 font-medium text-sm"
                      >
                        {event.actionText}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
