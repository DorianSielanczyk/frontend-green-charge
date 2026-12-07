import { useTranslation } from "react-i18next";

export function ChargingWindowPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.chargingWindow.title")} | GreenCharge`}</title>
      <h1>{t("nav.chargingWindow")}</h1>
    </>
  );
}
