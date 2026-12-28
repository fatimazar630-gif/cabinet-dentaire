<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class DentisteFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nom' => fake()->lastName(),
            'prenom' => fake()->firstName(),
            'login' => fake()->unique()->userName(),
            'mot_de_passe' => 'password',
            'role' => 'dentiste',
        ];
    }
}