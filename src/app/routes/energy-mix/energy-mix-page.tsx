import { useTranslation } from "react-i18next";

export function EnergyMixPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("pages.energyMix.title")} | GreenCharge`}</title>
      <h1>{t("pages.energyMix.title")}</h1>
    </>
  );
}
