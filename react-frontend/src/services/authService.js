import api from './api';
import { storage } from '../utils/helpers';

export const authService = {
  login: async (credentials) => {
    // Expected payload: { email, password }
    const response = await api.post('/auth/login', credentials);
    return response.data; // Expected AuthResponse: { token, email, name, role }
  },

  register: async (userData) => {
    // Expected payload: RegisterRequest { email, password, name, role, companyName, gstin, phone, address }
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  getProfile: async () => {
    try {
      // Backend may provide a profile/me check
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (err) {
      console.warn('Profile endpoint /auth/profile failed, resolving cached user session details.', err);
      // Fallback: Resolve cached user data from login session if profile API is missing
      const cachedUser = storage.getUser();
      if (cachedUser) {
        return cachedUser;
      }
      throw err;
    }
  }
};

export default authService;
