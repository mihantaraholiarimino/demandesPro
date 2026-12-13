<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TypeDemande;

class TypeDemandeController extends Controller
{
    public function index()
    {
        return TypeDemande::orderBy('id')->get(['id', 'libelle']);
    }
}