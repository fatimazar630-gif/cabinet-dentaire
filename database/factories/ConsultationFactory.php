<?php
namespace Database\Factories;

use App\Models\Paiement;
use App\Models\RendezVous;
use Illuminate\Database\Eloquent\Factories\Factory;

class ConsultationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'date_consultation' => fake()->date(),
            'heure' => fake()->time('H:i'),
            'motif' => fake()->sentence(3),
            'diagnostic' => fake()->sentence(),
            'observation' => fake()->sentence(),
            'compte_rendu' => fake()->paragraph(),
            'id_rendez_vous' => RendezVous::factory(),
            'id_paiement' => Paiement::factory(),
        ];
    }
}