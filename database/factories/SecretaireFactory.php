<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class SecretaireFactory extends Factory
{
    public function definition(): array
    {
        return [
            'nom' => fake()->lastName(),
            'prenom' => fake()->firstName(),
            'date_naissance' => fake()->date(),
            'telephone' => fake()->numerify('06########'),
            'adresse' => fake()->address(),
            'email' => fake()->unique()->safeEmail(),
            'login' => fake()->unique()->userName(),
            'mot_de_passe' => 'password',
        ];
    }
}