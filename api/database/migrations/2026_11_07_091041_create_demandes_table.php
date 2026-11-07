<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('demandes', function (Blueprint $table) {
            $table->id();
            $table->string('objet', 100);
            $table->string('description', 500)->nullable();
            $table->enum('statut', ['brouillon', 'en_attente', 'validee', 'refusee', 'annulee'])->default('brouillon');

            // champs propres à certains types de demandes : facultatifs
            $table->date('date_debut')->nullable();
            $table->date('date_fin')->nullable();
            $table->unsignedInteger('quantite')->nullable();
            $table->decimal('montant_estime', 12, 2)->nullable();
            $table->enum('urgence', ['faible', 'moyenne', 'haute'])->nullable();
            $table->string('piece_jointe', 255)->nullable();

            $table->foreignId('demandeur_id')->constrained('users')->restrictOnDelete();
            $table->foreignId('type_demandeur_id')->constrained('type_demandes')->restrictOnDelete();


            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('demandes');
    }
};
