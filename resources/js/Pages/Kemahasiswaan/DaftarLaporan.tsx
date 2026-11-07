import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, PaginatedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface DaftarLaporanProps {
    filters?: {
        search?: string;
        status?: string;
        category?: string;
    };
    aspirations: PaginatedData<AspirationItem>;
}

export default function DaftarLaporan({
    filters = {},
    aspirations,
}: DaftarLaporanProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const handleFilter = (newSearch: string, newStatus: string) => {
        router.get(
            route('kemahasiswaan.laporan'),
            {
                search: newSearch || undefined,
                status: newStatus || undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const items = aspirations?.data || [];

    const exportParams = new URLSearchParams();
    if (search) exportParams.set('search', search);
    if (status) exportParams.set('status', status);
    const exportCsvUrl = `${route('kemahasiswaan.laporan.export')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;
    const exportPdfUrl = `${route('kemahasiswaan.laporan.export.pdf')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;

    return (
        <>
            <Head title="Daftar Pengaduan Masuk - Kemahasiswaan" />
            <RoleShell
                role="Kemahasiswaan"
                title="Daftar Pengaduan & Aspirasi Masuk"
                subtitle="Kelola seluruh berkas aspirasi mahasiswa yang memerlukan disposisi dan tindak lanjut operasional."
                navItems={[
                    { label: 'Dashboard', href: route('kemahasiswaan.dashboard') },
                    { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan'), active: true },
                    { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index') },
                    { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai') },
                    { label: 'Profil Petugas', href: route('kemahasiswaan.profil') },
                ]}
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <a
                            href={exportCsvUrl}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            <svg className="h-4 w-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                            </svg>
                            Ekspor CSV (Excel)
                        </a>
                        <a
                            href={exportPdfUrl}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                        >
                            <svg className="h-4 w-4 text-rose-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                            </svg>
                            Cetak PDF
                        </a>
                    </div>
                }
            >
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/90">
                    {/* SaaS Filter Bar per DESIGN.md Section 7.7 */}
                    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="relative flex-1 md:max-w-md">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    handleFilter(e.target.value, status);
                                }}
                                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-xs text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                                placeholder="Cari nomor tiket, judul laporan, nama pelapor..."
                            />
                        </div>
                        <div className="w-full md:w-56">
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    handleFilter(search, e.target.value);
                                }}
                                className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-xs text-slate-900 shadow-sm transition focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:focus:border-blue-500"
                            >
                                <option value="">Semua Status Operasional</option>
                                <option value="menunggu">Menunggu Peninjauan</option>
                                <option value="diproses">Sedang Diproses</option>
                                <option value="ditindaklanjuti">Ditindaklanjuti</option>
                                <option value="selesai">Selesai</option>
                                <option value="ditolak">Ditolak</option>
                            </select>
                        </div>
                    </div>

                    {/* Table / List Container */}
                    {items.length === 0 ? (
                        <EmptyState
                            title="Tidak ada berkas laporan ditemukan"
                            description="Belum ada laporan masuk yang sesuai dengan kata kunci pencarian atau status terpilih saat ini."
                        />
                    ) : (
                        <div className="space-y-3">
                            {items.map((report) => (
                                <div
                                    key={report.id}
                                    className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-blue-300 md:flex-row md:items-center md:justify-between dark:border-slate-800 dark:bg-slate-950/40 dark:hover:border-slate-700"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                                {report.tracking_number}
                                            </span>
                                            <span className="text-slate-300 dark:text-slate-600">·</span>
                                            <span className="text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                                                {report.type}
                                            </span>
                                            <span className="text-slate-300 dark:text-slate-600">·</span>
                                            <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                                {report.category}
                                            </span>
                                            <span className="text-slate-300 dark:text-slate-600">·</span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                                {new Date(report.created_at).toLocaleDateString('id-ID', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>
                                        <div className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                                            {report.title}
                                        </div>
                                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                            Pelapor:{' '}
                                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                                                {report.is_anonymous ? 'Identitas Dirahasiakan (Anonim)' : (report.reporter_name || 'Mahasiswa Terdaftar')}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge status={report.status} />
                                        <Link
                                            href={route('kemahasiswaan.detail', { aspiration: report.id })}
                                            className="inline-flex min-h-[38px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                                        >
                                            Proses Laporan
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {aspirations?.links && aspirations.links.length > 3 && (
                        <div className="mt-6 flex flex-wrap justify-center gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
                            {aspirations.links.map((link, idx) => (
                                <Link
                                    key={idx}
                                    href={link.url || '#'}
                                    preserveScroll
                                    className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl px-3 text-xs font-semibold transition ${
                                        link.active
                                            ? 'bg-blue-600 text-white dark:bg-blue-500'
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
            </RoleShell>
        </>
    );
}
