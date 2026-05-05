import axios from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { API_URL, isDevMode } from '../utils/constants/config';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Lấy token từ localStorage
    const token = getAuthToken();

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    // const errorResponse = error.response?.data;

    // console.error('--- API ERROR ---');
    // console.error('URL:', API_URL, error.config?.url);
    // console.error('Status:', error.response?.status);
    // console.error('Message:', errorResponse?.error?.message || error.message);
    // console.error('--------------------');

    let errorMessage = error.response?.data || error.message;
    if (isDevMode) {
      errorMessage += ` (Debug info: ${JSON.stringify(error.response)})`;
    } else {
      errorMessage = 'An error occurred, please try again later.';
    }
    throw new Error(errorMessage as string);
  },
);

export const thirdPartyClient: AxiosInstance = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor đơn giản để lấy thẳng data
thirdPartyClient.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error) => {
    console.error('Third Party API Error:', error.message);
    return Promise.reject(error);
  },
);

export default apiClient;
