<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Patient extends Model
{
    use HasFactory;

    protected $table = 'patients';

    protected $primaryKey = 'id_patient';

    public $timestamps = false;

    protected $fillable = [
        'nom',
        'prenom',
        'date_naissance',
        'sexe',
        'CIN',
        'telephone',
        'email',
        'adresse',
        'antecedents',
        'date_creation'
    ];

    public function rendezVous()
    {
        return $this->hasMany(RendezVous::class, 'id_patient', 'id_patient');
    }

    public function urgences()
    {
        return $this->hasMany(Urgence::class, 'id_patient', 'id_patient');
    }
}
