<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modifier un patient</title>
</head>
<body>
    <h1>Modifier un patient</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('patients.update', $patient) }}">
        @csrf
        @method('PUT')
        <p>Nom : <input type="text" name="nom" value="{{ old('nom', $patient->nom) }}" required></p>
        <p>Prénom : <input type="text" name="prenom" value="{{ old('prenom', $patient->prenom) }}" required></p>
        <p>CIN : <input type="text" name="CIN" value="{{ old('CIN', $patient->CIN) }}" required></p>
        <p>Téléphone : <input type="text" name="telephone" value="{{ old('telephone', $patient->telephone) }}" required></p>
        <p>Date de naissance : <input type="date" name="date_naissance" value="{{ old('date_naissance', $patient->date_naissance) }}"></p>
        <p>Sexe :
            <select name="sexe">
                <option value="Homme" @selected(old('sexe', $patient->sexe) == 'Homme')>Homme</option>
                <option value="Femme" @selected(old('sexe', $patient->sexe) == 'Femme')>Femme</option>
            </select>
        </p>
        <p>Email : <input type="email" name="email" value="{{ old('email', $patient->email) }}"></p>
        <p>Adresse : <textarea name="adresse">{{ old('adresse', $patient->adresse) }}</textarea></p>
        <p>Antécédents : <textarea name="antecedents">{{ old('antecedents', $patient->antecedents) }}</textarea></p>
        <button type="submit">Modifier</button>
    </form>
    <a href="{{ route('patients.index') }}">Retour</a>
</body>
</html>