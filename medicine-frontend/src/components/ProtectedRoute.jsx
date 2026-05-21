import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");


  // if token missing
  // redirect login page
  if (!token) {

    return <Navigate to="/login" />;

  }


  // otherwise show page
  return children;

}

export default ProtectedRoute;