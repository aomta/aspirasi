import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, AspirationStatus, PaginatedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface RekapStatistikProps {
    filters?: {
        search?: string;
        category?: string;
        status?: string;
        type?: string;
        program?: string;
        from?: string;
        to?: string;
    };
    summary?: {
        total: number;
        byCategory: Array<{ category: string; total: number }>;
        byStatus: Array<{ status: string; total: number }>;
        byType: Array<{ type: string; total: number }>;
        byProgram: Array<{ label: string; total: number }>;
        byFaculty: Array<{ label: string; total: number }>;
        byPeriod: Array<{ period: string; total: number }>;
    };
    analytics?: {
        total: number;
        completed: number;
        completion_percentage: number;
        average_resolution_hours: number;
        byCategory: Array<{ category: string; total: number }>;
        byStatus: Array<{ status: string; total: number }>;
        byType: Array<{ type: string; total: number }>;
        byProgram: Array<{ label: string; total: number }>;
        byFaculty: Array<{ label: string; total: number }>;
        byPeriod: Array<{ period: string; total: number }>;
    };
    aspirations?: PaginatedData<AspirationItem>;
}

export default function RekapStatistik({
    filters = {},
    summary,
    analytics,
    aspirations,
}: RekapStatistikProps) {
    const isAnalyticsMode = Boolean(analytics && !summary);
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            window.location.pathname,
            { ...filters, search: search || undefined },
            { preserveState: true, preserveScroll: true },
        );
    };

    const totalAspirations = summary?.total ?? analytics?.total ?? 0;
    const categoryDistribution = summary?.byCategory ?? analytics?.byCategory ?? [];
    const statusDistribution = summary?.byStatus ?? analytics?.byStatus ?? [];
    const items = aspirations?.data || [];

    const exportParams = new URLSearchParams();
    if (search || filters.search) exportParams.set('search', search || filters.search || '');
    if (filters.status) exportParams.set('status', filters.status);
    if (filters.type) exportParams.set('type', filters.type);
    if (filters.category) exportParams.set('category', filters.category);
    if (filters.from) exportParams.set('from', filters.from);
    if (filters.to) exportParams.set('to', filters.to);
    if (filters.program) exportParams.set('program', filters.program);
    const exportCsvUrl = `${route('admin.rekap.export')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;
    const exportPdfUrl = `${route('admin.rekap.export.pdf')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;

    return (
        <>
            <Head title={isAnalyticsMode ? 'Statistik & Analitik DSS' : 'Rekapitulasi Laporan Kampus'} />
            <RoleShell
                role="Admin"
                title={isAnalyticsMode ? 'Statistik & Analitik Keputusan (DSS)' : 'Rekapitulasi Laporan Kampus'}
                subtitle={
                    isAnalyticsMode
                        ? 'Indikator kinerja penanganan, durasi rata-rata penyelesaian, dan tren aspirasi.'
                        : 'Ringkasan data menyeluruh, filter periode, dan ekspor dokumen resmi.'
                }
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard') },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
                    { label: 'Rekapitulasi Laporan', href: route('admin.rekap'), active: !isAnalyticsMode },
                    { label: 'Statistik & Analitik (DSS)', href: route('admin.statistik'), active: isAnalyticsMode },
                    { label: 'Manajemen User', href: route('admin.users') },
                    { label: 'Profil Admin', href: route('admin.profil') },
                ]}
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href={isAnalyticsMode ? route('admin.rekap') : route('admin.statistik')}
                            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            {isAnalyticsMode ? 'Lihat Rekapitulasi Data' : 'Lihat Analitik DSS'}
                        </Link>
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
                {/* Metric Summary Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Total Rekap Laporan
                        </div>
                        <div className="mt-2 text-3xl font-extrabold text-blue-600 dark:text-blue-400">
                            {totalAspirations}
                        </div>
                        <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                            Semua data masuk
                        </div>
                    </div>

                    {isAnalyticsMode && analytics ? (
                        <>
                            <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Tingkat Penyelesaian
                                </div>
                                <div className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                    {analytics.completion_percentage}%
                                </div>
                                <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                                    {analytics.completed} dari {analytics.total} tuntas
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Waktu Rata-Rata Selesai
                                </div>
                                <div className="mt-2 text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                                    {Math.round(analytics.average_resolution_hours)} Jam
                                </div>
                                <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                                    {(analytics.average_resolution_hours / 24).toFixed(1)} hari kerja
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Kategori Terbanyak
                                </div>
                                <div className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {categoryDistribution[0]?.category || '-'}
                                </div>
                                <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                                    {categoryDistribution[0]?.total || 0} laporan
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Laporan Tuntas
                                </div>
                                <div className="mt-2 text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                    {statusDistribution.find((s) => s.status === 'selesai')?.total || 0}
                                </div>
                                <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                                    Status Selesai
                                </div>
                            </div>
                        </>
                    )}

                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700">
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Format Arsip
                        </div>
                        <div className="mt-2 text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                            CSV / Excel
                        </div>
                        <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">
                            Siap diunduh untuk rapat
                        </div>
                    </div>
                </div>

                {/* Breakdown Grid: Kategori & Status */}
                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    {/* Sebaran Kategori */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Distribusi Berdasarkan Kategori
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Persentase dan volume topik aspirasi.
                        </p>

                        <div className="mt-5 space-y-3">
                            {categoryDistribution.length === 0 ? (
                                <p className="text-xs text-slate-400">Belum ada data kategori.</p>
                            ) : (
                                categoryDistribution.map((cat) => {
                                    const pct = totalAspirations > 0 ? Math.round((cat.total / totalAspirations) * 100) : 0;
                                    return (
                                        <div key={cat.category}>
                                            <div className="flex justify-between text-xs">
                                                <span className="font-semibold text-slate-800 dark:text-slate-200">{cat.category}</span>
                                                <span className="font-mono text-slate-500 dark:text-slate-400">{cat.total} ({pct}%)</span>
                                            </div>
                                            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Sebaran Status */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Status Progres Keseluruhan
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Rincian status tahapan penyelesaian seluruh laporan.
                        </p>

                        <div className="mt-5 space-y-3">
                            {statusDistribution.length === 0 ? (
                                <p className="text-xs text-slate-400">Belum ada data status.</p>
                            ) : (
                                statusDistribution.map((st) => {
                                    const pct = totalAspirations > 0 ? Math.round((st.total / totalAspirations) * 100) : 0;
                                    return (
                                        <div key={st.status} className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 dark:border-white/10 dark:bg-slate-950/40">
                                            <div className="flex items-center gap-3">
                                                <StatusBadge status={st.status as AspirationStatus} />
                                                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                                    {pct}% dari total
                                                </span>
                                            </div>
                                            <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                                                {st.total} Laporan
                                            </span>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* Table Data Aspirasi Terinci (Bila dalam mode Rekapitulasi) */}
                {!isAnalyticsMode && aspirations && (
                    <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                            <div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                    Tabel Rekapitulasi Berkas Laporan
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Daftar berkas dengan rincian pelapor dan unit kerja.
                                </p>
                            </div>
                            <form onSubmit={handleSearch} className="flex gap-2">
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari dalam rekapitulasi..."
                                    className="min-h-[40px] rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                />
                                <button
                                    type="submit"
                                    className="inline-flex min-h-[40px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:from-blue-500 hover:to-indigo-500"
                                >
                                    Cari
                                </button>
                            </form>
                        </div>

                        {items.length === 0 ? (
                            <EmptyState
                                title="Tidak ada berkas laporan ditemukan"
                                description="Tidak ditemukan data yang sesuai dengan filter saat ini."
                            />
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-700 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-300">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold">Nomor Tiket</th>
                                            <th className="px-4 py-3 font-semibold">Judul Laporan</th>
                                            <th className="px-4 py-3 font-semibold">Kategori</th>
                                            <th className="px-4 py-3 font-semibold">Pelapor</th>
                                            <th className="px-4 py-3 font-semibold">Status</th>
                                            <th className="px-4 py-3 font-semibold">Tanggal Masuk</th>
                                            <th className="px-4 py-3 text-right font-semibold">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 text-slate-800 dark:divide-slate-800 dark:text-slate-200">
                                        {items.map((row) => (
                                            <tr key={row.id} className="transition hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                                                <td className="whitespace-nowrap px-4 py-3 font-mono font-bold text-blue-600 dark:text-blue-400">
                                                    {row.tracking_number}
                                                </td>
                                                <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                                                    {row.title}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                                                    {row.category}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3">
                                                    {row.is_anonymous ? 'Anonim' : (row.student?.name || 'Mahasiswa')}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3">
                                                    <StatusBadge status={row.status as AspirationStatus} />
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-slate-500 dark:text-slate-400">
                                                    {new Date(row.created_at).toLocaleDateString('id-ID', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric',
                                                    })}
                                                </td>
                                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                                    <Link
                                                        href={route('admin.detail', { aspiration: row.id })}
                                                        className="font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                                                    >
                                                        Audit
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Pagination */}
                        {aspirations?.links && aspirations.links.length > 3 && (
                            <div className="mt-6 flex flex-wrap justify-center gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                                {aspirations.links.map((link, idx) => (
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
                )}
            </RoleShell>
        </>
    );
}
