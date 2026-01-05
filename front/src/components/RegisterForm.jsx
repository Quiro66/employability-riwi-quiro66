import React, { useState } from 'react';
import { auth } from '../services/api.js';

export default function RegisterForm() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [redirect, setRedirect] = useState('/');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setRedirect(params.get('redirect') || '/');
    }
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) {
      setError('Las contraseñas no coinciden');
      return;
    }
    try {
      setLoading(true);
      await auth.register({ fullName: form.fullName, email: form.email, password: form.password });
      window.location.href = redirect;
    } catch (e) {
      setError(e?.message || 'Error al registrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Crear cuenta</h2>
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-3 text-sm text-red-700 mb-4">{error}</div>
      )}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
          <input name="fullName" className="input mt-1" value={form.fullName} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Correo</label>
          <input type="email" name="email" className="input mt-1" value={form.email} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Contraseña</label>
          <input type="password" name="password" className="input mt-1" value={form.password} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Confirmar contraseña</label>
          <input type="password" name="confirm" className="input mt-1" value={form.confirm} onChange={onChange} required />
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? 'Creando...' : 'Registrarse'}
        </button>
        <p className="text-sm text-gray-600 text-center">
          ¿Ya tienes cuenta? <a className="text-blue-600" href={`/?redirect=${encodeURIComponent(redirect)}`}>Inicia sesión</a>
        </p>
      </form>
    </div>
  );
}
