import type { RouteObject } from "react-router-dom";
import { IncidentView } from "../../Features/Incident/Views/IncidentView";
import ProtectedRouteComponent from "../Components/PotectedRouteComponent";
import { ServiceView } from "../../Features/Services/Views/ServiceView";

export const ProtectedRoutes: RouteObject[] = [
  {
    path: "/incidents",
    element: (
      <ProtectedRouteComponent>
        <IncidentView />
      </ProtectedRouteComponent>
    )
  },
  {
    path: "/services",
    element: (
      <ProtectedRouteComponent>
        <ServiceView />
      </ProtectedRouteComponent>
    )
  },
];