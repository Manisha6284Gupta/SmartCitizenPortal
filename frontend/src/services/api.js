import axios from 'axios';

const API_BASE_URL = 'http://example.com/api';

// Login
export const loginUser = async (email , password) => {
    try{
        const response = await axios.post(`${API_BASE_URL}/login`, {email, password});
        return response.data;

    }catch(error){
        console.error('Login error', error);
    }
};

// Register
export const registerUser = async(userData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/register`, userData);
        return response.data;

    }catch(error){
        console.error('Registratin error', error);
        throw error;

        
    }
}

export const getUserProfile = async (token) => {
    try{
        const response = await axios.get(`${API_BASE_URL}/profile`, {
            headers:{Authorization:`Beare ${token}`},
        });
        return response.data;
    }catch(error){
        console.error('Profile fetch error:', error);
        throw error;
    }

};