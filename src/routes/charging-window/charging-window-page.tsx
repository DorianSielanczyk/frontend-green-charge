import { useTranslation } from "react-i18next";

export function ChargingWindowPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("nav.chargingWindow")} | GreenCharge`}</title>
      <h1>{t("nav.chargingWindow")}</h1>
    </>
  );
}
