import React, { useEffect, useState } from 'react';
import { auth } from '../services/api.js';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [redirect, setRedirect] = useState('/');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setRedirect(params.get('redirect') || '/vacancies');
    }
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      console.log('Attempting login...');
      await auth.login({ email, password });
      console.log('Login successful, redirecting to:', redirect);
      const target = redirect && redirect !== '/' ? redirect : '/vacancies';
      window.location.href = target;
    } catch (e) {
      console.error('Login error:', e);
      setError(e?.message || 'Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Iniciar sesión</h2>
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-3 text-sm text-red-700 mb-4">{error}</div>
      )}
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Correo</label>
          <input
            type="email"
            className="input mt-1"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Contraseña</label>
          <input
            type="password"
            className="input mt-1"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={loading}>
          {loading ? 'Ingresando...' : 'Iniciar sesión'}
        </button>
        <p className="text-sm text-gray-600 text-center">
          ¿No tienes cuenta? <a className="text-blue-600" href={`/register?redirect=${encodeURIComponent(redirect)}`}>Regístrate</a>
        </p>
      </form>
    </div>
  );
}
