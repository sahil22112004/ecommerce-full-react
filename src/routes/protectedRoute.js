import { Navigate } from "react-router";
import { useSelector } from "react-redux";

function ProtectedRoute({ children, allowedRoles }) {
  const currentUser = useSelector((state) => state.auth.currentUser);

  if (!currentUser) return <Navigate to="/" replace />;

  if ( !currentUser || !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
