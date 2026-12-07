import { useTranslation } from "react-i18next";
import { ChargingWindowFinder } from "@/features/charging-window";

export function ChargingWindowPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.chargingWindow.title")} | GreenCharge`}</title>
      <h1>{t("pages.chargingWindow.title")}</h1>
      <ChargingWindowFinder />
    </>
  );
}
