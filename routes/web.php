<?php

use App\Http\Controllers\Admin\AspirationController as AdminAspirationController;
use App\Http\Controllers\Admin\ManagedUserController;
use App\Http\Controllers\Admin\ReportAnalyticsController;
use App\Http\Controllers\Admin\SawCriteriaController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Kemahasiswaan\AspirationController as StaffAspirationController;
use App\Http\Controllers\Kemahasiswaan\FollowUpController;
use App\Http\Controllers\Mahasiswa\AspirationController as StudentAspirationController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReportAttachmentController;
use App\Http\Controllers\SawEvaluationController;
use App\Http\Controllers\SawRankingController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Welcome', [
    'canLogin' => Route::has('login'),
    'canRegister' => Route::has('register'),
]))->name('home');

Route::middleware(['auth', 'verified'])->group(function (): void {
    Route::get('/dashboard', fn (Request $request) => redirect()->route($request->user()->role->dashboardRoute()))
        ->name('dashboard');

    Route::prefix('mahasiswa')->name('mahasiswa.')->middleware('role:mahasiswa')->group(function (): void {
        Route::get('/dashboard', [DashboardController::class, 'mahasiswa'])->name('dashboard');
        Route::get('/aspirasi', [StudentAspirationController::class, 'index'])->name('aspirasi');
        Route::get('/aspirasi/create', [StudentAspirationController::class, 'create'])->name('ajukan');
        Route::post('/aspirasi', [StudentAspirationController::class, 'store'])->name('aspirasi.store');
        Route::get('/aspirasi/{aspiration}', [StudentAspirationController::class, 'show'])->name('detail');
        Route::get('/aspirasi/{aspiration}/lampiran', [ReportAttachmentController::class, 'aspiration'])->name('lampiran');
        Route::get('/aspirasi/{aspiration}/tindak-lanjut/{followUp}/lampiran', [ReportAttachmentController::class, 'evidence'])->name('tindak-lanjut.lampiran');
        Route::get('/profil', [ProfileController::class, 'edit'])->name('profil');
        Route::patch('/profil', [ProfileController::class, 'update'])->name('profil.update');
    });

    Route::prefix('kemahasiswaan')->name('kemahasiswaan.')->middleware('role:kemahasiswaan')->group(function (): void {
        Route::get('/dashboard', [DashboardController::class, 'kemahasiswaan'])->name('dashboard');
        Route::get('/laporan/export.csv', [StaffAspirationController::class, 'exportCsv'])->name('laporan.export');
        Route::get('/laporan/export.pdf', [StaffAspirationController::class, 'exportPdf'])->name('laporan.export.pdf');
        Route::get('/laporan/export', [StaffAspirationController::class, 'exportCsv']);
        Route::get('/laporan-selesai/export.csv', [StaffAspirationController::class, 'exportCompletedCsv'])->name('selesai.export');
        Route::get('/laporan-selesai/export.pdf', [StaffAspirationController::class, 'exportCompletedPdf'])->name('selesai.export.pdf');
        Route::get('/laporan-selesai/export', [StaffAspirationController::class, 'exportCompletedCsv']);
        Route::get('/laporan', [StaffAspirationController::class, 'index'])->name('laporan');
        Route::get('/laporan-selesai', [StaffAspirationController::class, 'completed'])->name('selesai');
        Route::get('/laporan/{aspiration}', [StaffAspirationController::class, 'show'])->name('detail');
        Route::post('/laporan/{aspiration}/tindak-lanjut', [FollowUpController::class, 'store'])->name('tindak-lanjut.store');
        Route::post('/laporan/{aspiration}/penilaian-saw', [SawEvaluationController::class, 'update'])->name('saw.evaluate');
        Route::get('/laporan/{aspiration}/lampiran', [ReportAttachmentController::class, 'aspiration'])->name('lampiran');
        Route::get('/laporan/{aspiration}/tindak-lanjut/{followUp}/lampiran', [ReportAttachmentController::class, 'evidence'])->name('tindak-lanjut.lampiran');
        Route::get('/prioritas-saw', [SawRankingController::class, 'index'])->name('saw.index');
        Route::get('/prioritas-saw/export.csv', [SawRankingController::class, 'exportCsv'])->name('saw.export');
        Route::get('/prioritas-saw/export.pdf', [SawRankingController::class, 'exportPdf'])->name('saw.export.pdf');
        Route::get('/prioritas-saw/export', [SawRankingController::class, 'exportCsv']);
        Route::get('/profil', [ProfileController::class, 'edit'])->name('profil');
        Route::patch('/profil', [ProfileController::class, 'update'])->name('profil.update');
    });

    Route::prefix('admin')->name('admin.')->middleware('role:admin')->group(function (): void {
        Route::get('/dashboard', [DashboardController::class, 'admin'])->name('dashboard');
        Route::get('/laporan/export.csv', [ReportAnalyticsController::class, 'exportCsv'])->name('laporan.export');
        Route::get('/laporan/export.pdf', [ReportAnalyticsController::class, 'exportPdf'])->name('laporan.export.pdf');
        Route::get('/laporan/export', [ReportAnalyticsController::class, 'exportCsv']);
        Route::get('/laporan', [AdminAspirationController::class, 'index'])->name('laporan');
        Route::get('/laporan/{aspiration}', [AdminAspirationController::class, 'show'])->name('detail');
        Route::patch('/laporan/{aspiration}', [AdminAspirationController::class, 'update'])->name('laporan.update');
        Route::delete('/laporan/{aspiration}', [AdminAspirationController::class, 'destroy'])->name('laporan.destroy');
        Route::get('/laporan/{aspiration}/lampiran', [ReportAttachmentController::class, 'aspiration'])->name('lampiran');
        Route::post('/laporan/{aspiration}/penilaian-saw', [SawEvaluationController::class, 'update'])->name('saw.evaluate');
        Route::get('/kriteria-saw', [SawCriteriaController::class, 'index'])->name('saw.kriteria.index');
        Route::post('/kriteria-saw', [SawCriteriaController::class, 'store'])->name('saw.kriteria.store');
        Route::patch('/kriteria-saw/{criterion}', [SawCriteriaController::class, 'update'])->name('saw.kriteria.update');
        Route::delete('/kriteria-saw/{criterion}', [SawCriteriaController::class, 'destroy'])->name('saw.kriteria.destroy');
        Route::get('/prioritas-saw', [SawRankingController::class, 'index'])->name('saw.index');
        Route::get('/prioritas-saw/export.csv', [SawRankingController::class, 'exportCsv'])->name('saw.export');
        Route::get('/prioritas-saw/export.pdf', [SawRankingController::class, 'exportPdf'])->name('saw.export.pdf');
        Route::get('/prioritas-saw/export', [SawRankingController::class, 'exportCsv']);
        Route::get('/rekap', [ReportAnalyticsController::class, 'recap'])->name('rekap');
        Route::get('/statistik', [ReportAnalyticsController::class, 'statistics'])->name('statistik');
        Route::get('/rekap/export.csv', [ReportAnalyticsController::class, 'exportCsv'])->name('rekap.export');
        Route::get('/rekap/export.pdf', [ReportAnalyticsController::class, 'exportPdf'])->name('rekap.export.pdf');
        Route::get('/rekap/export', [ReportAnalyticsController::class, 'exportCsv']);
        Route::get('/rekapitulasi/export', [ReportAnalyticsController::class, 'exportCsv'])->name('rekapitulasi.export');
        Route::get('/rekapitulasi/export.csv', [ReportAnalyticsController::class, 'exportCsv']);
        Route::get('/users', [ManagedUserController::class, 'index'])->name('users');
        Route::post('/users', [ManagedUserController::class, 'store'])->name('users.store');
        Route::patch('/users/{user}', [ManagedUserController::class, 'update'])->name('users.update');
        Route::put('/users/{user}/password', [ManagedUserController::class, 'resetPassword'])->name('users.password');
        Route::get('/profil', [ProfileController::class, 'edit'])->name('profil');
        Route::patch('/profil', [ProfileController::class, 'update'])->name('profil.update');
    });

});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
