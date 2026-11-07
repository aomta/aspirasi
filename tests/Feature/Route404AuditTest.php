<?php

use App\AspirationStatus;
use App\AspirationType;
use App\Models\Aspiration;
use App\Models\SawCriterion;
use App\Models\User;
use App\Role;

beforeEach(function () {
    SawCriterion::query()->delete();
    SawCriterion::create([
        'code' => 'C1',
        'name' => 'Urgensi',
        'type' => 'benefit',
        'weight' => 0.5,
        'scale_min' => 1,
        'scale_max' => 5,
    ]);
});

it('ensures all public and guest GET routes do not return 404', function () {
    $publicRoutes = [
        route('home'),
        route('login'),
        route('register'),
        route('password.request'),
    ];

    foreach ($publicRoutes as $url) {
        $response = $this->get($url);
        expect($response->status())->not->toBe(404, "Public route [{$url}] returned 404");
    }
});

it('ensures all mahasiswa GET routes do not return 404', function () {
    $mahasiswa = User::factory()->create([
        'role' => Role::Mahasiswa,
        'email_verified_at' => now(),
    ]);

    $aspiration = Aspiration::factory()->create([
        'user_id' => $mahasiswa->id,
        'status' => AspirationStatus::Menunggu,
        'type' => AspirationType::Pengaduan,
    ]);

    $routes = [
        route('dashboard'),
        route('mahasiswa.dashboard'),
        route('mahasiswa.aspirasi'),
        route('mahasiswa.ajukan'),
        route('mahasiswa.detail', $aspiration),
        route('mahasiswa.profil'),
    ];

    foreach ($routes as $url) {
        $response = $this->actingAs($mahasiswa)->get($url);
        expect($response->status())->not->toBe(404, "Mahasiswa route [{$url}] returned 404");
    }
});

it('ensures all kemahasiswaan GET routes do not return 404', function () {
    $staff = User::factory()->create([
        'role' => Role::Kemahasiswaan,
        'email_verified_at' => now(),
    ]);

    $aspiration = Aspiration::factory()->create([
        'status' => AspirationStatus::Menunggu,
    ]);

    $routes = [
        route('dashboard'),
        route('kemahasiswaan.dashboard'),
        route('kemahasiswaan.laporan'),
        route('kemahasiswaan.selesai'),
        route('kemahasiswaan.detail', $aspiration),
        route('kemahasiswaan.saw.index'),
        route('kemahasiswaan.laporan.export'),
        route('kemahasiswaan.laporan.export.pdf'),
        route('kemahasiswaan.selesai.export'),
        route('kemahasiswaan.selesai.export.pdf'),
        route('kemahasiswaan.saw.export'),
        route('kemahasiswaan.saw.export.pdf'),
        route('kemahasiswaan.profil'),
    ];

    foreach ($routes as $url) {
        $response = $this->actingAs($staff)->get($url);
        expect($response->getStatusCode())->not->toBe(404, "Kemahasiswaan route [{$url}] returned 404");
    }
});

it('ensures all admin GET routes do not return 404', function () {
    $admin = User::factory()->create([
        'role' => Role::Admin,
        'email_verified_at' => now(),
    ]);

    $aspiration = Aspiration::factory()->create([
        'status' => AspirationStatus::Menunggu,
    ]);

    $routes = [
        route('dashboard'),
        route('admin.dashboard'),
        route('admin.laporan'),
        route('admin.detail', $aspiration),
        route('admin.users'),
        route('admin.rekap'),
        route('admin.statistik'),
        route('admin.saw.kriteria.index'),
        route('admin.saw.index'),
        route('admin.laporan.export'),
        route('admin.laporan.export.pdf'),
        route('admin.rekap.export'),
        route('admin.rekap.export.pdf'),
        route('admin.saw.export'),
        route('admin.saw.export.pdf'),
        route('admin.profil'),
    ];

    foreach ($routes as $url) {
        $response = $this->actingAs($admin)->get($url);
        expect($response->getStatusCode())->not->toBe(404, "Admin route [{$url}] returned 404");
    }
});
