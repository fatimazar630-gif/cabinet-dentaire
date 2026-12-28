<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Urgences</title></head>
<body>
    <h1>Liste des urgences</h1>
    <a href="{{ route('urgences.create') }}">Ajouter une urgence</a>

    <table border="1" cellpadding="6">
        <tr><th>Date</th><th>Patient</th><th>Dentiste</th><th>Description</th><th>Actions</th></tr>
        @foreach ($urgences as $u)
            <tr>
                <td>{{ $u->date_urgence }}</td>
                <td>{{ $u->patient->nom }}</td>
                <td>{{ $u->dentiste->nom }}</td>
                <td>{{ $u->description }}</td>
                <td>
                    <a href="{{ route('urgences.edit', $u) }}">Modifier</a>
                    <form method="POST" action="{{ route('urgences.destroy', $u) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer cette urgence ?')">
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