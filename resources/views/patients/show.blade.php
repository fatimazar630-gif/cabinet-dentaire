<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Fiche patient</title>
</head>
<body>
    <h1>{{ $patient->nom }} {{ $patient->prenom }}</h1>

    <p>CIN : {{ $patient->CIN }}</p>
    <p>Téléphone : {{ $patient->telephone }}</p>
    <p>Date de naissance : {{ $patient->date_naissance }}</p>
    <p>Sexe : {{ $patient->sexe }}</p>
    <p>Email : {{ $patient->email }}</p>
    <p>Adresse : {{ $patient->adresse }}</p>
    <p>Antécédents : {{ $patient->antecedents }}</p>

    <a href="{{ route('patients.edit', $patient) }}">Modifier</a>
    <a href="{{ route('patients.index') }}">Retour à la liste</a>
</body>
</html>