<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = ['message', 'lue', 'destinataire_id', 'demande_id'];

    protected $casts = [
        'lue' => 'boolean',
    ];

    public function destinataire() {
        return $this->belongsTo(User::class, 'destinataire_id');

    }

    public function demande() {
        return $this->belongsTo(Demande::class);
    }
}
