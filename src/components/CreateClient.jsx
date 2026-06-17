import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const CreateClient = ({ addClient }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    edad: '',
    correo: '',
    telefono: '',
    ciudad: '',
    profesion: '',
    descripcion: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { nombre, edad, correo, telefono, ciudad, profesion, descripcion } = formData;
    if (!nombre || !edad || !correo || !telefono || !ciudad || !profesion || !descripcion) {
      setError('Todos los campos son obligatorios. Por favor complétalos.');
      return;
    }
    if (isNaN(edad) || Number(edad) <= 0) {
      setError('La edad debe ser un número válido mayor que 0.');
      return;
    }

    const newClient = {
      ...formData,
      edad: Number(edad),
    };
    addClient(newClient);
    navigate('/');
  };

  return (
    <div>
      <h2>Crear nuevo cliente</h2>
      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label>Nombre completo *</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: María Rodríguez"
          />
        </div>
        <div className="form-group">
          <label>Edad *</label>
          <input
            type="number"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
            placeholder="28"
          />
        </div>
        <div className="form-group">
          <label>Correo electrónico *</label>
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            placeholder="cliente@email.com"
          />
        </div>
        <div className="form-group">
          <label>Teléfono *</label>
          <input
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={handleChange}
            placeholder="+34 600 000 000"
          />
        </div>
        <div className="form-group">
          <label>Ciudad *</label>
          <input
            type="text"
            name="ciudad"
            value={formData.ciudad}
            onChange={handleChange}
            placeholder="Barcelona"
          />
        </div>
        <div className="form-group">
          <label>Profesión *</label>
          <input
            type="text"
            name="profesion"
            value={formData.profesion}
            onChange={handleChange}
            placeholder="Ingeniera de software"
          />
        </div>
        <div className="form-group">
          <label>Descripción *</label>
          <textarea
            name="descripcion"
            rows="3"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Breve descripción del cliente..."
          ></textarea>
        </div>

        {error && <div className="error">{error}</div>}

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary">
            Guardar cliente
          </button>
          <Link to="/" className="btn btn-secondary">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
};

export default CreateClient;