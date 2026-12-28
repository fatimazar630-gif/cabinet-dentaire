<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PatientFactory extends Factory
{
    public function definition(): array
    {
        return [

            "nom" => fake()->lastName(),

            "prenom" => fake()->firstName(),

            "date_naissance" => fake()->date(),

            "sexe" => fake()->randomElement(['Homme', 'Femme']),

            "CIN" => fake()->unique()->bothify('????####'),

            "telephone" => fake()->numerify('06########'),

            "email" => fake()->safeEmail(),

            "adresse" => fake()->address(),

            "antecedents" => fake()->sentence(),

            "date_creation" => fake()->date(),

        ];
    }
}