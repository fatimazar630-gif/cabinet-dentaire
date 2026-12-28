<?php
namespace Database\Factories;

use App\Models\Consultation;
use Illuminate\Database\Eloquent\Factories\Factory;

class TraitementFactory extends Factory
{
    public function definition(): array
    {
        return [
            'intitule' => fake()->randomElement(['Détartrage', 'Plombage', 'Extraction']),
            'dent' => (string) fake()->numberBetween(11, 18),
            'description' => fake()->sentence(),
            'date_debut' => fake()->date(),
            'date_fin' => null,
            'statut' => 'en cours',
            'montant_total' => fake()->randomFloat(2, 100, 3000),
            'id_consultation' => Consultation::factory(),
        ];
    }
}