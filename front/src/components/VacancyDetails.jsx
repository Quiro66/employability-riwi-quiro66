import React, { useEffect, useState } from 'react';
import { vacancies as vacancyApi, auth, applications as appsApi } from '../services/api.js';

export default function VacancyDetails({ id }) {
    const [vacancy, setVacancy] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [applyLoading, setApplyLoading] = useState(false);
    const [applySuccess, setApplySuccess] = useState('');
    const [applyError, setApplyError] = useState('');

    const [hasApplied, setHasApplied] = useState(false);
    const [isCoder, setIsCoder] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const [vacancyData, myApps] = await Promise.all([
                    vacancyApi.findOne(id),
                    auth.isAuthenticated() ? appsApi.mine().catch(() => []) : Promise.resolve([])
                ]);

                setVacancy(vacancyData);

                if (auth.isAuthenticated()) {
                    setIsCoder(auth.hasRole('coder') || auth.hasRole('agente'));
                    const alreadyApplied = myApps.some(app =>
                        (app.vacancy?.id === id) || (app.vacancyId === id)
                    );
                    setHasApplied(alreadyApplied);
                }
            } catch (e) {
                setError(e?.message || 'Error al cargar la vacante');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [id]);

    const handleApply = async () => {
        setApplyError('');
        setApplySuccess('');

        if (!auth.isAuthenticated()) {
            window.location.href = `/?redirect=${encodeURIComponent(window.location.pathname)}`;
            return;
        }

        if (!isCoder) {
            setApplyError('Solo los usuarios con rol "coder" pueden postularse.');
            return;
        }

        try {
            setApplyLoading(true);
            await vacancyApi.apply(id);
            // setApplySuccess('¡Postulación exitosa!'); // Optional: remove success message if button change is enough
            setHasApplied(true);
        } catch (e) {
            setApplyError(e?.message || 'Error al postularse');
        } finally {
            setApplyLoading(false);
        }
    };

    if (loading) return <div className="py-12 text-center text-gray-500">Cargando detalles...</div>;
    if (error) return <div className="bg-red-50 p-4 rounded-lg text-red-700">{error}</div>;
    if (!vacancy) return <div className="py-12 text-center text-gray-500">No se encontró la vacante.</div>;

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden">
            <div className="bg-blue-600 p-8 text-white">
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-3xl font-bold">{vacancy.title}</h1>
                        <p className="text-blue-100 mt-2 text-lg">{vacancy.company} • {vacancy.location}</p>
                    </div>
                    <span className="bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-medium">
                        {vacancy.modality}
                    </span>
                </div>
            </div>

            <div className="p-8 grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-2">Descripción del puesto</h2>
                        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                            {vacancy.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-3">Tecnologías requeridas</h2>
                        <div className="flex flex-wrap gap-2">
                            {(typeof vacancy.technologies === 'string' ? vacancy.technologies.split(',') : vacancy.technologies || []).map((t) => (
                                <span key={t} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">
                                    {t.trim()}
                                </span>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold text-gray-900 mb-3">Habilidades blandas</h2>
                        <div className="flex flex-wrap gap-2">
                            {(typeof vacancy.softSkills === 'string' ? vacancy.softSkills.split(',') : vacancy.softSkills || []).map((s) => (
                                <span key={s} className="px-3 py-1 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium border border-gray-200">
                                    {s.trim()}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Detalles</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="text-xs text-gray-400">Seniority</div>
                                <div className="font-semibold text-gray-900">{vacancy.seniority}</div>
                            </div>
                            <div>
                                <div className="text-xs text-gray-400">Salario</div>
                                <div className="font-semibold text-gray-900">${vacancy.salary?.toLocaleString()}</div>
                            </div>
                            <div>
                                <div className="text-xs text-gray-400">Cupos totales</div>
                                <div className="font-semibold text-gray-900">{vacancy.maxSlots}</div>
                            </div>
                        </div>

                        <div className="mt-8">
                            {applyError && <div className="mb-4 text-sm text-red-600 font-medium">{applyError}</div>}

                            <button
                                onClick={handleApply}
                                disabled={applyLoading || hasApplied || vacancy.maxSlots <= 0}
                                className={`w-full py-3 px-4 rounded-xl font-bold transition-all ${hasApplied
                                    ? 'bg-green-100 text-green-700 border border-green-200 cursor-default'
                                    : vacancy.maxSlots <= 0
                                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-95'
                                    }`}
                            >
                                {hasApplied
                                    ? '✓ Postulado'
                                    : vacancy.maxSlots <= 0
                                        ? 'Sin cupos'
                                        : applyLoading
                                            ? 'Procesando...'
                                            : 'Postularme ahora'}
                            </button>
                        </div>
                    </div>

                    <a href="/vacancies" className="block text-center text-sm text-gray-500 hover:text-blue-600 transition-colors">
                        ← Volver al listado
                    </a>
                </div>
            </div>
        </div>
    );
}
