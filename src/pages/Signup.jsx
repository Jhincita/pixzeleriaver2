import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    region: '',
    comuna: ''
  });
  const [loading, setLoading] = useState(false);

  // Lógica simple de regiones (Visual por ahora)
  const regiones = [
    { name: "Metropolitana", comunas: ["Santiago", "Providencia", "Maipú"] },
    { name: "Valparaíso", comunas: ["Viña del Mar", "Valparaíso"] }
  ];
  const [comunasDisponibles, setComunasDisponibles] = useState([]);

  const handleRegionChange = (e) => {
    const region = e.target.value;
    setFormData({...formData, region, comuna: ''});
    const selected = regiones.find(r => r.name === region);
    setComunasDisponibles(selected ? selected.comunas : []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    try {
      // CONEXIÓN REAL AL BACKEND
      const response = await fetch('http://localhost:8080/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          username: formData.email, // Usamos email como username
          password: formData.password,
          role: 'CLIENTE'
        })
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('token', data.token); // Auto-login
        alert("¡Cuenta creada con éxito!");
        navigate('/menu');
      } else {
        alert("Error al registrarse. Puede que el usuario ya exista.");
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Registro</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nombre" onChange={e => setFormData({...formData, firstName: e.target.value})} required />
        <input type="text" placeholder="Apellido" onChange={e => setFormData({...formData, lastName: e.target.value})} required />
        <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
        
        {/* Selectores de Región (Visuales) */}
        <select onChange={handleRegionChange} required>
          <option value="">Selecciona Región</option>
          {regiones.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
        </select>
        <select onChange={e => setFormData({...formData, comuna: e.target.value})} required disabled={!formData.region}>
          <option value="">Selecciona Comuna</option>
          {comunasDisponibles.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <input type="password" placeholder="Contraseña" onChange={e => setFormData({...formData, password: e.target.value})} required />
        <input type="password" placeholder="Confirmar Contraseña" onChange={e => setFormData({...formData, confirmPassword: e.target.value})} required />
        
        <button type="submit" disabled={loading}>{loading ? 'Registrando...' : 'Registrarse'}</button>
      </form>
    </div>
  );
};

export default Signup;