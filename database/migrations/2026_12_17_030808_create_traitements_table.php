
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('traitements', function (Blueprint $table) {
            $table->id('id_traitement');

            $table->string('intitule');
            $table->string('dent')->nullable();
            $table->text('description')->nullable();
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();
            $table->string('statut')->default('en cours');
            $table->decimal('montant_total', 10, 2)->default(0);

            // Clé étrangère vers consultation
            $table->foreignId('id_consultation')
                  ->constrained('consultations', 'id_consultation')
                  ->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('traitements');
    }
};
