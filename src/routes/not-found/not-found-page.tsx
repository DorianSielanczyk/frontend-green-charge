import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <title>{`${t("notFound.title")} | GreenCharge`}</title>
      <h1>{t("notFound.title")}</h1>
      <NavLink to="/">{t("notFound.backHome")}</NavLink>
    </>
  );
}
