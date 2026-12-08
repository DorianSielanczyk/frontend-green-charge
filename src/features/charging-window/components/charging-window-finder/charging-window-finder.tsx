import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ApiError } from "@/shared/lib/api-client";
import { getApiErrorKey } from "@/shared/lib/get-api-error-key";
import { useBestChargingWindow } from "../../api/get-best-charging-window";
import { ChargingWindowForm } from "../charging-window-form/charging-window-form";
import { ChargingWindowResult } from "../charging-window-result/charging-window-result";
import styles from "./charging-window-finder.module.css";

const DEFAULT_HOURS = 1;

function getErrorKey(error: Error): string {
  if (error instanceof ApiError && error.code === "NO_CHARGING_WINDOW") {
    return "chargingWindow.noWindow";
  }
  return getApiErrorKey(error);
}

export function ChargingWindowFinder() {
  const { t } = useTranslation();
  const [hours, setHours] = useState<number | null>(null);
  const { data, error, isFetching, refetch } = useBestChargingWindow(hours);

  function handleSubmit(nextHours: number) {
    if (nextHours === hours) {
      void refetch();
      return;
    }
    setHours(nextHours);
  }

  return (
    <div className={styles.finder}>
      <ChargingWindowForm
        defaultHours={DEFAULT_HOURS}
        isSubmitting={isFetching}
        onSubmit={handleSubmit}
      />

      <div className={styles.status} aria-live="polite">
        {isFetching && <p>{t("chargingWindow.searching")}</p>}
        {!isFetching && error && (
          <p className={styles.error}>{t(getErrorKey(error))}</p>
        )}
        {!isFetching && !error && data && (
          <ChargingWindowResult key={`${data.from}-${data.to}`} result={data} />
        )}
      </div>
    </div>
  );
}
