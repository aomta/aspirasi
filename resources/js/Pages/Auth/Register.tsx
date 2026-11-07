import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        student_number: '',
        employee_number: '',
        program: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout
            activeTab="register"
            title="Daftar Akun Pengguna Kampus"
            subtitle="Bergabunglah dengan ekosistem digital kampus yang transparan, aman, dan berorientasi pada penyelesaian masalah nyata."
        >
            <Head title="Daftar Akun Baru - Sistem Aspirasi Mahasiswa" />

            <div className="mx-auto w-full max-w-md">
                <div className="mb-6 space-y-1.5">
                    <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                        Daftar Akun Pengguna
                    </h2>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        Buat akun resmi untuk mengirimkan aspirasi, pengaduan, dan memantau nomor tiket.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <InputLabel
                            htmlFor="name"
                            value="Nama Lengkap *"
                            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        />
                        <div className="relative mt-1.5">
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                autoComplete="name"
                                placeholder="Contoh: Siti Rahma"
                                autoFocus
                                required
                            />
                        </div>
                        <InputError message={errors.name} className="mt-1.5" />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="email"
                            value="Alamat Email Kampus *"
                            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        />
                        <div className="relative mt-1.5">
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                autoComplete="username"
                                placeholder="nama@students.ac.id"
                                required
                            />
                        </div>
                        <InputError message={errors.email} className="mt-1.5" />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel
                                htmlFor="student_number"
                                value="NIM / Student ID"
                                className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                            />
                            <div className="relative mt-1.5">
                                <input
                                    id="student_number"
                                    type="text"
                                    name="student_number"
                                    value={data.student_number}
                                    onChange={(e) => setData('student_number', e.target.value)}
                                    className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                    placeholder="Contoh: 202310101"
                                />
                            </div>
                            <InputError message={errors.student_number} className="mt-1.5" />
                        </div>

                        <div>
                            <InputLabel
                                htmlFor="employee_number"
                                value="NIP / Employee ID"
                                className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                            />
                            <div className="relative mt-1.5">
                                <input
                                    id="employee_number"
                                    type="text"
                                    name="employee_number"
                                    value={data.employee_number}
                                    onChange={(e) => setData('employee_number', e.target.value)}
                                    className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                    placeholder="Contoh: 19850412..."
                                />
                            </div>
                            <InputError message={errors.employee_number} className="mt-1.5" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <InputLabel
                                htmlFor="program"
                                value="Program Studi"
                                className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                            />
                            <div className="relative mt-1.5">
                                <input
                                    id="program"
                                    type="text"
                                    name="program"
                                    value={data.program}
                                    onChange={(e) => setData('program', e.target.value)}
                                    className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                    placeholder="Contoh: Informatika"
                                />
                            </div>
                            <InputError message={errors.program} className="mt-1.5" />
                        </div>

                        <div>
                            <InputLabel
                                htmlFor="phone"
                                value="No. Telepon / WhatsApp"
                                className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                            />
                            <div className="relative mt-1.5">
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                    placeholder="08123456789"
                                />
                            </div>
                            <InputError message={errors.phone} className="mt-1.5" />
                        </div>
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="password"
                            value="Kata Sandi (Minimal 8 Karakter) *"
                            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        />
                        <div className="relative mt-1.5">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 pr-11 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                autoComplete="new-password"
                                placeholder="Buat kata sandi aman"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex min-h-[44px] min-w-[44px] items-center justify-center text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                            >
                                {showPassword ? (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password} className="mt-1.5" />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Konfirmasi Kata Sandi *"
                            className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                        />
                        <div className="relative mt-1.5">
                            <input
                                id="password_confirmation"
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="block min-h-[46px] w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 pr-11 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                                autoComplete="new-password"
                                placeholder="Ulangi kata sandi"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 flex min-h-[44px] min-w-[44px] items-center justify-center text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                                aria-label={showConfirmPassword ? 'Sembunyikan konfirmasi kata sandi' : 'Tampilkan konfirmasi kata sandi'}
                            >
                                {showConfirmPassword ? (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        <InputError message={errors.password_confirmation} className="mt-1.5" />
                    </div>

                    <div className="pt-1">
                        <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                            Dengan mendaftar, Anda menyetujui Ketentuan Layanan Pengaduan dan Kebijakan Perlindungan Privasi Mahasiswa.
                        </p>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-60 dark:focus-visible:ring-offset-slate-900"
                        >
                            {processing ? (
                                <>
                                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Mendaftarkan Akun...
                                </>
                            ) : (
                                <>
                                    Daftarkan Akun Mahasiswa
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <p className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
                    Sudah memiliki akun terdaftar?{' '}
                    <Link
                        href={route('login')}
                        className="font-bold text-blue-600 transition hover:text-blue-500 hover:underline dark:text-blue-400"
                    >
                        Masuk ke akun Anda →
                    </Link>
                </p>
            </div>
        </GuestLayout>
    );
}
