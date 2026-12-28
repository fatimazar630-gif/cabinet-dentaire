<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ajouter un rendez-vous</title>
</head>
<body>
    <h1>Ajouter un rendez-vous</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('rendez_vous.store') }}">
        @csrf
        <p>Date : <input type="date" name="date_rendez_vous" required></p>
        <p>Heure : <input type="time" name="heure" required></p>
        <p>Motif : <input type="text" name="motif" required></p>
        <p>Patient :
            <select name="id_patient">
                @foreach ($patients as $p)
                    <option value="{{ $p->id_patient }}">{{ $p->nom }} {{ $p->prenom }}</option>
                @endforeach
            </select>
        </p>
        <p>Dentiste :
            <select name="id_dentiste">
                @foreach ($dentistes as $d)
                    <option value="{{ $d->id_dentiste }}">{{ $d->nom }} {{ $d->prenom }}</option>
                @endforeach
            </select>
        </p>
        <p>Secrétaire :
            <select name="id_secretaire">
                @foreach ($secretaires as $s)
                    <option value="{{ $s->id_secretaire }}">{{ $s->nom }} {{ $s->prenom }}</option>
                @endforeach
            </select>
        </p>
        <button type="submit">Enregistrer</button>
    </form>
</body>
</html>