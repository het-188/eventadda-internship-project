import { createContext, useContext, useReducer, useCallback } from 'react';
import { USER_PROFILE } from '../constants/mockData';

const AuthContext = createContext(null);

const initialState = {
  user: USER_PROFILE,
  isAuthenticated: true,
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

  const login = useCallback((email, password) => {
    dispatch({ type: 'LOGIN_START' });
    setTimeout(() => {
      dispatch({ type: 'LOGIN_SUCCESS', payload: USER_PROFILE });
    }, 500);
  }, []);

  const logout = useCallback(() => dispatch({ type: 'LOGOUT' }), []);
  const updateProfile = useCallback((data) => dispatch({ type: 'UPDATE_PROFILE', payload: data }), []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
