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

        public function traiter(User $user, Demande $demande): bool
    {
        // RG10 : on ne traite pas sa propre demande
        if ($user->id === $demande->demandeur_id) {
            return false;
        }

        // RG22 : un brouillon n'est pas encore soumis
        if ($demande->statut === 'brouillon') {
            return false;
        }

        $demandeur = $demande->demandeur;

        // Le demandeur fait partie de mon équipe
        if ($user->id === $demandeur->responsable_id) {
            return true;
        }

        // L'administrateur traite les demandes des responsables (RG19)
        // et celles des personnes sans responsable (RG21)
        return $user->role === 'administrateur'
            && ($demandeur->role === 'responsable' || $demandeur->responsable_id === null);
    }
}