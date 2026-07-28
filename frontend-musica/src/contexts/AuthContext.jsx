import { createContext, useState, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));

    const login = async (username, password) => {
    try {
      // Obtener client_id y client_secret del archivo .env
        const clientId = import.meta.env.VITE_CLIENT_ID;
        const clientSecret = import.meta.env.VITE_CLIENT_SECRET;

        const response = await api.post('/o/token/', 
        new URLSearchParams({
            grant_type: 'password',
            username,
            password,
            scope: 'read write'
        }),
        {
            headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            },
            auth: {
            username: clientId,
            password: clientSecret
            }
        }
        );
        const { access_token } = response.data;
        localStorage.setItem('token', access_token);
        setToken(access_token);
        return true;
    } catch (error) {
        console.error('Error en login:', error.response?.data || error.message);
        return false;
    }
    };

    const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    };

    return (
    <AuthContext.Provider value={{ token, login, logout }}>
        {children}
    </AuthContext.Provider>
        );
};

export const useAuth = () => useContext(AuthContext);