import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import RoleShell from '@/Layouts/RoleShell';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

interface FormAspirasiProps {
    types?: string[];
    categories?: string[];
}

const defaultCategories = [
    'Akademik',
    'Fasilitas',
    'Keuangan',
    'Kemahasiswaan',
    'Organisasi/Kegiatan',
    'Pelayanan',
    'Teknologi/Sistem Informasi',
    'Lainnya',
];

export default function FormAspirasi({
    types = ['aspirasi', 'pengaduan'],
    categories = defaultCategories,
}: FormAspirasiProps) {
    const { data, setData, post, processing, errors } = useForm({
        type: 'aspirasi',
        category: categories[0] || 'Akademik',
        title: '',
        body: '',
        is_anonymous: false,
        attachment: null as File | null,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('mahasiswa.aspirasi.store'), {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title="Formulir Aspirasi & Pengaduan - Sistem Aspirasi" />
            <RoleShell
                role="Mahasiswa"
                title="Formulir Aspirasi & Pengaduan"
                subtitle="Sampaikan keluhan fasilitas atau usulan pembaruan kampus secara terstruktur dan terjamin keamanannya."
                navItems={[
                    { label: 'Dashboard', href: route('mahasiswa.dashboard') },
                    { label: 'Buat Aspirasi', href: route('mahasiswa.ajukan'), active: true },
                    { label: 'Aspirasi Saya', href: route('mahasiswa.aspirasi') },
                    { label: 'Profil Saya', href: route('mahasiswa.profil') },
                ]}
            >
                <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800/90 dark:bg-slate-900/90">
                    <form onSubmit={submit} className="space-y-6">
                        {/* Step Guidance Pill */}
                        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5 text-xs text-blue-900 dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-blue-200">
                            <span className="inline-flex items-center gap-1.5 font-bold text-blue-800 dark:text-blue-300">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.516 0c.85.493 1.508 1.333 1.508 2.316V18" />
                                </svg>
                                Tips Pelaporan:
                            </span>
                            <span>Sebutkan lokasi spesifik dan kronologi kejadian agar unit operasional dapat menindaklanjuti lebih cepat.</span>
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            <div>
                                <InputLabel htmlFor="type" value="Jenis Laporan *" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                                <select
                                    id="type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:focus:border-blue-500"
                                >
                                    <option value="aspirasi">Aspirasi (Usulan Inovasi / Ide Perbaikan)</option>
                                    <option value="pengaduan">Pengaduan (Keluhan Kendala Layanan / Fasilitas)</option>
                                </select>
                                <InputError message={errors.type} className="mt-1" />
                            </div>

                            <div>
                                <InputLabel htmlFor="category" value="Kategori Masalah *" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                                <select
                                    id="category"
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:focus:border-blue-500"
                                >
                                    {categories.map((category) => (
                                        <option key={category} value={category}>{category}</option>
                                    ))}
                                </select>
                                <InputError message={errors.category} className="mt-1" />
                            </div>
                        </div>

                        <div>
                            <InputLabel htmlFor="title" value="Judul Laporan Singkat *" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                            <input
                                id="title"
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                                placeholder="Contoh: Penggantian proyektor ruang kuliah B-204 yang tidak menampilkan gambar"
                                required
                            />
                            <InputError message={errors.title} className="mt-1" />
                        </div>

                        <div>
                            <InputLabel htmlFor="body" value="Deskripsi Lengkap Laporan *" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                            <textarea
                                id="body"
                                rows={6}
                                value={data.body}
                                onChange={(e) => setData('body', e.target.value)}
                                className="mt-1.5 block w-full rounded-2xl border border-slate-300 bg-slate-50/50 p-4 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                                placeholder="Jelaskan secara jelas kronologi, lokasi kejadian, pihak terkait bila ada, dan hasil yang Anda harapkan..."
                                required
                            />
                            <InputError message={errors.body} className="mt-1" />
                        </div>

                        <div className="grid gap-5 md:grid-cols-2">
                            {/* Mode Pelapor Selector */}
                            <div>
                                <InputLabel value="Mode Kerahasiaan Identitas" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                                <div className="mt-2 grid grid-cols-2 gap-3">
                                    <label
                                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                                            !data.is_anonymous
                                                ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-300'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="mode"
                                            className="sr-only"
                                            checked={!data.is_anonymous}
                                            onChange={() => setData('is_anonymous', false)}
                                        />
                                        <span className="inline-flex items-center gap-1.5">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                                            </svg>
                                            Publik (Nama Terlihat)
                                        </span>
                                    </label>
                                    <label
                                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                                            data.is_anonymous
                                                ? 'border-blue-600 bg-blue-50/80 text-blue-700 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-300'
                                                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-300'
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="mode"
                                            className="sr-only"
                                            checked={data.is_anonymous}
                                            onChange={() => setData('is_anonymous', true)}
                                        />
                                        <span className="inline-flex items-center gap-1.5">
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                                            </svg>
                                            Anonim (Dirahasiakan)
                                        </span>
                                    </label>
                                </div>
                                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                    Mode anonim menyembunyikan nama dan NIM Anda dari staf operasional yang menangani berkas.
                                </p>
                            </div>

                            {/* Lampiran Bukti */}
                            <div>
                                <InputLabel htmlFor="attachment" value="Lampiran Bukti Dokumen / Foto (Opsional)" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300" />
                                <input
                                    id="attachment"
                                    type="file"
                                    onChange={(e) => setData('attachment', e.target.files ? e.target.files[0] : null)}
                                    className="mt-2 block w-full cursor-pointer rounded-xl border border-dashed border-slate-300 bg-slate-50/60 p-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-blue-700 hover:file:bg-blue-100 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-300 dark:file:bg-blue-950/60 dark:file:text-blue-300"
                                />
                                <span className="mt-1 block text-[11px] text-slate-500 dark:text-slate-400">
                                    Mendukung berkas JPG, PNG, atau PDF (Maksimal 5MB)
                                </span>
                                <InputError message={errors.attachment} className="mt-1" />
                            </div>
                        </div>

                        <div className="flex justify-end border-t border-slate-100 pt-5 dark:border-slate-800">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60"
                            >
                                {processing ? 'Mengirimkan Laporan...' : 'Kirim Laporan Resmi'}
                            </button>
                        </div>
                    </form>
                </div>
            </RoleShell>
        </>
    );
}
