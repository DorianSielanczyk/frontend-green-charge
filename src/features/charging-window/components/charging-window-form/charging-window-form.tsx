import { useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/shared/components/ui/button/button";
import styles from "./charging-window-form.module.css";

const HOUR_OPTIONS = [1, 2, 3, 4, 5, 6];

type ChargingWindowFormProps = {
  defaultHours: number;
  isSubmitting: boolean;
  onSubmit: (hours: number) => void;
};

export function ChargingWindowForm({
  defaultHours,
  isSubmitting,
  onSubmit,
}: ChargingWindowFormProps) {
  const { t } = useTranslation();
  const [hours, setHours] = useState(defaultHours);
  const groupId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(hours);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          {t("chargingWindow.durationLabel")}
        </legend>
        <div className={styles.options}>
          {HOUR_OPTIONS.map((option) => {
            const id = `${groupId}-${option}`;

            return (
              <div key={option} className={styles.option}>
                <input
                  type="radio"
                  id={id}
                  name="hours"
                  value={option}
                  checked={hours === option}
                  onChange={() => setHours(option)}
                  className={styles.radio}
                />
                <label htmlFor={id} className={styles.label}>
                  {t("chargingWindow.hoursOption", { count: option })}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <Button type="submit" variant="primary" disabled={isSubmitting}>
        {t("chargingWindow.submit")}
      </Button>
    </form>
  );
}
