import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import RoleShell from '@/Layouts/RoleShell';
import { SawCriterionItem } from '@/types';
import { Head, useForm, router } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

interface KriteriaSawProps {
    criteria: SawCriterionItem[];
    totalWeight: number;
    isValidTotal: boolean;
}

export default function KriteriaSaw({
    criteria = [],
    totalWeight = 0,
    isValidTotal = false,
}: KriteriaSawProps) {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingCriterion, setEditingCriterion] = useState<SawCriterionItem | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    // Form Tambah Kriteria
    const createForm = useForm({
        code: '',
        name: '',
        type: 'benefit',
        weight: '0.20',
        description: '',
        scale_min: 1,
        scale_max: 5,
    });

    // Form Edit Kriteria
    const editForm = useForm({
        code: '',
        name: '',
        type: 'benefit',
        weight: '0.20',
        description: '',
        scale_min: 1,
        scale_max: 5,
    });

    const handleCreate: FormEventHandler = (e) => {
        e.preventDefault();
        createForm.post(route('admin.saw.kriteria.store'), {
            preserveScroll: true,
            onSuccess: () => {
                setIsCreateModalOpen(false);
                createForm.reset();
            },
        });
    };

    const handleOpenEdit = (criterion: SawCriterionItem) => {
        setEditingCriterion(criterion);
        editForm.setData({
            code: criterion.code,
            name: criterion.name,
            type: criterion.type,
            weight: criterion.weight.toString(),
            description: criterion.description || '',
            scale_min: criterion.scale_min,
            scale_max: criterion.scale_max,
        });
    };

    const handleUpdate: FormEventHandler = (e) => {
        e.preventDefault();
        if (!editingCriterion) return;
        editForm.patch(route('admin.saw.kriteria.update', editingCriterion.id), {
            preserveScroll: true,
            onSuccess: () => {
                setEditingCriterion(null);
            },
        });
    };

    const confirmDelete = () => {
        if (!deletingId) return;
        router.delete(route('admin.saw.kriteria.destroy', deletingId), {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <>
            <Head title="Manajemen Kriteria SAW - Sistem Pendukung Keputusan" />
            <RoleShell
                role="Admin"
                title="Kriteria & Bobot SAW (SPK)"
                subtitle="Konfigurasi kriteria evaluasi, penetapan bobot preferensi (total 100%), dan klasifikasi atribut benefit/cost."
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard') },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index'), active: true },
                    { label: 'Rekapitulasi Laporan', href: route('admin.rekap') },
                    { label: 'Statistik & Analitik (DSS)', href: route('admin.statistik') },
                    { label: 'Manajemen User', href: route('admin.users') },
                    { label: 'Profil Admin', href: route('admin.profil') },
                ]}
                actions={
                    <button
                        type="button"
                        onClick={() => setIsCreateModalOpen(true)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                        </svg>
                        Tambah Kriteria
                    </button>
                }
            >
                {/* Info Baris Validasi Bobot */}
                <div className={`mb-6 rounded-2xl border p-4 shadow-sm sm:p-5 ${
                    isValidTotal
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:text-emerald-200'
                        : 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-200'
                }`}>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${
                                isValidTotal
                                    ? 'bg-emerald-600 text-white dark:bg-emerald-500'
                                    : 'bg-amber-600 text-white dark:bg-amber-500'
                            }`}>
                                {isValidTotal ? (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                    </svg>
                                )}
                            </div>
                            <div>
                                <h4 className="text-sm font-bold">
                                    {isValidTotal
                                        ? 'Konfigurasi Bobot SAW Valid (Total Tepat 1.00 / 100%)'
                                        : 'Perhatian: Total Bobot Kriteria Belum Memenuhi Ketentuan SAW'}
                                </h4>
                                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                                    Metode Simple Additive Weighting (SAW) mensyaratkan jumlah seluruh bobot kriteria bernilai tepat 1.00 (100%).
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Akumulasi:</span>
                            <span className={`rounded-xl px-3 py-1 font-mono text-sm font-extrabold ${
                                isValidTotal
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                                    : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                            }`}>
                                {totalWeight} ({Math.round(totalWeight * 100)}%)
                            </span>
                        </div>
                    </div>
                </div>

                {/* Penjelasan Singkat Benefit vs Cost */}
                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-blue-200/80 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
                        <div className="flex items-center gap-2 font-bold text-blue-700 dark:text-blue-400">
                            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-xs uppercase dark:bg-blue-950 dark:text-blue-300">Benefit</span>
                            <span className="text-sm">Nilai Semakin Besar = Semakin Baik</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            Kriteria yang sifatnya menguntungkan atau mencerminkan kebutuhan penanganan mendesak (contoh: Tingkat Urgensi, Dampak Mahasiswa, Frekuensi Keluhan). 
                        </p>
                    </div>

                    <div className="rounded-2xl border border-rose-200/80 bg-white/90 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/90">
                        <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-400">
                            <span className="rounded-md bg-rose-100 px-2 py-0.5 text-xs uppercase dark:bg-rose-950 dark:text-rose-300">Cost</span>
                            <span className="text-sm">Nilai Semakin Kecil = Semakin Baik</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            Kriteria yang sifatnya biaya atau kendala (contoh: Kebutuhan Anggaran Biaya). Semakin rendah biayanya, semakin diprioritaskan untuk segera dieksekusi. 
                        </p>
                    </div>
                </div>

                {/* Tabel Kriteria */}
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-700 dark:text-slate-200">
                            <thead className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                                <tr>
                                    <th className="px-5 py-3.5">Kode</th>
                                    <th className="px-5 py-3.5">Nama Kriteria</th>
                                    <th className="px-5 py-3.5">Sifat / Jenis</th>
                                    <th className="px-5 py-3.5">Bobot (W)</th>
                                    <th className="px-5 py-3.5">Persentase</th>
                                    <th className="px-5 py-3.5">Skala Nilai</th>
                                    <th className="px-5 py-3.5 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {criteria.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-5 py-8 text-center text-slate-500">
                                            Belum ada kriteria SAW yang ditambahkan.
                                        </td>
                                    </tr>
                                ) : (
                                    criteria.map((c) => (
                                        <tr key={c.id} className="transition hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                                            <td className="whitespace-nowrap px-5 py-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                                                {c.code}
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="font-bold text-slate-900 dark:text-white">{c.name}</div>
                                                {c.description && (
                                                    <div className="mt-0.5 max-w-md text-[11px] text-slate-500 dark:text-slate-400">
                                                        {c.description}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                                    c.type === 'benefit'
                                                        ? 'border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300'
                                                        : 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300'
                                                }`}>
                                                    {c.type}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-mono font-bold text-slate-900 dark:text-white">
                                                {c.weight}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-600 dark:text-slate-300">
                                                {Math.round(c.weight * 100)}%
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-slate-500 dark:text-slate-400">
                                                {c.scale_min} s.d. {c.scale_max}
                                            </td>
                                            <td className="whitespace-nowrap px-5 py-4 text-right">
                                                <div className="flex items-center justify-end gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleOpenEdit(c)}
                                                        className="inline-flex min-h-[32px] items-center rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeletingId(c.id)}
                                                        className="inline-flex min-h-[32px] items-center rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-900/60"
                                                    >
                                                        Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Modal Tambah Kriteria */}
                <Modal show={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            Tambah Kriteria SAW Baru
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                            Tentukan kode kriteria (misal: C6), nama, sifat penilaian, dan bobot preferensi.
                        </p>

                        <form onSubmit={handleCreate} className="mt-5 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="create_code" value="Kode Kriteria *" />
                                    <input
                                        id="create_code"
                                        type="text"
                                        value={createForm.data.code}
                                        onChange={(e) => createForm.setData('code', e.target.value)}
                                        placeholder="Contoh: C1"
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        required
                                    />
                                    <InputError message={createForm.errors.code} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="create_type" value="Sifat Kriteria *" />
                                    <select
                                        id="create_type"
                                        value={createForm.data.type}
                                        onChange={(e) => createForm.setData('type', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="benefit">Benefit (Nilai Besar = Baik)</option>
                                        <option value="cost">Cost (Nilai Kecil = Baik)</option>
                                    </select>
                                    <InputError message={createForm.errors.type} className="mt-1" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="create_name" value="Nama Kriteria *" />
                                <input
                                    id="create_name"
                                    type="text"
                                    value={createForm.data.name}
                                    onChange={(e) => createForm.setData('name', e.target.value)}
                                    placeholder="Contoh: Tingkat Urgensi Masalah"
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    required
                                />
                                <InputError message={createForm.errors.name} className="mt-1" />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div>
                                    <InputLabel htmlFor="create_weight" value="Bobot (0.01 - 1.0) *" />
                                    <input
                                        id="create_weight"
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        max="1"
                                        value={createForm.data.weight}
                                        onChange={(e) => createForm.setData('weight', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        required
                                    />
                                    <InputError message={createForm.errors.weight} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="create_min" value="Skala Min" />
                                    <input
                                        id="create_min"
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={createForm.data.scale_min}
                                        onChange={(e) => createForm.setData('scale_min', parseInt(e.target.value, 10))}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="create_max" value="Skala Max" />
                                    <input
                                        id="create_max"
                                        type="number"
                                        min="2"
                                        max="100"
                                        value={createForm.data.scale_max}
                                        onChange={(e) => createForm.setData('scale_max', parseInt(e.target.value, 10))}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="create_desc" value="Deskripsi / Panduan Penilaian" />
                                <textarea
                                    id="create_desc"
                                    rows={3}
                                    value={createForm.data.description}
                                    onChange={(e) => createForm.setData('description', e.target.value)}
                                    placeholder="Jelaskan indikator penilaian (misal: 1 = rendah, 5 = sangat tinggi)..."
                                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                />
                                <InputError message={createForm.errors.description} className="mt-1" />
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={createForm.processing}
                                    className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                                >
                                    {createForm.processing ? 'Menyimpan...' : 'Simpan Kriteria'}
                                </button>
                            </div>
                        </form>
                    </div>
                </Modal>

                {/* Modal Edit Kriteria */}
                <Modal show={editingCriterion !== null} onClose={() => setEditingCriterion(null)}>
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            Edit Kriteria {editingCriterion?.code}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                            Perbarui nama kriteria, tipe benefit/cost, dan bobot perhitungan preferensi.
                        </p>

                        <form onSubmit={handleUpdate} className="mt-5 space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="edit_code" value="Kode Kriteria *" />
                                    <input
                                        id="edit_code"
                                        type="text"
                                        value={editForm.data.code}
                                        onChange={(e) => editForm.setData('code', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        required
                                    />
                                    <InputError message={editForm.errors.code} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_type" value="Sifat Kriteria *" />
                                    <select
                                        id="edit_type"
                                        value={editForm.data.type}
                                        onChange={(e) => editForm.setData('type', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="benefit">Benefit (Nilai Besar = Baik)</option>
                                        <option value="cost">Cost (Nilai Kecil = Baik)</option>
                                    </select>
                                    <InputError message={editForm.errors.type} className="mt-1" />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="edit_name" value="Nama Kriteria *" />
                                <input
                                    id="edit_name"
                                    type="text"
                                    value={editForm.data.name}
                                    onChange={(e) => editForm.setData('name', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    required
                                />
                                <InputError message={editForm.errors.name} className="mt-1" />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-3">
                                <div>
                                    <InputLabel htmlFor="edit_weight" value="Bobot (0.01 - 1.0) *" />
                                    <input
                                        id="edit_weight"
                                        type="number"
                                        step="0.01"
                                        min="0.01"
                                        max="1"
                                        value={editForm.data.weight}
                                        onChange={(e) => editForm.setData('weight', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        required
                                    />
                                    <InputError message={editForm.errors.weight} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_min" value="Skala Min" />
                                    <input
                                        id="edit_min"
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={editForm.data.scale_min}
                                        onChange={(e) => editForm.setData('scale_min', parseInt(e.target.value, 10))}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_max" value="Skala Max" />
                                    <input
                                        id="edit_max"
                                        type="number"
                                        min="2"
                                        max="100"
                                        value={editForm.data.scale_max}
                                        onChange={(e) => editForm.setData('scale_max', parseInt(e.target.value, 10))}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <InputLabel htmlFor="edit_desc" value="Deskripsi / Panduan Penilaian" />
                                <textarea
                                    id="edit_desc"
                                    rows={3}
                                    value={editForm.data.description}
                                    onChange={(e) => editForm.setData('description', e.target.value)}
                                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                />
                                <InputError message={editForm.errors.description} className="mt-1" />
                            </div>

                            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => setEditingCriterion(null)}
                                    className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                                >
                                    {editForm.processing ? 'Menyimpan...' : 'Perbarui Kriteria'}
                                </button>
                            </div>
                        </form>
                    </div>
                </Modal>

                {/* Modal Konfirmasi Hapus */}
                <Modal show={deletingId !== null} onClose={() => setDeletingId(null)}>
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            Konfirmasi Hapus Kriteria
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            Menghapus kriteria ini akan menghapus seluruh data penilaian aspirasi terkait pada kriteria ini. Apakah Anda yakin ingin melanjutkan?
                        </p>
                        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setDeletingId(null)}
                                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={confirmDelete}
                                className="min-h-[40px] rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-500"
                            >
                                Ya, Hapus Kriteria
                            </button>
                        </div>
                    </div>
                </Modal>
            </RoleShell>
        </>
    );
}
