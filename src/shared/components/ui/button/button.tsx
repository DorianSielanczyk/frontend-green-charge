import type { ComponentProps } from "react";
import styles from "./button.module.css";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "secondary" | "primary";
  size?: "medium" | "large";
};

export function Button({
  type = "button",
  variant = "secondary",
  size = "medium",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={styles.button}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}
