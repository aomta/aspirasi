import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { Head, Link } from '@inertiajs/react';

interface KemahasiswaanDashboardProps {
    stats?: Record<string, number>;
    categories?: Array<{ category: string; total: number }>;
    latestAspirations?: Array<{
        id: number | string;
        tracking_number: string;
        title: string;
        type: string;
        category: string;
        status: string;
        is_anonymous: boolean;
        reporter_name?: string | null;
        created_at: string;
    }>;
    needsAction?: Array<{
        id: number | string;
        tracking_number: string;
        title: string;
        type: string;
        category: string;
        status: string;
        is_anonymous: boolean;
        reporter_name?: string | null;
        created_at: string;
    }>;
}

export default function KemahasiswaanDashboard({
    stats = {},
    categories = [],
    latestAspirations = [],
    needsAction = [],
}: KemahasiswaanDashboardProps) {
    const totalAll = Object.values(stats).reduce((acc, curr) => acc + curr, 0);

    const statCards = [
        {
            label: 'Total Laporan Masuk',
            value: totalAll,
            sub: 'Akumulasi seluruh berkas',
            tone: 'text-blue-600 dark:text-blue-400',
        },
        {
            label: 'Menunggu Peninjauan',
            value: stats.menunggu ?? 0,
            sub: 'Perlu verifikasi awal',
            tone: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Sedang Ditindaklanjuti',
            value: (stats.diproses ?? 0) + (stats.ditindaklanjuti ?? 0),
            sub: 'Dalam penanganan unit',
            tone: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Laporan Tuntas',
            value: stats.selesai ?? 0,
            sub: 'Kasus selesai ditangani',
            tone: 'text-emerald-600 dark:text-emerald-400',
        },
    ];

    return (
        <>
            <Head title="Dashboard Kemahasiswaan - Sistem Aspirasi" />
            <RoleShell
                role="Kemahasiswaan"
                title="Pusat Operasional Kemahasiswaan"
                subtitle="Tinjau aspirasi masuk, koordinasikan respon unit kerja kampus, dan selesaikan pengaduan mahasiswa."
                navItems={[
                    { label: 'Dashboard', href: route('kemahasiswaan.dashboard'), active: true },
                    { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index') },
                    { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai') },
                    { label: 'Profil Petugas', href: route('kemahasiswaan.profil') },
                ]}
                actions={
                    <Link
                        href={route('kemahasiswaan.laporan')}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                    >
                        Kelola Semua Laporan
                    </Link>
                }
            >
                {/* Metric Cards per DESIGN.md Section 7.4 & 10 */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((stat) => (
                        <div
                            key={stat.label}
                            className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/90"
                        >
                            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                {stat.label}
                            </div>
                            <div className={`mt-2 text-3xl font-extrabold ${stat.tone}`}>
                                {stat.value}
                            </div>
                            <div className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                                {stat.sub}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                    {/* Antrean Membutuhkan Tindakan */}
                    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/90">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Membutuhkan Tindakan Cepat
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Laporan menunggu atau sedang diproses yang belum diselesaikan.
                                </p>
                            </div>
                            <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800 dark:border-amber-800/50 dark:bg-amber-950/40 dark:text-amber-300">
                                {needsAction.length} Antrean
                            </span>
                        </div>

                        {needsAction.length === 0 ? (
                            <EmptyState
                                title="Tidak ada antrean tertunda"
                                description="Semua laporan masuk telah ditindaklanjuti dengan baik oleh staf operasional."
                            />
                        ) : (
                            <div className="space-y-3">
                                {needsAction.map((report) => (
                                    <div
                                        key={report.id}
                                        className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-blue-300 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-slate-700"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                                                    {report.tracking_number}
                                                </span>
                                                <span className="text-slate-300 dark:text-slate-600">·</span>
                                                <span className="rounded-md bg-slate-200/70 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                                    {report.category}
                                                </span>
                                            </div>
                                            <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                                                {report.title}
                                            </div>
                                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                Pelapor: {report.is_anonymous ? 'Anonim' : (report.reporter_name || 'Mahasiswa Terdaftar')}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 self-start sm:self-center">
                                            <StatusBadge status={report.status} />
                                            <Link
                                                href={route('kemahasiswaan.detail', { aspiration: report.id })}
                                                className="inline-flex min-h-[38px] items-center rounded-xl bg-blue-50 px-3.5 text-xs font-bold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-300 dark:hover:bg-blue-900/50"
                                            >
                                                Tindak Lanjuti
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Distribusi Kategori Laporan */}
                    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/90">
                        <div className="mb-4">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                Kategori Laporan Masuk
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Pembagian bidang yang paling banyak dilaporkan oleh mahasiswa.
                            </p>
                        </div>

                        {categories.length === 0 ? (
                            <EmptyState
                                title="Belum ada data kategori"
                                description="Data kategori akan terakumulasi otomatis saat laporan mulai masuk."
                            />
                        ) : (
                            <div className="space-y-3">
                                {categories.slice(0, 6).map((cat) => (
                                    <div
                                        key={cat.category}
                                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                                    >
                                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                            {cat.category}
                                        </span>
                                        <span className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-300">
                                            {cat.total} Berkas
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
