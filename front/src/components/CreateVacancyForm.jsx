import React, { useState } from 'react';
import { vacancies as vacancyApi } from '../services/api.js';

const initial = {
  title: '',
  company: '',
  technologies: '',
  seniority: 'Junior',
  location: '',
  modality: 'remote',
  description: '',
  maxSlots: 1,
  salary: 0,
  softSkills: '',
};

export default function CreateVacancyForm({ onCreated }) {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: (name === 'maxSlots' || name === 'salary') ? Number(value) : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      setLoading(true);
      const payload = {
        title: form.title,
        company: form.company,
        technologies: form.technologies,
        seniority: form.seniority,
        location: form.location,
        modality: form.modality,
        description: form.description,
        maxSlots: form.maxSlots,
        salary: form.salary,
        softSkills: form.softSkills,
      };
      await vacancyApi.create(payload);
      setSuccess('Vacante creada');
      setForm(initial);
      if (onCreated) onCreated();
    } catch (e) {
      setError(e?.message || 'Error al crear vacante');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-lg shadow p-6 grid md:grid-cols-2 gap-4">
      {error && <div className="md:col-span-2 bg-red-50 border-l-4 border-red-400 p-3 text-sm text-red-700">{error}</div>}
      {success && <div className="md:col-span-2 bg-green-50 border-l-4 border-green-400 p-3 text-sm text-green-700">{success}</div>}

      <div>
        <label className="block text-sm font-medium text-gray-700">Título</label>
        <input name="title" className="input mt-1" value={form.title} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Empresa</label>
        <input name="company" className="input mt-1" value={form.company} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Tecnologías (coma separadas)</label>
        <input name="technologies" className="input mt-1" value={form.technologies} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Seniority</label>
        <select name="seniority" className="input mt-1" value={form.seniority} onChange={onChange}>
          <option>Junior</option>
          <option>Mid</option>
          <option>Senior</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Ubicación</label>
        <input name="location" className="input mt-1" value={form.location} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Modalidad</label>
        <select name="modality" className="input mt-1" value={form.modality} onChange={onChange}>
          <option value="remote">Remoto</option>
          <option value="hybrid">Híbrido</option>
          <option value="onsite">Presencial</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Salario</label>
        <input type="number" name="salary" className="input mt-1" value={form.salary} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Soft Skills (coma separadas)</label>
        <input name="softSkills" className="input mt-1" value={form.softSkills} onChange={onChange} required />
      </div>
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea name="description" className="input mt-1" rows={4} value={form.description} onChange={onChange} required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Cupos máximos</label>
        <input type="number" min={1} name="maxSlots" className="input mt-1" value={form.maxSlots} onChange={onChange} required />
      </div>
      <div className="md:col-span-2 flex justify-end">
        <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Creando...' : 'Crear vacante'}</button>
      </div>
    </form>
  );
}
