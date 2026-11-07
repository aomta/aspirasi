import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { Head, Link } from '@inertiajs/react';

interface MahasiswaDashboardProps {
    stats?: {
        total?: number;
        menunggu?: number;
        diproses?: number;
        ditindaklanjuti?: number;
        selesai?: number;
        ditolak?: number;
    };
    latestAspirations?: Array<{
        id: number | string;
        tracking_number: string;
        title: string;
        type: string;
        category: string;
        status: string;
        created_at: string;
    }>;
}

export default function MahasiswaDashboard({
    stats = {
        total: 0,
        menunggu: 0,
        diproses: 0,
        ditindaklanjuti: 0,
        selesai: 0,
        ditolak: 0,
    },
    latestAspirations = [],
}: MahasiswaDashboardProps) {
    const statCards = [
        {
            label: 'Total Aspirasi Saya',
            value: stats.total ?? 0,
            sub: 'Seluruh berkas terkirim',
            tone: 'text-blue-600 dark:text-blue-400',
        },
        {
            label: 'Menunggu Verifikasi',
            value: stats.menunggu ?? 0,
            sub: 'Dalam antrean telaah',
            tone: 'text-amber-600 dark:text-amber-400',
        },
        {
            label: 'Sedang Ditindaklanjuti',
            value: (stats.diproses ?? 0) + (stats.ditindaklanjuti ?? 0),
            sub: 'Koordinasi pihak kampus',
            tone: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            label: 'Tuntas & Selesai',
            value: stats.selesai ?? 0,
            sub: 'Solusi telah terealisasi',
            tone: 'text-emerald-600 dark:text-emerald-400',
        },
    ];

    return (
        <>
            <Head title="Dashboard Mahasiswa - Sistem Aspirasi" />
            <RoleShell
                role="Mahasiswa"
                title="Dashboard Aspirasi Mahasiswa"
                subtitle="Pantau status pengaduan, perkembangan tindak lanjut, dan transparansi penyelesaian keluhan Anda."
                navItems={[
                    { label: 'Dashboard', href: route('mahasiswa.dashboard'), active: true },
                    { label: 'Buat Aspirasi', href: route('mahasiswa.ajukan') },
                    { label: 'Aspirasi Saya', href: route('mahasiswa.aspirasi') },
                    { label: 'Profil Saya', href: route('mahasiswa.profil') },
                ]}
                actions={
                    <Link
                        href={route('mahasiswa.ajukan')}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 focus:outline-none"
                    >
                        + Buat Aspirasi Baru
                    </Link>
                }
            >
                {/* SaaS Metric Cards per DESIGN.md Section 7.4 & 9 */}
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

                {/* Daftar Laporan Terbaru per DESIGN.md Section 9 */}
                <div className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/90">
                    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                Laporan Terkini Anda
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                                Lima laporan terakhir yang dikirimkan ke unit layanan kemahasiswaan.
                            </p>
                        </div>
                        <Link
                            href={route('mahasiswa.aspirasi')}
                            className="text-xs font-bold text-blue-600 hover:text-blue-500 hover:underline dark:text-blue-400"
                        >
                            Buka Semua Riwayat →
                        </Link>
                    </div>

                    {latestAspirations.length === 0 ? (
                        <EmptyState
                            title="Belum ada aspirasi tercatat"
                            description="Anda belum pernah mengirimkan aspirasi atau pengaduan kampus. Sampaikan suara dan aspirasi pertama Anda sekarang."
                            action={
                                <Link
                                    href={route('mahasiswa.ajukan')}
                                    className="inline-flex min-h-[44px] items-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                                >
                                    Tulis Aspirasi Sekarang
                                </Link>
                            }
                        />
                    ) : (
                        <div className="space-y-3">
                            {latestAspirations.map((report) => (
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
                                        <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                                            {report.title}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge status={report.status} />
                                        <Link
                                            href={route('mahasiswa.detail', { aspiration: report.id })}
                                            className="inline-flex min-h-[38px] items-center rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Periksa Detail
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </RoleShell>
        </>
    );
}
