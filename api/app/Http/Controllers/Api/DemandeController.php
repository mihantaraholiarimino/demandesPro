<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Demande;
use Illuminate\Support\Facades\DB;
use App\Models\TypeDemande;
use Illuminate\Support\Facades\Gate;
use App\Services\NotificationService;

class DemandeController extends Controller

{
        public function __construct(private NotificationService $notifications)
    {
    }


    public function index(Request $request)
    {
        $demandes = $request->user()->demandes()
            ->with('type')
            ->latest()
            ->paginate(10);

        return response()->json($demandes);
    }

         public function store(Request $request)
    {
        // 1. Les champs communs à tous les types
        $donnees = $request->validate([
            'type_demande_id' => ['required', 'exists:type_demandes,id'],
            'objet' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:500'],
        ]);

        // 2. Les champs propres au type choisi
        $type = TypeDemande::findOrFail($donnees['type_demande_id']);

        $specifiques = match ($type->libelle) {
            'Congé' => $request->validate([
                'date_debut' => ['required', 'date'],
                'date_fin' => ['required', 'date', 'after_or_equal:date_debut'],
            ]),
            'Matériel' => $request->validate([
                'quantite' => ['required', 'integer', 'min:1'],
            ]),
            'Panne' => $request->validate([
                'urgence' => ['required', 'in:faible,moyenne,haute'],
            ]),
            'Achat' => $request->validate([
                'quantite' => ['required', 'integer', 'min:1'],
                'montant_estime' => ['required', 'numeric', 'min:0'],
            ]),
            default => [],
        };

        // 3. Créer la demande et sa première ligne d'historique, ensemble
        $demande = DB::transaction(function () use ($request, $donnees, $specifiques) {
            $demande = Demande::create([
                ...$donnees,
                ...$specifiques, // les deux tabelaux sont fusionnés
                'statut' => 'brouillon',
                'demandeur_id' => $request->user()->id,
            ]);

            $demande->historiques()->create([
                'nouveau_statut' => 'brouillon',
                'auteur_id' => $request->user()->id,
            ]);

            return $demande;
        });

        return response()->json($demande->load('type'), 201);
    }

        public function show(Demande $demande)
    {
        Gate::authorize('view', $demande);

        return response()->json($demande->load([
            'type',
            'demandeur',
            'historiques' => fn ($requete) => $requete->orderBy('id')->with('auteur'),
        ]));
    }

        public function soumettre(Request $request, Demande $demande)
    {
        Gate::authorize('soumettre', $demande);

        if ($demande->statut !== 'brouillon') {
            return response()->json(['message' => 'Seul un brouillon peut être soumis.'], 422);
        }

        DB::transaction(function () use ($request, $demande) {
            $demande->update(['statut' => 'en_attente']);

            $demande->historiques()->create([
                'nouveau_statut' => 'en_attente',
                'auteur_id' => $request->user()->id,
            ]);
            $this->notifications->demandeSoumise($demande); 
        });


        return response()->json($demande->load('type'));
    }


        public function annuler(Request $request, Demande $demande)
    {
        Gate::authorize('annuler', $demande);

        if (! in_array($demande->statut, ['brouillon', 'en_attente'])) {
            return response()->json(['message' => 'Cette demande ne peut plus être annulée.'], 422);
        }

        DB::transaction(function () use ($request, $demande) {
            $demande->update(['statut' => 'annulee']);

            $demande->historiques()->create([
                'nouveau_statut' => 'annulee',
                'auteur_id' => $request->user()->id,
            ]);
        });

        return response()->json($demande->load('type'));
    }

        public function aTraiter(Request $request)
    {
        Gate::authorize('aTraiter', Demande::class);

        $user = $request->user();

        $demandes = Demande::query()
            ->where('statut', 'en_attente')
            ->where('demandeur_id', '!=', $user->id)
            ->whereHas('demandeur', function ($demandeur) use ($user) {
                $demandeur->where(function ($cas) use ($user) {
                    $cas->where('responsable_id', $user->id);

                    if ($user->role === 'administrateur') {
                        $cas->orWhere('role', 'responsable')
                            ->orWhereNull('responsable_id');
                    }
                });
            })
            ->with(['type', 'demandeur'])
            ->oldest()
            ->paginate(10);

        return response()->json($demandes);
    }

         public function valider(Request $request, Demande $demande)
    {
        Gate::authorize('traiter', $demande);

        if ($demande->statut !== 'en_attente') {
            return response()->json(['message' => 'Seule une demande en attente peut être traitée.'], 422);
        }

        $donnees = $request->validate([
            'commentaire' => ['nullable', 'string', 'max:500'],
        ]);

        // RG14 et RG15 : un congé consomme le solde de l'employé
        $solde = null;
        $jours = 0;

        if ($demande->type->libelle === 'Congé') {
            $jours = $demande->nombreDeJours();
            $solde = $demande->demandeur->solde($demande->date_debut->year);

            if ($jours > $solde->jours_restants) {
                return response()->json([
                    'message' => "Solde insuffisant : {$jours} jours demandés, {$solde->jours_restants} jours restants.",
                ], 422);
            }
        }

        DB::transaction(function () use ($request, $demande, $donnees, $solde, $jours) {
            if ($solde) {
                $solde->decrement('jours_restants', $jours);
            }

            $demande->update(['statut' => 'validee']);

            $demande->historiques()->create([
                'nouveau_statut' => 'validee',
                'commentaire' => $donnees['commentaire'] ?? null,
                'auteur_id' => $request->user()->id,
            ]);

            $this->notifications->demandeTraitee($demande); 
        });

        return response()->json($demande->load('type', 'demandeur'));
    }

        public function refuser(Request $request, Demande $demande)
    {
        Gate::authorize('traiter', $demande);

        if ($demande->statut !== 'en_attente') {
            return response()->json(['message' => 'Seule une demande en attente peut être traitée.'], 422);
        }

        $donnees = $request->validate(
            ['commentaire' => ['required', 'string', 'max:500']],
            ['commentaire.required' => 'Un commentaire est obligatoire pour refuser une demande.']
        );

        DB::transaction(function () use ($request, $demande, $donnees) {
            $demande->update(['statut' => 'refusee']);

            $demande->historiques()->create([
                'nouveau_statut' => 'refusee',
                'commentaire' => $donnees['commentaire'],
                'auteur_id' => $request->user()->id,
            ]);
            $this->notifications->demandeTraitee($demande);
        });

        return response()->json($demande->load('type', 'demandeur'));
    }

    
}