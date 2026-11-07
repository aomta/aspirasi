import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, PaginatedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface LaporanSelesaiProps {
    filters?: {
        search?: string;
        category?: string;
    };
    aspirations: PaginatedData<AspirationItem>;
}

export default function LaporanSelesai({
    filters = {},
    aspirations,
}: LaporanSelesaiProps) {
    const [search, setSearch] = useState(filters.search || '');

    const handleFilter = (newSearch: string) => {
        router.get(
            route('kemahasiswaan.selesai'),
            {
                search: newSearch || undefined,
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
    const exportCsvUrl = `${route('kemahasiswaan.selesai.export')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;
    const exportPdfUrl = `${route('kemahasiswaan.selesai.export.pdf')}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;

    return (
        <>
            <Head title="Arsip Laporan Selesai Kemahasiswaan" />
            <RoleShell
                role="Kemahasiswaan"
                title="Arsip Laporan Tuntas / Selesai"
                subtitle="Daftar seluruh aspirasi dan keluhan yang telah berhasil ditindaklanjuti secara tuntas."
                navItems={[
                    { label: 'Dashboard', href: route('kemahasiswaan.dashboard') },
                    { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index') },
                    { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai'), active: true },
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
                <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                    {/* Search Bar */}
                    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <div className="relative flex-1 md:max-w-md">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    handleFilter(e.target.value);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                placeholder="Cari laporan selesai berdasarkan tiket atau kata kunci..."
                            />
                        </div>
                    </div>

                    {/* Data List */}
                    {items.length === 0 ? (
                        <EmptyState
                            title="Tidak ada arsip laporan selesai"
                            description="Belum ada laporan dengan status selesai yang sesuai dengan pencarian."
                        />
                    ) : (
                        <div className="space-y-3">
                            {items.map((report) => (
                                <div
                                    key={report.id}
                                    className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-5 transition hover:border-slate-300 md:flex-row md:items-center md:justify-between dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-slate-700"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300">
                                                {report.tracking_number}
                                            </span>
                                            <span className="text-slate-300 dark:text-slate-600">·</span>
                                            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                                {report.category}
                                            </span>
                                            <span className="text-slate-300 dark:text-slate-600">·</span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400">
                                                Diselesaikan:{' '}
                                                {report.resolved_at
                                                    ? new Date(report.resolved_at).toLocaleDateString('id-ID', {
                                                          day: 'numeric',
                                                          month: 'short',
                                                          year: 'numeric',
                                                      })
                                                    : new Date(report.created_at).toLocaleDateString('id-ID', {
                                                          day: 'numeric',
                                                          month: 'short',
                                                          year: 'numeric',
                                                      })}
                                            </span>
                                        </div>
                                        <div className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                                            {report.title}
                                        </div>
                                        {report.resolution_note && (
                                            <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 px-2.5 py-1 text-xs text-emerald-800 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300">
                                                <span className="font-semibold">Solusi:</span> {report.resolution_note}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge status="selesai" />
                                        <Link
                                            href={route('kemahasiswaan.detail', { aspiration: report.id })}
                                            className="inline-flex min-h-[40px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Arsip Detail
                                        </Link>
                                    </div>
                                </div>
                            ))}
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
            </RoleShell>
        </>
    );
}
