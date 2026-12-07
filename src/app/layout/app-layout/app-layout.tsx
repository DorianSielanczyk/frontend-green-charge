import { Outlet } from "react-router";
import { AppHeader } from "../app-header/app-header";
import styles from "./app-layout.module.css";

export function AppLayout() {
  return (
    <>
      <AppHeader />
      <main className={styles.main}>
        <Outlet />
      </main>
    </>
  );
}
