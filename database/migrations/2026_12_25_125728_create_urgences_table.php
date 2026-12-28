<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('urgences', function (Blueprint $table) {
            $table->id('id_urgence');
            $table->unsignedBigInteger('id_patient');
            $table->unsignedBigInteger('id_dentiste');
            $table->dateTime('date_urgence');
            $table->text('description')->nullable();
            $table->timestamps();
$table->foreign('id_patient')
      ->references('id_patient')->on('patients')
      ->onDelete('cascade');

$table->foreign('id_dentiste')
      ->references('id_dentiste')->on('dentistes')
      ->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('urgences');
    }
};