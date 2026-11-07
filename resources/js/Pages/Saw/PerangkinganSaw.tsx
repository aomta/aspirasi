import EmptyState from '@/Components/EmptyState';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationStatus, SawData } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface PerangkinganSawProps {
    filters?: {
        search?: string;
        status?: string;
        category?: string;
        from?: string;
        to?: string;
    };
    sawData: SawData;
    userRole: string; // 'admin' | 'kemahasiswaan'
}

export default function PerangkinganSaw({
    filters = {},
    sawData,
    userRole = 'admin',
}: PerangkinganSawProps) {
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [category, setCategory] = useState(filters.category || '');
    const [activeTab, setActiveTab] = useState<'ranking' | 'matrix_x' | 'matrix_r' | 'criteria'>('ranking');

    const isAdmin = userRole === 'admin';

    const handleFilter = (newSearch: string, newStatus: string, newCategory: string) => {
        const routeName = isAdmin ? 'admin.saw.index' : 'kemahasiswaan.saw.index';
        router.get(
            route(routeName),
            {
                search: newSearch || undefined,
                status: newStatus || undefined,
                category: newCategory || undefined,
            },
            {
                preserveState: true,
                preserveScroll: true,
            },
        );
    };

    const navItems = isAdmin
        ? [
              { label: 'Dashboard', href: route('admin.dashboard') },
              { label: 'Kelola Laporan', href: route('admin.laporan') },
              { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index'), active: true },
              { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
              { label: 'Rekapitulasi Laporan', href: route('admin.rekap') },
              { label: 'Statistik & Analitik (DSS)', href: route('admin.statistik') },
              { label: 'Manajemen User', href: route('admin.users') },
              { label: 'Profil Admin', href: route('admin.profil') },
          ]
        : [
              { label: 'Dashboard', href: route('kemahasiswaan.dashboard') },
              { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan') },
              { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index'), active: true },
              { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai') },
              { label: 'Profil Petugas', href: route('kemahasiswaan.profil') },
          ];

    const exportParams = new URLSearchParams();
    if (search) exportParams.set('search', search);
    if (status) exportParams.set('status', status);
    if (category) exportParams.set('category', category);

    const baseExportCsvUrl = isAdmin ? route('admin.saw.export') : route('kemahasiswaan.saw.export');
    const baseExportPdfUrl = isAdmin ? route('admin.saw.export.pdf') : route('kemahasiswaan.saw.export.pdf');
    const exportCsvUrl = `${baseExportCsvUrl}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;
    const exportPdfUrl = `${baseExportPdfUrl}${exportParams.toString() ? `?${exportParams.toString()}` : ''}`;
    const detailRouteName = isAdmin ? 'admin.detail' : 'kemahasiswaan.detail';

    const criteria = sawData.criteria || [];
    const rankings = sawData.rankings || [];

    return (
        <>
            <Head title="Pemeringkatan Prioritas SAW (DSS) - Sistem Aspirasi" />
            <RoleShell
                role={isAdmin ? 'Admin' : 'Kemahasiswaan'}
                title="Sistem Pendukung Keputusan: Pemeringkatan Prioritas (SAW)"
                subtitle="Penentuan urutan penanganan aspirasi dan keluhan mahasiswa menggunakan metode Simple Additive Weighting (SAW)."
                navItems={navItems}
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        {isAdmin && (
                            <Link
                                href={route('admin.saw.kriteria.index')}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                            >
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 0 1 0 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 0 1 0-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281Z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                                Kelola Kriteria & Bobot
                            </Link>
                        )}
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
                {/* Ringkasan Metrik KPI */}
                <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            Total Aspirasi
                        </div>
                        <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                            {sawData.total_aspirations}
                        </div>
                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Dalam cakupan filter</div>
                    </div>

                    <div className="rounded-2xl border border-emerald-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                            Telah Dinilai (SAW)
                        </div>
                        <div className="mt-1 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                            {sawData.evaluated_count}
                        </div>
                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Alternatif terhitung matriks</div>
                    </div>

                    <div className="rounded-2xl border border-amber-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                            Belum Dinilai
                        </div>
                        <div className="mt-1 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
                            {sawData.unevaluated_count}
                        </div>
                        <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Perlu evaluasi kriteria</div>
                    </div>

                    <div className="rounded-2xl border border-blue-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                            Total Bobot SAW
                        </div>
                        <div className="mt-1 text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                            {sawData.total_weight}
                        </div>
                        <div className="mt-1 text-xs font-semibold">
                            {sawData.is_valid_weights ? (
                                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                    Valid 100%
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                                    </svg>
                                    Belum seimbang
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="mb-6 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                    <div className="grid gap-3 md:grid-cols-3">
                        <div>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    handleFilter(e.target.value, status, category);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                placeholder="Cari nomor tiket atau judul..."
                            />
                        </div>
                        <div>
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    handleFilter(search, e.target.value, category);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                            >
                                <option value="">Semua Status Laporan</option>
                                <option value="menunggu">Menunggu</option>
                                <option value="diproses">Diproses</option>
                                <option value="ditindaklanjuti">Ditindaklanjuti</option>
                                <option value="selesai">Selesai</option>
                                <option value="ditolak">Ditolak</option>
                            </select>
                        </div>
                        <div>
                            <select
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value);
                                    handleFilter(search, status, e.target.value);
                                }}
                                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                            >
                                <option value="">Semua Kategori</option>
                                <option value="Akademik">Akademik</option>
                                <option value="Fasilitas">Fasilitas</option>
                                <option value="Keuangan">Keuangan</option>
                                <option value="Kemahasiswaan">Kemahasiswaan</option>
                                <option value="Organisasi/Kegiatan">Organisasi/Kegiatan</option>
                                <option value="Pelayanan">Pelayanan</option>
                                <option value="Teknologi/Sistem Informasi">Teknologi/Sistem Informasi</option>
                                <option value="Lainnya">Lainnya</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Tab Navigasi Transparansi SPK */}
                <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <button
                        type="button"
                        onClick={() => setActiveTab('ranking')}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                            activeTab === 'ranking'
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.004 0H9.496m5.004 0A4.5 4.5 0 0 0 18 9.75V4.875c0-.621-.504-1.125-1.125-1.125H7.125C6.504 3.75 6 4.254 6 4.875V9.75a4.5 4.5 0 0 0 3.496 4.375m6.008 0v0m-6.008 0v0M18 4.875h2.25a2.25 2.25 0 0 1 2.25 2.25v.75a4.5 4.5 0 0 1-4.5 4.5h-.75M6 4.875H3.75A2.25 2.25 0 0 0 1.5 7.125v.75a4.5 4.5 0 0 0 4.5 4.5h.75" />
                        </svg>
                        Hasil Pemeringkatan Prioritas
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('matrix_x')}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                            activeTab === 'matrix_x'
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                        </svg>
                        Matriks Keputusan (X)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('matrix_r')}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                            activeTab === 'matrix_r'
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18m2.498-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5ZM8.25 6h7.5v2.25h-7.5V6ZM12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z" />
                        </svg>
                        Matriks Ternormalisasi (R)
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('criteria')}
                        className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                            activeTab === 'criteria'
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971Z" />
                        </svg>
                        Vektor Bobot Kriteria
                    </button>
                </div>

                {/* Konten Tab 1: Peringkat Prioritas */}
                {activeTab === 'ranking' && (
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        {rankings.length === 0 ? (
                            <div className="p-8">
                                <EmptyState
                                    title="Belum ada data pemeringkatan SAW"
                                    description="Aspirasi belum dinilai berdasarkan kriteria atau filter tidak menemukan laporan."
                                />
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-xs text-slate-700 dark:text-slate-200">
                                    <thead className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                                        <tr>
                                            <th className="px-5 py-3.5">Rank</th>
                                            <th className="px-5 py-3.5">Nomor Tiket</th>
                                            <th className="px-5 py-3.5">Judul Laporan</th>
                                            <th className="px-5 py-3.5">Kategori</th>
                                            <th className="px-5 py-3.5">Status</th>
                                            <th className="px-5 py-3.5">Nilai Preferensi (V)</th>
                                            <th className="px-5 py-3.5">Tingkat Prioritas</th>
                                            <th className="px-5 py-3.5 text-right">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {rankings.map((r) => (
                                            <tr key={r.aspiration_id} className="transition hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                                                <td className="whitespace-nowrap px-5 py-4">
                                                    <span className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-black shadow-sm ${
                                                        r.rank === 1
                                                            ? 'bg-amber-400 text-amber-950 ring-2 ring-amber-300'
                                                            : r.rank === 2
                                                              ? 'bg-slate-300 text-slate-800 ring-2 ring-slate-200'
                                                              : r.rank === 3
                                                                ? 'bg-amber-700 text-white ring-2 ring-amber-600'
                                                                : 'border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                                                    }`}>
                                                        #{r.rank}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4 font-mono font-bold text-blue-600 dark:text-blue-400">
                                                    {r.tracking_number}
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="font-bold text-slate-900 dark:text-white">
                                                        {r.title}
                                                    </div>
                                                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                                                        {r.is_anonymous ? 'Pelapor: Anonim' : (r.reporter_name ? `Pelapor: ${r.reporter_name}` : 'Mahasiswa')}
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4 text-slate-600 dark:text-slate-300">
                                                    {r.category}
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4">
                                                    <StatusBadge status={r.status as AspirationStatus} />
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                                                            {r.preference_score.toFixed(4)}
                                                        </span>
                                                        <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                                                            <div
                                                                className="h-full bg-gradient-to-r from-blue-600 to-indigo-600"
                                                                style={{ width: `${Math.min(100, Math.round(r.preference_score * 100))}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4">
                                                    <span className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${
                                                        r.priority_badge === 'danger'
                                                            ? 'border border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300'
                                                            : r.priority_badge === 'warning'
                                                              ? 'border border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300'
                                                              : r.priority_badge === 'info'
                                                                ? 'border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300'
                                                                : 'border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                                                    }`}>
                                                        {r.priority_level}
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-5 py-4 text-right">
                                                    <Link
                                                        href={route(detailRouteName, { aspiration: r.aspiration_id })}
                                                        className="inline-flex min-h-[32px] items-center rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                                    >
                                                        Detail / Nilai
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {/* Konten Tab 2: Matriks Keputusan X */}
                {activeTab === 'matrix_x' && (
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="mb-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                Matriks Keputusan Awal (X)
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                Berisi skor mentah penilaian (x_ij) untuk setiap alternatif aspirasi pada seluruh kriteria yang ditetapkan.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-200">
                                <thead className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Alternatif (Aspirasi)</th>
                                        {criteria.map((c) => (
                                            <th key={c.id} className="px-4 py-3 text-center">
                                                <div>{c.code}</div>
                                                <div className="text-[9px] font-normal lowercase tracking-normal text-slate-400">({c.type})</div>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {rankings.map((r) => (
                                        <tr key={r.aspiration_id}>
                                            <td className="px-4 py-3">
                                                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{r.tracking_number}</span>
                                                <span className="ml-2 font-medium text-slate-800 dark:text-slate-200">{r.title}</span>
                                            </td>
                                            {criteria.map((c) => (
                                                <td key={c.id} className="px-4 py-3 text-center font-mono font-semibold">
                                                    {r.raw_scores[c.id] ?? '-'}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Konten Tab 3: Matriks Ternormalisasi R */}
                {activeTab === 'matrix_r' && (
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <div className="mb-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                Matriks Ternormalisasi (R)
                            </h3>
                            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                Matriks hasil normalisasi skor berdasarkan tipe atribut (benefit/cost). Nilai berada dalam rentang 0 s.d. 1.
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-200">
                                <thead className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Alternatif (Aspirasi)</th>
                                        {criteria.map((c) => (
                                            <th key={c.id} className="px-4 py-3 text-center">
                                                <div>{c.code}</div>
                                                <div className="text-[9px] font-normal text-slate-400">w={c.weight}</div>
                                            </th>
                                        ))}
                                        <th className="px-4 py-3 text-center">Nilai Preferensi (V)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {rankings.map((r) => (
                                        <tr key={r.aspiration_id}>
                                            <td className="px-4 py-3">
                                                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{r.tracking_number}</span>
                                                <span className="ml-2 font-medium text-slate-800 dark:text-slate-200">{r.title}</span>
                                            </td>
                                            {criteria.map((c) => (
                                                <td key={c.id} className="px-4 py-3 text-center font-mono font-semibold">
                                                    {(r.normalized_scores[c.id] ?? 0).toFixed(4)}
                                                </td>
                                            ))}
                                            <td className="px-4 py-3 text-center font-mono font-extrabold text-blue-600 dark:text-blue-400">
                                                {r.preference_score.toFixed(4)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Konten Tab 4: Kriteria & Bobot */}
                {activeTab === 'criteria' && (
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Vektor Bobot Kriteria SAW
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                            Daftar kriteria evaluasi beserta bobot preferensi penanganan aspirasi.
                        </p>

                        {/* Rincian Kriteria */}
                        <div className="mt-6">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Daftar Kriteria Terkonfigurasi</h4>
                            <div className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
                                {criteria.map((c) => (
                                    <div key={c.id} className="flex flex-col gap-2 p-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div>
                                            <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{c.code}</span>
                                            <span className="mx-2 font-semibold text-slate-900 dark:text-white">{c.name}</span>
                                            <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                                                c.type === 'benefit' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                            }`}>
                                                {c.type}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs font-mono">
                                            <span className="text-slate-500">Bobot: <strong>{c.weight}</strong> ({Math.round(c.weight * 100)}%)</span>
                                            <span className="text-slate-500">Skala: {c.scale_min} - {c.scale_max}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </RoleShell>
        </>
    );
}
