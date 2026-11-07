<?php

namespace App;

enum Role: string
{
    case Mahasiswa = 'mahasiswa';
    case Kemahasiswaan = 'kemahasiswaan';
    case Admin = 'admin';

    public function dashboardRoute(): string
    {
        return match ($this) {
            self::Mahasiswa => 'mahasiswa.dashboard',
            self::Kemahasiswaan => 'kemahasiswaan.dashboard',
            self::Admin => 'admin.dashboard',
        };
    }

    public function profileRoute(): string
    {
        return match ($this) {
            self::Mahasiswa => 'mahasiswa.profil',
            self::Kemahasiswaan => 'kemahasiswaan.profil',
            self::Admin => 'admin.profil',
        };
    }
}
