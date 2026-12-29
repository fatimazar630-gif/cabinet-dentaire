<?php
namespace Database\Factories;

use App\Models\Dentiste;
use App\Models\Patient;
use App\Models\Secretaire;
use Illuminate\Database\Eloquent\Factories\Factory;

class RendezVousFactory extends Factory
{
    public function definition(): array
    {
        return [
            'date_rendez_vous' => fake()->date(),
            'heure' => fake()->time('H:i'),
            'motif' => fake()->sentence(3),
            'statut' => fake()->randomElement(['en attente', 'confirmé', 'annulé']),
            'id_patient' => Patient::factory(),
            'id_secretaire' => Secretaire::factory(),
            'id_dentiste' => Dentiste::factory(),
        ];
    }
}
