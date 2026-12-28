<?php

use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\PaiementController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\RendezVousController;
use App\Http\Controllers\TraitementController;
use App\Http\Controllers\UrgenceController;

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// Patients
Route::get('/patients', [PatientController::class, 'index'])->name('patients.index');
Route::get('/patients/create', [PatientController::class, 'create'])->name('patients.create');
Route::post('/patients', [PatientController::class, 'store'])->name('patients.store');
Route::get('/patients/{patient}', [PatientController::class, 'show'])->name('patients.show');
Route::get('/patients/{patient}/edit', [PatientController::class, 'edit'])->name('patients.edit');
Route::put('/patients/{patient}', [PatientController::class, 'update'])->name('patients.update');
Route::delete('/patients/{patient}', [PatientController::class, 'destroy'])->name('patients.destroy');

// Rendez-vous
Route::get('/rendez-vous', [RendezVousController::class, 'index'])->name('rendez_vous.index');
Route::get('/rendez-vous/create', [RendezVousController::class, 'create'])->name('rendez_vous.create');
Route::post('/rendez-vous', [RendezVousController::class, 'store'])->name('rendez_vous.store');
Route::get('/rendez-vous/{rendezVous}', [RendezVousController::class, 'show'])->name('rendez_vous.show');
Route::get('/rendez-vous/{rendezVous}/edit', [RendezVousController::class, 'edit'])->name('rendez_vous.edit');
Route::put('/rendez-vous/{rendezVous}', [RendezVousController::class, 'update'])->name('rendez_vous.update');
Route::delete('/rendez-vous/{rendezVous}', [RendezVousController::class, 'destroy'])->name('rendez_vous.destroy');

// Consultations
Route::get('/consultations', [ConsultationController::class, 'index'])->name('consultations.index');
Route::get('/consultations/create', [ConsultationController::class, 'create'])->name('consultations.create');
Route::post('/consultations', [ConsultationController::class, 'store'])->name('consultations.store');
Route::get('/consultations/{consultation}', [ConsultationController::class, 'show'])->name('consultations.show');
Route::get('/consultations/{consultation}/edit', [ConsultationController::class, 'edit'])->name('consultations.edit');
Route::put('/consultations/{consultation}', [ConsultationController::class, 'update'])->name('consultations.update');
Route::delete('/consultations/{consultation}', [ConsultationController::class, 'destroy'])->name('consultations.destroy');

// Paiements
Route::get('/paiements', [PaiementController::class, 'index'])->name('paiements.index');
Route::get('/paiements/create', [PaiementController::class, 'create'])->name('paiements.create');
Route::post('/paiements', [PaiementController::class, 'store'])->name('paiements.store');
Route::get('/paiements/{paiement}/edit', [PaiementController::class, 'edit'])->name('paiements.edit');
Route::put('/paiements/{paiement}', [PaiementController::class, 'update'])->name('paiements.update');
Route::delete('/paiements/{paiement}', [PaiementController::class, 'destroy'])->name('paiements.destroy');
// Traitements
Route::get('/traitements', [TraitementController::class, 'index'])->name('traitements.index');
Route::get('/traitements/create', [TraitementController::class, 'create'])->name('traitements.create');
Route::post('/traitements', [TraitementController::class, 'store'])->name('traitements.store');
Route::get('/traitements/{traitement}/edit', [TraitementController::class, 'edit'])->name('traitements.edit');
Route::put('/traitements/{traitement}', [TraitementController::class, 'update'])->name('traitements.update');
Route::delete('/traitements/{traitement}', [TraitementController::class, 'destroy'])->name('traitements.destroy');

// Urgences
Route::get('/urgences', [UrgenceController::class, 'index'])->name('urgences.index');
Route::get('/urgences/create', [UrgenceController::class, 'create'])->name('urgences.create');
Route::post('/urgences', [UrgenceController::class, 'store'])->name('urgences.store');
Route::get('/urgences/{urgence}/edit', [UrgenceController::class, 'edit'])->name('urgences.edit');
Route::put('/urgences/{urgence}', [UrgenceController::class, 'update'])->name('urgences.update');
Route::delete('/urgences/{urgence}', [UrgenceController::class, 'destroy'])->name('urgences.destroy');