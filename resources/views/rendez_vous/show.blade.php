<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Rendez-vous</title>
</head>
<body>
    <h1>Rendez-vous de {{ $rendezVous->patient->nom }} {{ $rendezVous->patient->prenom }}</h1>

    <p>Date : {{ $rendezVous->date_rendez_vous }}</p>
    <p>Heure : {{ $rendezVous->heure }}</p>
    <p>Motif : {{ $rendezVous->motif }}</p>
    <p>Statut : {{ $rendezVous->statut }}</p>
    <p>Dentiste : {{ $rendezVous->dentiste->nom }}</p>
    <p>Secrétaire : {{ $rendezVous->secretaire->nom }}</p>

    <a href="{{ route('rendez_vous.index') }}">Retour</a>
</body>
</html>