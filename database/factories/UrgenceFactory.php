<?php
namespace Database\Factories;

use App\Models\Dentiste;
use App\Models\Patient;
use Illuminate\Database\Eloquent\Factories\Factory;

class UrgenceFactory extends Factory
{
    public function definition(): array
    {
        return [
            'id_patient' => Patient::factory(),
            'id_dentiste' => Dentiste::factory(),
            'date_urgence' => fake()->dateTimeBetween('-1 month', 'now'),
            'description' => fake()->sentence(),
        ];
    }
}