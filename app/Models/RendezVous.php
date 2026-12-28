<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RendezVous extends Model
{
    use HasFactory;

    protected $table = 'rendez_vous';
    protected $primaryKey = 'id_rendez_vous';
    public $timestamps = false;

    protected $fillable = [
        'date_rendez_vous', 'heure', 'motif', 'statut',
        'id_patient', 'id_dentiste', 'id_secretaire',
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class, 'id_patient');
    }

    public function dentiste()
    {
        return $this->belongsTo(Dentiste::class, 'id_dentiste');
    }

    public function secretaire()
    {
        return $this->belongsTo(Secretaire::class, 'id_secretaire');
    }

    public function consultation()
    {
        return $this->hasOne(Consultation::class, 'id_rendez_vous');
    }
}