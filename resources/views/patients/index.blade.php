<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Liste des patients</title>
</head>
<body>
    <h1>Liste des patients</h1>
    <a href="{{ route('patients.create') }}"style="color: red;">Ajouter un patient</a>

    <table border="1" cellpadding="6">
        <tr><th>Nom</th><th>Prénom</th><th>CIN</th><th>Téléphone</th><th>Actions</th></tr>
        @foreach ($patients as $patient)
            <tr>
                <td>{{ $patient->nom }}</td>
                <td>{{ $patient->prenom }}</td>
                <td>{{ $patient->CIN }}</td>
                <td>{{ $patient->telephone }}</td>

                <td>
                    <a href="{{ route('patients.show', $patient) }}">Voir</a>
                    <a href="{{ route('patients.edit', $patient) }}">Modifier</a>
                    <form method="POST" action="{{ route('patients.destroy', $patient) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer ce patient et ses rendez-vous ?')">
                        @csrf
                        @method('DELETE')
                        <button type="submit">Supprimer</button>
                    </form>


                    <form method="POST" action="{{ route('patients.destroy', $patient) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer ce patient et ses rendez-vous ?')">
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