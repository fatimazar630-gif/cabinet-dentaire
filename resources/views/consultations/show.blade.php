<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Consultation</title>
</head>
<body>
    <h1>Consultation de {{ $consultation->rendezVous->patient->nom }}</h1>

    <p>Date : {{ $consultation->date_consultation }}</p>
    <p>Heure : {{ $consultation->heure }}</p>
    <p>Motif : {{ $consultation->motif }}</p>
    <p>Diagnostic : {{ $consultation->diagnostic }}</p>
    <p>Observation : {{ $consultation->observation }}</p>
    <p>Compte rendu : {{ $consultation->compte_rendu }}</p>
    <p>Paiement : {{ $consultation->paiement?->montant ?? 'Aucun' }}</p>

    <a href="{{ route('consultations.index') }}">Retour</a>
</body>
</html>