<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ConsultationController extends Controller
{
    // GET /api/consultations : liste
    public function index()
    {
        return response()->json(
            Consultation::with(['rendezVous', 'paiement', 'traitements'])->get()
        );
    }

    // POST /api/consultations : ajouter
    public function store(Request $request)
    {
        $data = $request->validate([
            'date_consultation' => 'required|date',
            'heure'             => 'nullable|date_format:H:i',
            'motif'             => 'nullable|string|max:255',
            'diagnostic'        => 'nullable|string',
            'observation'       => 'nullable|string',
            'compte_rendu'      => 'nullable|string',
            'id_rendez_vous'    => 'required|exists:rendez_vous,id_rendez_vous|unique:consultations,id_rendez_vous',
            'id_paiement'       => 'nullable|exists:paiements,id_paiement',
        ]);

        return response()->json(Consultation::create($data), 201);
    }

    // GET /api/consultations/{id} : afficher une seule
    public function show(Consultation $consultation)
    {
        return response()->json(
            $consultation->load(['rendezVous', 'paiement', 'traitements'])
        );
    }

    // PUT /api/consultations/{id} : modifier
    public function update(Request $request, Consultation $consultation)
    {
        $data = $request->validate([
            'date_consultation' => 'sometimes|required|date',
            'heure'             => 'nullable|date_format:H:i',
            'motif'             => 'nullable|string|max:255',
            'diagnostic'        => 'nullable|string',
            'observation'       => 'nullable|string',
            'compte_rendu'      => 'nullable|string',
            'id_rendez_vous'    => [
                'sometimes',
                'required',
                'exists:rendez_vous,id_rendez_vous',
                Rule::unique('consultations', 'id_rendez_vous')
                    ->ignore($consultation->id_consultation, 'id_consultation'),
            ],
            'id_paiement'       => 'nullable|exists:paiements,id_paiement',
        ]);

        $consultation->update($data);

        return response()->json($consultation);
    }

    // DELETE /api/consultations/{id} : supprimer
    public function destroy(Consultation $consultation)
    {
        $consultation->delete();

        return response()->json(['message' => 'Consultation supprimée']);
    }
}