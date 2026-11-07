<?php

namespace Database\Factories;

use App\Models\Aspiration;
use App\Models\FollowUp;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<FollowUp>
 */
class FollowUpFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'aspiration_id' => Aspiration::factory(),
            'user_id' => User::factory(),
            'status' => 'diproses',
            'response' => fake()->sentence(),
            'action' => fake()->sentence(),
        ];
    }
}
