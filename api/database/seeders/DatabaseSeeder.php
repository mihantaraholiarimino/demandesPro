<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\TypeDemande;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $info = Service::create(['nom' => 'Informatique']);
        Service::create(['nom' => 'Comptabilité']);

        foreach (['Congé', 'Matériel', 'Panne', 'Achat'] as $libelle) {
            TypeDemande::create(['libelle' => $libelle]);
        }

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

        User::create([
            'nom' => 'Hery', 'prenom' => 'Rina',
            'email' => 'employe@demandespro.mg', 'password' => 'password123',
            'role' => 'employe', 'service_id' => $info->id,
            'responsable_id' => $responsable->id,
        ]);
    }
}