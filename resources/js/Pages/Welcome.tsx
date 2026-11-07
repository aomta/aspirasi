import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';
import { PageProps } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

const categories = [
    {
        name: 'Akademik',
        desc: 'Kurikulum, perkuliahan, jadwal kuliah, dosen pembimbing, dan ujian.',
        icon: (
            <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
        ),
    },
    {
        name: 'Fasilitas',
        desc: 'Ruang kelas, laboratorium, perpustakaan, pendingin ruangan, toilet, dan fasilitas umum kampus.',
        icon: (
            <svg className="h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.333A2.25 2.25 0 0 0 17.25 8.083h-10.5a2.25 2.25 0 0 0-2.25 2.25V21h15Z" />
            </svg>
        ),
    },
    {
        name: 'Keuangan',
        desc: 'Uang kuliah tunggal (UKT), beasiswa, dispensasi, dan administrasi pembayaran.',
        icon: (
            <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
            </svg>
        ),
    },
    {
        name: 'Kemahasiswaan',
        desc: 'Layanan pembinaan minat bakat, prestasi mahasiswa, dan kesejahteraan kampus.',
        icon: (
            <svg className="h-6 w-6 text-sky-600 dark:text-sky-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
            </svg>
        ),
    },
    {
        name: 'Organisasi & Kegiatan',
        desc: 'Izin kegiatan ormawa, UKM, sarana himpunan, dan penyelenggaraan acara mahasiswa.',
        icon: (
            <svg className="h-6 w-6 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.999-3.199a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
            </svg>
        ),
    },
    {
        name: 'Pelayanan Administrasi',
        desc: 'Pengurusan surat aktif kuliah, transkrip nilai, legalisir, dan pelayanan loket.',
        icon: (
            <svg className="h-6 w-6 text-violet-600 dark:text-violet-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
        ),
    },
    {
        name: 'Teknologi Informasi',
        desc: 'Portal akademik (SIAKAD), jaringan Wi-Fi kampus, akun email, dan e-learning.',
        icon: (
            <svg className="h-6 w-6 text-cyan-600 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
            </svg>
        ),
    },
    {
        name: 'Lainnya',
        desc: 'Masukan umum, saran inovasi, dan perihal lain di lingkungan perguruan tinggi.',
        icon: (
            <svg className="h-6 w-6 text-teal-600 dark:text-teal-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.516 0c.85.493 1.508 1.333 1.508 2.316V18" />
            </svg>
        ),
    },
];

const workflowSteps = [
    {
        step: '01',
        title: 'Masuk dengan Akun Kampus',
        description: 'Gunakan akun resmi universitas yang telah terverifikasi untuk mengakses formulir dan rekam jejak aspirasi Anda.',
    },
    {
        step: '02',
        title: 'Tuliskan Aspirasi atau Pengaduan',
        description: 'Tentukan jenis laporan, kategori yang relevan, deskripsi rinci, lampiran bukti, serta opsi mode anonim bila memerlukan privasi.',
    },
    {
        step: '03',
        title: 'Pantau Perkembangan Berkala',
        description: 'Dapatkan nomor tiket otomatis untuk melihat status respons dan tindak lanjut dari petugas kemahasiswaan hingga tuntas.',
    },
];

