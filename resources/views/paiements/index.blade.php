<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Liste des paiements</title>
</head>
<body>
    <h1>Liste des paiements</h1>
    <a href="{{ route('paiements.create') }}">Ajouter un paiement</a>

    <table border="1" cellpadding="6">
        <tr><th>N°</th><th>Montant</th><th>Statut</th><th>Date</th><th>Actions</th></tr>
        @foreach ($paiements as $p)
            <tr>
                <td>{{ $p->id_paiement }}</td>
                <td>{{ $p->montant }} DH</td>
                <td>{{ $p->statut }}</td>
                <td>{{ \Illuminate\Support\Carbon::parse($p->date_paiement)->format('d/m/Y') }}</td>
                <td>
                    <a href="{{ route('paiements.edit', $p) }}">Modifier</a>
                    <form method="POST" action="{{ route('paiements.destroy', $p) }}" style="display:inline"
                          onsubmit="return confirm('Supprimer ce paiement ?')">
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