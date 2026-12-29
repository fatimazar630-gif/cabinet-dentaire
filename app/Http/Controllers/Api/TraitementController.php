<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Traitement;
use Illuminate\Http\Request;

class TraitementController extends Controller
{
    // GET /api/traitements
    public function index()
    {
        return response()->json(Traitement::with('consultation')->get());
    }

    // POST /api/traitements
    public function store(Request $request)
    {
        $data = $request->validate([
            'intitule'        => 'required|string|max:255',
            'dent'            => 'nullable|string|max:255',
            'description'     => 'nullable|string',
            'date_debut'      => 'nullable|date',
            'date_fin'        => 'nullable|date|after_or_equal:date_debut',
            'statut'          => 'sometimes|required|string|max:255',
            'montant_total'   => 'sometimes|required|numeric|min:0|max:99999999.99',
            'id_consultation' => 'required|exists:consultations,id_consultation',
        ]);

        $traitement = Traitement::create($data);

        // refresh() récupère aussi les valeurs par défaut
        return response()->json($traitement->refresh(), 201);
    }

    // GET /api/traitements/{id}
    public function show(Traitement $traitement)
    {
        return response()->json($traitement->load('consultation'));
    }

    // PUT /api/traitements/{id}
    public function update(Request $request, Traitement $traitement)
    {
        $data = $request->validate([
            'intitule'        => 'sometimes|required|string|max:255',
            'dent'            => 'nullable|string|max:255',
            'description'     => 'nullable|string',
            'date_debut'      => 'nullable|date',
            'date_fin'        => 'nullable|date|after_or_equal:date_debut',
            'statut'          => 'sometimes|required|string|max:255',
            'montant_total'   => 'sometimes|required|numeric|min:0|max:99999999.99',
            'id_consultation' => 'sometimes|required|exists:consultations,id_consultation',
        ]);

        $traitement->update($data);

        return response()->json($traitement);
    }

    // DELETE /api/traitements/{id}
    public function destroy(Traitement $traitement)
    {
        $traitement->delete();

        return response()->json(['message' => 'Traitement supprimé']);
    }
}