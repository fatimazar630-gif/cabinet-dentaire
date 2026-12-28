<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Modifier une urgence</title></head>
<body>
    <h1>Modifier une urgence</h1>

    @foreach ($errors->all() as $error)
        <p style="color:red">{{ $error }}</p>
    @endforeach

    <form method="POST" action="{{ route('urgences.update', $urgence) }}">
        @csrf
        @method('PUT')
        <p>Patient :
            <select name="id_patient">
                @foreach ($patients as $p)
                    <option value="{{ $p->id_patient }}" @selected($urgence->id_patient == $p->id_patient)>{{ $p->nom }} {{ $p->prenom }}</option>
                @endforeach
            </select>
        </p>
        <p>Dentiste :
            <select name="id_dentiste">
                @foreach ($dentistes as $d)
                    <option value="{{ $d->id_dentiste }}" @selected($urgence->id_dentiste == $d->id_dentiste)>{{ $d->nom }} {{ $d->prenom }}</option>
                @endforeach
            </select>
        </p>
        <p>Date et heure : <input type="datetime-local" name="date_urgence" value="{{ \Illuminate\Support\Carbon::parse($urgence->date_urgence)->format('Y-m-d\TH:i') }}" required></p>
        <p>Description : <textarea name="description">{{ $urgence->description }}</textarea></p>
        <button type="submit">Modifier</button>
    </form>
    <a href="{{ route('urgences.index') }}">Retour</a>
</body>
</html>