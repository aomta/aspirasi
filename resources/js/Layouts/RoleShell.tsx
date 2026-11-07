import ApplicationLogo from '@/Components/ApplicationLogo';
import ThemeToggle from '@/Components/ThemeToggle';
import { Link } from '@inertiajs/react';
import { ReactNode, useEffect, useState } from 'react';

type NavItem = {
    label: string;
    href: string;
    active?: boolean;
};

type RoleShellProps = {
    role: string;
    title: string;
    subtitle?: string;
    navItems: NavItem[];
    actions?: ReactNode;
    children: ReactNode;
};

export default function RoleShell({
    role,
    title,
    subtitle,
    navItems,
    actions,
    children,
}: RoleShellProps) {
    const [mobileOpen, setMobileOpen] = useState(false);

    // Close mobile menu on Escape key press
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && mobileOpen) {
                setMobileOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mobileOpen]);

    // Prevent body scroll when mobile drawer is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    return (
        <div className="relative min-h-screen bg-slate-50 text-slate-800 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
            {/* Subtle Neo-Futuristic Grid Background per DESIGN.md */}
            <div className="pointer-events-none fixed inset-0 bg-tech-grid opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_70%,transparent_100%)] dark:opacity-25" />

            {/* Ambient Blue Radial Glow */}
            <div className="pointer-events-none fixed left-1/3 top-0 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[700px] rounded-full bg-blue-600/5 blur-[120px] dark:bg-blue-500/10" />

            {/* Mobile Header Bar (< 1024px) */}
            <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200/90 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md lg:hidden dark:border-slate-800/90 dark:bg-slate-900/90">
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                        aria-label="Buka menu navigasi"
                        aria-expanded={mobileOpen}
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </button>
                    <div className="flex items-center gap-2.5">
                        <ApplicationLogo className="h-9 w-9 shadow-md shadow-blue-500/20" />
                        <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                {role}
                            </span>
                            <span className="block text-sm font-bold text-slate-900 dark:text-white">
                                Aspirasi Mahasiswa
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        Keluar
                    </Link>
                </div>
            </div>

            {/* Mobile Navigation Drawer Modal */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-50 lg:hidden"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigasi Menu Mobile"
                >
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setMobileOpen(false)}
                        aria-hidden="true"
                    />

                    {/* Drawer Content */}
                    <aside className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col border-r border-slate-200 bg-white p-5 shadow-2xl transition-transform dark:border-slate-800 dark:bg-slate-900">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
                            <div className="flex items-center gap-3">
                                <ApplicationLogo className="h-10 w-10 shadow-md shadow-blue-500/20" />
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                                        {role}
                                    </div>
                                    <div className="text-base font-bold text-slate-900 dark:text-white">
                                        Aspirasi Mahasiswa
                                    </div>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setMobileOpen(false)}
                                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                                aria-label="Tutup menu navigasi"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={1.5}
                                    stroke="currentColor"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18 18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto" aria-label="Navigasi Menu">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={
                                        'flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition ' +
                                        (item.active
                                            ? 'bg-blue-50 font-semibold text-blue-700 border-l-4 border-blue-600 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-300'
                                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white')
                                    }
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                    Tema Tampilan
                                </span>
                                <ThemeToggle showLabel />
                            </div>
                            <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-200">
                                <div className="flex items-center gap-1.5 font-bold">
                                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                                    Sistem Online & Terenkripsi
                                </div>
                                <div className="mt-1 text-[11px] leading-relaxed text-blue-700/90 dark:text-blue-300/80">
                                    Terhubung ke server kemahasiswaan dengan enkripsi data pelapor.
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            )}

            {/* Desktop Layout Container */}
            <div className="relative z-10 mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
                {/* Desktop SaaS Sidebar (hidden on mobile, visible on lg) */}
                <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-sm backdrop-blur-md lg:block dark:border-slate-800/90 dark:bg-slate-900/95 dark:shadow-xl dark:shadow-slate-950/40">
                    <div className="mb-8 flex items-center gap-3">
                        <ApplicationLogo className="h-11 w-11 shadow-md shadow-blue-500/20" />
                        <div>
                            <div className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                                {role}
                            </div>
                            <div className="text-base font-extrabold text-slate-900 dark:text-white">
                                Aspirasi Mahasiswa
                            </div>
                        </div>
                    </div>

                    <nav className="space-y-1.5" aria-label="Navigasi Panel">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={
                                    'flex min-h-[44px] items-center rounded-2xl px-4 py-3 text-sm font-medium transition ' +
                                    (item.active
                                        ? 'bg-blue-50 font-semibold text-blue-700 border-l-4 border-blue-600 shadow-sm shadow-blue-500/5 dark:border-blue-400 dark:bg-blue-950/50 dark:text-blue-300'
                                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white')
                                }
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/40 dark:bg-blue-950/40 dark:text-blue-200">
                        <div className="flex items-center gap-1.5 font-bold">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                            Sistem Online & Terenkripsi
                        </div>
                        <div className="mt-1.5 text-[11px] leading-relaxed text-blue-700/90 dark:text-blue-300/80">
                            Terhubung ke server kemahasiswaan dengan enkripsi data pelapor.
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 min-w-0">
                    <header className="rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-sm backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/95 dark:shadow-xl dark:shadow-slate-950/30">
                        {/* Baris Utama: Judul di Kiri, Navigasi Utilitas (Tema, Akun, Keluar) Selalu di Kanan Atas */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                                        {role}
                                    </span>
                                </div>
                                <h1 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                                    {title}
                                </h1>
                            </div>

                            {/* Navigasi Utilitas: Selalu Bersanding Rapi di Kanan Atas, Tidak Pernah Terlempar ke Bawah */}
                            <div className="flex shrink-0 items-center gap-2">
                                <ThemeToggle />
                                <div className="hidden rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                    {role.charAt(0).toUpperCase() + role.slice(1)}
                                </div>
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 shadow-sm transition hover:bg-rose-100 hover:text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/60"
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                                    </svg>
                                    <span>Keluar</span>
                                </Link>
                            </div>
                        </div>

                        {/* Baris Kedua: Subtitle di Kiri & Tombol Aksi di Kanan, Muat Rapi di Dalam Kotak */}
                        {(subtitle || actions) && (
                            <div className="mt-3.5 flex flex-col gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                                {subtitle ? (
                                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                                        {subtitle}
                                    </p>
                                ) : <div />}

                                {actions && (
                                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                                        {actions}
                                    </div>
                                )}
                            </div>
                        )}
                    </header>

                    <main className="mt-6">{children}</main>
                </div>
            </div>
        </div>
    );
}
