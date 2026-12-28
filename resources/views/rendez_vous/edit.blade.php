<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Modifier un rendez-vous</title>
</head>
<body>
    <h1>Modifier un rendez-vous</h1>

    <form method="POST" action="{{ route('rendez_vous.update', $rendezVous) }}">
        @csrf
        @method('PUT')
        <p>Date : <input type="date" name="date_rendez_vous" value="{{ $rendezVous->date_rendez_vous }}" required></p>
        <p>Heure : <input type="time" name="heure" value="{{ $rendezVous->heure }}" required></p>
        <p>Motif : <input type="text" name="motif" value="{{ $rendezVous->motif }}" required></p>
        <p>Statut :
            <select name="statut">
                @foreach (['en attente', 'confirmé', 'annulé'] as $s)
                    <option value="{{ $s }}" @selected($rendezVous->statut == $s)>{{ $s }}</option>
                @endforeach
            </select>
        </p>
        <button type="submit">Modifier</button>
    </form>
</body>
</html>
