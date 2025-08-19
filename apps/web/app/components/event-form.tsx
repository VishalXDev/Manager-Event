'use client';

import { useEventStore } from '@/stores/event-store';
import { useState } from 'react';

export function EventForm() {
  const [name, setName] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const addEvent = useEventStore((state) => state.addEvent);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !date) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 300)); // optional delay
    addEvent(name, date);
    setName('');
    setDate('');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
            Event Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter event name"
            required
            disabled={isSubmitting}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Event Date */}
        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-semibold text-gray-700">
            Event Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            disabled={isSubmitting}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="flex justify-center pt-2">
        <button
          type="submit"
          disabled={!name || !date || isSubmitting}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 disabled:opacity-50 transition-all"
        >
          {isSubmitting ? 'Adding...' : 'Add Event'}
        </button>
      </div>
    </form>
  );
}
