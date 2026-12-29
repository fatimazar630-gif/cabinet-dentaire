<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Patient;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    // liste
    public function index()
    {
        return Patient::all();
    }

    // ajouter
    public function store(Request $request)
    {
        return Patient::create($this->valider($request));
    }

    // voir un patient
    public function show(Patient $patient)
    {
        return $patient;
    }

    // modifier
    public function update(Request $request, Patient $patient)
    {
        $patient->update($this->valider($request, $patient->id_patient));

        return $patient;
    }

    // supprimer
    public function destroy(Patient $patient)
    {
        $patient->delete();

        return response()->noContent();
    }

    private function valider(Request $request, $id = null)
    {
        return $request->validate([
            'nom' => 'required',
            'prenom' => 'required',
            'CIN' => 'required|unique:patients,CIN,' . $id . ',id_patient',
            'telephone' => 'required',
            'date_naissance' => 'nullable|date',
            'sexe' => 'nullable',
            'email' => 'nullable|email',
            'adresse' => 'nullable',
            'antecedents' => 'nullable',
        ]);
    }
}