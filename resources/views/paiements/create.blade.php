<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ajouter un paiement</title>
</head>
<body>
    <h1>Ajouter un paiement</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('paiements.store') }}">
        @csrf
        <p>Montant : <input type="number" step="0.01" min="0" name="montant" required></p>
        <p>Statut :
            <select name="statut">
                <option value="Payé">Payé</option>
                <option value="En attente">En attente</option>
            </select>
        </p>
        <p>Date : <input type="date" name="date_paiement" required></p>
        <button type="submit">Enregistrer</button>
    </form>
    <a href="{{ route('paiements.index') }}">Retour</a>
</body>
</html>