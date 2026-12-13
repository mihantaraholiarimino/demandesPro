<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Demande;
use Illuminate\Http\Request;

class StatistiqueController extends Controller
{
    public function index(Request $request)
    {
        $compteurs = Demande::where('demandeur_id', $request->user()->id)
            ->selectRaw('statut, COUNT(*) as total')
            ->groupBy('statut')
            ->pluck('total', 'statut');

        $parStatut = [];
        foreach (['brouillon', 'en_attente', 'validee', 'refusee', 'annulee'] as $statut) {
            $parStatut[$statut] = (int) ($compteurs[$statut] ?? 0);
        }

        return response()->json([
            'total' => array_sum($parStatut),
            'par_statut' => $parStatut,
        ]);
    }
}