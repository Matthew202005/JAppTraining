// services/user.ts
import axios from 'axios';

// Based on the DB_List and API response requirements
export interface UserListItem {
  user_id: string;
  name: string;
  study_topic: string; // "study topic" as defined in the API response
}

export interface UserListResponse {
  data_all: number;
  study_user_list: UserListItem[];
}

// Fetch user list (API #12) as per requirements
export const fetchUserList = async (page: number = 1, count: number = 10, search: any): Promise<UserListResponse> => {
  const response = await axios.get('/api/users', {
    params: { page, count }
  });
  return response.data;
};