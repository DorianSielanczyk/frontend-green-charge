import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button/button";
import { ChoiceGroup } from "@/shared/components/ui/choice-group/choice-group";
import { useNow } from "@/shared/hooks/use-now";
import { getApiErrorKey } from "@/shared/lib/get-api-error-key";
import { useCreateReservation } from "../../api/create-reservation";
import { useChargers } from "../../api/get-chargers";
import { useReservations } from "../../api/get-reservations";
import { useReservedSlots } from "../../api/get-reserved-slots";
import { HOUR_OPTIONS, MAX_ACTIVE_RESERVATIONS } from "../../constants";
import {
  getBookableDays,
  toSlot,
  toStartDate,
} from "../../utils/booking-slots";
import { countActiveReservations } from "../../utils/count-active-reservations";
import { formatTimeRange } from "../../utils/format-time-range";
import { getReservationErrorKey } from "../../utils/get-reservation-error-key";
import { hasOverlap } from "../../utils/has-overlap";
import { ChargerSchedule } from "../charger-schedule/charger-schedule";
import { ReservationLimit } from "../reservation-limit/reservation-limit";
import styles from "./reservation-form.module.css";

type ReservationFormProps = {
  onShowReservations?: () => void;
  focusOnMount?: boolean;
};

export function ReservationForm({
  onShowReservations,
  focusOnMount = false,
}: ReservationFormProps) {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const timeId = useId();
  const now = useNow();

  const chargers = useChargers();
  const reservations = useReservations();
  const create = useCreateReservation();

  const [chargerId, setChargerId] = useState<string>();
  const [dayKey, setDayKey] = useState<string>();
  const [time, setTime] = useState<string>();
  const [hours, setHours] = useState("1");

  const days = getBookableDays(now);

  const selectedChargerId = chargerId ?? String(chargers.data?.[0]?.id ?? "");
  const selectedDay = days.find((day) => day.key === dayKey) ?? days[0];
  const selectedTime =
    selectedDay && time && selectedDay.times.includes(time)
      ? time
      : selectedDay?.times[0];

  const selectedCharger = chargers.data?.find(
    (charger) => String(charger.id) === selectedChargerId,
  );
  const reservedSlots = useReservedSlots(selectedCharger?.id);

  const activeCount = countActiveReservations(reservations.data ?? [], now);
  const isLimitReached = activeCount >= MAX_ACTIVE_RESERVATIONS;

  const startsAt =
    selectedDay && selectedTime
      ? toStartDate(selectedDay.date, selectedTime)
      : undefined;
  const endsAt = startsAt
    ? new Date(startsAt.getTime() + Number(hours) * 60 * 60 * 1000)
    : undefined;
  const hasConflict =
    startsAt !== undefined &&
    endsAt !== undefined &&
    hasOverlap(startsAt, endsAt, reservedSlots.data ?? []);
  const summary =
    startsAt && endsAt
      ? formatTimeRange(
          startsAt.toISOString(),
          endsAt.toISOString(),
          i18n.language,
        )
      : undefined;

  useEffect(() => {
    if (focusOnMount) {
      headingRef.current?.focus();
    }
  }, [focusOnMount]);

  const relativeDay = new Intl.RelativeTimeFormat(i18n.language, {
    numeric: "auto",
  });
  const shortDate = new Intl.DateTimeFormat(i18n.language, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!startsAt || !selectedChargerId) {
      return;
    }

    create.mutate(
      {
        chargerId: Number(selectedChargerId),
        startsAt: startsAt.toISOString(),
        hours: Number(hours),
      },
      {
        onSuccess: (reservation) => {
          const next = toSlot(new Date(reservation.endsAt));
          setDayKey(next.dayKey);
          setTime(next.time);
        },
      },
    );
  }

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className={styles.title}
        >
          {t("reservations.form.title")}
        </h2>

        {onShowReservations && (
          <Button onClick={onShowReservations}>
            {t("reservations.showMine", { count: activeCount })}
          </Button>
        )}
      </div>

      {chargers.isPending && <p role="status">{t("common.loading")}</p>}
      {chargers.isError && (
        <p role="alert" className={styles.error}>
          {t(getApiErrorKey(chargers.error))}
        </p>
      )}

      {chargers.data && (
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.choices}>
            <ChoiceGroup
              legend={t("reservations.form.charger")}
              name="charger"
              size="wide"
              value={selectedChargerId}
              onChange={setChargerId}
              options={chargers.data.map((charger) => ({
                value: String(charger.id),
                label: (
                  <>
                    <span>{charger.name}</span>
                    <span className={styles.optionHint}>
                      {charger.location}
                    </span>
                  </>
                ),
              }))}
            />

            <ChoiceGroup
              legend={t("reservations.form.day")}
              name="day"
              size="medium"
              value={selectedDay?.key ?? ""}
              onChange={setDayKey}
              options={days.map((day) => ({
                value: day.key,
                label: (
                  <>
                    <span className={styles.relativeDay}>
                      {relativeDay.format(day.offset, "day")}
                    </span>
                    <span className={styles.optionHint}>
                      {shortDate.format(day.date)}
                    </span>
                  </>
                ),
              }))}
            />

            <div className={styles.field}>
              <label htmlFor={timeId} className={styles.fieldLabel}>
                {t("reservations.form.startTime")}
              </label>
              <select
                id={timeId}
                className={styles.select}
                value={selectedTime ?? ""}
                onChange={(event) => setTime(event.target.value)}
              >
                {selectedDay?.times.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <ChoiceGroup
              legend={t("reservations.form.duration")}
              name="hours"
              value={hours}
              onChange={setHours}
              options={HOUR_OPTIONS.map((option) => ({
                value: String(option),
                label: t("reservations.form.hoursOption", { count: option }),
              }))}
            />
          </div>

          <div className={styles.preview}>
            {selectedCharger && (
              <ChargerSchedule
                chargerName={selectedCharger.name}
                days={days}
                slots={reservedSlots.data ?? []}
                selection={
                  startsAt && endsAt
                    ? { start: startsAt, end: endsAt }
                    : undefined
                }
                hasConflict={hasConflict}
                now={now}
              />
            )}

            {reservedSlots.isError && (
              <p role="alert" className={styles.error}>
                {t(getApiErrorKey(reservedSlots.error))}
              </p>
            )}

            {hasConflict && (
              <p role="status" className={styles.error}>
                {t("reservations.schedule.conflict")}
              </p>
            )}

            {summary && (
              <p className={styles.summary}>
                {t("reservations.form.summary")}{" "}
                <strong key={summary} className={styles.summaryValue}>
                  {summary}
                </strong>
              </p>
            )}

            <ReservationLimit activeCount={activeCount} />

            {create.isError && (
              <p role="alert" className={styles.error}>
                {t(getReservationErrorKey(create.error))}
              </p>
            )}

            {create.isSuccess && (
              <p role="status" className={styles.success}>
                {t("reservations.form.success", {
                  charger: create.data.chargerName,
                  time: formatTimeRange(
                    create.data.startsAt,
                    create.data.endsAt,
                    i18n.language,
                  ),
                })}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="large"
              disabled={
                create.isPending || isLimitReached || hasConflict || !startsAt
              }
            >
              {create.isPending
                ? t("reservations.form.submitting")
                : t("reservations.form.submit")}
            </Button>
          </div>
        </form>
      )}
    </section>
  );
}
