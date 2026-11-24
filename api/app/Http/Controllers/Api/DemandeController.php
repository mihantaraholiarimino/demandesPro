<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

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
}