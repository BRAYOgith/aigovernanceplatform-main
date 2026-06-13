import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { AIDiscovery } from "./components/AIDiscovery";
import { TrafficInspection } from "./components/TrafficInspection";
import { PolicyManagement } from "./components/PolicyManagement";
import { AlertsViolations } from "./components/AlertsViolations";
import { Reports } from "./components/Reports";
import { SecuritySimulator } from "./components/SecuritySimulator";
import { LiveMonitor } from "./components/LiveMonitor";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "discovery", Component: AIDiscovery },
      { path: "traffic", Component: TrafficInspection },
      { path: "policies", Component: PolicyManagement },
      { path: "alerts", Component: AlertsViolations },
      { path: "reports", Component: Reports },
      { path: "lab", Component: SecuritySimulator },
      { path: "live", Component: LiveMonitor },
    ],
  },
]);
