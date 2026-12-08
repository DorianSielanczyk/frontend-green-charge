import { useId, type CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { useCountUp } from "@/shared/hooks/use-count-up";
import { usePrefersReducedMotion } from "@/shared/hooks/use-prefers-reduced-motion";
import type { ChargingWindow } from "../../types";
import styles from "./charging-window-result.module.css";

const COUNT_UP_DELAY_MS = 400;
const COUNT_UP_DURATION_MS = 1000;

type ChargingWindowResultProps = {
  result: ChargingWindow;
};

export function ChargingWindowResult({ result }: ChargingWindowResultProps) {
  const { t, i18n } = useTranslation();
  const headingId = useId();
  const reducedMotion = usePrefersReducedMotion();

  const animatedClean = useCountUp(result.cleanEnergyPercentage, {
    duration: COUNT_UP_DURATION_MS,
    delay: COUNT_UP_DELAY_MS,
    enabled: !reducedMotion,
  });

  const dateTime = new Intl.DateTimeFormat(i18n.language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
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
        <div className={styles.item} style={{ "--index": 0 } as CSSProperties}>
          <dt>{t("chargingWindow.start")}</dt>
          <dd>
            <time dateTime={result.from}>
              {dateTime.format(new Date(result.from))}
            </time>
          </dd>
        </div>
        <div className={styles.item} style={{ "--index": 1 } as CSSProperties}>
          <dt>{t("chargingWindow.end")}</dt>
          <dd>
            <time dateTime={result.to}>
              {dateTime.format(new Date(result.to))}
            </time>
          </dd>
        </div>
        <div className={styles.item} style={{ "--index": 2 } as CSSProperties}>
          <dt>{t("chargingWindow.cleanShare")}</dt>
          <dd className={styles.highlight}>
            <span aria-hidden="true">{percent.format(animatedClean)}%</span>
            <span className={styles.visuallyHidden}>
              {percent.format(result.cleanEnergyPercentage)}%
            </span>
          </dd>
          <div className={styles.bar} aria-hidden="true">
            <div
              className={styles.barFill}
              style={{ width: `${animatedClean}%` }}
            />
          </div>
        </div>
      </dl>
    </section>
  );
}
