import { useState, useEffect } from 'react';
import '../pages/Menu.css'; // Descomenta si usas CSS externo

// DATOS DE RESPALDO (Por si la BD está vacía)
const DEFAULT_PIZZAS = [
  { id: 1, name: "Pizza Margherita", price: 8000, ingredients: [{name: "Masa Tradicional"}, , {name: "Salsa de Tomate"},{name: "Tomate"}, {name: "Queso Mozzarella"}] },
  { id: 2, name: "Pizza Pepperoni", price: 9000, ingredients: [{name: "Salsa"}, {name: "Queso"}, {name: "Pepperoni"}] },
  { id: 3, name: "Pizza Vegetariana", price: 8500, ingredients: [{name: "Salsa"}, {name: "Tomate"}, {name: "Cebolla"}, {name: "Pimiento"}] }
];

const Menu = ({ cart, setCart }) => {
  const [pizzas, setPizzas] = useState(DEFAULT_PIZZAS); // Iniciamos con datos por defecto
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/v1/pizzas')
      .then(res => {
        if (!res.ok) throw new Error("Error fetching menu");
        return res.json();
      })
      .then(data => {
        if (data.length > 0) {
          console.log("Cargando menú desde BD:", data);
          setPizzas(data); // Solo reemplazamos si hay datos reales
        } else {
          console.warn("BD vacía, usando menú por defecto.");
        }
      })
      .catch(err => console.error("Usando menú offline", err))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = (pizza) => {
    const currentCart = JSON.parse(sessionStorage.getItem('cart')) || [];
    
    currentCart.push({
      id: pizza.id, // OJO: Si usas el menú por defecto, este ID debe existir en la BD para que el pedido funcione
      name: pizza.name,
      price: pizza.price || 8000, // Precio por defecto si la BD no lo trae
      type: 'MENU'
    });
    
    sessionStorage.setItem('cart', JSON.stringify(currentCart));
    
    // Actualizamos el estado global si existe
    if (setCart) setCart([...currentCart]);
    
    alert(`${pizza.name} agregada al carrito!`);
  };

  return (
    <div className="menu-container" style={{ padding: '20px', color: '#333' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Nuestro Menú</h1>
      
      <div className="pizza-grid" style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '20px', 
          justifyContent: 'center' 
      }}>
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="pizza-card" style={{ 
              border: '1px solid #ddd', 
              borderRadius: '10px', 
              padding: '15px', 
              width: '250px',
              backgroundColor: 'white',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              textAlign: 'center'
          }}>
            <div style={{ fontSize: '60px', marginBottom: '10px' }}>🍕</div>
            <h3>{pizza.name}</h3>
            
            {/* Lista de ingredientes */}
            <p style={{ color: '#666', fontSize: '0.9em', margin: '10px 0' }}>
               {pizza.ingredients ? pizza.ingredients.map(i => i.name).join(", ") : "Queso y Salsa"}
            </p>

            <div style={{ fontSize: '1.2em', fontWeight: 'bold', margin: '10px 0', color: '#e63946' }}>
                ${(pizza.price || 8000).toLocaleString("es-CL")}
            </div>

            <button 
                onClick={() => addToCart(pizza)}
                style={{ 
                    padding: '10px 20px', 
                    backgroundColor: '#e63946', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                Agregar al Carrito
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;