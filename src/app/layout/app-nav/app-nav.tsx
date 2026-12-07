import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import styles from "./app-nav.module.css";

type AppNavProps = {
  id?: string;
  onNavigate?: () => void;
};

export function AppNav({ id, onNavigate }: AppNavProps) {
  const { t } = useTranslation();

  return (
    <nav id={id} aria-label={t("nav.label")}>
      <ul className={styles.list}>
        <li>
          <NavLink
            to="/energy-mix"
            className={styles.link}
            onClick={onNavigate}
          >
            {t("nav.energyMix")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/charging-window"
            className={styles.link}
            onClick={onNavigate}
          >
            {t("nav.chargingWindow")}
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/reservations"
            className={styles.link}
            onClick={onNavigate}
          >
            {t("nav.reservations")}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
