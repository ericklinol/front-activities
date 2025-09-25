import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:8080/api' });

API.interceptors.request.use((config) => {
    const user = localStorage.getItem("user");
    if (user) {
        config.headers["username"] = user;
    }
    return config;
});

export const registerUser = (user) => API.post('/auth/register', user);
export const loginUser = (credentials) => API.post('/auth/login', credentials);

export default API;