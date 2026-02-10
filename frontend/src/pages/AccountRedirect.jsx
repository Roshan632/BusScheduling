import { Navigate } from "react-router-dom";

const AccountRedirect = () => {
  const role = localStorage.getItem("role");

  if (role === "driver") return <Navigate to="/DriverDashboard" />;
  if (role === "admin") return <Navigate to="/admindashboard" />;

  return <Navigate to="/userdashboard" />;
};

export default AccountRedirect;