export default function Welcome({ auth }: PageProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <>
            <Head title="Sistem Informasi Manajemen Aspirasi Mahasiswa" />
            <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-200 selection:bg-blue-600 selection:text-white dark:bg-slate-950 dark:text-slate-100">
                {/* Neo-Futuristic Geometric Grid Background per DESIGN.md */}
                <div className="pointer-events-none fixed inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)] dark:opacity-30" />

                {/* Ambient Blue Radial Glows */}
                <div className="pointer-events-none fixed left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-blue-600/10 blur-[130px] dark:bg-blue-500/15" />
                <div className="pointer-events-none fixed right-0 top-1/3 h-[400px] w-[500px] rounded-full bg-indigo-600/5 blur-[100px] dark:bg-indigo-500/10" />

                {/* Floating SaaS Navbar */}
                <header className="sticky top-4 z-40 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md transition dark:border-slate-800/90 dark:bg-slate-900/85 dark:shadow-slate-950/40">
                        <div className="flex items-center gap-3">
                            <ApplicationLogo className="h-10 w-10 shadow-md shadow-blue-500/20" />
                            <div>
                                <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    Portal 
                                </span>
                                <span className="block text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                                    Aspirasi Mahasiswa
                                </span>
                            </div>
                        </div>

                        {/* Desktop Navigation Links */}
                        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigasi Utama">
                            <a
                                href="#tentang"
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                            >
                                Tentang
                            </a>
                            <a
                                href="#alur"
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                            >
                                Alur Layanan
                            </a>
                            <a
                                href="#kategori"
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                            >
                                Kategori
                            </a>
                            <a
                                href="#kontak"
                                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                            >
                                Kontak
                            </a>
                        </nav>

                        {/* Top Actions: Theme Toggle + Dashboard / Login */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            <ThemeToggle />

                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500"
                                >
                                    Buka Dashboard
                                </Link>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 sm:px-6"
                                >
                                    Masuk ke Akun
                                </Link>
                            )}

                            {/* Mobile Hamburger */}
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-100 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                                aria-expanded={mobileMenuOpen}
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    {mobileMenuOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Dropdown */}
                    {mobileMenuOpen && (
                        <div className="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg md:hidden dark:border-slate-800 dark:bg-slate-900">
                            <nav className="flex flex-col space-y-1">
                                <a
                                    href="#tentang"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    Tentang
                                </a>
                                <a
                                    href="#alur"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    Alur Layanan
                                </a>
                                <a
                                    href="#kategori"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    Kategori
                                </a>
                                <a
                                    href="#kontak"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                                >
                                    Kontak
                                </a>
                            </nav>
                        </div>
                    )}
                </header>

                <main className="relative z-20">
                    <section id="tentang" className="py-16 sm:py-24">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                                <div>
                                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-300">
                                        <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                                        Sistem Pendukung Keputusan Kemahasiswaan
                                    </div>

                                    <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-tight dark:text-white">
                                        Salurkan Aspirasi Kampus Secara{' '}
                                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                            Transparan & Terukur
                                        </span>
                                    </h1>

                                    <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                                        Platform resmi kemahasiswaan untuk menampung suara mahasiswa, memonitor penanganan keluhan secara terstruktur, dan menyajikan data analitik bagi pimpinan dalam menentukan kebijakan kampus yang tepat.
                                    </p>

                                    <div className="mt-8 flex flex-wrap items-center gap-4">
                                        <Link
                                            href={auth.user ? route('mahasiswa.ajukan') : route('login')}
                                            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-500 hover:to-indigo-500 focus:outline-none"
                                        >
                                            Mulai Sampaikan Aspirasi
                                        </Link>
                                        <a
                                            href="#alur"
                                            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                                        >
                                            Pelajari Alur Kerja
                                        </a>
                                    </div>

                                    {/* Mini Trust Stats */}
                                    <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                                        <div>
                                            <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400">100%</div>
                                            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Tercatat di Sistem</div>
                                        </div>
                                        <div>
                                            <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">&lt; 3 Hari</div>
                                            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Target Respons</div>
                                        </div>
                                        <div>
                                            <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">Privasi</div>
                                            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Mode Anonim Aman</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-800/90 dark:bg-slate-900/90 dark:shadow-2xl dark:shadow-slate-950/50">
                                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                                        <div>
                                            <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                                                ASP-LIVE-PREVIEW
                                            </span>
                                            <h3 className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                                                Pelacakan Status Berkelanjutan
                                            </h3>
                                        </div>
                                        <span className="rounded-full border border-blue-500/20 bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                                            Status: Ditindaklanjuti
                                        </span>
                                    </div>

                                    {/* Pipeline visual */}
                                    <div className="space-y-3 py-2">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                                </svg>
                                            </span>
                                            <div className="text-xs">
                                                <span className="font-bold text-slate-900 dark:text-white">Laporan Diterima:</span> Verifikasi berkas lengkap
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                                </svg>
                                            </span>
                                            <div className="text-xs">
                                                <span className="font-bold text-slate-900 dark:text-white">Diproses:</span> Disposisi ke Biro Sarana & Prasarana
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-950/50">
                                                <span className="h-2 w-2 rounded-full bg-blue-600 animate-ping dark:bg-blue-400" />
                                            </span>
                                            <div className="text-xs">
                                                <span className="font-bold text-slate-900 dark:text-white">Ditindaklanjuti:</span> Perbaikan fasilitas dalam jadwal kerja
                                            </div>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/30 dark:text-blue-200">
                                        <span className="font-bold">Dukungan Pengambilan Keputusan:</span> Data aspirasi otomatis terkelompokkan ke dalam analitik kemahasiswaan untuk evaluasi berkala pimpinan.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Panduan Alur Layanan*/}
                    <section id="alur" className="py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="mx-auto max-w-2xl text-center">
                                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    Alur Transparan
                                </span>
                                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                                    Tiga Tahapan Pengelolaan Aspirasi
                                </h2>
                                <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                                    Prosedur sederhana yang menjamin setiap suara mahasiswa terdokumentasi dan ditindaklanjuti secara resmi.
                                </p>
                            </div>

                            <div className="mt-12 grid gap-6 md:grid-cols-3">
                                {workflowSteps.map((step) => (
                                    <div
                                        key={step.step}
                                        className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-800/90 dark:bg-slate-900/90"
                                    >
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 font-mono font-bold text-white shadow-md shadow-blue-500/20">
                                            {step.step}
                                        </div>
                                        <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                                            {step.title}
                                        </h3>
                                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                            {step.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Kategori Aspirasi */}
                    <section id="kategori" className="py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="max-w-2xl">
                                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                    Cakupan Bidang Laporan
                                </span>
                                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                                    Kategori Aspirasi & Pengaduan
                                </h2>
                                <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                                    Pilih kategori yang paling sesuai saat membuat laporan agar dapat didisposisikan kepada unit terkait secara tepat waktu.
                                </p>
                            </div>

                            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {categories.map((cat) => (
                                    <div
                                        key={cat.name}
                                        className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-blue-500/50"
                                    >
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-50 transition group-hover:bg-blue-50/80 dark:bg-slate-800 dark:group-hover:bg-blue-950/50">
                                            {cat.icon}
                                        </div>
                                        <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                                            {cat.name}
                                        </h3>
                                        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                            {cat.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Kontak Unit Kemahasiswaan */}
                    <section id="kontak" className="py-16">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12 dark:border-slate-800 dark:bg-slate-900">
                                <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                            Pusat Informasi & Pelayanan
                                        </span>
                                        <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                                            Unit Layanan Kemahasiswaan Terpadu
                                        </h2>
                                        <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                                            Bila memerlukan koordinasi langsung atau informasi administrasi lebih lanjut, silakan mengunjungi gedung kemahasiswaan pada jam kerja operasional.
                                        </p>

                                        <dl className="mt-6 space-y-3 text-xs text-slate-700 dark:text-slate-300">
                                            <div className="flex gap-3">
                                                <dt className="w-24 font-bold text-slate-500 dark:text-slate-400">Lokasi</dt>
                                                <dd>: Gedung Layanan Kemahasiswaan Terpadu, Lantai 1</dd>
                                            </div>
                                            <div className="flex gap-3">
                                                <dt className="w-24 font-bold text-slate-500 dark:text-slate-400">Jam Kerja</dt>
                                                <dd>: Senin s.d. Jumat, pukul 08.00 - 16.00 WIB</dd>
                                            </div>
                                            <div className="flex gap-3">
                                                <dt className="w-24 font-bold text-slate-500 dark:text-slate-400">Email Resmi</dt>
                                                <dd>: kemahasiswaan@kampus.ac.id</dd>
                                            </div>
                                        </dl>
                                    </div>

                                    <div className="flex flex-col items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:items-center lg:text-center dark:border-slate-800 dark:bg-slate-950/70">
                                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                            Siap Menyampaikan Aspirasi Anda?
                                        </h3>
                                        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                            Masuk menggunakan kredensial akun mahasiswa atau staf untuk mengelola laporan yang relevan secara transparan.
                                        </p>
                                        <Link
                                            href={auth.user ? route('dashboard') : route('login')}
                                            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 sm:w-auto"
                                        >
                                            {auth.user ? 'Buka Dashboard Anda' : 'Masuk ke Halaman Login'}
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <p>
                            Sistem Informasi Manajemen Aspirasi Mahasiswa © {new Date().getFullYear()} Universitas. Seluruh hak cipta dilindungi.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
