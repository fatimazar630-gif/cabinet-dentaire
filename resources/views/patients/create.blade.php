<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ajouter un patient</title>
</head>
<body>
    <h1>Ajouter un patient</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('patients.store') }}">
        @csrf
        <p>Nom : <input type="text" name="nom" value="{{ old('nom') }}" required></p>
        <p>Prénom : <input type="text" name="prenom" value="{{ old('prenom') }}" required></p>
        <p>CIN : <input type="text" name="CIN" value="{{ old('CIN') }}" required></p>
        <p>Téléphone : <input type="text" name="telephone" value="{{ old('telephone') }}" required></p>
        <p>Date de naissance : <input type="date" name="date_naissance" value="{{ old('date_naissance') }}"></p>
        <p>Sexe :
            <select name="sexe">
                <option value="Homme" @selected(old('sexe') == 'Homme')>Homme</option>
                <option value="Femme" @selected(old('sexe') == 'Femme')>Femme</option>
            </select>
        </p>
        <p>Email : <input type="email" name="email" value="{{ old('email') }}"></p>
        <p>Adresse : <textarea name="adresse">{{ old('adresse') }}</textarea></p>
        <p>Antécédents : <textarea name="antecedents">{{ old('antecedents') }}</textarea></p>
        <button type="submit">Enregistrer</button>
    </form>
    <a href="{{ route('patients.index') }}">Retour</a>
</body>
</html>