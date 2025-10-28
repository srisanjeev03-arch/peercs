import { useState, useContext, createContext } from 'react';

// Create Auth Context
const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentAuthPage, setCurrentAuthPage] = useState('login');

  const login = (userData) => {
    setUser(userData);
    // In a real app, you would store the token in localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const googleSignIn = async () => {
    // This is a mock implementation
    // In a real app, you would integrate with Firebase Auth or similar
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 'google_' + Date.now(),
          name: 'Google User',
          email: 'user@gmail.com',
          isGoogleUser: true
        };
        login(mockUser);
        resolve(mockUser);
      }, 1500);
    });
  };

  const setAuthPage = (page) => {
    setCurrentAuthPage(page);
  };

  const value = {
    user,
    login,
    logout,
    googleSignIn,
    currentAuthPage,
    setAuthPage,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};