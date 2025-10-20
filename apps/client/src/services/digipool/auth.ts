import { useMutation } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";
import _axios from "axios";

// DigiPool API configuration
const DIGIPOOL_BASE_URL = "http://localhost:3001";

// Create axios instance for DigiPool API
const digipoolAxios = _axios.create({
  baseURL: DIGIPOOL_BASE_URL,
  timeout: 10000,
});

// Types for DigiPool API
export interface DigiPoolLoginRequest {
  email: string;
  password: string;
}

export interface DigiPoolUser {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface DigiPoolLoginResponse {
  success: boolean;
  data: {
    user: DigiPoolUser;
    token: string;
  };
  requestId: string;
}

export interface DigiPoolApiError {
  success: false;
  error: string;
  errorEn: string;
  code: string;
  requestId: string;
}

// Login function
export const loginWithDigiPool = async (credentials: DigiPoolLoginRequest): Promise<DigiPoolLoginResponse> => {
  const response = await digipoolAxios.post<DigiPoolLoginResponse, AxiosResponse<DigiPoolLoginResponse>, DigiPoolLoginRequest>(
    "/api/auth/login",
    credentials
  );
  return response.data;
};

// Hook for DigiPool login
export const useDigiPoolLogin = () => {
  return useMutation({
    mutationFn: loginWithDigiPool,
    onSuccess: (data) => {
      if (data.success) {
        // Store DigiPool auth data
        localStorage.setItem('digipool_token', data.data.token);
        localStorage.setItem('digipool_user', JSON.stringify(data.data.user));
        
        // Set default axios header for DigiPool API
        digipoolAxios.defaults.headers.common['Authorization'] = `Bearer ${data.data.token}`;
        
        console.log('✅ DigiPool login successful', data.data.user);
      }
    },
    onError: (error: any) => {
      console.error('❌ DigiPool login failed:', error.response?.data?.error || error.message);
    }
  });
};

// Get current DigiPool user
export const getCurrentDigiPoolUser = (): DigiPoolUser | null => {
  try {
    const userStr = localStorage.getItem('digipool_user');
    return userStr ? JSON.parse(userStr) : null;
  } catch {
    return null;
  }
};

// Get DigiPool token
export const getDigiPoolToken = (): string | null => {
  return localStorage.getItem('digipool_token');
};

// Check if user is logged in to DigiPool
export const isDigiPoolLoggedIn = (): boolean => {
  return !!(getDigiPoolToken() && getCurrentDigiPoolUser());
};

// Logout from DigiPool
export const logoutFromDigiPool = (): void => {
  localStorage.removeItem('digipool_token');
  localStorage.removeItem('digipool_user');
  delete digipoolAxios.defaults.headers.common['Authorization'];
};
