import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Event = {
  id: string;
  name: string;
  date: string;
};

type EventStore = {
  events: Event[];
  addEvent: (name: string, date: string) => void;
  removeEvent: (id: string) => void;
  editEvent: (id: string, name: string, date: string) => void;
  clearEvents: () => void;
};

export const useEventStore = create<EventStore>()(
  persist(
    (set) => ({
      events: [],

      addEvent: (name, date) =>
        set((state) => ({
          events: [...state.events, { id: crypto.randomUUID(), name, date }],
        })),

      removeEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),

      editEvent: (id, name, date) =>
        set((state) => ({
          events: state.events.map((event) =>
            event.id === id ? { ...event, name, date } : event
          ),
        })),

      clearEvents: () => set({ events: [] }),
    }),
    {
      name: "event-store", // localStorage key
    }
  )
);
