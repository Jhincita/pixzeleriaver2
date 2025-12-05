// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blogs from "./pages/Blogs";
import CartPage from "./pages/CartPage.jsx";
import ArmaTuPizza from "./pages/ArmaTuPizza.jsx";

import HomeSvg from "./assets/navbar/home.svg";
import AboutSvg from "./assets/navbar/about.svg";
import ContactSvg from "./assets/navbar/contact.svg";
import LoginSvg from "./assets/navbar/login.svg";
import ArmaTuPizzaSvg from "./assets/navbar/armaTuPizza.svg";
import BlogsSvg from "./assets/navbar/blogs.svg";
import CartSvg from "./assets/navbar/cart.svg";
import MenuSvg from "./assets/navbar/menu.svg";
import AdminSvg from "./assets/navbar/login.svg";

// Admin components
import AdminLogin from "./components/auth/AdminLogin";
import AdminPanel from "./pages/AdminPanel";

import Window from "./components/Window";
import './App.css';

export default function App() {
    const [openWindow, setOpenWindow] = useState(null);
    const [User, setUser] = useState(null);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const username = localStorage.getItem("username");
        const role = localStorage.getItem("role"); 

        if (token && username) {
            setUser({ username, role }); // Restauramos el usuario
        }
    }, []);

    // Función para cerrar sesión
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        setUser(null);
        setOpenWindow(null);
        alert("¡Nos vemos pronto! ( ; ω ; )/~~~");
        window.location.href = "/";
    };

    // Configuración de páginas
    const pages = {
        home: {
            label: "HOME",
            icon: HomeSvg,
            element: <Home User={User} setUser={setUser} />,
            windowProps: {}
        },
        // LOGIN lo trataremos especial abajo
        menu: {
            label: "MENU",
            icon: MenuSvg,
            element: <Menu cart={cart} setCart={setCart} />,
            windowProps: {}
        },
        armatupizza: {
            label: "ARMA TU PIZZA",
            icon: ArmaTuPizzaSvg,
            element: <ArmaTuPizza cart={cart} setCart={setCart} />,
            windowProps: { width: "1200px", maxWidth: "95vw" }
        },
        cart: {
            label: "CART",
            icon: CartSvg,
            element: <CartPage cart={cart} setCart={setCart} />,
            windowProps: { width: "800px" }
        },
        about: {
            label: "ABOUT",
            icon: AboutSvg,
            element: <About />,
            windowProps: {}
        },
        contact: {
            label: "CONTACT",
            icon: ContactSvg,
            element: <Contact />,
            windowProps: {}
        },
        blogs: {
            label: "BLOGS",
            icon: BlogsSvg,
            element: <Blogs />,
            windowProps: {}
        }
    };

    return (
        // 2. CORRECCIÓN: Quitamos el basename="/pixzeleriaver2"
        <BrowserRouter> 
            <Routes>
                {/* Ruta principal */}
                <Route path="/" element={
                    <div className="page-wrapper">
                        <header className="header">
                            <h1>
                                {/* Asegúrate de que esta imagen exista en public */}
                                <img src="/pixzeleria-logo.svg" alt="Pixzelería" />
                            </h1>
                        </header>

                        <p className="description">Pizzería en Pixeles</p>

                        <nav className="window">
                            <p className="window-title">Nav</p>
                            <div className="container">
                                
                                {/* Renderizamos las páginas normales */}
                                {Object.keys(pages).map((key) => (
                                    <button
                                        key={key}
                                        className="nav-button"
                                        onClick={() => setOpenWindow(key)}
                                    >
                                        <img className="nav-icon" src={pages[key].icon} alt={key} />
                                        <span className="nav-label">{pages[key].label}</span>
                                    </button>
                                ))}

                                {/* LOGICA DEL BOTÓN DE LOGIN / LOGOUT */}
                                {User ? (
                                    // Si hay usuario, mostramos SALIR
                                    <button className="nav-button" onClick={handleLogout}>
                                        <img className="nav-icon" src={LoginSvg} alt="Logout" />
                                        <span className="nav-label" style={{color: 'red'}}>LOGOUT</span>
                                    </button>
                                ) : (
                                    // Si NO hay usuario, mostramos LOGIN
                                    <button className="nav-button" onClick={() => setOpenWindow("login")}>
                                        <img className="nav-icon" src={LoginSvg} alt="Login" />
                                        <span className="nav-label">LOGIN</span>
                                    </button>
                                )}

                                {/* BOTÓN DE ADMIN (Solo si es admin o para probar pónselo a todos por ahora) */}
                                {User && (
                                    <button className="nav-button" onClick={() => window.location.href = "/admin"}>
                                        <img className="nav-icon" src={AdminSvg} alt="Admin" />
                                        <span className="nav-label">ADMIN</span>
                                    </button>
                                )}

                            </div>
                        </nav>

                        {/* Ventana Modal para Login */}
                        <Window
                            title="LOGIN"
                            isOpen={openWindow === "login"}
                            onClose={() => setOpenWindow(null)}
                        >
                            <Login User={User} setUser={setUser} />
                        </Window>

                        {/* Ventana Modal Genérica para las otras páginas */}
                        <Window
                            title={openWindow && openWindow !== "login" ? openWindow.toUpperCase() : ""}
                            isOpen={!!openWindow && openWindow !== "login"}
                            onClose={() => setOpenWindow(null)}
                            {...(openWindow && pages[openWindow] ? pages[openWindow].windowProps : {})}
                        >
                            {openWindow && pages[openWindow] && pages[openWindow].element}
                        </Window>
                    </div>
                } />

                {/* Ruta del panel de administración */}
                <Route path="/admin" element={<AdminPanel />} />
            </Routes>
        </BrowserRouter>
    );
}