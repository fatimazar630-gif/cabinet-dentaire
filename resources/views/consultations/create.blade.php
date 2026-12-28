<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ajouter une consultation</title>
</head>
<body>
    <h1>Ajouter une consultation</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('consultations.store') }}">
        @csrf
        <p>Rendez-vous :
            <select name="id_rendez_vous" required>
                @foreach ($rendezVous as $r)
                    <option value="{{ $r->id_rendez_vous }}">{{ $r->date_rendez_vous }} - {{ $r->patient->nom }}</option>
                @endforeach
            </select>
        </p>
        <p>Date : <input type="date" name="date_consultation" value="{{ old('date_consultation') }}" required></p>
        <p>Heure : <input type="time" name="heure" value="{{ old('heure') }}"></p>
        <p>Motif : <input type="text" name="motif" value="{{ old('motif') }}"></p>
        <p>Diagnostic : <textarea name="diagnostic">{{ old('diagnostic') }}</textarea></p>
        <p>Observation : <textarea name="observation">{{ old('observation') }}</textarea></p>
        <p>Compte rendu : <textarea name="compte_rendu">{{ old('compte_rendu') }}</textarea></p>
        <p>Paiement :
            <select name="id_paiement">
                <option value="">Aucun</option>
                @foreach ($paiements as $p)
                    <option value="{{ $p->id_paiement }}">N° {{ $p->id_paiement }} - {{ $p->montant }} DH</option>
                @endforeach
            </select>
        </p>
        <button type="submit">Enregistrer</button>
    </form>
    <a href="{{ route('consultations.index') }}">Retour</a>
</body>
</html>