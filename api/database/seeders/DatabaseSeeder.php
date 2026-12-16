<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\Solde;
use App\Models\TypeDemande;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Services
        $info = Service::create(['nom' => 'Informatique']);
        Service::create(['nom' => 'Comptabilité']);

        // Types de demande
        foreach (['Congé', 'Matériel', 'Panne', 'Achat'] as $libelle) {
            TypeDemande::create(['libelle' => $libelle]);
        }

        // Comptes de démonstration
        $admin = User::create([
            'nom' => 'Rakoto', 'prenom' => 'Jean',
            'email' => 'admin@demandespro.mg', 'password' => 'password123',
            'role' => 'administrateur', 'service_id' => $info->id,
        ]);

        $responsable = User::create([
            'nom' => 'Rabe', 'prenom' => 'Naly',
            'email' => 'responsable@demandespro.mg', 'password' => 'password123',
            'role' => 'responsable', 'service_id' => $info->id,
            'responsable_id' => $admin->id,
        ]);

        $employe = User::create([
            'nom' => 'Hery', 'prenom' => 'Rina',
            'email' => 'employe@demandespro.mg', 'password' => 'password123',
            'role' => 'employe', 'service_id' => $info->id,
            'responsable_id' => $responsable->id,
        ]);

        // Soldes de congés de l'année en cours
        foreach ([$admin, $responsable, $employe] as $user) {
            Solde::create([
                'user_id' => $user->id,
                'annee' => now()->year,
                'jours_alloues' => 30,
                'jours_restants' => 30,
            ]);
        }
    }
}