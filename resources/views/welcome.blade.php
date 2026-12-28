<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Cabinet dentaire</title>
</head>
<body>
    <h1>Cabinet dentaire</h1>
    <ul>
        <li><a href="{{ route('patients.index') }}">Patients</a></li>
        <li><a href="{{ route('rendez_vous.index') }}">Rendez-vous</a></li>
        <li><a href="{{ route('consultations.index') }}">Consultations</a></li>
        <li><a href="{{ route('traitements.index') }}">Traitements</a></li>
        <li><a href="{{ route('paiements.index') }}">Paiements</a></li>
        <li><a href="{{ route('urgences.index') }}">Urgences</a></li>
    </ul>
</body>
</html>