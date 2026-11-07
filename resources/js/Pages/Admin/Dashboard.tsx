import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, AspirationStatus } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface AdminDashboardProps {
    stats?: {
        totalUsers?: number;
        students?: number;
        staff?: number;
        totalAspirations?: number;
        statuses?: Record<string, number>;
        categories?: Array<{ category: string; total: number }>;
    };
    latestAspirations?: AspirationItem[];
}

export default function AdminDashboard({
    stats = {
        totalUsers: 0,
        students: 0,
        staff: 0,
        totalAspirations: 0,
        statuses: {},
        categories: [],
    },
    latestAspirations = [],
}: AdminDashboardProps) {
    const statCards = [
        {
            label: 'Total Pengguna',
            value: stats.totalUsers ?? 0,
            sub: `${stats.students ?? 0} Mahasiswa · ${stats.staff ?? 0} Staf`,
            tone: 'text-blue-600 dark:text-blue-400',
            bgIcon: (
                <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
            ),
        },
        {
            label: 'Total Aspirasi Masuk',
            value: stats.totalAspirations ?? 0,
            sub: 'Semua berkas tersimpan',
            tone: 'text-indigo-600 dark:text-indigo-400',
            bgIcon: (
                <svg className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z" />
                </svg>
            ),
        },
        {
            label: 'Menunggu Peninjauan',
            value: stats.statuses?.menunggu ?? 0,
            sub: 'Antrean verifikasi',
            tone: 'text-amber-600 dark:text-amber-400',
            bgIcon: (
                <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            ),
        },
        {
            label: 'Laporan Tuntas',
            value: stats.statuses?.selesai ?? 0,
            sub: 'Berhasil diselesaikan',
            tone: 'text-emerald-600 dark:text-emerald-400',
            bgIcon: (
                <svg className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            ),
        },
    ];

    return (
        <>
            <Head title="Dashboard Administrator" />
            <RoleShell
                role="Admin"
                title="Pusat Kendali Sistem (Admin)"
                subtitle="Pengawasan menyeluruh sistem aspirasi, manajemen hak akses, dan audit laporan kampus."
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard'), active: true },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
                    { label: 'Rekap & Statistik', href: route('admin.rekap') },
                    { label: 'Manajemen User', href: route('admin.users') },
                    { label: 'Profil Admin', href: route('admin.profil') },
                ]}
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <Link
                            href={route('admin.users')}
                            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        >
                            Kelola User
                        </Link>
                        <Link
                            href={route('admin.rekap')}
                            className="inline-flex min-h-[38px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                        >
                            Rekap & Analitik
                        </Link>
                    </div>
                }
            >
                {/* 4 Stat Cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((stat) => (
                        <div
                            key={stat.label}
                            className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/80 dark:hover:border-slate-700"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    {stat.label}
                                </span>
                                <span className="flex items-center justify-center">{stat.bgIcon}</span>
                            </div>
                            <div className={`mt-2 text-3xl font-extrabold ${stat.tone}`}>
                                {stat.value}
                            </div>
                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                {stat.sub}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    {/* Left: Latest Reports Audit */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                            <div>
                                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                    Laporan Masuk Terkini
                                </h2>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Aspirasi terbaru yang membutuhkan pengawasan administrator.
                                </p>
                            </div>
                            <Link
                                href={route('admin.laporan')}
                                className="text-xs font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
                            >
                                Buka Semua →
                            </Link>
                        </div>

                        {latestAspirations.length === 0 ? (
                            <EmptyState
                                title="Belum ada aspirasi tercatat"
                                description="Sistem siap menerima aspirasi dan laporan baru dari mahasiswa."
                            />
                        ) : (
                            <div className="space-y-3">
                                {latestAspirations.slice(0, 5).map((aspiration) => (
                                    <div
                                        key={aspiration.id}
                                        className="flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-slate-700"
                                    >
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300">
                                                    {aspiration.tracking_number}
                                                </span>
                                                <span className="text-slate-300 dark:text-slate-600">·</span>
                                                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                                                    {aspiration.category}
                                                </span>
                                            </div>
                                            <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                                                {aspiration.title}
                                            </div>
                                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                                Pelapor:{' '}
                                                <span className="font-semibold text-slate-700 dark:text-slate-300">
                                                    {aspiration.is_anonymous ? 'Anonim' : (aspiration.student?.name || 'Mahasiswa')}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <StatusBadge status={aspiration.status as AspirationStatus} />
                                            <Link
                                                href={route('admin.detail', { aspiration: aspiration.id })}
                                                className="inline-flex min-h-[36px] items-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                            >
                                                Audit
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Quick Management & Categories */}
                    <div className="space-y-6">
                        {/* Ringkasan Kategori */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                Sebaran Kategori Laporan
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Akumulasi kategori dominan dalam sistem.
                            </p>

                            <div className="mt-4 space-y-2.5">
                                {(stats.categories || []).length === 0 ? (
                                    <p className="text-xs text-slate-400">Belum ada data kategori.</p>
                                ) : (
                                    (stats.categories || []).slice(0, 5).map((cat) => (
                                        <div
                                            key={cat.category}
                                            className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 text-xs dark:border-slate-800 dark:bg-slate-950/40"
                                        >
                                            <span className="font-medium text-slate-800 dark:text-slate-200">
                                                {cat.category}
                                            </span>
                                            <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                                                {cat.total}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Pintasan Cepat Admin */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                Pintasan Administrasi
                            </h3>
                            <div className="mt-4 grid gap-2">
                                <Link
                                    href={route('admin.users')}
                                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    <span>Kelola Hak Akses Pengguna</span>
                                    <span>→</span>
                                </Link>
                                <Link
                                    href={route('admin.rekap')}
                                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    <span>Ekspor & Rekap Laporan Bulanan</span>
                                    <span>→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
