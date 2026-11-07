import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout
            title="Pemulihan Akses Akun"
            subtitle="Kami akan mengirimkan instruksi dan tautan pengaturan ulang kata sandi ke email resmi kampus Anda."
        >
            <Head title="Lupa Kata Sandi - Sistem Aspirasi Mahasiswa" />

            <div className="mx-auto w-full max-w-sm">
                <div className="mb-6 space-y-1.5">
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                        Atur Ulang Sandi
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        Masukkan email akun kampus yang terdaftar untuk menerima tautan pemulihan.
                    </p>
                </div>

                {status && (
                    <div className="mb-5 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <InputLabel
                            htmlFor="email"
                            value="Alamat Email Kampus *"
                            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        />
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="mt-1.5 block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                            placeholder="nama@kampus.ac.id"
                            autoFocus
                            required
                        />
                        <InputError message={errors.email} className="mt-1.5" />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-60 dark:focus-visible:ring-offset-slate-900"
                        >
                            {processing ? 'Mengirimkan Tautan...' : 'Kirim Tautan Pemulihan Sandi'}
                        </button>
                    </div>
                </form>

                <p className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
                    Ingat kata sandi Anda?{' '}
                    <Link
                        href={route('login')}
                        className="font-bold text-blue-600 transition hover:text-blue-500 hover:underline dark:text-blue-400"
                    >
                        Kembali ke halaman masuk →
                    </Link>
                </p>
            </div>
        </GuestLayout>
    );
}
