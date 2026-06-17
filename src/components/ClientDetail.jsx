import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const ClientDetail = ({ clients, deleteClient }) => {
  const { id } = useParams();
  const clientId = Number(id);
  const client = clients.find((c) => c.id === clientId);
  const navigate = useNavigate();

  const handleDelete = () => {
    deleteClient(clientId);
    navigate('/');     
  };

  if (!client) {
    return (
      <div>
        <h2>Cliente no encontrado</h2>
        <Link to="/" className="btn btn-secondary">
          ← Volver al listado
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="detail-card">
        <h2>Detalle del cliente</h2>
        <div className="detail-field">
          <div className="detail-label">ID:</div>
          <div className="detail-value">{client.id}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Nombre:</div>
          <div className="detail-value">{client.nombre}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Edad:</div>
          <div className="detail-value">{client.edad}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Correo:</div>
          <div className="detail-value">{client.correo}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Teléfono:</div>
          <div className="detail-value">{client.telefono}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Ciudad:</div>
          <div className="detail-value">{client.ciudad}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Profesión:</div>
          <div className="detail-value">{client.profesion}</div>
        </div>
        <div className="detail-field">
          <div className="detail-label">Descripción:</div>
          <div className="detail-value">{client.descripcion}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <Link to="/" className="btn btn-secondary">
          ← Volver al listado
        </Link>
        <button className="btn btn-danger" onClick={handleDelete}>
          🗑️ Eliminar cliente
        </button>
      </div>
    </div>
  );
};

export default ClientDetail;