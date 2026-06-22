import { useEffect, useRef, useState } from 'react';
import {
  CALENDAR_YEARS,
  getDaysInMonth,
  MONTH_NAMES,
  parseDateKey,
  toDateKey,
} from '../utils/dates';

type CalendarStep = 'year' | 'month' | 'day';

interface MiniCalendarProps {
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  matchCounts: Map<string, number>;
}

export function MiniCalendar({ selectedDate, onSelectDate, matchCounts }: MiniCalendarProps) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<CalendarStep>('year');
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(6);
  const containerRef = useRef<HTMLDivElement>(null);

  const resetToYear = () => {
    if (selectedDate) {
      const parsed = parseDateKey(selectedDate);
      setYear(parsed.getFullYear());
      setMonth(parsed.getMonth() + 1);
    }
    setStep('year');
  };

  const handleOpen = () => {
    if (!open) resetToYear();
    setOpen((prev) => !prev);
  };

  const handleYearSelect = (value: number) => {
    setYear(value);
    setStep('month');
  };

  const handleMonthSelect = (value: number) => {
    setMonth(value);
    setStep('day');
  };

  const handleDaySelect = (day: number) => {
    const dateKey = toDateKey(year, month, day);
    onSelectDate(dateKey);
    setOpen(false);
    setStep('year');
  };

  const handleBack = () => {
    if (step === 'day') setStep('month');
    else if (step === 'month') setStep('year');
  };

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
        setStep('year');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const daysInMonth = getDaysInMonth(year, month);
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const stepTitle =
    step === 'year' ? 'Select Year' : step === 'month' ? 'Select Month' : 'Select Day';

  return (
    <div ref={containerRef} className={`mini-calendar ${open ? 'mini-calendar--open' : ''}`}>
      <button
        type="button"
        className="mini-calendar__trigger"
        onClick={handleOpen}
        aria-expanded={open}
        aria-label={open ? 'Close calendar' : 'Open calendar'}
        title="Open calendar"
      >
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            fill="currentColor"
            d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"
          />
        </svg>
      </button>

      {open && (
        <div className="mini-calendar__popover">
          <div className="mini-calendar__popover-header">
            {step !== 'year' && (
              <button type="button" className="mini-calendar__back" onClick={handleBack}>
                ← Back
              </button>
            )}
            <span className="mini-calendar__step-title">{stepTitle}</span>
          </div>

          <div className="mini-calendar__breadcrumb">
            <span className={step === 'year' ? 'active' : ''}>{year}</span>
            {step !== 'year' && (
              <>
                <span className="mini-calendar__sep">›</span>
                <span className={step === 'month' ? 'active' : ''}>{MONTH_NAMES[month - 1]}</span>
              </>
            )}
            {step === 'day' && (
              <>
                <span className="mini-calendar__sep">›</span>
                <span className="active">Day</span>
              </>
            )}
          </div>

          {step === 'year' && (
            <div className="mini-calendar__scroll-list" role="listbox" aria-label="Select year">
              {CALENDAR_YEARS.map((value) => (
                <button
                  key={value}
                  type="button"
                  role="option"
                  aria-selected={year === value}
                  className={`mini-calendar__option ${year === value ? 'active' : ''}`}
                  onClick={() => handleYearSelect(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          )}

          {step === 'month' && (
            <div className="mini-calendar__scroll-list" role="listbox" aria-label="Select month">
              {MONTH_NAMES.map((name, index) => {
                const monthValue = index + 1;
                return (
                  <button
                    key={name}
                    type="button"
                    role="option"
                    aria-selected={month === monthValue}
                    className={`mini-calendar__option ${month === monthValue ? 'active' : ''}`}
                    onClick={() => handleMonthSelect(monthValue)}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          )}

          {step === 'day' && (
            <div className="mini-calendar__scroll-list" role="listbox" aria-label="Select day">
              {monthDays.map((day) => {
                const dateKey = toDateKey(year, month, day);
                const weekday = parseDateKey(dateKey).toLocaleDateString('en-US', {
                  weekday: 'long',
                });
                const hasMatches = (matchCounts.get(dateKey) ?? 0) > 0;

                return (
                  <button
                    key={day}
                    type="button"
                    role="option"
                    aria-selected={selectedDate === dateKey}
                    className={`mini-calendar__day-option ${selectedDate === dateKey ? 'active' : ''} ${hasMatches ? 'has-matches' : ''}`}
                    onClick={() => handleDaySelect(day)}
                  >
                    <span className="mini-calendar__day-weekday">{weekday}</span>
                    <span className="mini-calendar__day-num">
                      {day} {MONTH_NAMES[month - 1].slice(0, 3)} {year}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
