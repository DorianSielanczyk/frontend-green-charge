import { useId } from "react";
import { useTranslation } from "react-i18next";
import { getApiErrorKey } from "@/shared/lib/get-api-error-key";
import { useCancelReservation } from "../../api/cancel-reservation";
import { useReservations } from "../../api/get-reservations";
import { countActiveReservations } from "../../utils/count-active-reservations";
import { ReservationItem } from "../reservation-item/reservation-item";
import { ReservationLimit } from "../reservation-limit/reservation-limit";
import styles from "./reservation-list.module.css";

export function ReservationList() {
  const { t } = useTranslation();
  const headingId = useId();
  const { data, isPending, isError, error } = useReservations();
  const cancel = useCancelReservation();

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.title}>
        {t("reservations.myReservations")}
      </h2>

      {data && <ReservationLimit activeCount={countActiveReservations(data)} />}

      {cancel.isError && (
        <p role="alert" className={styles.error}>
          {t(getApiErrorKey(cancel.error))}
        </p>
      )}

      {isPending && <p role="status">{t("common.loading")}</p>}
      {isError && (
        <p role="alert" className={styles.error}>
          {t(getApiErrorKey(error))}
        </p>
      )}
      {data?.length === 0 && (
        <p className={styles.empty}>{t("reservations.empty")}</p>
      )}

      {data && data.length > 0 && (
        <ul className={styles.list}>
          {data.map((reservation, index) => (
            <li key={reservation.id}>
              <ReservationItem
                reservation={reservation}
                index={index}
                isCancelling={
                  cancel.isPending && cancel.variables === reservation.id
                }
                onCancel={(id) => cancel.mutate(id)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
