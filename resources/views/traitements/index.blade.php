<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Liste des traitements</title>
</head>
<body>
    <h1>Liste des traitements</h1>
    <a href="{{ route('traitements.create') }}">Ajouter un traitement</a>

    <table border="1" cellpadding="6">
        <tr><th>Intitulé</th><th>Dent</th><th>Statut</th><th>Montant</th><th>Actions</th></tr>
        @foreach ($traitements as $t)
            <tr>
                <td>{{ $t->intitule }}</td>
                <td>{{ $t->dent }}</td>
                <td>{{ $t->statut }}</td>
                <td>{{ $t->montant_total }} DH</td>
                <td>
                    <a href="{{ route('traitements.edit', $t) }}">Modifier</a>
                    <form method="POST" action="{{ route('traitements.destroy', $t) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer ce traitement ?')">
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