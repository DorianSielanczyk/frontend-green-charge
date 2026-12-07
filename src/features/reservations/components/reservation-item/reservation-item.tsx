import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button/button";
import type { Reservation } from "../../types";
import { formatTimeRange } from "../../utils/format-time-range";
import styles from "./reservation-item.module.css";

type ReservationItemProps = {
  reservation: Reservation;
  index: number;
  isCancelling: boolean;
  onCancel: (id: number) => void;
};

export function ReservationItem({
  reservation,
  index,
  isCancelling,
  onCancel,
}: ReservationItemProps) {
  const { t, i18n } = useTranslation();
  const timeRange = formatTimeRange(
    reservation.startsAt,
    reservation.endsAt,
    i18n.language,
  );

  return (
    <article
      className={styles.item}
      style={{ "--index": index } as CSSProperties}
    >
      <div className={styles.info}>
        <h3 className={styles.charger}>{reservation.chargerName}</h3>
        <p className={styles.location}>{reservation.chargerLocation}</p>
        <p className={styles.time}>{timeRange}</p>
      </div>

      <Button
        onClick={() => onCancel(reservation.id)}
        disabled={isCancelling}
        aria-label={t("reservations.cancelLabel", {
          charger: reservation.chargerName,
          time: timeRange,
        })}
      >
        {isCancelling ? t("reservations.cancelling") : t("reservations.cancel")}
      </Button>
    </article>
  );
}
