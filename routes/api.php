<?php

use App\Http\Controllers\Api\ConsultationController;
use App\Http\Controllers\Api\DentisteController;
use App\Http\Controllers\Api\PaiementController;
use App\Http\Controllers\Api\PatientController;
use App\Http\Controllers\Api\RendezVousController;
use App\Http\Controllers\Api\SecretaireController;
use App\Http\Controllers\Api\TraitementController;
use App\Http\Controllers\Api\UrgenceController;
use Illuminate\Support\Facades\Route;

Route::apiResource('patients', PatientController::class);
Route::apiResource('dentistes', DentisteController::class);
Route::apiResource('secretaires', SecretaireController::class);
Route::apiResource('rendez-vous', RendezVousController::class)
    ->parameters(['rendez-vous' => 'rendezVous']);
Route::apiResource('consultations', ConsultationController::class);
Route::apiResource('traitements', TraitementController::class);
Route::apiResource('paiements', PaiementController::class);
Route::apiResource('urgences', UrgenceController::class);