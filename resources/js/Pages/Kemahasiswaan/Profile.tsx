import RoleShell from '@/Layouts/RoleShell';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';

export default function KemahasiswaanProfile() {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;

    return (
        <>
            <Head title="Profil Petugas Kemahasiswaan" />
            <RoleShell
                role="Kemahasiswaan"
                title="Profil Petugas Operasional"
                subtitle="Informasi akun staf penanggung jawab pengaduan dan disposisi kemahasiswaan."
                navItems={[
                    { label: 'Dashboard', href: route('kemahasiswaan.dashboard') },
                    { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan') },
                    { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index') },
                    { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai') },
                    { label: 'Profil Petugas', href: route('kemahasiswaan.profil'), active: true },
                ]}
            >
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Data Pribadi Petugas */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="flex items-center gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-md shadow-blue-500/20">
                                {user?.name?.slice(0, 2).toUpperCase() || 'KM'}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                    {user?.name || 'Staf Kemahasiswaan'}
                                </h3>
                                <div className="inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                    <span>Petugas Operasional Aktif</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4 text-sm">
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Nama Petugas</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{user?.name || 'Staf Kemahasiswaan'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">NIP / ID Karyawan</span>
                                <span className="font-mono font-semibold text-slate-900 dark:text-white">{user?.employee_number || '198504122010121002'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-medium text-slate-500 dark:text-slate-400">No. Telepon / WhatsApp</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{user?.phone || '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-medium text-slate-500 dark:text-slate-400">Email Kedinasan</span>
                                <span className="font-semibold text-slate-900 dark:text-white">{user?.email || 'kemahasiswaan@kampus.ac.id'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Prosedur Operasional Standar (SOP) */}
                    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                        <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                                Standar Pelayanan Operasional (SOP)
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Kewajiban petugas dalam penanganan aspirasi dan keluhan mahasiswa.
                            </p>
                        </div>

                        <div className="mt-6 space-y-3">
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Verifikasi Laporan:</span> Periksa validitas berkas serta kejelasan laporan maksimal 1x24 jam sejak tiket masuk ke antrean.
                            </div>
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Kerahasiaan Data:</span> Wajib menjaga kerahasiaan identitas pelapor bertanda anonim, baik kepada pihak internal maupun eksternal kampus.
                            </div>
                            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-white/10 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-blue-600 dark:text-blue-400">Pembaruan Berkala:</span> Memberikan catatan tindak lanjut setiap terjadi progres nyata di lapangan sampai status tuntas.
                            </div>
                        </div>
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
