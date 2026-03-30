// src/routes/__root.tsx
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
// import type { AuthContextType } from "../contexts/AuthContext";

interface RouterContext {
  auth: any;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: () => <Outlet />,
});
