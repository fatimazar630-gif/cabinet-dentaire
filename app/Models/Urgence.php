<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Urgence extends Model
{
    use HasFactory;

    protected $table = 'urgences';
    protected $primaryKey = 'id_urgence';

    protected $fillable = [
        'id_patient',
        'id_dentiste',
        'date_urgence',
        'description',
    ];

    protected $casts = [
        'date_urgence' => 'datetime',
    ];

public function patient()
{
    return $this->belongsTo(Patient::class, 'id_patient', 'id_patient');
}

public function dentiste()
{
    return $this->belongsTo(Dentiste::class, 'id_dentiste', 'id_dentiste');
}
}