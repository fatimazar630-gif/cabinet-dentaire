<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Liste des rendez-vous</title>
</head>
<body>
    <h1>Liste des rendez-vous</h1>
    <a href="{{ route('rendez_vous.create') }}">Ajouter un rendez-vous</a>

    <table border="1" cellpadding="6">
        <tr><th>Date</th><th>Heure</th><th>Patient</th><th>Dentiste</th><th>Motif</th><th>Statut</th><th>Actions</th></tr>
        @foreach ($rendezVous as $rdv)
            <tr>
                <td>{{ $rdv->date_rendez_vous }}</td>
                <td>{{ $rdv->heure }}</td>
                <td>{{ $rdv->patient->nom }}</td>
                <td>{{ $rdv->dentiste->nom }}</td>
                <td>{{ $rdv->motif }}</td>
                <td>{{ $rdv->statut }}</td>
                <td>
                    <a href="{{ route('rendez_vous.show', $rdv) }}">Voir</a>
                    <a href="{{ route('rendez_vous.edit', $rdv) }}">Modifier</a>
                    <form method="POST" action="{{ route('rendez_vous.destroy', $rdv) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer ce rendez-vous ?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit">Supprimer</button>
                    </form>
                </td>
            </tr>
        @endforeach
    </table>
</body>
</html>