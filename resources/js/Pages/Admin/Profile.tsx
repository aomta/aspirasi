import RoleShell from '@/Layouts/RoleShell';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';

export default function AdminProfile() {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;

    return (
        <>
            <Head title="Profil Administrator" />
            <RoleShell
                role="Admin"
                title="Profil Administrator Sistem"
                subtitle="Data kredensial dan hak kontrol teknis tingkat administrator."
                navItems={[
                    { label: 'Dashboard', href: route('admin.dashboard') },
                    { label: 'Kelola Laporan', href: route('admin.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('admin.saw.index') },
                    { label: 'Kriteria SAW', href: route('admin.saw.kriteria.index') },
                    { label: 'Rekapitulasi Laporan', href: route('admin.rekap') },
                    { label: 'Statistik & Analitik (DSS)', href: route('admin.statistik') },
                    { label: 'Manajemen User', href: route('admin.users') },
                    { label: 'Profil Admin', href: route('admin.profil'), active: true },
                ]}
            >
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Identitas Akun Admin */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-md shadow-blue-500/20">
                                {user?.name?.slice(0, 2).toUpperCase() || 'AD'}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {user?.name || 'Administrator'}
                                </h3>
                                <div className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    <span>Hak Akses Super Administrator</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4 text-sm">
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Nama Lengkap</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{user?.name || 'Administrator'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Tingkat Peran</span>
                                <span className="font-semibold text-blue-600 dark:text-blue-400">Super Admin Kampus</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Email Akun</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{user?.email || 'admin@kampus.ac.id'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Hak Akses Modul</span>
                                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Penuh (Semua Pengaturan & Database)</span>
                            </div>
                        </div>
                    </div>

                    {/* Pedoman Keamanan Administrator */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Protokol Keamanan & Audit Sistem
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Ketentuan pengawasan integritas data dan hak akses pengguna.
                            </p>
                        </div>

                        <div className="mt-6 space-y-3">
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Audit Pelapor:</span> Data mahasiswa pelapor mode anonim hanya boleh diakses bila diperlukan untuk investigasi pelanggaran hukum berat sesuai regulasi kampus.
                            </div>
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Manajemen Kredensial:</span> Penggantian password atau penonaktifan akun staf wajib terdokumentasi dan terkonfirmasi melalui saluran resmi universitas.
                            </div>
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Retensi Cadangan:</span> Data rekapitulasi dan log audit diarsipkan setiap akhir semester untuk keperluan akreditasi universitas.
                            </div>
                        </div>
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
