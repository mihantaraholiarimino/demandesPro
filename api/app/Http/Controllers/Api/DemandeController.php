<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Demande;
use Illuminate\Support\Facades\DB;

class DemandeController extends Controller
{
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
        $donnees = $request->validate([
            'type_demande_id' => ['required', 'exists:type_demandes,id'],
            'objet' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:500'],
            'date_debut' => ['required', 'date'],
            'date_fin' => ['required', 'date', 'after_or_equal:date_debut'],
        ]);

        $demande = DB::transaction(function () use ($request, $donnees) {
            $demande = Demande::create([
                ...$donnees,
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
}