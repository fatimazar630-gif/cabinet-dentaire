<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Dentiste;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class DentisteController extends Controller
{
    // GET /api/dentistes
    public function index()
    {
        return response()->json(Dentiste::all());
    }

    // POST /api/dentistes
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom'          => 'required|string|max:255',
            'prenom'       => 'required|string|max:255',
            'login'        => 'required|string|max:255|unique:dentistes,login',
            'mot_de_passe' => 'required|string|min:8',
        ]);

        // le mot de passe est haché automatiquement par le modèle
        $dentiste = Dentiste::create($data);

        return response()->json($dentiste->refresh(), 201);
    }

    // GET /api/dentistes/{id}
    public function show(Dentiste $dentiste)
    {
        return response()->json($dentiste->load(['rendezVous', 'urgences']));
    }

    // PUT /api/dentistes/{id}
    public function update(Request $request, Dentiste $dentiste)
    {
        $data = $request->validate([
            'nom'          => 'sometimes|required|string|max:255',
            'prenom'       => 'sometimes|required|string|max:255',
            'login'        => [
                'sometimes', 'required', 'string', 'max:255',
                Rule::unique('dentistes', 'login')
                    ->ignore($dentiste->id_dentiste, 'id_dentiste'),
            ],
            'mot_de_passe' => 'sometimes|required|string|min:8',
        ]);

        $dentiste->update($data);

        return response()->json($dentiste);
    }

    // DELETE /api/dentistes/{id}
    public function destroy(Dentiste $dentiste)
    {
        $dentiste->delete();

        return response()->json(['message' => 'Dentiste supprimé']);
    }
}