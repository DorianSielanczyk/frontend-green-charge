import { useId } from "react";
import { useTranslation } from "react-i18next";
import {
  DayTimeline,
  type TimelineSegment,
} from "@/shared/components/ui/day-timeline/day-timeline";
import type { ReservedSlot } from "../../types";
import type { BookableDay } from "../../utils/booking-slots";
import { formatClockRange } from "../../utils/format-time-range";
import styles from "./charger-schedule.module.css";

type ChargerScheduleProps = {
  chargerName: string;
  days: BookableDay[];
  slots: ReservedSlot[];
  selection?: { start: Date; end: Date };
  hasConflict: boolean;
  now: Date;
};

export function ChargerSchedule({
  chargerName,
  days,
  slots,
  selection,
  hasConflict,
  now,
}: ChargerScheduleProps) {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const dayFormat = new Intl.DateTimeFormat(i18n.language, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  const segments: TimelineSegment[] = slots.map((slot) => {
    const start = new Date(slot.startsAt);
    const end = new Date(slot.endsAt);
    const time = formatClockRange(start, end, i18n.language);

    return {
      id: `${slot.startsAt}-${slot.endsAt}`,
      start,
      end,
      variant: slot.isMine ? "mine" : "busy",
      label: t(
        slot.isMine
          ? "reservations.schedule.mine"
          : "reservations.schedule.busy",
        { time },
      ),
    };
  });

  if (selection) {
    const time = formatClockRange(
      selection.start,
      selection.end,
      i18n.language,
    );

    segments.push({
      id: "selection",
      start: selection.start,
      end: selection.end,
      variant: hasConflict ? "conflict" : "selected",
      label: t(
        hasConflict
          ? "reservations.schedule.conflictSegment"
          : "reservations.schedule.selected",
        { time },
      ),
    });
  }

  return (
    <section className={styles.schedule} aria-labelledby={headingId}>
      <h3 id={headingId} className={styles.title}>
        {t("reservations.schedule.title", { charger: chargerName })}
      </h3>

      <ul className={styles.legend}>
        <li className={styles.legendItem}>
          <span
            className={styles.swatch}
            data-variant="busy"
            aria-hidden="true"
          />
          {t("reservations.schedule.legendBusy")}
        </li>
        <li className={styles.legendItem}>
          <span
            className={styles.swatch}
            data-variant="mine"
            aria-hidden="true"
          />
          {t("reservations.schedule.legendMine")}
        </li>
        <li className={styles.legendItem}>
          <span
            className={styles.swatch}
            data-variant="selected"
            aria-hidden="true"
          />
          {t("reservations.schedule.legendSelected")}
        </li>
      </ul>

      <div className={styles.days}>
        {days.map((day, index) => (
          <DayTimeline
            key={day.key}
            label={
              <span className={styles.dayLabel}>
                {dayFormat.format(day.date)}
              </span>
            }
            day={day.date}
            segments={segments}
            emptyLabel={t("reservations.schedule.free")}
            now={now}
            showAxis={index === 0}
          />
        ))}
      </div>
    </section>
  );
}
