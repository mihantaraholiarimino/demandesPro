<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\DemandeController;
use App\Http\Controllers\Api\SoldeController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\TypeDemandeController;
use App\Http\Controllers\Api\StatistiqueController;

Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::get('/demandes', [DemandeController::class, 'index']);
    Route::post('/demandes', [DemandeController::class, 'store']);
    Route::get('/demandes/{demande}', [DemandeController::class, 'show']);
    Route::post('/demandes/{demande}/soumettre', [DemandeController::class, 'soumettre']);
    Route::post('/demandes/{demande}/annuler', [DemandeController::class, 'annuler']);
    Route::get('/demandes-a-traiter', [DemandeController::class, 'aTraiter']);
    Route::post('/demandes/{demande}/valider', [DemandeController::class, 'valider']);
    Route::post('/demandes/{demande}/refuser', [DemandeController::class, 'refuser']);

    Route::get('/mon-solde', [SoldeController::class, 'monSolde']);

    Route::get('/notifications', [NotificationController::class, 'index']);

    Route::post('/notifications/tout-lire', [NotificationController::class, 'toutLire']);
    Route::post('/notifications/{notification}/lue', [NotificationController::class, 'marquerLue']);

    Route::get('/types-demande', [TypeDemandeController::class, 'index']);

    Route::get('/statistiques', [StatistiqueController::class, 'index']);
});