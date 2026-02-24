import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("auth");
  return isAuth === "true" ? children : <Navigate to="/" />;
};

export default ProtectedRoute;