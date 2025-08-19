'use client';

import { EventForm } from '@/app/components/event-form';
import { EventList } from '@/app/components/event-list';
import { useEventStore } from '@/stores/event-store';

export default function EventsPage() {
  const events = useEventStore((state) => state.events);
  const eventCount = events.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-white shadow-sm border-b border-gray-100">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-indigo-600/5 to-purple-600/5"></div>
        <div className="relative container mx-auto px-4 py-8 max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">Event Manager</h1>
          <p className="text-gray-600 text-lg">Organize and manage your events with ease</p>
          {eventCount > 0 && (
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mt-3 animate-fade-in">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              {eventCount} {eventCount === 1 ? 'event' : 'events'} scheduled
            </div>
          )}
        </div>
      </div>

      {/* Main content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl space-y-8">
        {/* Event Form */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.01]">
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Create New Event
            </h2>
          </div>
          <div className="p-6">
            <EventForm />
          </div>
        </div>

        {/* Events List */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200/50 overflow-hidden transition-all duration-300 hover:shadow-xl">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4 flex items-center">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 8h6m-6-4h6m2-8H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2z" />
              </svg>
              Your Events
            </h2>
            {eventCount > 0 && (
              <span className="ml-auto bg-white/20 px-2 py-1 rounded-full text-sm">{eventCount}</span>
            )}
          </div>
          <div className="p-6">
            {eventCount === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m-6 8h6m-6-4h6m2-8H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No events yet</h3>
                <p className="text-gray-500 mb-4">Create your first event to get started organizing your schedule.</p>
              </div>
            ) : (
              <EventList />
            )}
          </div>
        </div>
      </main>

      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-1/2 -left-8 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-float-delayed"></div>
        <div className="absolute bottom-20 right-1/4 w-20 h-20 bg-indigo-200 rounded-full opacity-20 animate-float-slow"></div>
      </div>
    </div>
  );
}
