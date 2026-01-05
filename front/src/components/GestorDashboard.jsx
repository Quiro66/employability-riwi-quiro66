import React, { useState } from 'react';
import CreateVacancyForm from './CreateVacancyForm.jsx';

export default function GestorDashboard({ user }) {
    return (
        <div className="space-y-8">
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Panel de Gestión</h2>
                <p className="text-gray-600 mb-6">Hola, {user.fullName}. Aquí puedes administrar vacantes y postulaciones.</p>

                <div className="grid md:grid-cols-2 gap-4">
                    <a href="/admin/vacancies" className="block p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors border border-blue-100 group">
                        <h3 className="font-bold text-blue-900 mb-2 group-hover:text-blue-700">Gestionar Vacantes</h3>
                        <p className="text-sm text-blue-700">Publicar y administrar ofertas activas.</p>
                    </a>

                    <a href="/admin/applications" className="block p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors border border-purple-100 group">
                        <h3 className="font-bold text-purple-900 mb-2 group-hover:text-purple-700">Revisar Postulaciones</h3>
                        <p className="text-sm text-purple-700">Evaluar candidatos y actualizar estados.</p>
                    </a>
                </div>
            </section>

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Publicar Vacante</h3>
                <div className="max-w-2xl">
                    <CreateVacancyForm onCreated={() => window.location.href = '/admin/vacancies'} />
                </div>
            </section>
        </div>
    );
}
