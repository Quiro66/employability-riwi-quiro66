import React, { useState } from 'react';
import CreateVacancyForm from './CreateVacancyForm.jsx';

export default function AdminDashboard({ user }) {
    return (
        <div className="space-y-8">
            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Panel de Administración</h2>
                <p className="text-gray-600 mb-6">Bienvenido, {user.fullName}. Desde aquí puedes gestionar toda la plataforma.</p>

                <div className="grid md:grid-cols-3 gap-4">
                    <a href="/admin/vacancies" className="block p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors border border-blue-100 group">
                        <h3 className="font-bold text-blue-900 mb-2 group-hover:text-blue-700">Gestionar Vacantes</h3>
                        <p className="text-sm text-blue-700">Crear, editar y eliminar ofertas de empleo.</p>
                    </a>

                    <a href="/admin/applications" className="block p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors border border-purple-100 group">
                        <h3 className="font-bold text-purple-900 mb-2 group-hover:text-purple-700">Gestionar Postulaciones</h3>
                        <p className="text-sm text-purple-700">Revisar y actualizar estado de candidatos.</p>
                    </a>

                    <a href="/admin/users" className="block p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-100 group">
                        <h3 className="font-bold text-green-900 mb-2 group-hover:text-green-700">Gestionar Usuarios</h3>
                        <p className="text-sm text-green-700">Administrar cuentas y roles de usuario.</p>
                    </a>
                </div>
            </section>

            <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h3>
                <div className="max-w-2xl">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Publicar nueva vacante</h4>
                    <CreateVacancyForm onCreated={() => window.location.href = '/admin/vacancies'} />
                </div>
            </section>
        </div>
    );
}
