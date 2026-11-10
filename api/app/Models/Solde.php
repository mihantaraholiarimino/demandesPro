<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Solde extends Model
{
    protected $fillable = ['annee', 'jours_alloues', 'jours_restants', 'user_id'];

    public function user() {
        return $this->belongsTo(User::class);
    }
}
