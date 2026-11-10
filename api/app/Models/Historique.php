<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Historique extends Model
{
    protected $fillable = ['nouveau_statut', 'commentaire', 'demande_id', 'auteur_id'];

    public function demande() {
        return $this->belongsTo(Demande::class);
    }

    public function auteur() {
        return $this->belongsTo(User::class, 'auteur_id');
    }
}
