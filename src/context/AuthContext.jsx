import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { loginRequest, registerRequest } from '../services/api.js';
import { readStorage, STORAGE_KEYS, writeStorage } from '../utils/helpers.js';

const AuthContext = createContext(null);

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { user: action.payload };
    case 'LOGOUT':
      return { user: null };
    case 'UPDATE_USER':
      return { user: { ...state.user, ...action.payload } };
    default:
      return state;
  }
}

const init = () => ({ user: readStorage(STORAGE_KEYS.auth, null) });

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, undefined, init);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.auth, state.user);
  }, [state.user]);

  const login = useCallback(async ({ username, password }) => {
    // 1) пользователи, зарегистрированные в этом приложении (fakestoreapi их не сохраняет)
    const localUser = readStorage(STORAGE_KEYS.users, []).find(
      (u) => u.username === username && u.password === password
    );
    if (localUser) {
      const { password: _password, ...user } = localUser;
      dispatch({ type: 'LOGIN', payload: user });
      return;
    }

    // 2) пользователи fakestoreapi
    try {
      const { token } = await loginRequest(username, password);
      dispatch({ type: 'LOGIN', payload: { username, token } });
    } catch (err) {
      if (err.status === 401 || err.status === 400) {
        throw new Error('Неверный логин или пароль');
      }
      throw err;
    }
  }, []);

  const register = useCallback(async (data) => {
    const users = readStorage(STORAGE_KEYS.users, []);
    if (users.some((u) => u.username === data.username)) {
      throw new Error('Пользователь с таким логином уже существует');
    }

    try {
      await registerRequest({ username: data.username, email: data.email, password: data.password });
    } catch {
      // fakestoreapi — тестовое API; даже если запрос не прошёл, храним пользователя локально
    }

    users.push(data);
    writeStorage(STORAGE_KEYS.users, users);

    const { password: _password, agree: _agree, ...user } = data;
    dispatch({ type: 'LOGIN', payload: user });
  }, []);

  const logout = useCallback(() => dispatch({ type: 'LOGOUT' }), []);
  const updateUser = useCallback((changes) => dispatch({ type: 'UPDATE_USER', payload: changes }), []);

  const value = useMemo(
    () => ({ user: state.user, login, register, logout, updateUser }),
    [state.user, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth нужно вызывать внутри <AuthProvider>');
  return context;
}
