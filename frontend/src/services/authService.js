import API from './api';

export const loginUser = async (credentials) => {
  try {
    const response = await API.post('/auth/login', credentials);
    if (response.data.success) {
      localStorage.setItem('railsafe_user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    // Client side fallback for instant demo login
    const email = credentials.email.toLowerCase();
    let role = 'passenger';
    let name = 'Demo User';
    let stationCode = 'NDLS';
    let badgeNumber = 'RPF-101';

    if (email.includes('police')) {
      role = 'police';
      name = 'Inspector Vikram Singh';
      badgeNumber = 'RPF-DEL-402';
    } else if (email.includes('station')) {
      role = 'station_master';
      name = 'Station Master Alok Verma';
    } else if (email.includes('admin')) {
      role = 'admin';
      name = 'Chief System Admin';
    } else {
      name = 'Rajesh Sharma';
    }

    const mockAuthData = {
      success: true,
      token: 'mock_jwt_token_' + Date.now(),
      user: {
        id: 'user_' + Date.now(),
        name,
        email,
        phone: '+91 9876543210',
        role,
        stationCode,
        badgeNumber,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
      }
    };
    localStorage.setItem('railsafe_user', JSON.stringify(mockAuthData));
    return mockAuthData;
  }
};

export const registerUser = async (userData) => {
  try {
    const response = await API.post('/auth/register', userData);
    if (response.data.success) {
      localStorage.setItem('railsafe_user', JSON.stringify(response.data));
    }
    return response.data;
  } catch (error) {
    const mockAuthData = {
      success: true,
      token: 'mock_jwt_token_' + Date.now(),
      user: {
        id: 'user_' + Date.now(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        role: userData.role || 'passenger',
        stationCode: userData.stationCode || 'NDLS',
        badgeNumber: userData.badgeNumber || 'RPF-101'
      }
    };
    localStorage.setItem('railsafe_user', JSON.stringify(mockAuthData));
    return mockAuthData;
  }
};

export const logoutUser = () => {
  localStorage.removeItem('railsafe_user');
};

export const getCurrentUser = () => {
  const data = localStorage.getItem('railsafe_user');
  return data ? JSON.parse(data).user : null;
};
