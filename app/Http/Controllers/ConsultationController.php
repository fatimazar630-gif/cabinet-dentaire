<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\Paiement;
use App\Models\RendezVous;
use Illuminate\Http\Request;

class ConsultationController extends Controller
{
    public function index()
    {
        $consultations = Consultation::with('rendezVous.patient')->get();

        return view('consultations.index', compact('consultations'));
    }

    public function create()
    {
        // Seulement les rendez-vous sans consultation
        $rendezVous = RendezVous::with('patient')->whereDoesntHave('consultation')->get();
        $paiements = Paiement::all();

        return view('consultations.create', compact('rendezVous', 'paiements'));
    }

    public function store(Request $request)
    {
        $data = $this->valider($request);
        $data += $request->validate([
            'id_rendez_vous' => 'required|exists:rendez_vous,id_rendez_vous|unique:consultations,id_rendez_vous',
        ]);

        Consultation::create($data);

        return redirect()->route('consultations.index');
    }

    public function show(Consultation $consultation)
    {
        return view('consultations.show', compact('consultation'));
    }

    public function edit(Consultation $consultation)
    {
        $paiements = Paiement::all();

        return view('consultations.edit', compact('consultation', 'paiements'));
    }

    public function update(Request $request, Consultation $consultation)
    {
        $consultation->update($this->valider($request));

        return redirect()->route('consultations.index');
    }

    public function destroy(Consultation $consultation)
    {
        $consultation->delete();

        return redirect()->route('consultations.index');
    }

    private function valider(Request $request)
    {
        return $request->validate([
            'date_consultation' => 'required|date',
            'heure' => 'nullable',
            'motif' => 'nullable',
            'diagnostic' => 'nullable',
            'observation' => 'nullable',
            'compte_rendu' => 'nullable',
            'id_paiement' => 'nullable|exists:paiements,id_paiement',
        ]);
    }
}