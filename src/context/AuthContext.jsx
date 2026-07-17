import { createContext, useContext, useReducer, useCallback } from 'react';

const AuthContext = createContext(null);

const getStoredUser = () => {
  if (typeof window === 'undefined') return null;
  const sessionUser = localStorage.getItem('session_user');
  return sessionUser ? JSON.parse(sessionUser) : null;
};

const initialState = {
  user: getStoredUser(),
  isAuthenticated: !!getStoredUser(),
  loading: false,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START': return { ...state, loading: true };
    case 'LOGIN_SUCCESS': return { ...state, user: action.payload, isAuthenticated: true, loading: false };
    case 'LOGIN_FAIL': return { ...state, loading: false };
    case 'LOGOUT': return { ...state, user: null, isAuthenticated: false };
    case 'UPDATE_PROFILE': return { ...state, user: { ...state.user, ...action.payload } };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = useCallback(async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    const matchedUser = registeredUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    
    if (matchedUser) {
      const userSession = { ...matchedUser };
      delete userSession.password; // Do not store password in the active session
      localStorage.setItem('session_user', JSON.stringify(userSession));
      dispatch({ type: 'LOGIN_SUCCESS', payload: userSession });
      return userSession;
    } else {
      dispatch({ type: 'LOGIN_FAIL' });
      throw new Error('Invalid email or password');
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('session_user');
    dispatch({ type: 'LOGOUT' });
  }, []);

  const updateProfile = useCallback((data) => {
    const sessionUser = localStorage.getItem('session_user');
    if (sessionUser) {
      const user = JSON.parse(sessionUser);
      const updatedUser = { ...user, ...data };
      localStorage.setItem('session_user', JSON.stringify(updatedUser));
      
      // Also update in registered_users database
      const registeredUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
      const index = registeredUsers.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
      if (index !== -1) {
        registeredUsers[index] = { ...registeredUsers[index], ...data };
        localStorage.setItem('registered_users', JSON.stringify(registeredUsers));
      }
      
      dispatch({ type: 'UPDATE_PROFILE', payload: data });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
