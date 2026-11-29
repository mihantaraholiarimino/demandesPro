<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Laravel\Sanctum\HasApiTokens;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

#[Fillable(['nom', 'prenom', 'email', 'password', 'role', 'actif', 'service_id', 'responsable_id'])]
#[Hidden(['password'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, HasApiTokens;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'actif' => 'boolean',
            'password' => 'hashed',
        ];
    }

         // LES RELATIONS 

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function responsable()
    {
        return $this->belongsTo(User::class, 'responsable_id');
    }

    public function collaborateurs()
    {
        return $this->hasMany(User::class, 'responsable_id');
    }

    public function demandes()
    {
        return $this->hasMany(Demande::class, 'demandeur_id');
    }

    public function decisions()
    {
        return $this->hasMany(Historique::class, 'auteur_id');
    }

    public function soldes()
    {
        return $this->hasMany(Solde::class);
    }

    public function notificationsRecues()
    {
        return $this->hasMany(Notification::class, 'destinataire_id');
    }

        public function solde(int $annee): Solde
    {
        return $this->soldes()->firstOrCreate(
            ['annee' => $annee],
            ['jours_alloues' => 30, 'jours_restants' => 30],
        );
    }
}
