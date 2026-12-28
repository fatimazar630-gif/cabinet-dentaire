<?php

namespace App\Http\Controllers;
use App\Models\Patient;
use App\Models\Dentiste;
use App\Models\Secretaire;

use App\Models\RendezVous;
use Illuminate\Http\Request;

class RendezVousController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
{
    $rendezVous = RendezVous::with('patient', 'dentiste')->get();

    return view('rendez_vous.index', compact('rendezVous'));
}

    /**
     * Show the form for creating a new resource.
     */
   public function create()
{
    return view('rendez_vous.create', [
        'patients' => Patient::all(),
        'dentistes' => Dentiste::all(),
        'secretaires' => Secretaire::all(),
    ]);
}

public function store(Request $request)
{
    $data = $request->validate([
        'date_rendez_vous' => 'required|date',
        'heure' => 'required',
        'motif' => 'required',
        'id_patient' => 'required|exists:patients,id_patient',
        'id_dentiste' => 'required|exists:dentistes,id_dentiste',
        'id_secretaire' => 'required|exists:secretaires,id_secretaire',
    ]);

    RendezVous::create($data);

    return redirect()->route('rendez_vous.index');
}

    /**
     * Display the specified resource.
     */
    public function show(RendezVous $rendezVous)
{
    return view('rendez_vous.show', compact('rendezVous'));
}

    /**
     * Show the form for editing the specified resource.
     */
   public function edit(RendezVous $rendezVous)
{
    return view('rendez_vous.edit', compact('rendezVous'));
}

public function update(Request $request, RendezVous $rendezVous)
{
    $data = $request->validate([
        'date_rendez_vous' => 'required|date',
        'heure' => 'required',
        'motif' => 'required',
        'statut' => 'required',
    ]);

    $rendezVous->update($data);

    return redirect()->route('rendez_vous.index');
}

    /**
     * Remove the specified resource from storage.
     */
   public function destroy(RendezVous $rendezVous)
{
    $rendezVous->delete();

    return redirect()->route('rendez_vous.index');
}
}
