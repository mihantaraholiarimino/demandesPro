<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Demande extends Model
{
    protected $fillable = ['objet', 'description', 'statut', 'date_debut', 'date_fin', 'quantite', 'montant_estime', 'urgence', 'piece_jointe', 'demandeur_id', 'type_demande_id',];

    protected $casts = [
        'date_debut' => 'date:Y-m-d',
        'date_fin' => 'date:Y-m-d',
    ];

    public function demandeur() {
        return $this->belongsTo(User::class, 'demandeur_id');
    }

    public function type() {
        return $this->belongsTo(TypeDemande::class, 'type_demande_id');
    }

    public function historiques() {
        return $this->hasMany(Historique::class);
    }

    public function notifications() {
        return $this->hasMany(Notification::class);
    }

        public function nombreDeJours(): ?int
    {
        if (! $this->date_debut || ! $this->date_fin) {
            return null;
        }

        return (int) $this->date_debut->diffInDays($this->date_fin) + 1;
    }
}
