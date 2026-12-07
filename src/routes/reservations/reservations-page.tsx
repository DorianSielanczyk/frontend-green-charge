import { useTranslation } from "react-i18next";

export function ReservationsPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("nav.reservations")} | GreenCharge`}</title>
      <h1>{t("nav.reservations")}</h1>
    </>
  );
}
