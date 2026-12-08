import { useTranslation } from "react-i18next";
import { ReservationsPanel } from "@/features/reservations";

export function ReservationsPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.reservations.title")} | GreenCharge`}</title>
      <h1>{t("pages.reservations.title")}</h1>
      <ReservationsPanel />
    </>
  );
}
