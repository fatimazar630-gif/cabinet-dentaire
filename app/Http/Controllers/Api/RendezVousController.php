<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RendezVous;
use Illuminate\Http\Request;

class RendezVousController extends Controller
{
    public function index()
    {
        return response()->json(
            RendezVous::with(['patient', 'dentiste', 'secretaire'])->get()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'date_rendez_vous' => 'required|date',
            'heure'            => 'required|date_format:H:i',
            'motif'            => 'required|string|max:255',
            'statut'           => 'sometimes|in:en attente,confirmé,annulé,terminé',
            'id_patient'       => 'required|exists:patients,id_patient',
            'id_dentiste'      => 'required|exists:dentistes,id_dentiste',
            'id_secretaire'    => 'required|exists:secretaires,id_secretaire',
        ]);

        if ($this->dejaPris($data)) {
            return response()->json(['message' => 'Ce créneau est déjà réservé'], 422);
        }

        $rendezVous = RendezVous::create($data);

        return response()->json($rendezVous->refresh(), 201);
    }

    public function show(RendezVous $rendezVous)
    {
        return response()->json(
            $rendezVous->load(['patient', 'dentiste', 'secretaire', 'consultation'])
        );
    }

    public function update(Request $request, RendezVous $rendezVous)
    {
        $data = $request->validate([
            'date_rendez_vous' => 'sometimes|date',
            'heure'            => 'sometimes|date_format:H:i',
            'motif'            => 'sometimes|string|max:255',
            'statut'           => 'sometimes|in:en attente,confirmé,annulé,terminé',
            'id_patient'       => 'sometimes|exists:patients,id_patient',
            'id_dentiste'      => 'sometimes|exists:dentistes,id_dentiste',
            'id_secretaire'    => 'sometimes|exists:secretaires,id_secretaire',
        ]);

        $final = array_merge($rendezVous->getAttributes(), $data);

        if ($final['statut'] !== 'annulé' && $this->dejaPris($final, $rendezVous->id_rendez_vous)) {
            return response()->json(['message' => 'Ce créneau est déjà réservé'], 422);
        }

        $rendezVous->update($data);

        return response()->json($rendezVous);
    }

    public function destroy(RendezVous $rendezVous)
    {
        $rendezVous->delete();

        return response()->json(['message' => 'Rendez-vous supprimé']);
    }

    // Le dentiste a-t-il déjà un rendez-vous à cette date et cette heure ?
    private function dejaPris(array $data, $ignorer = null)
    {
        return RendezVous::where('id_dentiste', $data['id_dentiste'])
            ->where('date_rendez_vous', $data['date_rendez_vous'])
            ->where('heure', $data['heure'])
            ->where('statut', '!=', 'annulé')
            ->when($ignorer, fn ($q) => $q->where('id_rendez_vous', '!=', $ignorer))
            ->exists();
    }
}