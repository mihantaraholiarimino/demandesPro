<?php

namespace App\Policies;

use App\Models\Demande;
use App\Models\User;

class DemandePolicy
{
        public function view(User $user, Demande $demande): bool
    {
        // 1. Ma propre demande : toujours visible
        if ($user->id === $demande->demandeur_id) {
            return true;
        }

        // 2. Le brouillon d'un autre reste privé (RG22)
        if ($demande->statut === 'brouillon') {
            return false;
        }

        // 3. Demande soumise : visible par le responsable du demandeur ou par l'administrateur
        return $user->id === $demande->demandeur->responsable_id
            || $user->role === 'administrateur';
    }

    public function soumettre(User $user, Demande $demande): bool
    {
        return $user->id === $demande->demandeur_id;
    }

    public function annuler(User $user, Demande $demande): bool
    {
        return $user->id === $demande->demandeur_id;
    }

        public function aTraiter(User $user): bool
    {
        return in_array($user->role, ['responsable', 'administrateur']);
    }
}