import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import apiClient from "../api/axiosInstance";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {

    const { isLoggedIn, loading} = useAuth();

    if (loading) return <h3>Loading...</h3>;

    return isLoggedIn ? children : <Navigate to="/" replace />;
}

export default ProtectedRoute;