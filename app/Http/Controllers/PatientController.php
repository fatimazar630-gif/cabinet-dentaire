<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
{
    $patients = Patient::all();

    return view('patients.index', compact('patients'));
}

public function create()
{
    return view('patients.create');
}

    /**
     * Store a newly created resource in storage.
     */
   public function store(Request $request)
{
    $data = $request->validate([
        'nom' => 'required',
        'prenom' => 'required',
        'CIN' => 'required|unique:patients,CIN',
        'telephone' => 'required',
        'date_naissance' => 'nullable|date',
        'sexe' => 'nullable',
        'email' => 'nullable|email',
        'adresse' => 'nullable',
        'antecedents' => 'nullable',
    ]);

    $data['date_creation'] = now()->toDateString();

    Patient::create($data);

    return redirect()->route('patients.index');
}

    /**
     * Display the specified resource.
     */
    public function show(Patient $patient)
{
    return view('patients.show', compact('patient'));
}

    /**
     * Show the form for editing the specified resource.
        * Show the form for editing the specified resource.
     */
   public function edit(Patient $patient)
{
    return view('patients.edit', compact('patient'));
}

public function update(Request $request, Patient $patient)
{
    $data = $request->validate([
        'nom' => 'required',
        'prenom' => 'required',
        'CIN' => 'required|unique:patients,CIN,' . $patient->id_patient . ',id_patient',
        'telephone' => 'required',
        'date_naissance' => 'nullable|date',
        'sexe' => 'nullable',
        'email' => 'nullable|email',
        'adresse' => 'nullable',
        'antecedents' => 'nullable',
    ]);

    $patient->update($data);

    return redirect()->route('patients.index');
}
    /**
     * Remove the specified resource from storage.
     */
   public function destroy(Patient $patient)
{
    $patient->delete();

    return redirect()->route('patients.index');
}
}
