import { useTranslation } from "react-i18next";
import { AppLayout } from "./layout/app-layout/app-layout";

export function App() {
  const { t } = useTranslation();

  return (
    <AppLayout>
      <h1>{t("app.tagline")}</h1>
    </AppLayout>
  );
}
