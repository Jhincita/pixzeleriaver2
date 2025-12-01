import Window from "../components/Window";
import CheckoutResult from "./CheckoutResult";

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(sessionStorage.getItem('cart')) || [];
    setCartItems(items);
  }, []);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handlePagar = async () => {
    const token = sessionStorage.getItem('token');
    
    if (!token) {
      alert("Debes iniciar sesión para confirmar el pedido.");
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) return;

    try {
      // Preparamos los IDs para el backend. 
      // El backend espera: { menuPizzaIds: [1, 2, 3] }
      const pizzaIds = cartItems.map(item => item.id);

      const response = await fetch('http://localhost:8080/api/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // ¡Token JWT!
        },
        body: JSON.stringify({
          menuPizzaIds: pizzaIds
        })
      });

      if (response.ok) {
        alert("¡Pedido Enviado a la Cocina! \nGracias por tu compra.");
        sessionStorage.removeItem('cart'); 
        navigate('/checkout-result'); 
        window.location.reload(); 
      } else {
        alert("Error al procesar el pedido en el servidor.");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    }
  };

  return (
    <div className="cart-page">
      <h1>Tu Pedido</h1>
      {cartItems.length === 0 ? <p>Carrito vacío :(</p> : (
        <ul>
          {cartItems.map((item, idx) => (
            <li key={idx}>
              <strong>{item.name}</strong> - ${item.price}
              {item.description && <small> ({item.description})</small>}
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total}</h3>
      {cartItems.length > 0 && (
        <button onClick={handlePagar}>Confirmar y Pagar</button>
      )}
    </div>
  );
};

export default CartPage;