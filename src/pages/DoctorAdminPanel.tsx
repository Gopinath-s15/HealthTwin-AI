import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminSearch from "./AdminSearch";

export default function DoctorAdminPanel() {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if doctor is authenticated
    const isAuthenticated = localStorage.getItem("doctorAuthenticated");
    const doctorSession = localStorage.getItem("doctorSession");

    if (!isAuthenticated || !doctorSession) {
      navigate("/doctor-login", { replace: true });
      return;
    }

    // Optional: Check if session has expired (24 hours)
    try {
      const session = JSON.parse(doctorSession);
      const loginTime = new Date(session.loginTime);
      const now = new Date();
      const diffHours = (now.getTime() - loginTime.getTime()) / (1000 * 60 * 60);

      if (diffHours > 24) {
        localStorage.removeItem("doctorAuthenticated");
        localStorage.removeItem("doctorSession");
        navigate("/doctor-login", { replace: true });
      }
    } catch (error) {
      console.error("Session check failed:", error);
      navigate("/doctor-login", { replace: true });
    }
  }, [navigate]);

  return <AdminSearch />;
}
