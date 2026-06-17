import React from 'react';
import { Link } from 'react-router-dom';

const ClientList = ({ clients, deleteClient }) => {
  const handleDelete = (e, id) => {
    e.preventDefault();        
    deleteClient(id);
  };

  return (
    <div>
      <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
        <Link to="/crear" className="btn btn-primary">
          + Nuevo Cliente
        </Link>
      </div>

      <h2>Todos los clientes</h2>
      <div className="client-grid">
        {clients.map((client) => (
          <div key={client.id} className="client-card-wrapper">
            <Link
              to={`/cliente/${client.id}`}
              style={{ textDecoration: 'none' }}
            >
              <div className="client-card">
                <div className="client-name">{client.nombre}</div>
                <div className="client-info">
                  <span>📧 Correo:</span> {client.correo}
                </div>
                <div className="client-info">
                  <span>🏙️ Ciudad:</span> {client.ciudad}
                </div>
                <div className="client-info">
                  <span>💼 Profesión:</span> {client.profesion}
                </div>
              </div>
            </Link>
            <button
              className="btn btn-danger"
              onClick={(e) => handleDelete(e, client.id)}
            >
              🗑️ Eliminar
            </button>
          </div>
        ))}
      </div>
      {clients.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '2rem' }}>
          No hay clientes aún. ¡Crea uno!
        </p>
      )}
    </div>
  );
};

export default ClientList;