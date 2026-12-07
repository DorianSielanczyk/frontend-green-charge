import { useId } from "react";
import { useTranslation } from "react-i18next";
import type { ChargingWindow } from "../../types";
import styles from "./charging-window-result.module.css";

type ChargingWindowResultProps = {
  result: ChargingWindow;
};

export function ChargingWindowResult({ result }: ChargingWindowResultProps) {
  const { t, i18n } = useTranslation();
  const headingId = useId();

  const dateTime = new Intl.DateTimeFormat(i18n.language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });
  const percent = new Intl.NumberFormat(i18n.language, {
    maximumFractionDigits: 1,
  });

  return (
    <section className={styles.result} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.title}>
        {t("chargingWindow.resultTitle")}
      </h2>

      <dl className={styles.details}>
        <div className={styles.item}>
          <dt>{t("chargingWindow.start")}</dt>
          <dd>
            <time dateTime={result.from}>
              {dateTime.format(new Date(result.from))}
            </time>
          </dd>
        </div>
        <div className={styles.item}>
          <dt>{t("chargingWindow.end")}</dt>
          <dd>
            <time dateTime={result.to}>
              {dateTime.format(new Date(result.to))}
            </time>
          </dd>
        </div>
        <div className={styles.item}>
          <dt>{t("chargingWindow.cleanShare")}</dt>
          <dd className={styles.highlight}>
            {percent.format(result.cleanEnergyPercentage)}%
          </dd>
        </div>
      </dl>
    </section>
  );
}
