import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { Pie, PieChart, ResponsiveContainer } from "recharts";
import { useCountUp } from "@/shared/hooks/use-count-up";
import { usePrefersReducedMotion } from "@/shared/hooks/use-prefers-reduced-motion";
import type { DailySummary } from "../../types";
import { toSortedFuelShares } from "../../utils/fuels";
import styles from "./energy-mix-day-card.module.css";

type EnergyMixDayCardProps = {
  summary: DailySummary;
  isCleanest: boolean;
  index: number;
};

const CARD_STAGGER_MS = 150;
const CHART_DELAY_MS = 200;
const CHART_DURATION_MS = 1000;
const MIN_FULL_DAY_INTERVALS = 46;

export function EnergyMixDayCard({
  summary,
  isCleanest,
  index,
}: EnergyMixDayCardProps) {
  const { t, i18n } = useTranslation();
  const shares = toSortedFuelShares(summary.averageGenerationByFuel);
  const reducedMotion = usePrefersReducedMotion();
  const animationDelay = index * CARD_STAGGER_MS + CHART_DELAY_MS;
  const isIncomplete = summary.intervalCount < MIN_FULL_DAY_INTERVALS;

  const animatedClean = useCountUp(summary.cleanEnergyPercentage, {
    duration: CHART_DURATION_MS,
    delay: animationDelay,
    enabled: !reducedMotion,
  });

  const formattedDate = new Intl.DateTimeFormat(i18n.language, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${summary.date}T00:00:00Z`));

  const percent = new Intl.NumberFormat(i18n.language, {
    maximumFractionDigits: 1,
  });

  const chartData = shares.map((share) => ({
    name: share.fuel,
    value: share.percentage,
    fill: `var(--fuel-${share.fuel})`,
  }));

  return (
    <article
      className={styles.card}
      data-cleanest={isCleanest}
      style={{ "--index": index } as CSSProperties}
    >
      <header className={styles.header}>
        <h2 className={styles.date}>{formattedDate}</h2>
        {isCleanest && (
          <p className={styles.badge}>{t("energyMix.cleanestDay")}</p>
        )}
      </header>

      {isIncomplete && (
        <p className={styles.incomplete}>
          {t("energyMix.incomplete", { count: summary.intervalCount })}
        </p>
      )}

      <div className={styles.chart} aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius="62%"
              outerRadius="100%"
              stroke="var(--color-surface)"
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
              isAnimationActive={!reducedMotion}
              animationBegin={animationDelay}
              animationDuration={CHART_DURATION_MS}
              animationEasing="ease-out"
            />
          </PieChart>
        </ResponsiveContainer>
        <div className={styles.center}>
          <span className={styles.centerValue}>
            {percent.format(animatedClean)}%
          </span>
          <span className={styles.centerLabel}>
            {t("energyMix.cleanShort")}
          </span>
        </div>
      </div>

      <p className={styles.summary}>
        {t("energyMix.cleanShare", {
          value: percent.format(summary.cleanEnergyPercentage),
        })}
      </p>

      <ul className={styles.legend}>
        {shares.map((share) => (
          <li key={share.fuel} className={styles.legendItem}>
            <span
              className={styles.swatch}
              style={{ backgroundColor: `var(--fuel-${share.fuel})` }}
              aria-hidden="true"
            />
            <span className={styles.fuelName}>
              {t(`fuels.${share.fuel}`, { defaultValue: share.fuel })}
              {share.isClean && (
                <span className={styles.cleanTag}>
                  {" "}
                  · {t("energyMix.clean")}
                </span>
              )}
            </span>
            <span className={styles.fuelValue}>
              {percent.format(share.percentage)}%
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
