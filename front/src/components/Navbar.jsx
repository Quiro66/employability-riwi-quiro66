import React, { useEffect, useState } from 'react';

function getUser() {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [path, setPath] = useState('/');
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPath(window.location.pathname);
      setUser(getUser());
      setIsLoggedIn(!!localStorage.getItem('token'));
      const onPop = () => {
        setPath(window.location.pathname);
        setIsLoggedIn(!!localStorage.getItem('token'));
        setUser(getUser());
      };
      window.addEventListener('popstate', onPop);
      return () => window.removeEventListener('popstate', onPop);
    }
  }, []);

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
  };

  const linkCls = (href) =>
    `inline-flex items-center px-1 pt-1 border-b-2 ${path === href ? 'border-blue-500 text-gray-900' : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
    } text-sm font-medium`;

  return (
    <nav className="bg-white shadow-sm">
      <div className="container">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <a href="/" className="text-xl font-bold text-blue-600">Empleabilidad RIWI</a>
            <div className="hidden sm:flex sm:space-x-8">
              <a href="/vacancies" className={linkCls('/vacancies')}>Vacantes</a>
              {isLoggedIn && (user?.role?.name === 'coder' || user?.role?.name === 'agente' || user?.role === 'coder' || user?.role === 'agente') && (
                <a href="/dashboard" className={linkCls('/dashboard')}>Mis Postulaciones</a>
              )}
              {isLoggedIn && (user?.role?.name === 'admin' || user?.role?.name === 'gestor' || user?.role === 'admin' || user?.role === 'gestor') && (
                <a href="/admin/vacancies" className={linkCls('/admin/vacancies')}>Gestión Vacantes</a>
              )}
              {isLoggedIn && (user?.role?.name === 'admin' || user?.role?.name === 'gestor' || user?.role === 'admin' || user?.role === 'gestor') && (
                <a href="/admin/applications" className={linkCls('/admin/applications')}>Gestión Postulaciones</a>
              )}
              {isLoggedIn && (user?.role?.name === 'admin' || user?.role === 'admin') && (
                <a href="/admin/users" className={linkCls('/admin/users')}>Gestión Usuarios</a>
              )}
            </div>
          </div>

          <div className="hidden sm:flex sm:items-center">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                {user?.fullName && (
                  <span className="text-sm text-gray-700">Hola, {user.fullName.split(' ')[0]}</span>
                )}
                <button onClick={logout} className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">Cerrar sesión</button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <a href="/" className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200">Iniciar sesión</a>
                <a href="/register" className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">Registrarse</a>
              </div>
            )}
          </div>

          <div className="-mr-2 flex items-center sm:hidden">
            <button onClick={() => setIsOpen((v) => !v)} className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={`sm:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="space-y-1 px-2 pt-2 pb-3">
          <a href="/vacancies" className={`block px-3 py-2 rounded-md text-base font-medium ${path === '/vacancies' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>Vacantes</a>
          {isLoggedIn && (user?.role?.name === 'coder' || user?.role?.name === 'agente' || user?.role === 'coder' || user?.role === 'agente') && (
            <a href="/dashboard" className={`block px-3 py-2 rounded-md text-base font-medium ${path === '/dashboard' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>Mis Postulaciones</a>
          )}
          {isLoggedIn && (user?.role?.name === 'admin' || user?.role?.name === 'gestor' || user?.role === 'admin' || user?.role === 'gestor') && (
            <a href="/admin/vacancies" className={`block px-3 py-2 rounded-md text-base font-medium ${path === '/admin/vacancies' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>Gestión Vacantes</a>
          )}
          {isLoggedIn && (user?.role?.name === 'admin' || user?.role?.name === 'gestor' || user?.role === 'admin' || user?.role === 'gestor') && (
            <a href="/admin/applications" className={`block px-3 py-2 rounded-md text-base font-medium ${path === '/admin/applications' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>Gestión Postulaciones</a>
          )}
          {isLoggedIn && (user?.role?.name === 'admin' || user?.role === 'admin') && (
            <a href="/admin/users" className={`block px-3 py-2 rounded-md text-base font-medium ${path === '/admin/users' ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'}`}>Gestión Usuarios</a>
          )}
        </div>
        <div className="border-t px-2 pt-2 pb-3">
          {isLoggedIn ? (
            <button onClick={logout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Cerrar sesión</button>
          ) : (
            <div className="space-y-1">
              <a href="/" className="block w-full px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Iniciar sesión</a>
              <a href="/register" className="block w-full px-3 py-2 rounded-md text-base font-medium text-white bg-blue-600 hover:bg-blue-700 text-center">Registrarse</a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
