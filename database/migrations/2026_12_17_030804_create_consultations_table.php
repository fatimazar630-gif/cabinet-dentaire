
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('consultations', function (Blueprint $table) {
            $table->id('id_consultation');

            $table->date('date_consultation');
            $table->time('heure')->nullable();
            $table->string('motif')->nullable();
            $table->text('diagnostic')->nullable();
            $table->text('observation')->nullable();
            $table->text('compte_rendu')->nullable();

            // Clé étrangère vers rendez_vous

            $table->foreignId('id_paiement')
            ->nullable()
            ->constrained('paiements', 'id_paiement')
            ->nullOnDelete();
            $table->foreignId('id_rendez_vous')
                  ->unique()
                  ->constrained('rendez_vous', 'id_rendez_vous')
                  ->cascadeOnDelete();
                     $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('consultations');
    }
};
