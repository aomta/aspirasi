import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface DetailAspirasiProps {
    aspiration: AspirationItem;
}

export default function DetailAspirasi({ aspiration }: DetailAspirasiProps) {
    const followUps = aspiration.follow_ups || [];

    return (
        <>
            <Head title={`Detail Aspirasi ${aspiration.tracking_number} - Sistem Aspirasi`} />
            <RoleShell
                role="Mahasiswa"
                title={`Detail Laporan: ${aspiration.tracking_number}`}
                subtitle="Pantau status verifikasi, tahapan disposisi, dan respons resmi kemahasiswaan."
                navItems={[
                    { label: 'Dashboard', href: route('mahasiswa.dashboard') },
                    { label: 'Buat Aspirasi', href: route('mahasiswa.ajukan') },
                    { label: 'Aspirasi Saya', href: route('mahasiswa.aspirasi'), active: true },
                    { label: 'Profil Saya', href: route('mahasiswa.profil') },
                ]}
                actions={
                    <Link
                        href={route('mahasiswa.aspirasi')}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        ← Kembali ke Riwayat
                    </Link>
                }
            >
                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    {/* Left Panel: Informasi Laporan per DESIGN.md Section 13 */}
                    <div className="space-y-6">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/90">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                                <div>
                                    <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                                        {aspiration.tracking_number}
                                    </span>
                                    <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                                        {aspiration.title}
                                    </h2>
                                </div>
                                <StatusBadge status={aspiration.status} />
                            </div>

                            <dl className="mt-6 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4 border-b border-slate-100 pb-6 dark:border-slate-800">
                                <div>
                                    <dt className="font-semibold text-slate-400">Jenis Laporan</dt>
                                    <dd className="mt-1 font-bold uppercase text-slate-900 dark:text-white">{aspiration.type}</dd>
                                </div>
                                <div>
                                    <dt className="font-semibold text-slate-400">Kategori</dt>
                                    <dd className="mt-1 font-bold text-slate-900 dark:text-white">{aspiration.category}</dd>
                                </div>
                                <div>
                                    <dt className="font-semibold text-slate-400">Mode Pelapor</dt>
                                    <dd className="mt-1 font-bold text-slate-900 dark:text-white">
                                        {aspiration.is_anonymous ? (
                                            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                                                </svg>
                                                Anonim Terlindungi
                                            </span>
                                        ) : (
                                            'Publik Terbuka'
                                        )}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="font-semibold text-slate-400">Tanggal Pengiriman</dt>
                                    <dd className="mt-1 font-bold text-slate-900 dark:text-white">
                                        {new Date(aspiration.created_at).toLocaleDateString('id-ID', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-6">
                                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                    Deskripsi Permasalahan
                                </h3>
                                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                                    {aspiration.body}
                                </p>
                            </div>

                            {aspiration.has_attachment && (
                                <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Lampiran Bukti
                                    </h3>
                                    <div className="mt-3 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                                        <div className="flex items-center gap-3">
                                            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                                                </svg>
                                            </span>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900 dark:text-white">
                                                    Berkas Dokumen Terlampir
                                                </div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                                    Tersimpan aman di repositori kampus
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {aspiration.rejection_reason && (
                                <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
                                    <h4 className="text-xs font-bold text-rose-800 dark:text-rose-300">
                                        Alasan Penolakan Laporan:
                                    </h4>
                                    <p className="mt-1 text-xs text-rose-700 dark:text-rose-200">
                                        {aspiration.rejection_reason}
                                    </p>
                                </div>
                            )}

                            {aspiration.resolution_note && (
                                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                                    <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                                        Catatan Penyelesaian Kasus:
                                    </h4>
                                    <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-200">
                                        {aspiration.resolution_note}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Panel: Neo-Futuristic Timeline per DESIGN.md Section 7.9 & 13 */}
                    <div className="space-y-6">
                        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/90">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                Kronologi Penanganan
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Rekam jejak perkembangan tindakan dari unit kemahasiswaan.
                            </p>

                            <div className="mt-6 space-y-6 border-l-2 border-blue-200 pl-4 dark:border-slate-800">
                                {followUps.length === 0 ? (
                                    <div className="text-xs text-slate-500 dark:text-slate-400">
                                        Belum ada catatan tindak lanjut dari petugas operasional.
                                    </div>
                                ) : (
                                    followUps.map((fu, idx) => (
                                        <div key={idx} className="relative">
                                            <div className="absolute -left-[23px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-blue-600 shadow-sm shadow-blue-500/50 dark:border-slate-900 dark:bg-blue-400" />
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <StatusBadge status={fu.status} />
                                                    <span className="text-[11px] text-slate-400">
                                                        {fu.created_at
                                                            ? new Date(fu.created_at).toLocaleDateString('id-ID', {
                                                                  day: 'numeric',
                                                                  month: 'short',
                                                                  year: 'numeric',
                                                              })
                                                            : '-'}
                                                    </span>
                                                </div>
                                                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                                                    {fu.response}
                                                </p>
                                                {fu.action && (
                                                    <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-300">
                                                        Aksi Nyata: {fu.action}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </RoleShell>
        </>
    );
}
