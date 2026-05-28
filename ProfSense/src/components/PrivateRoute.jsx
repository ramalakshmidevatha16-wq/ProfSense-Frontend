import React from "react";
import { Navigate } from "react-router-dom";
import { getStoredUser } from "../helpers/storage";

const PrivateRoute = ({ children, allowRoles }) => {
    const user = getStoredUser();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowRoles && !allowRoles.includes(user.role)) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default PrivateRoute;