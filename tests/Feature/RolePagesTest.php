<?php

use App\Models\Aspiration;
use App\Models\User;
use App\Role;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the main student and staff role pages for authenticated users', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa]);
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);
    $admin = User::factory()->create(['role' => Role::Admin]);

    $this->actingAs($student)
        ->get(route('mahasiswa.dashboard'))
        ->assertOk();

    $this->actingAs($staff)
        ->get(route('kemahasiswaan.dashboard'))
        ->assertOk();

    $this->actingAs($admin)
        ->get(route('admin.dashboard'))
        ->assertOk();
});

it('allows a student to submit an aspiration and stores it as pending', function () {
    $student = User::factory()->create(['role' => 'mahasiswa']);

    $this->actingAs($student)
        ->post(route('mahasiswa.aspirasi.store'), [
            'type' => 'aspirasi',
            'title' => 'Perlu tambahan ruang belajar',
            'category' => 'Fasilitas',
            'body' => 'Mahasiswa membutuhkan ruang belajar tambahan pada sore hari.',
            'is_anonymous' => true,
        ])
        ->assertRedirect(route('mahasiswa.aspirasi'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('aspirations', [
        'user_id' => $student->id,
        'title' => 'Perlu tambahan ruang belajar',
        'status' => 'menunggu',
        'is_anonymous' => true,
    ]);
    $this->assertDatabaseHas('follow_ups', [
        'aspiration_id' => Aspiration::query()->where('user_id', $student->id)->value('id'),
        'status' => 'menunggu',
        'user_id' => null,
    ]);
});

it('shows only the students own report counts on their dashboard', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa]);
    $otherStudent = User::factory()->create(['role' => Role::Mahasiswa]);
    Aspiration::factory()->for($student, 'student')->create(['status' => 'menunggu']);
    Aspiration::factory()->for($student, 'student')->create(['status' => 'selesai']);
    Aspiration::factory()->for($otherStudent, 'student')->create(['status' => 'menunggu']);

    $this->actingAs($student)
        ->get(route('mahasiswa.dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Mahasiswa/Dashboard')
            ->where('stats.total', 2)
            ->where('stats.menunggu', 1)
            ->where('stats.selesai', 1)
        );
});

it('denies student access to staff report operations', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa]);

    $this->actingAs($student)
        ->get(route('kemahasiswaan.laporan'))
        ->assertForbidden();
});

it('does not reveal another students aspiration', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa]);
    $otherStudent = User::factory()->create(['role' => Role::Mahasiswa]);
    $aspiration = Aspiration::factory()->for($otherStudent, 'student')->create();

    $this->actingAs($student)
        ->get(route('mahasiswa.detail', ['aspiration' => $aspiration]))
        ->assertNotFound();
});

it('hides the identity of an anonymous reporter from kemahasiswaan', function () {
    $student = User::factory()->create(['role' => Role::Mahasiswa, 'name' => 'Private Reporter']);
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);
    $aspiration = Aspiration::factory()->for($student, 'student')->create(['is_anonymous' => true]);

    $this->actingAs($staff)
        ->get(route('kemahasiswaan.detail', ['aspiration' => $aspiration]))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Kemahasiswaan/DetailLaporan')
            ->where('aspiration.reporter', null)
        );
});

it('records valid follow-ups and rejects skipped status transitions', function () {
    $staff = User::factory()->create(['role' => Role::Kemahasiswaan]);
    $aspiration = Aspiration::factory()->create(['status' => 'menunggu']);
    $followUpUrl = route('kemahasiswaan.tindak-lanjut.store', ['aspiration' => $aspiration]);

    $this->actingAs($staff)
        ->post($followUpUrl, [
            'status' => 'diproses',
            'response' => 'Laporan sedang diperiksa.',
            'action' => 'Koordinasi dengan unit terkait.',
        ])
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('aspirations', [
        'id' => $aspiration->id,
        'status' => 'diproses',
    ]);
    $this->assertDatabaseHas('follow_ups', [
        'aspiration_id' => $aspiration->id,
        'user_id' => $staff->id,
        'status' => 'diproses',
    ]);

    $this->from(route('kemahasiswaan.detail', ['aspiration' => $aspiration]))
        ->post($followUpUrl, [
            'status' => 'selesai',
            'response' => 'Laporan langsung ditutup.',
            'resolution_note' => 'Sudah selesai.',
        ])
        ->assertSessionHasErrors('status');

    $this->assertDatabaseMissing('follow_ups', [
        'aspiration_id' => $aspiration->id,
        'status' => 'selesai',
    ]);
});

