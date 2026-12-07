import { useTranslation } from "react-i18next";

export function ReservationsPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.reservations.title")} | GreenCharge`}</title>
      <h1>{t("nav.reservations")}</h1>
    </>
  );
}
