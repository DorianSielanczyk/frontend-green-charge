import { useTranslation } from "react-i18next";
import { useDailySummaries } from "../../api/get-daily-summaries";
import { findCleanestDate } from "../../utils/find-cleanest-day";
import { EnergyMixDayCard } from "../energy-mix-day-card/energy-mix-day-card";
import styles from "./energy-mix-overview.module.css";

export function EnergyMixOverview() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useDailySummaries();

  if (isPending) {
    return <p role="status">{t("common.loading")}</p>;
  }

  if (isError) {
    return <p role="alert">{t("common.loadError")}</p>;
  }

  if (data.length === 0) {
    return <p>{t("energyMix.noData")}</p>;
  }

  const cleanestDate = findCleanestDate(data);

  return (
    <ul className={styles.grid}>
      {data.map((summary, index) => (
        <li key={summary.date}>
          <EnergyMixDayCard
            summary={summary}
            isCleanest={summary.date === cleanestDate}
            index={index}
          />
        </li>
      ))}
    </ul>
  );
}
