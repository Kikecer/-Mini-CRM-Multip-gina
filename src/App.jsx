import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ClientList from './components/ClientList.jsx';
import ClientDetail from './components/ClientDetail.jsx';
import CreateClient from './components/CreateClient.jsx';

function App() {
  const [clients, setClients] = useState([
    {
      id: 1,
      nombre: 'Ana García',
      edad: 32,
      correo: 'ana.garcia@email.com',
      telefono: '555-1234',
      ciudad: 'Madrid',
      profesion: 'Diseñadora UX',
      descripcion: 'Apasionada por el diseño centrado en personas. 8 años de experiencia.',
    },
    {
      id: 2,
      nombre: 'Carlos López',
      edad: 45,
      correo: 'carlos.lopez@email.com',
      telefono: '555-5678',
      ciudad: 'Barcelona',
      profesion: 'Arquitecto',
      descripcion: 'Especialista en sostenibilidad y eficiencia energética.',
    },
    {
      id: 3,
      nombre: 'Laura Martínez',
      edad: 28,
      correo: 'laura.martinez@email.com',
      telefono: '555-9876',
      ciudad: 'Valencia',
      profesion: 'Desarrolladora Full Stack',
      descripcion: 'Me encanta React y el código limpio.',
    },
  ]);

  const addClient = (newClient) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setClients([...clients, { ...newClient, id }]);
  };

  const deleteClient = (id) => {
    const confirmDelete = window.confirm('¿Estás seguro de que deseas eliminar este cliente?');
    if (confirmDelete) {
      setClients(clients.filter(client => client.id !== id));
    }
  };

  return (
    <div className="container">
      <h1>📋 CRM Clientes</h1>
      <Routes>
        <Route path="/" element={<ClientList clients={clients} deleteClient={deleteClient} />} />
        <Route path="/cliente/:id" element={<ClientDetail clients={clients} deleteClient={deleteClient} />} />
        <Route path="/crear" element={<CreateClient addClient={addClient} />} />
      </Routes>
    </div>
  );
}

export default App;