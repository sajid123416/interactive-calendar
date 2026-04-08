"use client";

import { useMemo, useState } from "react";
import EventModal from "./EventModal";
import type { CalendarEvent } from "./types";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDateKey(date: Date) {
  return date.toISOString().split("T")[0];
}

export default function Calendar() {
  const [displayMonth, setDisplayMonth] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const { monthTitle, slots } = useMemo(() => {
    const year = displayMonth.getFullYear();
    const month = displayMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const leadingSlots = firstDay.getDay();
    const createdSlots: Array<Date | null> = [];

    for (let i = 0; i < leadingSlots; i += 1) {
      createdSlots.push(null);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      createdSlots.push(new Date(year, month, day));
    }

    return {
      monthTitle: firstDay.toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      }),
      slots: createdSlots,
    };
  }, [displayMonth]);

  const nextMonth = () => {
    setDisplayMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1),
    );
  };

  const prevMonth = () => {
    setDisplayMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1),
    );
  };

  const handleSaveEvent = (title: string) => {
    if (!selectedDate) return;
    setEvents((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, date: selectedDate },
    ]);
    setSelectedDate(null);
  };

  return (
    <section className="calendar-container">
      <header className="calendar-header">
        <button className="btn btn-secondary" onClick={prevMonth}>
          Prev
        </button>
        <h2>{monthTitle}</h2>
        <button className="btn btn-secondary" onClick={nextMonth}>
          Next
        </button>
      </header>

      <div className="calendar-grid weekday-row">
        {WEEK_DAYS.map((day) => (
          <div key={day} className="weekday-cell">
            {day}
          </div>
        ))}
      </div>

      <div className="calendar-grid">
        {slots.map((slot, idx) => {
          if (!slot) {
            return <div key={`empty-${idx}`} className="calendar-day is-empty" />;
          }

          const key = getDateKey(slot);
          const dayEvents = events.filter((event) => event.date === key);

          return (
            <div
              key={key}
              className="calendar-day"
              onClick={() => setSelectedDate(key)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  setSelectedDate(key);
                }
              }}
            >
              <strong>{slot.getDate()}</strong>
              {dayEvents.slice(0, 2).map((event) => (
                <div key={event.id} className="event-box">
                  {event.title}
                </div>
              ))}
              {dayEvents.length > 2 && (
                <div className="event-box event-more">+{dayEvents.length - 2} more</div>
              )}
            </div>
          );
        })}
      </div>

      <EventModal
        isOpen={selectedDate !== null}
        selectedDate={selectedDate ?? ""}
        onClose={() => setSelectedDate(null)}
        onSave={handleSaveEvent}
      />
    </section>
  );
}
