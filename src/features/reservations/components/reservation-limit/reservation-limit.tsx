import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { MAX_ACTIVE_RESERVATIONS } from "../../constants";
import styles from "./reservation-limit.module.css";

type ReservationLimitProps = {
  activeCount: number;
};

export function ReservationLimit({ activeCount }: ReservationLimitProps) {
  const { t } = useTranslation();
  const isLimitReached = activeCount >= MAX_ACTIVE_RESERVATIONS;
  const slots = Array.from(
    { length: MAX_ACTIVE_RESERVATIONS },
    (_, index) => index < activeCount,
  );

  return (
    <div className={styles.limit} data-full={isLimitReached}>
      <div className={styles.slots} aria-hidden="true">
        {slots.map((isUsed, index) => (
          <span
            key={index}
            className={styles.slot}
            data-used={isUsed}
            style={{ "--index": index } as CSSProperties}
          />
        ))}
      </div>

      <p className={styles.text} aria-live="polite">
        {isLimitReached
          ? t("reservations.limitReached", { max: MAX_ACTIVE_RESERVATIONS })
          : t("reservations.limitInfo", {
              max: MAX_ACTIVE_RESERVATIONS,
              count: activeCount,
            })}
      </p>
    </div>
  );
}
