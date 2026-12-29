<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Paiement;
use Illuminate\Http\Request;

class PaiementController extends Controller
{
    // GET /api/paiements
   public function index()
{
    return response()->json(
        Paiement::with('consultations.rendezVous.patient')->get()
    );
}

    // POST /api/paiements
    public function store(Request $request)
    {
        $data = $request->validate([
            'montant'       => 'required|numeric|min:0|max:999999.99',
            'statut'        => 'sometimes|required|string|max:255',
            'date_paiement' => 'required|date',
        ]);

        $paiement = Paiement::create($data);

        return response()->json($paiement->refresh(), 201);
    }

    // GET /api/paiements/{id}
    public function show(Paiement $paiement)
    {
        return response()->json($paiement->load('consultations'));
    }

    // PUT /api/paiements/{id}
    public function update(Request $request, Paiement $paiement)
    {
        $data = $request->validate([
            'montant'       => 'sometimes|required|numeric|min:0|max:999999.99',
            'statut'        => 'sometimes|required|string|max:255',
            'date_paiement' => 'sometimes|required|date',
        ]);

        $paiement->update($data);

        return response()->json($paiement);
    }

    // DELETE /api/paiements/{id}
    public function destroy(Paiement $paiement)
    {
        $paiement->delete();

        return response()->json(['message' => 'Paiement supprimé']);
    }
}