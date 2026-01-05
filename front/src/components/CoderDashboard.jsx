import React, { useEffect, useState } from 'react';
import { applications as appsApi } from '../services/api.js';

export default function CoderDashboard({ user }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const load = async () => {
            setError('');
            setLoading(true);
            try {
                const list = await appsApi.mine();
                setItems(Array.isArray(list) ? list : []);
            } catch (e) {
                setError(e?.message || 'Error al cargar tus postulaciones');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    return (
        <div className="space-y-8">
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Mis Postulaciones</h2>
                        <p className="text-gray-600">Hola, {user.fullName}. Aquí está el estado de tus aplicaciones.</p>
                    </div>
                    <a href="/" className="btn btn-primary">Ver más vacantes</a>
                </div>

                {loading ? (
                    <div className="py-12 text-center text-gray-500">Cargando...</div>
                ) : error ? (
                    <div className="bg-red-50 border-l-4 border-red-400 p-4 mt-4">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                ) : items.length === 0 ? (
                    <div className="py-12 text-center bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        <p className="text-gray-500 mb-2">Aún no te has postulado a ninguna vacante.</p>
                        <a href="/" className="text-blue-600 font-medium hover:underline">Explorar vacantes disponibles</a>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {items.map((app) => (
                            <div key={app.id || app._id} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 font-bold text-xl shrink-0">
                                        {app?.vacancy?.title?.charAt(0) || '?'}
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-lg">{app?.vacancy?.title || '-'}</div>
                                        <div className="text-sm text-gray-500 flex items-center gap-2">
                                            <span>{app?.vacancy?.company || ''}</span>
                                            <span>•</span>
                                            <span>{app?.vacancy?.location}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center">
                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full uppercase tracking-wider ${app.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                        app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                            app.status === 'review' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {app.status === 'review' ? 'En Revisión' : app.status || 'pendiente'}
                                    </span>
                                    <div className="text-xs text-gray-400 mt-1 uppercase font-semibold">
                                        Aplicado el {new Date(app.appliedAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
