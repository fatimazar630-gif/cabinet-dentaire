<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\Traitement;
use Illuminate\Http\Request;

class TraitementController extends Controller
{
    public function index()
    {
        $traitements = Traitement::all();

        return view('traitements.index', compact('traitements'));
    }

    public function create()
    {
        $consultations = Consultation::with('rendezVous.patient')->get();

        return view('traitements.create', compact('consultations'));
    }

    public function store(Request $request)
    {
        Traitement::create($this->valider($request));

        return redirect()->route('traitements.index');
    }

    public function edit(Traitement $traitement)
    {
        $consultations = Consultation::with('rendezVous.patient')->get();

        return view('traitements.edit', compact('traitement', 'consultations'));
    }

    public function update(Request $request, Traitement $traitement)
    {
        $traitement->update($this->valider($request));

        return redirect()->route('traitements.index');
    }

    public function destroy(Traitement $traitement)
    {
        $traitement->delete();

        return redirect()->route('traitements.index');
    }

    private function valider(Request $request)
    {
        return $request->validate([
            'intitule' => 'required',
            'dent' => 'nullable',
            'description' => 'nullable',
            'date_debut' => 'nullable|date',
            'date_fin' => 'nullable|date|after_or_equal:date_debut',
            'statut' => 'required',
            'montant_total' => 'required|numeric|min:0',
            'id_consultation' => 'required|exists:consultations,id_consultation',
        ]);
    }
}