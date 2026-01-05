import React, { useState } from 'react';
import { vacancies as vacancyApi } from '../services/api.js';

export default function VacancyCard({ vacancy, onApplied }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleApply = async () => {
    setError('');
    setSuccess('');
    const token = localStorage.getItem('token');
    if (!token) {
      const redirect = encodeURIComponent(window.location.pathname);
      window.location.href = `/?redirect=${redirect}`;
      return;
    }
    try {
      setLoading(true);
      await vacancyApi.apply(vacancy.id);
      setSuccess('¡Postulación exitosa!');
      if (onApplied) onApplied(vacancy.id);
    } catch (e) {
      const msg = e?.message || 'Error al postularse';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <a href={`/vacancies/${vacancy.id}`} className="hover:text-blue-600 transition-colors">
              <h3 className="text-lg font-semibold text-gray-900">{vacancy.title}</h3>
            </a>
            <p className="text-sm text-gray-600 mt-1">
              {vacancy.company} • {vacancy.location} • {vacancy.modality}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(typeof vacancy.technologies === 'string' ? vacancy.technologies.split(',') : vacancy.technologies || []).map((t) => (
                <span key={t} className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${vacancy.seniority?.toLowerCase() === 'junior'
              ? 'bg-green-100 text-green-800'
              : vacancy.seniority?.toLowerCase() === 'mid'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-red-100 text-red-800'
              }`}>
              {vacancy.seniority}
            </span>
            <div className="mt-2 text-sm text-gray-500">Cupos: {vacancy.maxSlots}</div>
          </div>
        </div>
        {vacancy.description && (
          <p className="mt-3 text-sm text-gray-700 overflow-hidden text-ellipsis">{vacancy.description}</p>
        )}
        <div className="mt-4 flex items-center justify-end gap-3">
          {error && <span className="text-sm text-red-600">{error}</span>}
          {success && <span className="text-sm text-green-700">{success}</span>}
          <button
            onClick={handleApply}
            disabled={loading || vacancy.maxSlots <= 0}
            className={`btn ${vacancy.maxSlots <= 0 ? 'btn-outline text-gray-500 cursor-not-allowed' : 'btn-primary'
              }`}
          >
            {vacancy.maxSlots <= 0 ? 'Sin cupos' : loading ? 'Postulando...' : 'Postularme'}
          </button>
        </div>
      </div>
    </div>
  );
}
