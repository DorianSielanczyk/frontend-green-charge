import { useId, type CSSProperties, type ReactNode } from "react";
import styles from "./day-timeline.module.css";

export type TimelineSegment = {
  id: string;
  start: Date;
  end: Date;
  variant: "busy" | "mine" | "selected" | "conflict";
  label: string;
};

type DayTimelineProps = {
  label: ReactNode;
  day: Date;
  segments: TimelineSegment[];
  emptyLabel: string;
  now?: Date;
  showAxis?: boolean;
};

const AXIS_HOURS = [0, 6, 12, 18, 24];

export function DayTimeline({
  label,
  day,
  segments,
  emptyLabel,
  now,
  showAxis = false,
}: DayTimelineProps) {
  const labelId = useId();
  const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate());
  const dayEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
  const dayLength = dayEnd.getTime() - dayStart.getTime();

  function toPercent(date: Date): number {
    const clamped = Math.min(
      Math.max(date.getTime(), dayStart.getTime()),
      dayEnd.getTime(),
    );
    return ((clamped - dayStart.getTime()) / dayLength) * 100;
  }

  const visibleSegments = segments.filter(
    (segment) => segment.start < dayEnd && segment.end > dayStart,
  );
  const isToday = now !== undefined && now >= dayStart && now < dayEnd;

  return (
    <div className={styles.row}>
      <div id={labelId} className={styles.label}>
        {label}
      </div>

      <div className={styles.trackArea}>
        {showAxis && (
          <div className={styles.axis} aria-hidden="true">
            {AXIS_HOURS.map((hour) => (
              <span
                key={hour}
                className={styles.axisLabel}
                style={{ "--position": hour / 24 } as CSSProperties}
              >
                {`${hour}:00`}
              </span>
            ))}
          </div>
        )}

        <div className={styles.track}>
          {isToday && (
            <div
              className={styles.past}
              style={{ "--size": toPercent(now) } as CSSProperties}
              aria-hidden="true"
            />
          )}

          <ul className={styles.segments} aria-labelledby={labelId}>
            {visibleSegments.length === 0 && (
              <li className={styles.visuallyHidden}>{emptyLabel}</li>
            )}

            {visibleSegments.map((segment, index) => {
              const start = toPercent(segment.start);
              const size = toPercent(segment.end) - start;

              return (
                <li
                  key={segment.id}
                  className={styles.segment}
                  data-variant={segment.variant}
                  style={
                    {
                      "--start": start,
                      "--size": size,
                      "--index": index,
                    } as CSSProperties
                  }
                >
                  <span className={styles.visuallyHidden}>{segment.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
