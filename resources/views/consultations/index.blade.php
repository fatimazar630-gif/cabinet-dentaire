<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Liste des consultations</title>
</head>
<body>
    <h1>Liste des consultations</h1>
    <a href="{{ route('consultations.create') }}">Ajouter une consultation</a>

    <table border="1" cellpadding="6">
        <tr><th>Date</th><th>Patient</th><th>Motif</th><th>Diagnostic</th><th>Actions</th></tr>
        @foreach ($consultations as $c)
            <tr>
                <td>{{ $c->date_consultation }}</td>
                <td>{{ $c->rendezVous->patient->nom }}</td>
                <td>{{ $c->motif }}</td>
                <td>{{ $c->diagnostic }}</td>
                <td>
                    <a href="{{ route('consultations.show', $c) }}">Voir</a>
                    <a href="{{ route('consultations.edit', $c) }}">Modifier</a>
                    <form method="POST" action="{{ route('consultations.destroy', $c) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer cette consultation et ses traitements ?')">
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