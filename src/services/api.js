import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;

// --- FUNCIONES DE AUTENTICACIÓN (Auth) ---

export const registerUser = (userData) => {
    // userData debe incluir: username, password, firstName, lastName
    return api.post("/v1/auth/register", userData); 
};

export const loginUser = (credentials) => {
    // credentials debe incluir: username, password
    return api.post("/v1/auth/login", credentials);
};

// --- FUNCIONES DE CLIENTES ---
// Controlador de Clients NO usa "/v1", va directo a /clients

export const getClients = async () => {
    const response = await api.get("/clients"); 
    return response.data; // Axios devuelve los datos dentro de .data
};

export const deleteClient = (id) => {
    return api.delete(`/clients/${id}`);
};

export const addClient = (clientData) => {
    return api.post("/clients", clientData);
};

// --- FUNCIONES DE MENÚ Y ÓRDENES ---
export const getPizzas = () => api.get("/pizzas"); 

// Órdenes: ruta /v1/orders
export const createOrder = (orderData) => api.post("/v1/orders", orderData);