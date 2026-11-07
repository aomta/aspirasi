<?php

namespace Database\Factories;

use App\Models\Aspiration;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Aspiration>
 */
class AspirationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'tracking_number' => 'ASP-'.now()->format('Ymd').'-'.Str::upper(Str::random(8)),
            'user_id' => User::factory(),
            'type' => 'pengaduan',
            'title' => fake()->sentence(5),
            'category' => fake()->randomElement(['Akademik', 'Fasilitas', 'Pelayanan']),
            'body' => fake()->paragraph(),
            'is_anonymous' => false,
            'status' => 'menunggu',
        ];
    }
}
