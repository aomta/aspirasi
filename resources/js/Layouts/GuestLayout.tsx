import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';
import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';

interface GuestLayoutProps {
    children: ReactNode;
    activeTab?: 'login' | 'register' | 'other';
    title?: string;
    subtitle?: string;
}

export default function GuestLayout({
    children,
    activeTab = 'other',
    title = 'Kanal Aspirasi Digital Kampus',
    subtitle = 'Platform SaaS resmi perguruan tinggi untuk menampung suara mahasiswa, memonitor penanganan pengaduan secara transparan, dan mendukung keputusan pimpinan.',
}: GuestLayoutProps) {
    return (
        <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
            {/* Neo-Futuristic Geometric Grid Background */}
            <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_70%,transparent_100%)] dark:opacity-40" />

            {/* Ambient Blue Radial Glow (Controlled per DESIGN.md) */}
            <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-blue-600/10 blur-[120px] dark:bg-blue-500/15" />
            <div className="pointer-events-none absolute right-0 top-1/3 h-[400px] w-[500px] rounded-full bg-indigo-600/5 blur-[100px] dark:bg-indigo-500/10" />

            {/* Top Navigation Bar: Floating SaaS Style */}
            <header className="relative z-30 mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-md transition dark:border-slate-800/80 dark:bg-slate-900/80 dark:shadow-slate-950/40">
                    <Link href="/" className="group flex items-center gap-3 focus:outline-none">
                        <ApplicationLogo className="h-10 w-10 shadow-md shadow-blue-500/20 transition group-hover:scale-105" />
                        <div>
                            <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
                                Aspirasi Mahasiswa
                            </span>
                            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                Portal Layanan Kemahasiswaan Terpadu
                            </span>
                        </div>
                    </Link>

                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link
                            href="/"
                            className="hidden items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none sm:inline-flex dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                        >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Beranda Kampus
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>
            </header>

            {/* Main Auth Split Container */}
            <main className="relative z-20 mx-auto max-w-7xl px-4 pb-12 pt-2 sm:px-6 lg:px-8">
                <div className="grid min-h-[620px] w-full overflow-hidden rounded-[28px] border border-slate-200/90 bg-white shadow-xl shadow-slate-900/5 backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] dark:border-slate-800/90 dark:bg-slate-900/90 dark:shadow-2xl dark:shadow-slate-950/70">
                    {/* Left Panel: Neo-Futuristic SaaS Showcase */}
                    <div className="relative hidden flex-col justify-between overflow-hidden border-r border-slate-200 bg-gradient-to-b from-slate-50/90 via-slate-100/70 to-slate-50/90 p-8 lg:flex lg:p-10 dark:border-slate-800 dark:from-slate-900/95 dark:via-slate-900/80 dark:to-slate-950/95">
                        {/* Subtle decorative grid inside showcase */}
                        <div className="pointer-events-none absolute inset-0 bg-grid-dots opacity-40 dark:opacity-30" />
                        <div className="pointer-events-none absolute -bottom-10 -left-10 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl dark:bg-blue-500/15" />

                        {/* Top Tag & Hero Copy */}
                        <div className="relative z-10 space-y-4">
                            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-300">
                                <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                                Sistem Manajemen Aspirasi & Keputusan (DSS)
                            </div>

                            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 lg:text-4xl dark:text-white">
                                {title}
                            </h1>

                            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                {subtitle}
                            </p>
                        </div>

                        {/* Middle: Neo-Futuristic Interactive Status Pipeline Preview */}
                        <div className="relative z-10 my-6 space-y-4">
                            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Alur Pemrosesan Tiket
                                    </span>
                                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                                        Otomatis & Transparan
                                    </span>
                                </div>

                                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                                    <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-2 dark:border-amber-900/50 dark:bg-amber-950/30">
                                        <div className="font-bold text-amber-800 dark:text-amber-300">1. Menunggu</div>
                                        <div className="text-[10px] text-amber-700/80 dark:text-amber-400/80">Verifikasi berkas</div>
                                    </div>
                                    <div className="rounded-xl border border-blue-200 bg-blue-50/80 p-2 dark:border-blue-900/50 dark:bg-blue-950/30">
                                        <div className="font-bold text-blue-800 dark:text-blue-300">2. Diproses</div>
                                        <div className="text-[10px] text-blue-700/80 dark:text-blue-400/80">Koordinasi unit</div>
                                    </div>
                                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 p-2 dark:border-indigo-900/50 dark:bg-indigo-950/30">
                                        <div className="font-bold text-indigo-800 dark:text-indigo-300">3. Tindakan</div>
                                        <div className="text-[10px] text-indigo-700/80 dark:text-indigo-400/80">Solusi lapangan</div>
                                    </div>
                                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-2 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                                        <div className="font-bold text-emerald-800 dark:text-emerald-300">4. Selesai</div>
                                        <div className="text-[10px] text-emerald-700/80 dark:text-emerald-400/80">Solusi tuntas</div>
                                    </div>
                                </div>
                            </div>

                            {/* SaaS Feature Highlights */}
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-slate-200/90 bg-white/70 p-3.5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/50">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
                                            </svg>
                                        </span>
                                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                                            Mode Anonim Terlindungi
                                        </span>
                                    </div>
                                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        Identitas pelapor dirahasiakan penuh dari petugas operasional.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-200/90 bg-white/70 p-3.5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/50">
                                    <div className="flex items-center gap-2">
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                                            </svg>
                                        </span>
                                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                                            Analitik Pendukung Keputusan
                                        </span>
                                    </div>
                                    <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                        Statistik kategori dominan langsung tersaji untuk evaluasi pimpinan.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Trust Accreditation */}
                        <div className="relative z-10 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                            <span>Unit Layanan Kemahasiswaan Terpadu</span>
                            <span className="hidden sm:inline-flex">Sistem Informasi Manajemen Aspirasi Mahasiswa</span>
                        </div>
                    </div>

                    {/* Right Panel: Focused SaaS Auth Container */}
                    <div className="flex flex-col justify-center bg-white p-6 sm:p-10 lg:p-12 dark:bg-slate-900">
                        {/* SaaS Tab Switcher: Masuk vs Daftar */}
                        {activeTab !== 'other' && (
                            <div className="mb-8 flex rounded-2xl border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-950/80">
                                <Link
                                    href={route('login')}
                                    className={`flex flex-1 min-h-[40px] items-center justify-center rounded-xl text-xs font-bold transition ${
                                        activeTab === 'login'
                                            ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                                    }`}
                                >
                                    Masuk Akun
                                </Link>
                                <Link
                                    href={route('register')}
                                    className={`flex flex-1 min-h-[40px] items-center justify-center rounded-xl text-xs font-bold transition ${
                                        activeTab === 'register'
                                            ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                                    }`}
                                >
                                    Daftar Baru
                                </Link>
                            </div>
                        )}

                        {children}
                    </div>
                </div>
            </main>

            {/* Simple Footer */}
            <footer className="relative z-10 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                <p>
                    Sistem Informasi Manajemen Aspirasi Mahasiswa © {new Date().getFullYear()} Universitas. Seluruh hak cipta dilindungi.
                </p>
            </footer>
        </div>
    );
}
