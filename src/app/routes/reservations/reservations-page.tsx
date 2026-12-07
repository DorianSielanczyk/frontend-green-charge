import { useTranslation } from "react-i18next";
import { ReservationForm, ReservationList } from "@/features/reservations";
import styles from "./reservations-page.module.css";

export function ReservationsPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.reservations.title")} | GreenCharge`}</title>
      <h1>{t("pages.reservations.title")}</h1>
      <div className={styles.layout}>
        <ReservationForm />
        <ReservationList />
      </div>
    </>
  );
}
