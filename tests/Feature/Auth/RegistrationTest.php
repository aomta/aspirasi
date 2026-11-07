<?php

test('registration screen can be rendered', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('new users can register with profile details', function () {
    $response = $this->post('/register', [
        'name' => 'Budi Santoso',
        'email' => 'budi@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'student_number' => '202310101',
        'employee_number' => null,
        'program' => 'Informatika',
        'phone' => '081234567890',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('mahasiswa.dashboard', absolute: false));

    $this->assertDatabaseHas('users', [
        'email' => 'budi@example.com',
        'student_number' => '202310101',
        'program' => 'Informatika',
        'phone' => '081234567890',
    ]);
});
