import axios from 'axios';
import { LoginRequest, LoginResponse } from '../types/auth';

export const loginUser = async (data: LoginRequest): Promise<LoginResponse> => {
  try {
    // Spreadsheet: Calls POST login
    await axios.post('/api/login', data);
    return { status: 200, message: "Success" };
  } catch (error: any) {
    const status = error.response?.status;
    
    // Spreadsheet: Error handling logic
    if (status === 401) {
      return { status: 401, message: "Login failed" };
    } else if (status === 403) {
      return { status: 403, message: "This account is unavailable" };
    }
    return { status: 500, message: "An unexpected error has occurred" };
  }
};