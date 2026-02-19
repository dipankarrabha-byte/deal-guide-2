import { Calendar, Clock, Users } from 'lucide-react';

interface UpcomingMeetingsProps {
  showAsSection?: boolean;
}

export default function UpcomingMeetings({ showAsSection = false }: UpcomingMeetingsProps) {
  const meetings = [
    {
      title: 'Expedient <> Mindtickle Follow-up Call',
      date: 'Jul 20',
      time: '1:00 pm PST',
      attendees: 3,
    },
    {
      title: 'Technical Demo Call',
      date: 'Jul 24',
      time: '11:00 am PST',
      attendees: 4,
    },
  ];

  const content = (
    <>
      {!showAsSection && (
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-purple-600" />
          <h3 className="text-sm font-semibold text-gray-900">Upcoming meetings</h3>
        </div>
      )}

      <div className="space-y-4">
        {meetings.map((meeting, index) => (
          <div key={index} className="pb-4 last:pb-0 border-b last:border-b-0 border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-2">{meeting.title}</h4>
            <div className="flex items-center gap-3 text-xs text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{meeting.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{meeting.time}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span>{meeting.attendees}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );

  if (showAsSection) {
    return content;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      {content}
    </div>
  );
}
