<?php

namespace App;

enum AspirationStatus: string
{
    case Menunggu = 'menunggu';
    case Diproses = 'diproses';
    case Ditindaklanjuti = 'ditindaklanjuti';
    case Selesai = 'selesai';
    case Ditolak = 'ditolak';

    public function label(): string
    {
        return match ($this) {
            self::Menunggu => 'Menunggu',
            self::Diproses => 'Diproses',
            self::Ditindaklanjuti => 'Ditindaklanjuti',
            self::Selesai => 'Selesai',
            self::Ditolak => 'Ditolak',
        };
    }

    public function canTransitionTo(self $target): bool
    {
        return in_array($target, match ($this) {
            self::Menunggu => [self::Menunggu, self::Diproses, self::Ditolak],
            self::Diproses => [self::Diproses, self::Ditindaklanjuti, self::Ditolak],
            self::Ditindaklanjuti => [self::Ditindaklanjuti, self::Selesai, self::Ditolak],
            self::Selesai, self::Ditolak => [],
        }, true);
    }
}
