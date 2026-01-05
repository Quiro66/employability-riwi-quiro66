import React, { useEffect, useState } from 'react';
import { vacancies as vacancyApi } from '../services/api.js';
import VacancyCard from './VacancyCard.jsx';

export default function VacanciesList() {
  const [items, setItems] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [modality, setModality] = useState('all');

  const load = async () => {
    setError('');
    setLoading(true);
    try {
      const data = await vacancyApi.list();
      const list = Array.isArray(data) ? data : [];
      const active = list.filter((v) => v.isActive !== false);
      setItems(active);
      setFiltered(active);
    } catch (e) {
      setError(e?.message || 'Error al cargar las vacantes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    let res = items;
    if (search) {
      const s = search.toLowerCase();
      res = res.filter(v =>
        v.title.toLowerCase().includes(s) ||
        v.company.toLowerCase().includes(s) ||
        v.technologies.toLowerCase().includes(s)
      );
    }
    if (modality !== 'all') {
      res = res.filter(v => v.modality === modality);
    }
    setFiltered(res);
  }, [search, modality, items]);

  if (loading) return <div className="py-12 text-center text-gray-500">Cargando vacantes...</div>;

  if (error) {
    const isConnectionError = error.toLowerCase().includes('fetch') || error.toLowerCase().includes('network');
    return (
      <div className="bg-red-50 border-l-4 border-red-400 p-6 mb-6 rounded-r-2xl">
        <div className="flex items-center gap-3 mb-2">
          <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-lg font-bold text-red-800">Error de conexión</h3>
        </div>
        <p className="text-red-700 mb-4">{error}</p>

        {isConnectionError && (
          <div className="bg-white/50 p-4 rounded-xl text-sm text-red-900 space-y-2 mb-4">
            <p className="font-bold">Sugerencias para solucionar:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Asegúrate de que el backend esté corriendo en el puerto 3003.</li>
              <li>Verifica que tu archivo <code className="bg-red-100 px-1 rounded">.env</code> tenga <code className="bg-red-100 px-1 rounded">PUBLIC_API_URL=http://localhost:3003/api</code>.</li>
              <li>Revisa si hay errores en la terminal del backend.</li>
            </ul>
          </div>
        )}

        <button onClick={load} className="btn btn-primary bg-red-600 hover:bg-red-700 shadow-red-200">
          Reintentar conexión
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex-grow">
          <input
            type="text"
            placeholder="Buscar por título, empresa o tecnología..."
            className="input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="w-full md:w-48">
          <select
            className="input"
            value={modality}
            onChange={(e) => setModality(e.target.value)}
          >
            <option value="all">Todas las modalidades</option>
            <option value="remote">Remoto</option>
            <option value="hybrid">Híbrido</option>
            <option value="onsite">Presencial</option>
          </select>
        </div>
      </div>

      {!filtered.length ? (
        <div className="py-12 text-center text-gray-500 bg-white rounded-2xl border border-dashed border-slate-200">
          No se encontraron vacantes que coincidan con tu búsqueda.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((vac) => (
            <VacancyCard key={vac.id || vac._id} vacancy={{ id: vac.id || vac._id, ...vac }} onApplied={load} />
          ))}
        </div>
      )}
    </div>
  );
}
