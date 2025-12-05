// src/pages/Signup.jsx
import React, { useState, useEffect } from "react";
import { registerUser } from "../services/api";

// Datos de regiones y comunas de Chile
const chileData = {
    regiones: [
        {
            id: 1,
            nombre: "Región Metropolitana",
            comunas: [
                "Las Condes",
                "Providencia",
                "Vitacura",
                "La Reina",
                "Maipú",
                "Puente Alto",
                "Santiago Centro",
                "La Florida",
                "Peñalolén",
                "Ñuñoa"
            ]
        },
        { id: 2, nombre: "Arica y Parinacota", comunas: ["Arica", "Putre"] },
        { id: 3, nombre: "Tarapacá", comunas: ["Iquique", "Alto Hospicio"] },
        { id: 4, nombre: "Antofagasta", comunas: ["Antofagasta", "Calama"] },
        { id: 5, nombre: "Atacama", comunas: ["Copiapó", "Vallenar"] },
        { id: 6, nombre: "Coquimbo", comunas: ["La Serena", "Coquimbo"] },
        { id: 7, nombre: "Valparaíso", comunas: ["Valparaíso", "Viña del Mar"] },
        { id: 8, nombre: "O’Higgins", comunas: ["Rancagua", "San Fernando"] },
        { id: 9, nombre: "Maule", comunas: ["Talca", "Curicó"] },
        { id: 10, nombre: "Ñuble", comunas: ["Chillán", "San Carlos"] },
        { id: 11, nombre: "Biobío", comunas: ["Concepción", "Los Ángeles"] },
        { id: 12, nombre: "La Araucanía", comunas: ["Temuco", "Villarrica"] },
        { id: 13, nombre: "Los Ríos", comunas: ["Valdivia", "Panguipulli"] },
        { id: 14, nombre: "Los Lagos", comunas: ["Puerto Montt", "Osorno"] },
        { id: 15, nombre: "Aysén", comunas: ["Coyhaique", "Puerto Aysén"] },
        { id: 16, nombre: "Magallanes", comunas: ["Punta Arenas", "Puerto Natales"] }
    ]
};

export default function Signup() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        region: "",
        comuna: "",
        favoritePizza: ""
    });
    const [errors, setErrors] = useState({});
    const [comunas, setComunas] = useState([]);

    useEffect(() => {
        // Cuando cambia la región, actualizar comunas
        const selectedRegion = chileData.regiones.find(r => r.nombre === form.region);
        if (selectedRegion) setComunas(selectedRegion.comunas);
        else setComunas([]);
    }, [form.region]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};

        if (!form.firstName) newErrors.firstName = "Nombre es obligatorio.";
        if (!form.lastName) newErrors.lastName = "Apellido es obligatorio.";
        if (!form.username) newErrors.username = "Usuario obligatorio.";
        if (!form.email) newErrors.email = "Email obligatorio.";
        if (!form.password || form.password.length < 4) newErrors.password = "Mínimo 4 caracteres.";
        if (form.password !== form.confirmPassword) newErrors.confirmPassword = "No coinciden.";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            try {
                const requestData = {
                    username: form.username,
                    password: form.password,
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    role: "CLIENTE"
                };

                await registerUser(requestData);

                alert("¡Registro exitoso! Ahora eres parte de la Pixzelería ( ˶ˆᗜˆ˵ )");
                window.location.href = "/login"; // Redirigir al login

            } catch (error) {
                console.error("Error de registro:", error);
                if (error.response && error.response.status === 403) {
                    setErrors({ server: "El usuario ya existe o no tienes permiso." });
                } else {
                    setErrors({ server: "Error al conectar con el servidor ☠️" });
                }
            }
        }
    };

    return (
        <div className="form-wrapper">
            <form className="auth-form" onSubmit={handleSubmit}>
                
                {/* Nuevos Campos de Nombre Real */}
                <div className="form-group">
                    <label>Nombre:</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} required />
                    <div className="error-message">{errors.firstName}</div>
                </div>
                <div className="form-group">
                    <label>Apellido:</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} required />
                    <div className="error-message">{errors.lastName}</div>
                </div>

                {/* Campos Originales */}
                <div className="form-group">
                    <label>Nombre de usuario (Login):</label>
                    <input name="username" value={form.username} onChange={handleChange} />
                    <div className="error-message">{errors.username}</div>
                </div>
                
                {/* ... Resto de tus inputs (email, password, region...) mantenlos igual ... */}
                
                 <div className="form-group">
                    <label>Email:</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Contraseña:</label>
                    <input name="password" type="password" value={form.password} onChange={handleChange} />
                    <div className="error-message">{errors.password}</div>
                </div>
                <div className="form-group">
                    <label>Confirmar:</label>
                    <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} />
                    <div className="error-message">{errors.confirmPassword}</div>
                </div>
                
                {errors.server && <p style={{color: 'red', textAlign: 'center'}}>{errors.server}</p>}

                <button type="submit" className="pixel-button">Registrarse</button>
            </form>
            {/* ... Link al login ... */}
        </div>
    );
}
