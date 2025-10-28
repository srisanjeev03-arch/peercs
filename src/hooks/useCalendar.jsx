import { useState, useEffect } from 'react';

export const useCalendar = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const savedEvents = localStorage.getItem('calendarEvents');
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    }
  }, []);

  const saveEvents = (newEvents) => {
    localStorage.setItem('calendarEvents', JSON.stringify(newEvents));
    setEvents(newEvents);
  };

  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now().toString()
    };
    const newEvents = [...events, newEvent];
    saveEvents(newEvents);
  };

  const updateEvent = (eventId, eventData) => {
    const newEvents = events.map(event => 
      event.id === eventId ? { ...event, ...eventData } : event
    );
    saveEvents(newEvents);
  };

  const deleteEvent = (eventId) => {
    const newEvents = events.filter(event => event.id !== eventId);
    saveEvents(newEvents);
  };

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent
  };
};