<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Secretaire;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SecretaireController extends Controller
{
    // GET /api/secretaires
    public function index()
    {
        return response()->json(Secretaire::all());
    }

    // POST /api/secretaires
    public function store(Request $request)
    {
        $data = $request->validate([
            'nom'            => 'required|string|max:255',
            'prenom'         => 'required|string|max:255',
            'date_naissance' => 'nullable|date|before:today',
            'telephone'      => 'nullable|string|max:20',
            'adresse'        => 'nullable|string',
            'email'          => 'required|email|max:255|unique:secretaires,email',
            'login'          => 'required|string|max:255|unique:secretaires,login',
            'mot_de_passe'   => 'required|string|min:8',
        ]);

        return response()->json(Secretaire::create($data), 201);
    }

    // GET /api/secretaires/{id}
    public function show(Secretaire $secretaire)
    {
        return response()->json($secretaire->load('rendezVous'));
    }

    // PUT /api/secretaires/{id}
    public function update(Request $request, Secretaire $secretaire)
    {
        $data = $request->validate([
            'nom'            => 'sometimes|required|string|max:255',
            'prenom'         => 'sometimes|required|string|max:255',
            'date_naissance' => 'nullable|date|before:today',
            'telephone'      => 'nullable|string|max:20',
            'adresse'        => 'nullable|string',
            'email'          => [
                'sometimes', 'required', 'email', 'max:255',
                Rule::unique('secretaires', 'email')
                    ->ignore($secretaire->id_secretaire, 'id_secretaire'),
            ],
            'login'          => [
                'sometimes', 'required', 'string', 'max:255',
                Rule::unique('secretaires', 'login')
                    ->ignore($secretaire->id_secretaire, 'id_secretaire'),
            ],
            'mot_de_passe'   => 'sometimes|required|string|min:8',
        ]);

        $secretaire->update($data);

        return response()->json($secretaire);
    }

    // DELETE /api/secretaires/{id}
    public function destroy(Secretaire $secretaire)
    {
        $secretaire->delete();

        return response()->json(['message' => 'Secrétaire supprimée']);
    }
}