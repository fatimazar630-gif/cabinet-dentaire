<?php

namespace App\Http\Controllers;

use App\Models\Paiement;
use Illuminate\Http\Request;

class PaiementController extends Controller
{
    public function index()
    {
        $paiements = Paiement::all();

        return view('paiements.index', compact('paiements'));
    }

    public function create()
    {
        return view('paiements.create');
    }

    public function store(Request $request)
    {
        Paiement::create($this->valider($request));

        return redirect()->route('paiements.index');
    }

    public function edit(Paiement $paiement)
    {
        return view('paiements.edit', compact('paiement'));
    }

    public function update(Request $request, Paiement $paiement)
    {
        $paiement->update($this->valider($request));

        return redirect()->route('paiements.index');
    }

    public function destroy(Paiement $paiement)
    {
        $paiement->delete();

        return redirect()->route('paiements.index');
    }

    private function valider(Request $request)
    {
        return $request->validate([
            'montant' => 'required|numeric|min:0',
            'statut' => 'required',
            'date_paiement' => 'required|date',
        ]);
    }
}