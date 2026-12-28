<?php
namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

class PaiementFactory extends Factory
{
    public function definition(): array
    {
        return [
            'montant' => fake()->randomFloat(2, 100, 2000),
            'statut' => fake()->randomElement(['Payé', 'En attente']),
            'date_paiement' => fake()->date(),
        ];
    }
}