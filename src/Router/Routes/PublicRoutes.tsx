import type { RouteObject } from "react-router-dom";
import { LoginView } from "../../Features/Auth/Views/LoginView";

export const PublicRoutes: RouteObject[] = [
  {
    path: "/",
    element: <LoginView />
  },
];