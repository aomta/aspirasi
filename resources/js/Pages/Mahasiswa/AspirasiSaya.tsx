import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, PaginatedData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface AspirasiSayaProps {
    filters?: {
        search?: string;
        status?: string;
        category?: string;
    };
    aspirations: PaginatedData<AspirationItem>;
}

export default function AspirasiSaya({
    filters = {},
    aspirations,
}: AspirasiSayaProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');

    const handleFilter = (newSearch: string, newStatus: string) => {
        router.get(
            route('mahasiswa.aspirasi'),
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

    return (
        <>
            <Head title="Riwayat Aspirasi Saya - Sistem Aspirasi" />
            <RoleShell
                role="Mahasiswa"
                title="Riwayat Aspirasi Saya"
                subtitle="Semua laporan dan pengaduan yang pernah Anda ajukan ke pihak kampus beserta status terkininya."
                navItems={[
                    { label: 'Dashboard', href: route('mahasiswa.dashboard') },
                    { label: 'Buat Aspirasi', href: route('mahasiswa.ajukan') },
                    { label: 'Aspirasi Saya', href: route('mahasiswa.aspirasi'), active: true },
                    { label: 'Profil Saya', href: route('mahasiswa.profil') },
                ]}
                actions={
                    <Link
                        href={route('mahasiswa.ajukan')}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                    >
                        + Buat Baru
                    </Link>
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
                                placeholder="Cari nomor tiket atau judul aspirasi..."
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
                                <option value="">Semua Status Laporan</option>
                                <option value="menunggu">Menunggu</option>
                                <option value="diproses">Diproses</option>
                                <option value="ditindaklanjuti">Ditindaklanjuti</option>
                                <option value="selesai">Selesai</option>
                                <option value="ditolak">Ditolak</option>
                            </select>
                        </div>
                    </div>

                    {/* Data List Container */}
                    {items.length === 0 ? (
                        <EmptyState
                            title="Tidak ada laporan yang sesuai"
                            description="Belum ada riwayat laporan yang cocok dengan kriteria pencarian atau status terpilih saat ini."
                            action={
                                <Link
                                    href={route('mahasiswa.ajukan')}
                                    className="inline-flex min-h-[44px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                                >
                                    Sampaikan Aspirasi Sekarang
                                </Link>
                            }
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
                                            {report.is_anonymous && (
                                                <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                                                    Mode Anonim
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                                            {report.title}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge status={report.status} />
                                        <Link
                                            href={route('mahasiswa.detail', { aspiration: report.id })}
                                            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Detail Laporan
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
