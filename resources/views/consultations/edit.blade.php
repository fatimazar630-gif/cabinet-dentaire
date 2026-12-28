<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Modifier une consultation</title>
</head>
<body>
    <h1>Modifier une consultation</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('consultations.update', $consultation) }}">
        @csrf
        @method('PUT')
        <p>Date : <input type="date" name="date_consultation" value="{{ $consultation->date_consultation }}" required></p>
        <p>Heure : <input type="time" name="heure" value="{{ $consultation->heure }}"></p>
        <p>Motif : <input type="text" name="motif" value="{{ $consultation->motif }}"></p>
        <p>Diagnostic : <textarea name="diagnostic">{{ $consultation->diagnostic }}</textarea></p>
        <p>Observation : <textarea name="observation">{{ $consultation->observation }}</textarea></p>
        <p>Compte rendu : <textarea name="compte_rendu">{{ $consultation->compte_rendu }}</textarea></p>
        <p>Paiement :
            <select name="id_paiement">
                <option value="">Aucun</option>
                @foreach ($paiements as $p)
                    <option value="{{ $p->id_paiement }}" @selected($consultation->id_paiement == $p->id_paiement)>N° {{ $p->id_paiement }} - {{ $p->montant }} DH</option>
                @endforeach
            </select>
        </p>
        <button type="submit">Modifier</button>
    </form>
    <a href="{{ route('consultations.index') }}">Retour</a>
</body>
</html>