import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../auth";

type ProtectedRouteProps = {
  children: JSX.Element;
};

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  return auth.isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;