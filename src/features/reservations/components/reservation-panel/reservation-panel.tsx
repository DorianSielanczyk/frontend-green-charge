import { useState } from "react";
import { ReservationForm } from "../reservation-form/reservation-form";
import { ReservationList } from "../reservation-list/reservation-list";
import styles from "./reservation-panel.module.css";

type View = "form" | "list";

export function ReservationsPanel() {
  const [view, setView] = useState<View>("form");
  const [hasSwitched, setHasSwitched] = useState(false);

  function showView(next: View) {
    setView(next);
    setHasSwitched(true);
  }

  return (
    <div className={styles.panel}>
      <div key={view} className={styles.view} data-view={view}>
        {view === "form" ? (
          <ReservationForm
            onShowReservations={() => showView("list")}
            focusOnMount={hasSwitched}
          />
        ) : (
          <ReservationList
            onNewReservation={() => showView("form")}
            focusOnMount={hasSwitched}
          />
        )}
      </div>
    </div>
  );
}
