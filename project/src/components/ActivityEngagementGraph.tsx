import { Phone, Mail, Eye, FileText, TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';

interface ActivityEvent {
  type: 'call' | 'email' | 'room' | 'asset';
  date: Date;
  time: string;
  title: string;
}

interface HoveredActivity {
  activity: ActivityEvent;
  activities?: ActivityEvent[];
  x: number;
  y: number;
}

const activityConfig = {
  email: {
    color: 'bg-cyan-400',
    label: 'Email',
    icon: Mail,
  },
  call: {
    color: 'bg-yellow-400',
    label: 'Call completed',
    icon: Phone,
  },
  room: {
    color: 'bg-green-500',
    label: 'Room visited',
    icon: Eye,
  },
  asset: {
    color: 'bg-red-400',
    label: 'Asset viewed',
    icon: FileText,
  },
};

export default function ActivityEngagementGraph() {
  const [hoveredActivity, setHoveredActivity] = useState<HoveredActivity | null>(null);

  const activities = useMemo(() => {
    const mockActivities: ActivityEvent[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const numActivities = Math.floor(Math.random() * 4);
      for (let j = 0; j < numActivities; j++) {
        const types: ('call' | 'email' | 'room' | 'asset')[] = ['call', 'email', 'room', 'asset'];
        const randomType = types[Math.floor(Math.random() * types.length)];
        const hour = Math.floor(Math.random() * 12) + 1;
        const minute = Math.floor(Math.random() * 60);
        const ampm = Math.random() > 0.5 ? 'am' : 'pm';
        mockActivities.push({
          type: randomType,
          date,
          time: `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`,
          title: activityConfig[randomType].label,
        });
      }
    }

    return mockActivities;
  }, []);

  const last30Days = useMemo(() => {
    const days = [];
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    return days;
  }, []);

  const totalActivities = activities.length;
  const activityLevel = totalActivities > 60 ? 'High' : totalActivities > 30 ? 'Medium' : 'Low';
  const levelColor = activityLevel === 'High' ? 'bg-green-100 text-green-700 border-green-200' :
                     activityLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                     'bg-red-100 text-red-700 border-red-200';

  const lastActivityDate = activities.length > 0
    ? Math.floor((new Date().getTime() - Math.max(...activities.map(a => a.date.getTime()))) / (1000 * 60 * 60 * 24))
    : 0;

  const shouldShowDateLabel = (index: number) => {
    if (index === 0 || index === last30Days.length - 1) return true;
    return index % 6 === 0;
  };

  const activityTypes = ['email', 'call', 'room', 'asset'] as const;
  const laneHeight = 40;

  return (
    <div className="px-6 py-8 border-b border-gray-200 bg-white relative">
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-semibold text-gray-900">Activity in last 30 days</h3>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border ${levelColor}`}>
            <TrendingUp className="w-3 h-3" />
            {activityLevel}
          </span>
        </div>
        <span className="text-sm text-gray-600">
          Last activity was {lastActivityDate === 0 ? 'today' : `${lastActivityDate} day${lastActivityDate === 1 ? '' : 's'} ago`}
        </span>
      </div>

      <div className="relative">
        <div className="flex">
          <div className="w-32 flex-shrink-0 pr-4">
            {activityTypes.map((type, index) => {
              const config = activityConfig[type];
              const Icon = config.icon;
              return (
                <div
                  key={type}
                  className="flex items-center gap-2"
                  style={{ height: `${laneHeight}px` }}
                >
                  <div className={`w-3 h-3 rounded-full ${config.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-2 h-2 text-white" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">{config.label}</span>
                </div>
              );
            })}
          </div>

          <div className="flex-1 relative">
            {activityTypes.map((type, laneIndex) => (
              <div
                key={type}
                className={`relative border-b border-gray-200 last:border-b-0 ${laneIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                style={{ height: `${laneHeight}px` }}
              >
                <div className="absolute inset-0 flex">
                  {last30Days.map((date, dayIndex) => {
                    const dateKey = date.toISOString().split('T')[0];
                    const dayActivities = activities.filter(
                      a => a.date.toISOString().split('T')[0] === dateKey && a.type === type
                    );

                    return (
                      <div
                        key={`${type}-${dateKey}`}
                        className="flex-1 flex items-center justify-center relative"
                      >
                        {dayActivities.length > 0 && (
                          <div
                            className={`w-3 h-3 rounded-full ${activityConfig[type].color} cursor-pointer hover:scale-150 transition-transform shadow-sm relative z-10`}
                            onMouseEnter={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect();
                              setHoveredActivity({
                                activity: dayActivities[0],
                                activities: dayActivities,
                                x: rect.left + rect.width / 2,
                                y: rect.top,
                              });
                            }}
                            onMouseLeave={() => setHoveredActivity(null)}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex mt-3">
              {last30Days.map((date, index) => (
                <div key={index} className="flex-1 flex justify-center">
                  {shouldShowDateLabel(index) && (
                    <span className="text-xs text-gray-600 whitespace-nowrap">
                      {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {hoveredActivity && (
        <div
          className="fixed z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-3 pointer-events-none max-w-xs"
          style={{
            left: `${hoveredActivity.x}px`,
            top: `${hoveredActivity.y - 10}px`,
            transform: 'translate(-50%, -100%)',
            minWidth: '180px',
          }}
        >
          <div className="text-sm font-semibold text-gray-900 mb-2">
            {hoveredActivity.activity.title}
          </div>
          {hoveredActivity.activities && hoveredActivity.activities.length > 1 && (
            <div className="text-xs text-gray-500 mb-2">
              {hoveredActivity.activities.length} activities
            </div>
          )}
          <div className="space-y-1">
            {(hoveredActivity.activities || [hoveredActivity.activity]).map((activity, idx) => (
              <div key={idx} className="text-xs text-gray-600">
                {activity.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {activity.time}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
