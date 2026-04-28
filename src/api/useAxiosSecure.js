import { useEffect } from "react";
import apiClient from "./axiosInstance";
import { useAuth } from "../context/AuthContext";

function useAxiosSecure() {
    const { accessToken, refreshToken, logout } = useAuth();
    useEffect(() => {
        const requestIntercept = apiClient.interceptors.request.use(config => {
              if (accessToken && !config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${accessToken}`;
              }
              return config;
            }
          );

        const responseIntercept = apiClient.interceptors.response.use(
            response => response,
            async error => {
              const prevRequest = error?.config;
              if (error?.response?.status === 401 && !prevRequest?.sent) {
                prevRequest.sent = true;
                const newToken = await refreshToken();
                if (newToken) {
                  prevRequest.headers.Authorization = `Bearer ${newToken}`;
                  return apiClient(prevRequest);
                }
                await logout();
              }
              return Promise.reject(error);
            }
          );

        return () => {
          apiClient.interceptors.request .eject(requestIntercept);
          apiClient.interceptors.response.eject(responseIntercept);
        };
    }, [accessToken, refreshToken, logout]);
    return apiClient;
}

export default useAxiosSecure;