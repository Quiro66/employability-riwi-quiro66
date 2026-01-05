import React, { useEffect, useState } from 'react';
import { vacancies as vacancyApi, auth } from '../services/api.js';

import CreateVacancyForm from './CreateVacancyForm.jsx';

export default function AdminVacancyList() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);

    const load = async () => {
        try {
            setLoading(true);
            const data = await vacancyApi.listAdmin();
            setItems(data);
        } catch (e) {
            setError(e?.message || 'Error al cargar las vacantes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('¿Estás seguro de eliminar esta vacante?')) return;
        try {
            await vacancyApi.remove(id);
            setItems(items.filter(v => v.id !== id));
        } catch (e) {
            alert(e?.message || 'Error al eliminar');
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            await vacancyApi.updateStatus(id, !currentStatus);
            setItems(items.map(v => v.id === id ? { ...v, isActive: !currentStatus } : v));
        } catch (e) {
            alert(e?.message || 'Error al actualizar estado');
        }
    };

    if (loading) return <div className="py-12 text-center text-gray-500">Cargando...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Gestión de Vacantes</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    {showForm ? 'Cancelar' : 'Nueva Vacante'}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <CreateVacancyForm onCreated={() => {
                        setShowForm(false);
                        load();
                    }} />
                </div>
            )}

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Empresa</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cupos</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {items.map((vac) => (
                            <tr key={vac.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{vac.title}</div>
                                    <div className="text-sm text-gray-500">{vac.location}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{vac.company}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${vac.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                        {vac.isActive ? 'Activa' : 'Inactiva'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{vac.maxSlots}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                    <button onClick={() => toggleStatus(vac.id, vac.isActive)} className="text-blue-600 hover:text-blue-900">
                                        {vac.isActive ? 'Desactivar' : 'Activar'}
                                    </button>
                                    <button onClick={() => handleDelete(vac.id)} className="text-red-600 hover:text-red-900">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
