<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Modifier un paiement</title>
</head>
<body>
    <h1>Modifier un paiement</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('paiements.update', $paiement) }}">
        @csrf
        @method('PUT')
        <p>Montant : <input type="number" step="0.01" min="0" name="montant" value="{{ $paiement->montant }}" required></p>
        <p>Statut :
            <select name="statut">
                <option value="Payé" @selected($paiement->statut == 'Payé')>Payé</option>
                <option value="En attente" @selected($paiement->statut == 'En attente')>En attente</option>
            </select>
        </p>
        <p>Date : <input type="date" name="date_paiement" value="{{ \Illuminate\Support\Carbon::parse($paiement->date_paiement)->format('Y-m-d') }}" required></p>
        <button type="submit">Modifier</button>
    </form>
    <a href="{{ route('paiements.index') }}">Retour</a>
</body>
</html>
