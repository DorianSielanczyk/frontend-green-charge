import { useTranslation } from "react-i18next";
import { useDailySummaries } from "@/features/energy-mix";

export function EnergyMixPage() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useDailySummaries();

  return (
    <>
      <title>{`${t("pages.energyMix.title")} | GreenCharge`}</title>
      <h1>{t("pages.energyMix.title")}</h1>

      {isPending && <p>{t("common.loading")}</p>}
      {isError && <p role="alert">{t("common.loadError")}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </>
  );
}
