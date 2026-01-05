import React, { useEffect, useState } from 'react';
import { auth, users as usersApi } from '../services/api.js';

export default function AdminUserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ fullName: '', email: '', password: '', roleName: 'coder' });
    const [creating, setCreating] = useState(false);

    const loadUsers = async () => {
        try {
            setLoading(true);
            const data = await usersApi.list();
            setUsers(data);
        } catch (e) {
            setError(e?.message || 'Error al cargar usuarios');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            setCreating(true);
            const newUser = await usersApi.create(form);
            setUsers([newUser, ...users]);
            setForm({ fullName: '', email: '', password: '', roleName: 'coder' });
            setShowForm(false);
        } catch (e) {
            alert(e?.message || 'Error al crear usuario');
        } finally {
            setCreating(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('¿Estás seguro de eliminar este usuario?')) return;
        try {
            await usersApi.remove(id);
            setUsers(users.filter(u => u.id !== id));
        } catch (e) {
            alert(e?.message || 'Error al eliminar usuario');
        }
    };

    if (loading) return <div className="py-12 text-center text-gray-500">Cargando usuarios...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Gestión de Usuarios</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    {showForm ? 'Cancelar' : 'Nuevo Usuario'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Nombre Completo</label>
                        <input
                            required
                            className="input"
                            value={form.fullName}
                            onChange={e => setForm({ ...form, fullName: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input
                            required
                            type="email"
                            className="input"
                            value={form.email}
                            onChange={e => setForm({ ...form, email: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Contraseña</label>
                        <input
                            required
                            type="password"
                            className="input"
                            value={form.password}
                            onChange={e => setForm({ ...form, password: e.target.value })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium text-gray-700">Rol</label>
                        <select
                            className="input"
                            value={form.roleName}
                            onChange={e => setForm({ ...form, roleName: e.target.value })}
                        >
                            <option value="coder">Coder</option>
                            <option value="agente">Agente</option>
                            <option value="gestor">Gestor</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="sm:col-span-2">
                        <button disabled={creating} type="submit" className="btn btn-primary w-full">
                            {creating ? 'Creando...' : 'Crear Usuario'}
                        </button>
                    </div>
                </form>
            )}

            {error && (
                <div className="bg-red-50 border-l-4 border-red-400 p-4 text-red-700">
                    {error}
                </div>
            )}

            <div className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rol</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{user.fullName}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-600">{user.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role?.name === 'admin' ? 'bg-purple-100 text-purple-800' :
                                        user.role?.name === 'gestor' ? 'bg-blue-100 text-blue-800' :
                                            'bg-green-100 text-green-800'
                                        }`}>
                                        {user.role?.name || user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className="text-red-600 hover:text-red-900 transition-colors"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
