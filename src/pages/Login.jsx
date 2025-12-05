// src/pages/Login.jsx
import React, { useState } from "react";
import Signup from "./Signup";
import Window from "../components/Window";
import { loginUser } from "../services/api";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({ username: "", password: "", server: "" });
    const [openWindow, setOpenWindow] = useState(null);

    const renderWindowContent = () => {
        switch (openWindow) {
            case "signup": return <Signup onClose={() => setOpenWindow(null)} />;
            default: return null;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = { username: "", password: "" };
        
        if (!username) newErrors.username = "Requerido.";
        if (!password) newErrors.password = "Requerido.";
        setErrors(newErrors);

        if (!newErrors.username && !newErrors.password) {
            try {
                const response = await loginUser({ username, password });           
                const token = response.data.token;
                
                // Guardamos en localStorage para que api.js lo use después
                localStorage.setItem("token", token);
                localStorage.setItem("username", username);

                // Forzamos recarga o redirigimos al Home
                window.location.href = "/"; 
                
            } catch (error) {
                console.error("Login falló:", error);
                setErrors({ 
                    ...newErrors, 
                    server: "Usuario o clave incorrectos (o server caído)" 
                });
            }
        }
    };

    return (
        <div className="form-wrapper">
            <form className="auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Usuario:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Contraseña:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                {/* Mostrar error del servidor si existe */}
                {errors.server && (
                    <div style={{ color: "red", marginBottom: "10px", textAlign: "center" }}>
                        {errors.server}
                    </div>
                )}

                <button type="submit" className="pixel-button">Ingresar</button>
            </form>

            <p>
                ¿No tienes cuenta?{" "}
                <span style={{ color: "blue", cursor: "pointer" }} onClick={() => setOpenWindow("signup")}>
                    Regístrate aquí
                </span>
            </p>

            <Window title="REGISTRO" isOpen={!!openWindow} onClose={() => setOpenWindow(null)}>
                {renderWindowContent()}
            </Window>
        </div>
    );
}
