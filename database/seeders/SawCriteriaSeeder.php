<?php

namespace Database\Seeders;

use App\Models\SawCriterion;
use Illuminate\Database\Seeder;

class SawCriteriaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $criteria = [
            [
                'code' => 'C1',
                'name' => 'Tingkat Urgensi Masalah',
                'type' => 'benefit',
                'weight' => 0.30,
                'description' => 'Seberapa mendesak masalah harus segera ditangani untuk mencegah risiko fatal atau terganggunya aktivitas akademik (1: Sangat Rendah s.d. 5: Sangat Mendesak).',
                'scale_min' => 1,
                'scale_max' => 5,
            ],
            [
                'code' => 'C2',
                'name' => 'Dampak terhadap Civitas Akademika',
                'type' => 'benefit',
                'weight' => 0.25,
                'description' => 'Luasnya skala dampak dan jumlah mahasiswa atau civitas akademika yang terdampak (1: Individu s.d. 5: Seluruh Kampus).',
                'scale_min' => 1,
                'scale_max' => 5,
            ],
            [
                'code' => 'C3',
                'name' => 'Frekuensi Kejadian Masalah',
                'type' => 'benefit',
                'weight' => 0.20,
                'description' => 'Tingkat kekerapan atau intensitas masalah berulang terjadi di lingkungan kampus (1: Jarang s.d. 5: Sangat Sering).',
                'scale_min' => 1,
                'scale_max' => 5,
            ],
            [
                'code' => 'C4',
                'name' => 'Kelayakan / Kemudahan Solusi',
                'type' => 'benefit',
                'weight' => 0.15,
                'description' => 'Tingkat kemudahan dan kesiapan teknis/prosedural untuk segera menuntaskan solusi (1: Sangat Sulit s.d. 5: Sangat Mudah).',
                'scale_min' => 1,
                'scale_max' => 5,
            ],
            [
                'code' => 'C5',
                'name' => 'Estimasi Kebutuhan Biaya',
                'type' => 'cost',
                'weight' => 0.10,
                'description' => 'Estimasi kebutuhan anggaran kampus (Kriteria Cost: nilai 1 = Biaya Sangat Ringan/Tanpa Biaya, hingga nilai 5 = Memerlukan Anggaran Sangat Besar).',
                'scale_min' => 1,
                'scale_max' => 5,
            ],
        ];

        foreach ($criteria as $item) {
            SawCriterion::updateOrCreate(
                ['code' => $item['code']],
                $item
            );
        }
    }
}
