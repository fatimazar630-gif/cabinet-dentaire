<?php

namespace Database\Seeders;

use App\Models\Traitement;
use App\Models\Urgence;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Traitement::factory()->count(10)->create();
        Urgence::factory()->count(5)->create();
    }
}