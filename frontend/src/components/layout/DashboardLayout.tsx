import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { ToastContainer } from "../common/Toast";
import { useDeadlineNotifications } from "../../hooks/useDeadlineNotifications";
import "./DashboardLayout.css";

const DashboardLayout = () => {
  const { toasts, dismissToast } = useDeadlineNotifications();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="dashboard-layout__content">
        <Outlet />
      </main>
      <ToastContainer toasts={toasts} onClose={dismissToast} />
    </div>
  );
};

export default DashboardLayout;