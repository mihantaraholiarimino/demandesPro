<?php

namespace App\Services;

use App\Models\Demande;
use App\Models\Notification;
use App\Models\User;
use App\Mail\NotificationDemandeMail;
use Illuminate\Support\Facades\Mail;
class NotificationService
{
    // RG16 : prévenir ceux qui doivent traiter la demande
    public function demandeSoumise(Demande $demande): void
    {
        $demandeur = $demande->demandeur;

        if ($demandeur->responsable) {
            $destinataires = collect([$demandeur->responsable]);
        } else {
            // RG21 : sans responsable, les administrateurs sont prévenus
            $destinataires = User::where('role', 'administrateur')
                ->where('id', '!=', $demandeur->id)
                ->get();
        }

        foreach ($destinataires as $destinataire) {
            $this->envoyer(
                $destinataire,
                $demande,
                "Nouvelle demande de {$demandeur->prenom} {$demandeur->nom} à traiter : {$demande->objet}"
            );
        }
    }

    // RG17 : prévenir le demandeur de la décision
    public function demandeTraitee(Demande $demande): void
    {
        $decision = $demande->statut === 'validee' ? 'validée' : 'refusée';

        $this->envoyer(
            $demande->demandeur,
            $demande,
            "Votre demande « {$demande->objet} » a été {$decision}."
        );
    }

        private function envoyer(User $destinataire, Demande $demande, string $message): void
    {
        Notification::create([
            'message' => $message,
            'destinataire_id' => $destinataire->id,
            'demande_id' => $demande->id,
        ]);

        // Un email qui échoue ne doit pas bloquer l'action métier
        try {
            Mail::to($destinataire->email)->send(new NotificationDemandeMail($message, $demande));
        } catch (\Throwable $e) {
            report($e);
        }
    }
}