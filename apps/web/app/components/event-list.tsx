'use client';

import { useEventStore, Event } from '@/stores/event-store';
import { useState } from 'react';

const STATUS_MAP = {
  past: { label: 'Completed', style: 'bg-gray-100 text-gray-600', icon: '✔️' },
  today: { label: 'Today', style: 'bg-red-50 text-red-700', icon: '🔥' },
  soon: { label: 'Coming Soon', style: 'bg-orange-50 text-orange-700', icon: '⏰' },
  upcoming: { label: 'Upcoming', style: 'bg-blue-50 text-blue-700', icon: '📅' },
} as const;

export function EventList() {
  const events = useEventStore((state) => state.events);
  const removeEvent = useEventStore((state) => state.removeEvent);
  const [searchTerm, setSearchTerm] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredEvents: Event[] = events.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    await new Promise((resolve) => setTimeout(resolve, 200));
    removeEvent(id);
    setDeletingId(null);
  };

  const getEventStatus = (dateStr: string) => {
    const diffDays = Math.ceil((new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    if (diffDays < 0) return 'past';
    if (diffDays === 0) return 'today';
    if (diffDays <= 3) return 'soon';
    return 'upcoming';
  };

  const EmptyState = ({ title, description }: { title: string; description: string }) => (
    <div className="text-center py-12 text-gray-500">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p>{description}</p>
    </div>
  );

  if (events.length === 0) return <EmptyState title="No events yet" description="Create your first event." />;

  return (
    <div className="space-y-3">
      <input
        type="text"
        placeholder="Search events..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500"
      />
      {filteredEvents.map((event) => {
        const status = getEventStatus(event.date);
        const { label, style, icon } = STATUS_MAP[status as keyof typeof STATUS_MAP];
        const isDeleting = deletingId === event.id;

        return (
          <div key={event.id} className={`p-4 border rounded-xl ${style} flex justify-between items-center ${isDeleting ? 'opacity-50' : ''}`}>
            <div>
              <p className="font-semibold">{event.name}</p>
              <p className="text-sm">{new Date(event.date).toLocaleDateString()} - {label}</p>
            </div>
            <button onClick={() => handleDelete(event.id)} disabled={isDeleting} className="text-red-500">
              Delete
            </button>
          </div>
        );
      })}
      {filteredEvents.length === 0 && searchTerm && <EmptyState title="No matches" description={`No events for "${searchTerm}"`} />}
    </div>
  );
}
