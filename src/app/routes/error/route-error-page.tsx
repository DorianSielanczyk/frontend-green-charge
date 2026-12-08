import { useTranslation } from "react-i18next";
import { NavLink, useRouteError } from "react-router";
import { Button } from "@/shared/components/ui/button/button";

export function RouteErrorPage() {
  const { t } = useTranslation();
  const error = useRouteError();

  if (import.meta.env.DEV) {
    console.error(error);
  }

  return (
    <>
      <title>{`${t("routeError.title")} | GreenCharge`}</title>
      <h1>{t("routeError.title")}</h1>
      <p>{t("routeError.description")}</p>
      <Button onClick={() => window.location.reload()}>
        {t("routeError.reload")}
      </Button>{" "}
      <NavLink to="/">{t("notFound.backHome")}</NavLink>
    </>
  );
}
