import axios, { type AxiosInstance } from 'axios';
import { useAuthStore } from '../Features/Auth/Store/AuthStore';

const BASE_URL = import.meta.env.VITE_BASE_URL;

export const getToken = () => localStorage.getItem("token");

const axiosClient: AxiosInstance = axios.create({
  baseURL: `${BASE_URL}api/`,
});

// Request interceptor → agrega token automáticamente
axiosClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token && config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
);

// Response interceptor → manejar errores globales
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Logout automático si token inválido
      const authStore = useAuthStore.getState()
      authStore.logout()
    }
    return Promise.reject(error)
  }
)

export default axiosClient