import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
    const [admin, setAdmin] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedAdmin = localStorage.getItem('adminUser');
        if (storedAdmin) {
            setAdmin(JSON.parse(storedAdmin));
        }
        setLoading(false);
    }, []);

    const loginAdmin = async (email, password) => {
        try {
            // Re-use main login, but ensure they are admin
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });

            if (data.role !== 'admin') {
                return { success: false, message: 'Unauthorized. Not an admin account.' };
            }

            setAdmin(data);
            localStorage.setItem('adminUser', JSON.stringify(data));
            return { success: true };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const logoutAdmin = () => {
        setAdmin(null);
        localStorage.removeItem('adminUser');
    };

    return (
        <AdminAuthContext.Provider value={{ admin, loading, loginAdmin, logoutAdmin }}>
            {children}
        </AdminAuthContext.Provider>
    );
};
