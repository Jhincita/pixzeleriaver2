// src/App.jsx
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

import Home from "./pages/Home";
import Login from "./pages/Login"; 
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blogs from "./pages/Blogs";
import CartPage from "./pages/CartPage.jsx"; // Asegúrate de que este sea el CartPage.jsx nuevo
import AdminPanel from "./pages/AdminPanel";
import Window from "./components/Window";
import ArmaTuPizza from "./pages/ArmaTuPizza.jsx"; // El juego nuevo
import './App.css';

function ProtectedAdminRoute({ children }) {
    console.log("⚠️ SEGURIDAD DESACTIVADA TEMPORALMENTE: Entrando al panel...");
    return children; 
}

function MainPage({ User, setUser, cart, setCart, handleLoginSuccess }) {
    const [openWindow, setOpenWindow] = useState(null);
    const navigate = useNavigate(); // <--- Hook para navegar

    // Función para cerrar sesión
    const handleLogout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        sessionStorage.removeItem('cart');
        setUser(null);
        setOpenWindow(null);
        alert("Sesión cerrada");
    };

    const pages = {
        home: <Home User={User} setUser={setUser} />,
        login: <Login 
            User={User} 
            setUser={setUser} 
            onLogin={handleLoginSuccess}
            onClose={() => setOpenWindow(null)}
        />,
        menu: <Menu cart={cart} setCart={setCart} />,
        about: <About />,
        contact: <Contact />,
        blogs: <Blogs />,
        cart: <CartPage cart={cart} setCart={setCart} />,
        armatupizza: <ArmaTuPizza cart={cart} setCart={setCart} />  
    };

    return (
        <div className="page-wrapper">
            <header className="header">
                <h1>
                    <img src="/pixzeleria-logo.svg" alt="Pixzelería" style={{ maxWidth: '200px' }} />
                </h1>
            </header>

            <p className="description">Pizzería en Pixeles</p>

            <nav className="window">
                <p className="window-title">Nav</p>
                <div className="container">
                    {/* Botones Públicos */}
                    <button className="button" onClick={() => setOpenWindow('home')}>HOME</button>
                    <button className="button" onClick={() => setOpenWindow('menu')}>MENÚ</button>
                    <button className="button" onClick={() => setOpenWindow('armatupizza')}>JUEGO</button>
                    <button className="button" onClick={() => setOpenWindow('cart')}>CARRITO</button> 
                    
                    {/* BOTÓN SECRETO DE ADMIN TURBIO */}
                    {User && User.role === 'ADMIN' && (
                        <button 
                            className="button" 
                            style={{ backgroundColor: '#6f42c1', color: 'white', fontWeight: 'bold' }} 
                            onClick={() => navigate('/admin')}
                        >
                            PANEL ADMIN 🛠️
                        </button>
                    )}

                    {/* Botones de Sesión */}
                    {User ? (
                        <button className="button" style={{color: 'red'}} onClick={handleLogout}>SALIR</button>
                    ) : (
                        <button className="button" onClick={() => setOpenWindow('login')}>LOGIN</button>
                    )}
                    
                    {/* Botones extra */}
                    <button className="button" onClick={() => setOpenWindow('about')}>NOSOTROS</button>
                    <button className="button" onClick={() => setOpenWindow('contact')}>CONTACTO</button>
                </div>
            </nav>

            <Window
                title={openWindow ? openWindow.toUpperCase() : ""}
                isOpen={!!openWindow}
                onClose={() => setOpenWindow(null)}
            >
                {openWindow && pages[openWindow]}
            </Window>
        </div>
    );
}

export default function App() {
    const [User, setUser] = useState(null);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(sessionStorage.getItem('cart'));
        if (savedCart) setCart(savedCart);

        const token = sessionStorage.getItem('token');
        const savedUser = JSON.parse(sessionStorage.getItem('user'));

        if (token && savedUser) {
            setUser(savedUser);
        }
    }, []);

    const handleLoginSuccess = () => {
        const user = JSON.parse(sessionStorage.getItem('user')); 
        setUser(user);
    };

    return (
        // Quité el basename para evitar conflictos locales, agregarlo pal GHPages
        <BrowserRouter> 
            <Routes>
                <Route 
                    path="/" 
                    element={
                        <MainPage 
                            User={User} 
                            setUser={setUser} 
                            cart={cart} 
                            setCart={setCart}
                            handleLoginSuccess={handleLoginSuccess}
                        />
                    } 
                />

                <Route 
                    path="/admin" 
                    element={
                        <ProtectedAdminRoute>
                            <AdminPanel />
                        </ProtectedAdminRoute>
                    } 
                />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}