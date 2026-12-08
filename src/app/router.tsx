import { createBrowserRouter, Navigate } from "react-router";
import { AppLayout } from "./layout/app-layout/app-layout";
import { ChargingWindowPage } from "@/app/routes/charging-window/charging-window-page";
import { EnergyMixPage } from "@/app/routes/energy-mix/energy-mix-page";
import { NotFoundPage } from "@/app/routes/not-found/not-found-page";
import { ReservationsPage } from "@/app/routes/reservations/reservations-page";
import { RouteErrorPage } from "@/app/routes/error/route-error-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        errorElement: <RouteErrorPage />,
        children: [
          { index: true, element: <Navigate to="/energy-mix" replace /> },
          { path: "energy-mix", element: <EnergyMixPage /> },
          { path: "charging-window", element: <ChargingWindowPage /> },
          { path: "reservations", element: <ReservationsPage /> },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
