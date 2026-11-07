import EmptyState from '@/Components/EmptyState';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import RoleShell from '@/Layouts/RoleShell';
import { PaginatedData, User } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

interface ManajemenUserProps {
    filters?: {
        search?: string;
        role?: string;
        is_active?: boolean;
    };
    users: PaginatedData<User>;
}

export default function ManajemenUser({
    filters = {},
    users,
}: ManajemenUserProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || '');

    // Modals state
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [resettingUser, setResettingUser] = useState<User | null>(null);

    // Form: Tambah User
    const createForm = useForm({
        name: '',
        email: '',
        role: 'mahasiswa',
        password: '',
        password_confirmation: '',
        student_number: '',
        employee_number: '',
        program: '',
        phone: '',
        is_active: true,
    });

    // Form: Edit User
    const editForm = useForm({
        name: '',
        email: '',
        role: 'mahasiswa',
        student_number: '',
        employee_number: '',
        program: '',
        phone: '',
        is_active: true,
    });

    // Form: Reset Password
    const passwordForm = useForm({
        password: '',
        password_confirmation: '',
    });

    const handleFilter = (newSearch: string, newRole: string) => {
        router.get(
            route('admin.users'),
            {
                search: newSearch || undefined,
                role: newRole || undefined,
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const handleCreateSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        createForm.post(route('admin.users.store'), {
            preserveScroll: true,
            onSuccess: () => {
                setShowCreateModal(false);
                createForm.reset();
            },
        });
    };

    const handleEditOpen = (user: User) => {
        setEditingUser(user);
        editForm.setData({
            name: user.name,
            email: user.email,
            role: user.role,
            student_number: user.student_number || '',
            employee_number: user.employee_number || '',
            program: user.program || '',
            phone: user.phone || '',
            is_active: user.is_active ?? true,
        });
    };

    const handleEditSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!editingUser) return;
        editForm.patch(route('admin.users.update', editingUser.id), {
            preserveScroll: true,
            onSuccess: () => {
                setEditingUser(null);
            },
        });
    };

    const handlePasswordSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        if (!resettingUser) return;
        passwordForm.put(route('admin.users.password', resettingUser.id), {
            preserveScroll: true,
            onSuccess: () => {
                setResettingUser(null);
                passwordForm.reset();
            },
        });
    };

    const items = users?.data || [];

    return (
        <>
            <Head title="Manajemen Pengguna (Admin)" />
            <RoleShell
                role="Admin"
                title="Manajemen Pengguna & Hak Akses"
                subtitle="Daftar akun mahasiswa, staf kemahasiswaan, dan administrator sistem."
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard') },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
                    { label: 'Rekap & Statistik', href: route('admin.rekap') },
                    { label: 'Manajemen User', href: route('admin.users'), active: true },
                    { label: 'Profil Admin', href: route('admin.profil') },
                ]}
                actions={
                    <button
                        type="button"
                        onClick={() => setShowCreateModal(true)}
                        className="inline-flex min-h-[38px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                    >
                        + Tambah User Baru
                    </button>
                }
            >
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                    {/* Filters */}
                    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="relative flex-1 md:max-w-md">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    handleFilter(e.target.value, roleFilter);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                placeholder="Cari nama, email, NIM, atau NIP..."
                            />
                        </div>
                        <div className="w-full md:w-56">
                            <select
                                value={roleFilter}
                                onChange={(e) => {
                                    setRoleFilter(e.target.value);
                                    handleFilter(search, e.target.value);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                            >
                                <option value="">Semua Peran / Role</option>
                                <option value="mahasiswa">Mahasiswa</option>
                                <option value="kemahasiswaan">Kemahasiswaan (Staf)</option>
                                <option value="admin">Administrator</option>
                            </select>
                        </div>
                    </div>

                    {/* Users List */}
                    {items.length === 0 ? (
                        <EmptyState
                            title="Tidak ada pengguna ditemukan"
                            description="Tidak ada pengguna yang cocok dengan kriteria pencarian atau filter peran saat ini."
                        />
                    ) : (
                        <div className="space-y-3">
                            {items.map((user) => (
                                <div
                                    key={user.id}
                                    className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-5 transition hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-slate-700"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-base font-bold text-slate-900 dark:text-white">
                                                {user.name}
                                            </span>
                                            <span
                                                className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                                    user.role === 'admin'
                                                        ? 'border-blue-200/80 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300'
                                                        : user.role === 'kemahasiswaan'
                                                          ? 'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-300'
                                                          : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                                }`}
                                            >
                                                {user.role}
                                            </span>
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                                    user.is_active
                                                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
                                                }`}
                                            >
                                                {user.is_active ? 'Aktif' : 'Non-Aktif'}
                                            </span>
                                        </div>
                                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                                            <span>Email: {user.email}</span>
                                            {user.student_number && <span>NIM: {user.student_number}</span>}
                                            {user.employee_number && <span>NIP: {user.employee_number}</span>}
                                            {user.program && <span>Prodi: {user.program}</span>}
                                            {user.phone && <span>Telp: {user.phone}</span>}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleEditOpen(user)}
                                            className="inline-flex min-h-[36px] items-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Edit Data
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setResettingUser(user)}
                                            className="inline-flex min-h-[36px] items-center rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Reset Password
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {users?.links && users.links.length > 3 && (
                        <div className="mt-6 flex flex-wrap justify-center gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                            {users.links.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.url || '#'}
                                    preserveScroll
                                    className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl px-3 text-xs font-semibold transition ${
                                        link.active
                                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                                            : link.url
                                              ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                                              : 'cursor-not-allowed text-slate-400 dark:text-slate-600'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Modal Tambah User */}
                <Modal show={showCreateModal} onClose={() => setShowCreateModal(false)}>
                    <form onSubmit={handleCreateSubmit} className="p-6">
                        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Tambah Akun Pengguna Baru
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Lengkapi data identitas dan kredensial akses pengguna.
                            </p>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div>
                                <InputLabel value="Nama Lengkap *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="text"
                                    value={createForm.data.name}
                                    onChange={(e) => createForm.setData('name', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={createForm.errors.name} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Alamat Email *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="email"
                                    value={createForm.data.email}
                                    onChange={(e) => createForm.setData('email', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={createForm.errors.email} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Peran / Role *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <select
                                    value={createForm.data.role}
                                    onChange={(e) => createForm.setData('role', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                >
                                    <option value="mahasiswa">Mahasiswa</option>
                                    <option value="kemahasiswaan">Kemahasiswaan</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <InputLabel value="NIM / NIP (Opsional)" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="text"
                                    value={createForm.data.role === 'mahasiswa' ? createForm.data.student_number : createForm.data.employee_number}
                                    onChange={(e) => {
                                        if (createForm.data.role === 'mahasiswa') {
                                            createForm.setData('student_number', e.target.value);
                                        } else {
                                            createForm.setData('employee_number', e.target.value);
                                        }
                                    }}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                />
                            </div>

                            <div>
                                <InputLabel value="Kata Sandi *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="password"
                                    value={createForm.data.password}
                                    onChange={(e) => createForm.setData('password', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={createForm.errors.password} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Konfirmasi Sandi *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="password"
                                    value={createForm.data.password_confirmation}
                                    onChange={(e) => createForm.setData('password_confirmation', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setShowCreateModal(false)}
                                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={createForm.processing}
                                className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                            >
                                {createForm.processing ? 'Menyimpan...' : 'Simpan Akun'}
                            </button>
                        </div>
                    </form>
                </Modal>

                {/* Modal Edit User */}
                <Modal show={editingUser !== null} onClose={() => setEditingUser(null)}>
                    <form onSubmit={handleEditSubmit} className="p-6">
                        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Edit Data Akun: {editingUser?.name}
                            </h3>
                        </div>

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div>
                                <InputLabel value="Nama Lengkap *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="text"
                                    value={editForm.data.name}
                                    onChange={(e) => editForm.setData('name', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={editForm.errors.name} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Alamat Email *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="email"
                                    value={editForm.data.email}
                                    onChange={(e) => editForm.setData('email', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={editForm.errors.email} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Peran / Role *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <select
                                    value={editForm.data.role}
                                    onChange={(e) => editForm.setData('role', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                >
                                    <option value="mahasiswa">Mahasiswa</option>
                                    <option value="kemahasiswaan">Kemahasiswaan</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <InputLabel value="Status Keaktifan" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <select
                                    value={editForm.data.is_active ? '1' : '0'}
                                    onChange={(e) => editForm.setData('is_active', e.target.value === '1')}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                >
                                    <option value="1">Akun Aktif</option>
                                    <option value="0">Akun Dinonaktifkan</option>
                                </select>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setEditingUser(null)}
                                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={editForm.processing}
                                className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                            >
                                {editForm.processing ? 'Menyimpan...' : 'Perbarui Akun'}
                            </button>
                        </div>
                    </form>
                </Modal>

                {/* Modal Reset Password */}
                <Modal show={resettingUser !== null} onClose={() => setResettingUser(null)}>
                    <form onSubmit={handlePasswordSubmit} className="p-6">
                        <div className="border-b border-slate-100 pb-3 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Reset Password: {resettingUser?.name}
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Tetapkan password baru untuk akun pengguna ini.
                            </p>
                        </div>

                        <div className="mt-4 space-y-3">
                            <div>
                                <InputLabel value="Password Baru *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="password"
                                    value={passwordForm.data.password}
                                    onChange={(e) => passwordForm.setData('password', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                                <InputError message={passwordForm.errors.password} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel value="Konfirmasi Password Baru *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    type="password"
                                    value={passwordForm.data.password_confirmation}
                                    onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                                    required
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setResettingUser(null)}
                                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={passwordForm.processing}
                                className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                            >
                                {passwordForm.processing ? 'Menyimpan...' : 'Reset Password'}
                            </button>
                        </div>
                    </form>
                </Modal>
            </RoleShell>
        </>
    );
}
