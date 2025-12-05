import "./Menu.css";
import MenuImage from "../components/MenuImage";
import { getPizzas } from "../services/api";
import React, { useState, useEffect } from "react";

export default function Menu({ cart, setCart }) {
    const [menuItems, setMenuItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPizzas = async () => {
            try {
                const response = await getPizzas();
                setMenuItems(response.data);
            } catch (error) {
                console.error("Error cargando el menú:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPizzas();
    }, []);

    const addToCart = (item) => {
        const exists = cart.find(pizza => pizza.id === item.id);
        if (exists) {
            setCart(cart.map(pizza => pizza.id === item.id ? { ...pizza, quantity: pizza.quantity + 1 } : pizza));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const decreaseFromCart = (item) => {
        const exists = cart.find(pizza => pizza.id === item.id);
        if (!exists) return;
        if (exists.quantity === 1) {
            setCart(cart.filter(pizza => pizza.id !== item.id));
        } else {
            setCart(cart.map(pizza => pizza.id === item.id ? { ...pizza, quantity: pizza.quantity - 1 } : pizza));
        }
    };

    const getQuantity = (id) => {
        const item = cart.find(pizza => pizza.id === id);
        return item ? item.quantity : 0;
    };

    if (loading) return <div style={{padding: "20px", textAlign: "center"}}>Cargando pizzas del horno... 🍕🔥</div>;

    return (
        <div>
            <h2>Menú de Pizzas (Desde DB)</h2>
            {menuItems.length === 0 ? (
                <p>No hay pizzas disponibles hoy :(</p>
            ) : (
                <ul className="menu-list">
                    {menuItems.map((item) => (
                        <li key={item.id} className="menu-item">
                            <MenuImage
                                normalSrc={item.imageUrl} 
                                pixelSrc={item.pixelImageUrl}
                                alt={item.name}
                            />
                            <div>
                                <h3>{item.name}</h3>
                                <h2>${item.price}</h2>
                                
                                {/* Mostramos ingredientes si vienen de la DB */}
                                {item.ingredients && (
                                    <p style={{fontSize: "0.8em", color: "#666"}}>
                                        {item.ingredients.map(ing => ing.name).join(", ")}
                                    </p>
                                )}

                                <div className="buttons">
                                    <button className="buttons-minus" onClick={() => decreaseFromCart(item)}>-</button>
                                    <span className="quantity">{getQuantity(item.id)}</span>
                                    <button className="button-plus" onClick={() => addToCart(item)}>+</button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}