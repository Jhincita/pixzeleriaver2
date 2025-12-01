import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// import './Login.css'; 

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/v1/auth/authenticate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('token', data.token);
        // Guardamos el rol si viene en la respuesta, si no, asumimos que si entró como admin es admin
        // (Tu backend actual devuelve solo el token, pero para efectos visuales sirve)
        sessionStorage.setItem('user', JSON.stringify({ 
            username: formData.username, 
            role: formData.username === 'admin' ? 'ADMIN' : 'CLIENTE' 
        }));
        
        if (onLogin) onLogin();
        navigate('/menu');
      } else {
        setError('Credenciales incorrectas');
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Iniciar Sesión</h2>
      {error && <p className="error" style={{color: 'red'}}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        {/* CAMBIO CLAVE AQUÍ: type="text" en vez de "email" */}
        <input 
          type="text" 
          placeholder="Usuario o Correo" 
          value={formData.username}
          onChange={(e) => setFormData({...formData, username: e.target.value})}
          required 
        />
        
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          required 
        />
        
        <button type="submit" disabled={loading} style={{cursor: 'pointer'}}>
          {loading ? 'Cargando...' : 'Entrar'}
        </button>
      </form>
      
      <p>¿No tienes cuenta? <Link to="/signup">Regístrate</Link></p>
    </div>
  );
};

export default Login;