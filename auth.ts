// types/auth.ts

// Defines the structure of the data sent to the API
export interface LoginRequest {
  user_id: string;
  password: string;
}

// Defines the structure of the response received from the API
export interface LoginResponse {
  status: number;
  message?: string; // The '?' makes this field optional
}