import { useId, type ReactNode } from "react";
import styles from "./choice-group.module.css";

export type ChoiceOption = {
  value: string;
  label: ReactNode;
};

type ChoiceGroupProps = {
  legend: string;
  name: string;
  options: ChoiceOption[];
  value: string;
  onChange: (value: string) => void;
  size?: "compact" | "medium" | "wide";
};

export function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  size = "compact",
}: ChoiceGroupProps) {
  const groupId = useId();

  return (
    <fieldset className={styles.fieldset}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options} data-size={size}>
        {options.map((option) => {
          const id = `${groupId}-${option.value}`;

          return (
            <div key={option.value} className={styles.option}>
              <input
                type="radio"
                id={id}
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className={styles.radio}
              />
              <label htmlFor={id} className={styles.label}>
                {option.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
