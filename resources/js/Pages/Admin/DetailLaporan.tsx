import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SawEvaluationCard from '@/Components/SawEvaluationCard';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, AspirationStatus, SawCriterionItem } from '@/types';
import { Head, router, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

interface AdminDetailLaporanProps {
    aspiration: AspirationItem;
    sawCriteria?: SawCriterionItem[];
}

export default function AdminDetailLaporan({ aspiration, sawCriteria = [] }: AdminDetailLaporanProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const { data, setData, patch, processing, errors, recentlySuccessful, reset } = useForm({
        title: aspiration.title || '',
        type: (aspiration.type as string) || 'aspirasi',
        category: aspiration.category || 'Akademik',
        subcategory: aspiration.subcategory || '',
        priority: aspiration.priority || 1,
        status: (aspiration.status as string) || 'menunggu',
        body: aspiration.body || '',
        resolution_note: aspiration.resolution_note || '',
        rejection_reason: aspiration.rejection_reason || '',
    });

    const handleUpdateReport: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('admin.laporan.update', aspiration.id), {
            preserveScroll: true,
            onSuccess: () => {
                setIsEditing(false);
            },
        });
    };

    const handleDelete = () => {
        setIsDeleting(true);
        router.delete(route('admin.laporan.destroy', aspiration.id), {
            onFinish: () => {
                setIsDeleting(false);
                setConfirmDelete(false);
            },
        });
    };

    return (
        <>
            <Head title={`Admin: Detail Laporan ${aspiration.tracking_number}`} />
            <RoleShell
                role="Admin"
                title={`Audit Laporan: ${aspiration.tracking_number}`}
                subtitle="Pemeriksaan integritas data pengaduan, informasi pelapor, dan riwayat penanganan."
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard') },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
                    { label: 'Rekapitulasi Laporan', href: route('admin.rekap') },
                    { label: 'Statistik & Analitik (DSS)', href: route('admin.statistik') },
                    { label: 'Manajemen User', href: route('admin.users') },
                    { label: 'Profil Admin', href: route('admin.profil') },
                ]}
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                if (isEditing) {
                                    reset();
                                }
                                setIsEditing(!isEditing);
                            }}
                            className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition ${
                                isEditing
                                    ? 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                    : 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 dark:hover:bg-blue-900/60'
                            }`}
                        >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                            </svg>
                            {isEditing ? 'Batal Edit' : 'Edit Laporan'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setConfirmDelete(true)}
                            className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-900/60"
                        >
                            Hapus Laporan
                        </button>
                    </div>
                }
            >
                {/* Form Edit Laporan Admin */}
                {isEditing && (
                    <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 shadow-sm dark:border-blue-900/60 dark:bg-blue-950/20 sm:p-7">
                        <div className="flex items-center justify-between border-b border-blue-200/80 pb-3 dark:border-blue-800/60">
                            <div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    Edit Data Laporan (Audit & Manajemen Admin)
                                </h3>
                                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                                    Sebagai administrator, Anda memiliki wewenang untuk mengoreksi rincian laporan civitas akademika, menyesuaikan kategori, prioritas, status, serta isi pengaduan.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    reset();
                                    setIsEditing(false);
                                }}
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/50 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                                aria-label="Tutup form edit"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleUpdateReport} className="mt-5 space-y-5">
                            {/* Baris 1: Judul Laporan */}
                            <div>
                                <InputLabel htmlFor="edit_title" value="Judul Laporan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <input
                                    id="edit_title"
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    placeholder="Masukkan judul laporan..."
                                    required
                                />
                                <InputError message={errors.title} className="mt-1" />
                            </div>

                            {/* Baris 2: Jenis Laporan, Kategori, Subkategori */}
                            <div className="grid gap-4 sm:grid-cols-3">
                                <div>
                                    <InputLabel htmlFor="edit_type" value="Jenis Laporan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <select
                                        id="edit_type"
                                        value={data.type}
                                        onChange={(e) => setData('type', e.target.value as any)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="aspirasi">Aspirasi</option>
                                        <option value="pengaduan">Pengaduan</option>
                                    </select>
                                    <InputError message={errors.type} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_category" value="Kategori *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <select
                                        id="edit_category"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="Akademik">Akademik</option>
                                        <option value="Fasilitas">Fasilitas</option>
                                        <option value="Keuangan">Keuangan</option>
                                        <option value="Kemahasiswaan">Kemahasiswaan</option>
                                        <option value="Organisasi/Kegiatan">Organisasi/Kegiatan</option>
                                        <option value="Pelayanan">Pelayanan</option>
                                        <option value="Teknologi/Sistem Informasi">Teknologi/Sistem Informasi</option>
                                        <option value="Lainnya">Lainnya</option>
                                    </select>
                                    <InputError message={errors.category} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_subcategory" value="Subkategori (Opsional)" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <input
                                        id="edit_subcategory"
                                        type="text"
                                        value={data.subcategory}
                                        onChange={(e) => setData('subcategory', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        placeholder="Contoh: AC Gedung B, SIAKAD..."
                                    />
                                    <InputError message={errors.subcategory} className="mt-1" />
                                </div>
                            </div>

                            {/* Baris 3: Prioritas & Status */}
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <InputLabel htmlFor="edit_priority" value="Prioritas Penanganan" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <select
                                        id="edit_priority"
                                        value={data.priority}
                                        onChange={(e) => setData('priority', parseInt(e.target.value, 10))}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="1">1 - Prioritas Rendah</option>
                                        <option value="2">2 - Prioritas Normal</option>
                                        <option value="3">3 - Prioritas Menengah</option>
                                        <option value="4">4 - Prioritas Tinggi</option>
                                        <option value="5">5 - Prioritas Sangat Mendesak</option>
                                    </select>
                                    <InputError message={errors.priority} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="edit_status" value="Status Laporan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <select
                                        id="edit_status"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value as any)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="menunggu">Menunggu</option>
                                        <option value="diproses">Diproses</option>
                                        <option value="ditindaklanjuti">Ditindaklanjuti</option>
                                        <option value="selesai">Selesai</option>
                                        <option value="ditolak">Ditolak</option>
                                    </select>
                                    <InputError message={errors.status} className="mt-1" />
                                </div>
                            </div>

                            {/* Baris 4: Isi Laporan */}
                            <div>
                                <InputLabel htmlFor="edit_body" value="Isi Lengkap Laporan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                <textarea
                                    id="edit_body"
                                    rows={5}
                                    value={data.body}
                                    onChange={(e) => setData('body', e.target.value)}
                                    className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                    placeholder="Tuliskan isi atau deskripsi lengkap aspirasi/pengaduan..."
                                    required
                                />
                                <InputError message={errors.body} className="mt-1" />
                            </div>

                            {/* Conditional: Catatan Selesai */}
                            {data.status === 'selesai' && (
                                <div>
                                    <InputLabel htmlFor="edit_resolution_note" value="Catatan Penyelesaian Laporan" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <textarea
                                        id="edit_resolution_note"
                                        rows={3}
                                        value={data.resolution_note}
                                        onChange={(e) => setData('resolution_note', e.target.value)}
                                        className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        placeholder="Penjelasan bagaimana pengaduan/aspirasi telah tuntas diselesaikan..."
                                    />
                                    <InputError message={errors.resolution_note} className="mt-1" />
                                </div>
                            )}

                            {/* Conditional: Alasan Ditolak */}
                            {data.status === 'ditolak' && (
                                <div>
                                    <InputLabel htmlFor="edit_rejection_reason" value="Alasan Penolakan Laporan" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <textarea
                                        id="edit_rejection_reason"
                                        rows={3}
                                        value={data.rejection_reason}
                                        onChange={(e) => setData('rejection_reason', e.target.value)}
                                        className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                                        placeholder="Alasan mengapa laporan ditolak (misal: informasi tidak valid, duplikat, dll)..."
                                    />
                                    <InputError message={errors.rejection_reason} className="mt-1" />
                                </div>
                            )}

                            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-blue-200/60 pt-4 dark:border-blue-800/40">
                                {recentlySuccessful && (
                                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                        </svg>
                                        Data laporan berhasil diperbarui.
                                    </span>
                                )}
                                <button
                                    type="button"
                                    onClick={() => {
                                        reset();
                                        setIsEditing(false);
                                    }}
                                    className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                                >
                                    Batal
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Perubahan Laporan'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    {/* Panel Kiri: Konten Laporan & Audit Pelapor */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                                <div>
                                    <div className="inline-flex items-center gap-2 rounded-lg border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-xs font-bold font-mono text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                                        {aspiration.tracking_number}
                                    </div>
                                    <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                                        {aspiration.title}
                                    </h2>
                                </div>
                                <div className="flex items-center gap-2">
                                    {aspiration.priority && (
                                        <span className="rounded-lg border border-purple-200 bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700 dark:border-purple-800/60 dark:bg-purple-950/40 dark:text-purple-300">
                                            Prioritas {aspiration.priority}
                                        </span>
                                    )}
                                    <StatusBadge status={aspiration.status as AspirationStatus} />
                                </div>
                            </div>

                            <dl className="mt-6 grid grid-cols-2 gap-4 border-b border-slate-100 pb-6 text-xs sm:grid-cols-4 dark:border-slate-800">
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Jenis Laporan</dt>
                                    <dd className="mt-1 font-semibold uppercase text-slate-900 dark:text-white">{aspiration.type}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Kategori</dt>
                                    <dd className="mt-1 font-semibold text-slate-900 dark:text-white">{aspiration.category}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Subkategori</dt>
                                    <dd className="mt-1 font-semibold text-slate-900 dark:text-white">{aspiration.subcategory || '-'}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Status Privasi</dt>
                                    <dd className="mt-1">
                                        {aspiration.is_anonymous ? (
                                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                                                Anonim Operasional
                                            </span>
                                        ) : (
                                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">Terbuka</span>
                                        )}
                                    </dd>
                                </div>
                            </dl>

                            {/* Data Mahasiswa untuk Audit Administrator */}
                            <div className="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    Data Pelapor (Audit Pengawasan Admin)
                                </h3>
                                {aspiration.student ? (
                                    <dl className="mt-3 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                                        <div>
                                            <dt className="font-medium text-slate-500 dark:text-slate-400">Nama Mahasiswa</dt>
                                            <dd className="mt-0.5 font-bold text-slate-900 dark:text-white">{aspiration.student.name}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-medium text-slate-500 dark:text-slate-400">NIM</dt>
                                            <dd className="mt-0.5 font-mono font-semibold text-slate-900 dark:text-white">{aspiration.student.student_number || 'Tidak tercatat'}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-medium text-slate-500 dark:text-slate-400">Email Akun</dt>
                                            <dd className="mt-0.5 text-slate-700 dark:text-slate-300">{aspiration.student.email}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-medium text-slate-500 dark:text-slate-400">Program Studi</dt>
                                            <dd className="mt-0.5 text-slate-700 dark:text-slate-300">{aspiration.student.program || '-'}</dd>
                                        </div>
                                    </dl>
                                ) : (
                                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Data akun pelapor tidak ditemukan.</p>
                                )}
                            </div>

                            {/* Isi Lengkap */}
                            <div className="mt-6 space-y-4">
                                <div>
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Isi Lengkap Laporan
                                    </h3>
                                    <div className="mt-2 whitespace-pre-line rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                                        {aspiration.body}
                                    </div>
                                </div>

                                {aspiration.has_attachment && (
                                    <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
                                        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
                                            <span className="font-medium text-slate-700 dark:text-slate-300">Lampiran berkas bukti dari pelapor</span>
                                            <a
                                                href={route('admin.lampiran', aspiration.id)}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex min-h-[36px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 font-semibold text-white shadow-sm hover:from-blue-500 hover:to-indigo-500"
                                            >
                                                Unduh Lampiran
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Catatan Selesai atau Alasan Ditolak */}
                        {(aspiration.status === 'selesai' || aspiration.status === 'ditolak') && (
                            <div className={`rounded-2xl border p-6 ${
                                aspiration.status === 'selesai'
                                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                                    : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200'
                            }`}>
                                <h3 className="text-base font-bold">
                                    {aspiration.status === 'selesai' ? 'Catatan Penyelesaian Kasus' : 'Alasan Penolakan Kasus'}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed">
                                    {aspiration.status === 'selesai'
                                        ? aspiration.resolution_note || 'Laporan telah tuntas diselesaikan oleh kemahasiswaan.'
                                        : aspiration.rejection_reason || 'Laporan telah ditolak oleh kemahasiswaan.'}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Panel Kanan: Hanya Rekam Jejak Tindak Lanjut */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                            <h3 className="border-b border-slate-100 pb-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                                Rekam Jejak Tindak Lanjut
                            </h3>

                            {(!aspiration.follow_ups || aspiration.follow_ups.length === 0) ? (
                                <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                                    Belum ada data tindak lanjut dari staf kemahasiswaan.
                                </p>
                            ) : (
                                <div className="mt-5 space-y-6">
                                    {aspiration.follow_ups.map((item, idx) => (
                                        <div key={idx} className="relative pl-6 before:absolute before:left-2 before:top-2 before:h-full before:w-0.5 before:bg-slate-200 last:before:hidden dark:before:bg-slate-800">
                                            <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-blue-600 bg-white ring-4 ring-blue-500/20 dark:border-blue-400 dark:bg-slate-900 dark:ring-blue-400/20" />
                                            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/40">
                                                <div className="flex items-center justify-between gap-2">
                                                    <StatusBadge status={item.status} />
                                                    {item.created_at && (
                                                        <span className="text-[11px] text-slate-400">
                                                            {new Date(item.created_at).toLocaleDateString('id-ID', {
                                                                day: 'numeric',
                                                                month: 'short',
                                                                year: 'numeric',
                                                            })}
                                                        </span>
                                                    )}
                                                </div>
                                                {item.staff_name && (
                                                    <div className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                                        Petugas: {item.staff_name}
                                                    </div>
                                                )}
                                                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                                                    {item.response}
                                                </p>
                                                {item.action && (
                                                    <div className="mt-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
                                                        Aksi: {item.action}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Penilaian Kriteria SAW (DSS) - Full Content */}
                {sawCriteria && sawCriteria.length > 0 && (
                    <div className="mt-6">
                        <SawEvaluationCard
                            aspirationId={aspiration.id}
                            criteria={sawCriteria}
                            existingEvaluations={aspiration.saw_evaluations}
                            role="Admin"
                        />
                    </div>
                )}

                {/* Modal Konfirmasi Hapus */}
                <Modal show={confirmDelete} onClose={() => setConfirmDelete(false)}>
                    <div className="p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            Hapus Laporan {aspiration.tracking_number}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                            Tindakan ini akan menghapus seluruh data aspirasi beserta seluruh rekam jejak tindak lanjut secara permanen. Lanjutkan?
                        </p>
                        <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                            <button
                                type="button"
                                onClick={() => setConfirmDelete(false)}
                                className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                            >
                                Batal
                            </button>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="min-h-[40px] rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-rose-500 disabled:opacity-50"
                            >
                                {isDeleting ? 'Menghapus...' : 'Konfirmasi Hapus'}
                            </button>
                        </div>
                    </div>
                </Modal>
            </RoleShell>
        </>
    );
}
