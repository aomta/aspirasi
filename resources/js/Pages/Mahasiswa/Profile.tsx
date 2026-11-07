import RoleShell from '@/Layouts/RoleShell';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';

export default function MahasiswaProfile() {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;

    return (
        <>
            <Head title="Profil Mahasiswa - Sistem Aspirasi" />
            <RoleShell
                role="Mahasiswa"
                title="Profil Saya"
                subtitle="Data akun resmi dan informasi akademik mahasiswa yang terhubung langsung dengan SIAKAD."
                navItems={[
                    { label: 'Dashboard', href: route('mahasiswa.dashboard') },
                    { label: 'Buat Aspirasi', href: route('mahasiswa.ajukan') },
                    { label: 'Aspirasi Saya', href: route('mahasiswa.aspirasi') },
                    { label: 'Profil Saya', href: route('mahasiswa.profil'), active: true },
                ]}
            >
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Data Pribadi Akun */}
                    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/90">
                        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-md shadow-blue-500/20">
                                {user?.name?.slice(0, 1).toUpperCase() || 'M'}
                            </div>
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                                    {user?.name || 'Mahasiswa'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Akun Mahasiswa Terverifikasi
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4 text-xs sm:text-sm">
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-semibold text-slate-400">Nomor Induk Mahasiswa (NIM)</span>
                                <span className="font-mono font-bold text-slate-900 dark:text-white">{user?.student_number || '202310101'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-semibold text-slate-400">Program Studi</span>
                                <span className="font-bold text-slate-900 dark:text-white">{user?.program || 'Teknik Informatika'}</span>
                            </div>
                            <div className="flex justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
                                <span className="font-semibold text-slate-400">No. Telepon / WhatsApp</span>
                                <span className="font-bold text-slate-900 dark:text-white">{user?.phone || '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-400">Email Akun Kampus</span>
                                <span className="font-bold text-slate-900 dark:text-white">{user?.email || 'mahasiswa@students.ac.id'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Informasi Penggunaan & Keamanan */}
                    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/90">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Ketentuan Layanan & Perlindungan Pelapor
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Pedoman etika pelaporan demi menjaga iklim akademik kampus yang sehat.
                        </p>

                        <div className="mt-6 space-y-3">
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-slate-900 dark:text-white">Etika Komunikasi:</span> Sampaikan laporan dengan bahasa yang santun, objektif, dan dilengkapi data faktual atau lokasi spesifik.
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-slate-900 dark:text-white">Mode Anonim:</span> Identitas pelapor dilindungi secara kriptografis dan tidak akan dibagikan kepada petugas operasional yang menangani berkas.
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-300">
                                <span className="font-bold text-slate-900 dark:text-white">Target Respons:</span> Unit kemahasiswaan berkomitmen memberikan tanggapan awal maksimal 3 hari kerja sejak laporan masuk ke antrean.
                            </div>
                        </div>
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
