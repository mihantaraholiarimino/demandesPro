<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SoldeController extends Controller
{
    public function monSolde(Request $request)
    {
        $solde = $request->user()->solde(now()->year);

        return response()->json($solde);
    }
}