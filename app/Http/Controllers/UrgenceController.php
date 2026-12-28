<?php

namespace App\Http\Controllers;

use App\Models\Dentiste;
use App\Models\Patient;
use App\Models\Urgence;
use Illuminate\Http\Request;

class UrgenceController extends Controller
{
    public function index()
    {
        $urgences = Urgence::with('patient', 'dentiste')->get();

        return view('urgences.index', compact('urgences'));
    }

    public function create()
    {
        $patients = Patient::all();
        $dentistes = Dentiste::all();

        return view('urgences.create', compact('patients', 'dentistes'));
    }

    public function store(Request $request)
    {
        Urgence::create($this->valider($request));

        return redirect()->route('urgences.index');
    }

    public function edit(Urgence $urgence)
    {
        $patients = Patient::all();
        $dentistes = Dentiste::all();

        return view('urgences.edit', compact('urgence', 'patients', 'dentistes'));
    }

    public function update(Request $request, Urgence $urgence)
    {
        $urgence->update($this->valider($request));

        return redirect()->route('urgences.index');
    }

    public function destroy(Urgence $urgence)
    {
        $urgence->delete();

        return redirect()->route('urgences.index');
    }

    private function valider(Request $request)
    {
        return $request->validate([
            'id_patient' => 'required|exists:patients,id_patient',
            'id_dentiste' => 'required|exists:dentistes,id_dentiste',
            'date_urgence' => 'required|date',
            'description' => 'nullable',
        ]);
    }
}