<?php

namespace App\Policies;

use App\Models\Demande;
use App\Models\User;

class DemandePolicy
{
    public function view(User $user, Demande $demande): bool
    {
        return $user->id === $demande->demandeur_id;
    }

        public function soumettre(User $user, Demande $demande): bool
    {
        return $user->id === $demande->demandeur_id;
    }

        public function annuler(User $user, Demande $demande): bool
    {
        return $user->id === $demande->demandeur_id;
    }
}