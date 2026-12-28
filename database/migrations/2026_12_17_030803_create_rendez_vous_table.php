
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rendez_vous', function (Blueprint $table) {
            $table->id('id_rendez_vous');

            $table->date('date_rendez_vous');
            $table->time('heure');
            $table->string('motif');
            $table->string('statut')->default('en attente');

            // Clés étrangères
         $table->foreignId('id_patient')
      ->constrained('patients', 'id_patient')
      ->cascadeOnDelete();

$table->foreignId('id_secretaire')
      ->constrained('secretaires', 'id_secretaire')
      ->restrictOnDelete();

$table->foreignId('id_dentiste')
      ->constrained('dentistes', 'id_dentiste')
      ->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rendez_vous');
    }
};
