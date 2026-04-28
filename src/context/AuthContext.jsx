import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import apiClient from "../api/axiosInstance";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  // JWT access token (memory only)
  const [accessToken, setAccessToken] = useState(null);

  // logged in status
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // app startup loading
  const [loading, setLoading] = useState(true);


  // -----------------------------
  // Login
  // -----------------------------
  const login = async (token) => {

    setAccessToken(token);
    setIsLoggedIn(true);

  };

  // -----------------------------
  // Logout
  // -----------------------------
  const logout = async () => {

    try {
      await apiClient.post("/auth/logout");
    } catch (error) {}

    setAccessToken(null);
    setIsLoggedIn(false);

  };

  // -----------------------------
  // Refresh token using cookie
  // -----------------------------
  const refreshToken = async () => {

    try {

      const res =
        await apiClient.post("/auth/refresh");

      const newToken =
        res.data.accessToken;

      setAccessToken(newToken);
      setIsLoggedIn(true);

      return newToken;

    } catch (error) {

      setAccessToken(null);
      setIsLoggedIn(false);

      return null;
    }
  };

  // -----------------------------
  // App startup
  // -----------------------------
  useEffect(() => {

    const initializeAuth = async () => {

      const token = await refreshToken();

      setLoading(false);
      
    };

    initializeAuth();

  }, []);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isLoggedIn,
        loading,
        login,
        logout,
        refreshToken
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}