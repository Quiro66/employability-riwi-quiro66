import React, { useEffect, useState } from 'react';
import { auth } from '../services/api.js';
import AdminDashboard from './AdminDashboard.jsx';
import GestorDashboard from './GestorDashboard.jsx';
import CoderDashboard from './CoderDashboard.jsx';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.isAuthenticated()) {
      window.location.href = '/?redirect=' + encodeURIComponent('/dashboard');
      return;
    }
    setUser(auth.currentUser());
    setLoading(false);
  }, []);

  if (loading) return <div className="py-12 text-center text-gray-500">Cargando...</div>;
  if (!user) return null;

  const role = user.role?.name || user.role;

  if (role === 'admin') {
    return <AdminDashboard user={user} />;
  }

  if (role === 'gestor') {
    return <GestorDashboard user={user} />;
  }

  if (role === 'coder' || role === 'agente') {
    return <CoderDashboard user={user} />;
  }

  // Fallback for unknown roles
  return (
    <div className="text-center py-12">
      <h2 className="text-xl font-bold text-gray-900">Rol desconocido</h2>
      <p className="text-gray-600">Tu usuario no tiene un rol asignado correctamente.</p>
    </div>
  );
}
