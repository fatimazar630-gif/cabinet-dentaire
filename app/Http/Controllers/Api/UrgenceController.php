<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Urgence;
use Illuminate\Http\Request;

class UrgenceController extends Controller
{
    // GET /api/urgences
    public function index()
    {
        return response()->json(
            Urgence::with(['patient', 'dentiste'])->get()
        );
    }

    // POST /api/urgences
    public function store(Request $request)
    {
        $data = $request->validate([
            'id_patient'   => 'required|exists:patients,id_patient',
            'id_dentiste'  => 'required|exists:dentistes,id_dentiste',
            'date_urgence' => 'required|date',
            'description'  => 'nullable|string',
        ]);

        return response()->json(Urgence::create($data), 201);
    }

    // GET /api/urgences/{id}
    public function show(Urgence $urgence)
    {
        return response()->json($urgence->load(['patient', 'dentiste']));
    }

    // PUT /api/urgences/{id}
    public function update(Request $request, Urgence $urgence)
    {
        $data = $request->validate([
            'id_patient'   => 'sometimes|required|exists:patients,id_patient',
            'id_dentiste'  => 'sometimes|required|exists:dentistes,id_dentiste',
            'date_urgence' => 'sometimes|required|date',
            'description'  => 'nullable|string',
        ]);

        $urgence->update($data);

        return response()->json($urgence);
    }

    // DELETE /api/urgences/{id}
    public function destroy(Urgence $urgence)
    {
        $urgence->delete();

        return response()->json(['message' => 'Urgence supprimée']);
    }
}