<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Modifier un traitement</title>
</head>
<body>
    <h1>Modifier un traitement</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('traitements.update', $traitement) }}">
        @csrf
        @method('PUT')
        <p>Consultation :
            <select name="id_consultation">
                @foreach ($consultations as $c)
                    <option value="{{ $c->id_consultation }}" @selected($traitement->id_consultation == $c->id_consultation)>{{ $c->date_consultation }} - {{ $c->rendezVous->patient->nom }}</option>
                @endforeach
            </select>
        </p>
        <p>Intitulé : <input type="text" name="intitule" value="{{ $traitement->intitule }}" required></p>
        <p>Dent : <input type="text" name="dent" value="{{ $traitement->dent }}"></p>
        <p>Description : <textarea name="description">{{ $traitement->description }}</textarea></p>
        <p>Date début : <input type="date" name="date_debut" value="{{ $traitement->date_debut }}"></p>
        <p>Date fin : <input type="date" name="date_fin" value="{{ $traitement->date_fin }}"></p>
        <p>Statut :
            <select name="statut">
                <option value="en cours" @selected($traitement->statut == 'en cours')>en cours</option>
                <option value="terminé" @selected($traitement->statut == 'terminé')>terminé</option>
            </select>
        </p>
        <p>Montant : <input type="number" step="0.01" min="0" name="montant_total" value="{{ $traitement->montant_total }}" required></p>
        <button type="submit">Modifier</button>
    </form>
    <a href="{{ route('traitements.index') }}">Retour</a>
</body>
</html>