it('creates managed accounts with the selected role', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);

    $this->actingAs($admin)
        ->post(route('admin.users.store'), [
            'name' => 'Petugas Baru',
            'email' => 'petugas@example.test',
            'password' => 'Strong-password-2026',
            'password_confirmation' => 'Strong-password-2026',
            'role' => Role::Kemahasiswaan->value,
            'is_active' => true,
        ])
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('users', [
        'email' => 'petugas@example.test',
        'role' => Role::Kemahasiswaan->value,
        'is_active' => true,
    ]);
});

it('shows filtered recap and completion analytics to admins', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);
    $student = User::factory()->create(['role' => Role::Mahasiswa, 'program' => 'Informatika']);
    Aspiration::factory()->for($student, 'student')->create([
        'category' => 'Fasilitas',
        'status' => 'menunggu',
    ]);
    Aspiration::factory()->for($student, 'student')->create([
        'category' => 'Fasilitas',
        'status' => 'selesai',
        'created_at' => now()->subHours(24),
        'resolved_at' => now()->subHours(12),
    ]);

    $response = $this->actingAs($admin)
        ->get(route('admin.statistik', ['category' => 'Fasilitas']))
        ->assertInertia(fn (Assert $page) => $page
            ->component('Admin/RekapStatistik')
            ->where('analytics.total', 2)
            ->where('analytics.completed', 1)
            ->where('analytics.completion_percentage', 50)
        );

    expect($response->inertiaProps('analytics.byProgram.0.label'))->toBe('Informatika');
});

it('allows admins to edit report metadata without changing operational status', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);
    $aspiration = Aspiration::factory()->create(['status' => 'diproses']);

    $this->actingAs($admin)
        ->patch(route('admin.laporan.update', ['aspiration' => $aspiration]), [
            'title' => 'Judul laporan yang diperjelas',
            'priority' => 4,
        ])
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas('aspirations', [
        'id' => $aspiration->id,
        'title' => 'Judul laporan yang diperjelas',
        'priority' => 4,
        'status' => 'diproses',
    ]);
});

it('allows admins to audit and update complete report details', function () {
    $admin = User::factory()->create(['role' => Role::Admin]);
    $aspiration = Aspiration::factory()->create([
        'title' => 'Judul Lama',
        'type' => 'aspirasi',
        'category' => 'Akademik',
        'subcategory' => 'Jadwal Kuliah',
        'body' => 'Deskripsi lama laporan.',
        'status' => 'menunggu',
        'priority' => 1,
    ]);

    $this->actingAs($admin)
        ->patch(route('admin.laporan.update', ['aspiration' => $aspiration]), [
            'title' => 'Judul Baru yang Diedit Admin',
            'type' => 'pengaduan',
            'category' => 'Fasilitas',
            'subcategory' => 'AC Ruang 301',
            'body' => 'Deskripsi yang telah diaudit dan diperbarui oleh administrator.',
            'status' => 'selesai',
            'priority' => 5,
            'resolution_note' => 'AC telah diganti dengan unit baru oleh teknisi.',
        ])
        ->assertSessionHasNoErrors()
        ->assertRedirect();

    $this->assertDatabaseHas('aspirations', [
        'id' => $aspiration->id,
        'title' => 'Judul Baru yang Diedit Admin',
        'type' => 'pengaduan',
        'category' => 'Fasilitas',
        'subcategory' => 'AC Ruang 301',
        'body' => 'Deskripsi yang telah diaudit dan diperbarui oleh administrator.',
        'status' => 'selesai',
        'priority' => 5,
        'resolution_note' => 'AC telah diganti dengan unit baru oleh teknisi.',
    ]);

    $aspiration->refresh();
    expect($aspiration->resolved_at)->not->toBeNull();
});
