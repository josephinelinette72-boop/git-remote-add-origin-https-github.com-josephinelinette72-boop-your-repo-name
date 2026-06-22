import { useCallback, useEffect, useRef, useState } from 'react';
import {
  addDaysToKey,
  generateContinuousDays,
  type MatchDay,
} from '../utils/dates';
import { MiniCalendar } from './MiniCalendar';

const BATCH_SIZE = 42;
const INITIAL_PAST = 30;
const INITIAL_FUTURE = 60;
const SCROLL_THRESHOLD = 80;

interface DayColumnProps {
  matchCounts: Map<string, number>;
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  anchorDate: string;
}

export function DayColumn({
  matchCounts,
  selectedDate,
  onSelectDate,
  anchorDate,
}: DayColumnProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const loadingRef = useRef(false);
  const [startKey, setStartKey] = useState(() => addDaysToKey(anchorDate, -INITIAL_PAST));
  const [days, setDays] = useState<MatchDay[]>(() =>
    generateContinuousDays(
      addDaysToKey(anchorDate, -INITIAL_PAST),
      INITIAL_PAST + INITIAL_FUTURE,
      matchCounts,
    ),
  );

  const prependDays = useCallback(() => {
    if (loadingRef.current || !listRef.current) return;
    loadingRef.current = true;

    const list = listRef.current;
    const prevWidth = list.scrollWidth;
    const newStart = addDaysToKey(startKey, -BATCH_SIZE);
    const newDays = generateContinuousDays(newStart, BATCH_SIZE, matchCounts);

    setStartKey(newStart);
    setDays((prev) => [...newDays, ...prev]);

    requestAnimationFrame(() => {
      list.scrollLeft += list.scrollWidth - prevWidth;
      loadingRef.current = false;
    });
  }, [matchCounts, startKey]);

  const appendDays = useCallback(() => {
    if (loadingRef.current) return;
    loadingRef.current = true;

    const lastKey = days[days.length - 1]?.date;
    if (!lastKey) {
      loadingRef.current = false;
      return;
    }

    const newDays = generateContinuousDays(addDaysToKey(lastKey, 1), BATCH_SIZE, matchCounts);
    setDays((prev) => [...prev, ...newDays]);
    loadingRef.current = false;
  }, [days, matchCounts]);

  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;

    if (list.scrollLeft < SCROLL_THRESHOLD) {
      prependDays();
    }

    if (list.scrollWidth - list.scrollLeft - list.clientWidth < SCROLL_THRESHOLD) {
      appendDays();
    }
  };

  const ensureDateVisible = useCallback(
    (dateKey: string) => {
      const exists = days.some((day) => day.date === dateKey);
      if (exists) return;

      const newStart = addDaysToKey(dateKey, -INITIAL_PAST);
      setStartKey(newStart);
      setDays(generateContinuousDays(newStart, INITIAL_PAST + INITIAL_FUTURE, matchCounts));
    },
    [days, matchCounts],
  );

  useEffect(() => {
    if (!selectedDate) return;
    ensureDateVisible(selectedDate);
  }, [selectedDate, ensureDateVisible]);

  useEffect(() => {
    if (!selectedDate) return;
    const el = itemRefs.current.get(selectedDate);
    if (el) {
      el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedDate, days]);

  return (
    <div className="day-row">
      <div className="day-row__header">
        <h3 className="day-row__title">Match Days</h3>
        <MiniCalendar
          selectedDate={selectedDate}
          onSelectDate={onSelectDate}
          matchCounts={matchCounts}
        />
      </div>

      <div
        ref={listRef}
        className="day-row__list"
        role="listbox"
        aria-label="Select a match day"
        onScroll={handleScroll}
      >
        {days.map((day) => (
          <button
            key={day.date}
            ref={(el) => {
              if (el) itemRefs.current.set(day.date, el);
              else itemRefs.current.delete(day.date);
            }}
            type="button"
            role="option"
            aria-selected={selectedDate === day.date}
            className={`day-row__item ${selectedDate === day.date ? 'active' : ''} ${day.matchCount > 0 ? 'has-matches' : ''}`}
            onClick={() => onSelectDate(day.date)}
          >
            <span className="day-row__weekday">{day.weekday.slice(0, 3)}</span>
            <span className="day-row__date">{day.shortDate}</span>
            {day.matchCount > 0 && (
              <span className="day-row__count">{day.matchCount}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
