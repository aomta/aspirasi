import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import SawEvaluationCard from '@/Components/SawEvaluationCard';
import StatusBadge from '@/Components/StatusBadge';
import RoleShell from '@/Layouts/RoleShell';
import { AspirationItem, AspirationStatus, SawCriterionItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface KemahasiswaanDetailProps {
    aspiration: AspirationItem;
    sawCriteria?: SawCriterionItem[];
}

export default function DetailLaporan({ aspiration, sawCriteria = [] }: KemahasiswaanDetailProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        status: aspiration.status === 'selesai' || aspiration.status === 'ditolak' ? aspiration.status : 'diproses',
        response: '',
        action: '',
        rejection_reason: '',
        resolution_note: '',
    });

    const submitFollowUp: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('kemahasiswaan.tindak-lanjut.store', aspiration.id), {
            preserveScroll: true,
            onSuccess: () => {
                reset('response', 'action', 'rejection_reason', 'resolution_note');
            },
        });
    };

    const followUps = aspiration.follow_ups || [];

    return (
        <>
            <Head title={`Kemahasiswaan: Tindak Lanjut ${aspiration.tracking_number}`} />
            <RoleShell
                role="Kemahasiswaan"
                title={`Penanganan Laporan: ${aspiration.tracking_number}`}
                subtitle="Periksa substansi laporan mahasiswa dan perbarui status tindakan resmi."
                navItems={[
                    { label: 'Dashboard', href: route('kemahasiswaan.dashboard') },
                    { label: 'Daftar Laporan', href: route('kemahasiswaan.laporan'), active: true },
                    { label: 'Prioritas SAW (DSS)', href: route('kemahasiswaan.saw.index') },
                    { label: 'Laporan Selesai', href: route('kemahasiswaan.selesai') },
                    { label: 'Profil Petugas', href: route('kemahasiswaan.profil') },
                ]}
                actions={
                    <Link
                        href={route('kemahasiswaan.laporan')}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                        ← Kembali ke Daftar
                    </Link>
                }
            >
                <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                    {/* Left: Detail Isi Laporan */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                                <div>
                                    <div className="inline-flex items-center gap-2 rounded-lg border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-xs font-bold font-mono text-blue-700 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                                        {aspiration.tracking_number}
                                    </div>
                                    <h2 className="mt-2 text-xl font-extrabold text-slate-900 sm:text-2xl dark:text-white">
                                        {aspiration.title}
                                    </h2>
                                </div>
                                <StatusBadge status={aspiration.status as AspirationStatus} />
                            </div>

                            <dl className="mt-6 grid grid-cols-2 gap-4 border-b border-slate-100 pb-6 text-xs sm:grid-cols-4 dark:border-slate-800">
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Jenis Laporan</dt>
                                    <dd className="mt-1 font-semibold uppercase text-slate-900 dark:text-white">{aspiration.type}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Kategori</dt>
                                    <dd className="mt-1 font-semibold text-slate-900 dark:text-white">{aspiration.category}</dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Identitas Pelapor</dt>
                                    <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                                        {aspiration.is_anonymous ? (
                                            <span className="inline-flex items-center gap-1.5 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                                                </svg>
                                                Anonim Terjaga
                                            </span>
                                        ) : (
                                            aspiration.reporter_name || 'Mahasiswa Terdaftar'
                                        )}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="font-medium text-slate-500 dark:text-slate-400">Waktu Masuk</dt>
                                    <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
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
                                    Substansi Laporan Mahasiswa
                                </h3>
                                <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-sm leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200">
                                    <p className="whitespace-pre-line">{aspiration.body}</p>
                                </div>
                            </div>

                            {aspiration.has_attachment && (
                                <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        Lampiran Mahasiswa
                                    </h3>
                                    <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                                                    Dokumen / Berkas Bukti Terlampir
                                                </div>
                                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                                    Berkas resmi yang diunggah pelapor
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Timeline Riwayat Tindak Lanjut */}
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 dark:border-white/10 dark:bg-slate-900/80">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                                <div>
                                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                        Kronologi Tindak Lanjut Terdaftar
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Jejak penanganan operasional dan disposisi resmi unit.
                                    </p>
                                </div>
                                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                    {followUps.length} Catatan
                                </span>
                            </div>

                            <div className="mt-6 space-y-6 border-l-2 border-blue-200 pl-4 sm:pl-6 dark:border-blue-900/40">
                                {followUps.length === 0 ? (
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Belum ada riwayat tindak lanjut yang tercatat. Silakan isi form di samping untuk merespons.
                                    </p>
                                ) : (
                                    followUps.map((fu, idx) => (
                                        <div key={idx} className="relative">
                                            <div className="absolute -left-[23px] sm:-left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white bg-blue-600 ring-4 ring-blue-500/20 dark:border-slate-900 dark:bg-blue-400 dark:ring-blue-400/20" />
                                            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <StatusBadge status={fu.status} />
                                                    <span className="text-[11px] text-slate-400">
                                                        {fu.created_at
                                                            ? new Date(fu.created_at).toLocaleDateString('id-ID', {
                                                                  day: 'numeric',
                                                                  month: 'short',
                                                                  year: 'numeric',
                                                                  hour: '2-digit',
                                                                  minute: '2-digit',
                                                              })
                                                            : '-'}
                                                    </span>
                                                    {fu.staff_name && (
                                                        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                                            oleh {fu.staff_name}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                                                    {fu.response}
                                                </p>
                                                {fu.action && (
                                                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-blue-200/80 bg-blue-50/50 px-2.5 py-1 text-[11px] font-medium text-blue-700 dark:border-blue-900/40 dark:bg-blue-950/30 dark:text-blue-300">
                                                        <span>Langkah Operasional:</span> {fu.action}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right: Form Penanganan Tindak Lanjut (Sejajar dengan Detail Laporan di kanan atas) */}
                    <div>
                        <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80">
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">
                                Tambah Tindak Lanjut Resmi
                            </h3>
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                Respons yang dikirimkan akan dapat dilihat oleh pelapor pada timeline aspirasi mereka.
                            </p>

                            <form onSubmit={submitFollowUp} className="mt-5 space-y-4">
                                <div>
                                    <InputLabel htmlFor="status_update" value="Perbarui Status Penanganan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <select
                                        id="status_update"
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                    >
                                        <option value="diproses">Sedang Diproses (Koordinasi Unit)</option>
                                        <option value="ditindaklanjuti">Ditindaklanjuti (Dalam Pelaksanaan)</option>
                                        <option value="selesai">Selesai (Tuntas Ditangani)</option>
                                        <option value="ditolak">Ditolak (Di Luar Kewenangan/Tidak Sesuai)</option>
                                    </select>
                                    <InputError message={errors.status} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="response" value="Tanggapan / Catatan Penanganan *" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <textarea
                                        id="response"
                                        rows={4}
                                        value={data.response}
                                        onChange={(e) => setData('response', e.target.value)}
                                        className="mt-1.5 block w-full rounded-xl border border-slate-300 bg-white p-3 text-xs text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                        placeholder="Tuliskan uraian tanggapan resmi yang disampaikan kepada pelapor..."
                                        required
                                    />
                                    <InputError message={errors.response} className="mt-1" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="action" value="Aksi Nyata / Langkah Unit (Opsional)" className="font-semibold text-slate-700 dark:text-slate-200" />
                                    <input
                                        id="action"
                                        type="text"
                                        value={data.action}
                                        onChange={(e) => setData('action', e.target.value)}
                                        className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs text-slate-900 shadow-sm focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
                                        placeholder="Contoh: Disposisi ke Biro Sarana dan Prasarana"
                                    />
                                    <InputError message={errors.action} className="mt-1" />
                                </div>

                                {data.status === 'ditolak' && (
                                    <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20">
                                        <InputLabel htmlFor="rejection_reason" value="Alasan Penolakan *" className="font-semibold text-rose-700 dark:text-rose-300" />
                                        <textarea
                                            id="rejection_reason"
                                            rows={3}
                                            value={data.rejection_reason}
                                            onChange={(e) => setData('rejection_reason', e.target.value)}
                                            className="mt-1.5 block w-full rounded-xl border border-rose-300 bg-white p-3 text-xs text-slate-900 focus:border-rose-500 focus:outline-none focus:ring-1 focus:ring-rose-500 dark:border-rose-800 dark:bg-slate-950 dark:text-slate-100"
                                            placeholder="Jelaskan alasan mengapa laporan ini tidak dapat diproses lebih lanjut..."
                                            required
                                        />
                                        <InputError message={errors.rejection_reason} className="mt-1" />
                                    </div>
                                )}

                                {data.status === 'selesai' && (
                                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20">
                                        <InputLabel htmlFor="resolution_note" value="Catatan Penyelesaian Akhir *" className="font-semibold text-emerald-700 dark:text-emerald-300" />
                                        <textarea
                                            id="resolution_note"
                                            rows={3}
                                            value={data.resolution_note}
                                            onChange={(e) => setData('resolution_note', e.target.value)}
                                            className="mt-1.5 block w-full rounded-xl border border-emerald-300 bg-white p-3 text-xs text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-emerald-800 dark:bg-slate-950 dark:text-slate-100"
                                            placeholder="Jelaskan solusi akhir yang telah terealisasi..."
                                            required
                                        />
                                        <InputError message={errors.resolution_note} className="mt-1" />
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50"
                                >
                                    {processing ? 'Menyimpan Respons...' : 'Simpan Tindak Lanjut'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Penilaian Kriteria SAW (DSS) - Bagian Bawah */}
                {sawCriteria && sawCriteria.length > 0 && (
                    <div className="mt-6">
                        <SawEvaluationCard
                            aspirationId={aspiration.id}
                            criteria={sawCriteria}
                            existingEvaluations={aspiration.saw_evaluations}
                            role="Kemahasiswaan"
                        />
                    </div>
                )}
            </RoleShell>
        </>
    );
}
