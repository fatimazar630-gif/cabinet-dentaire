<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Traitement extends Model
{
    use HasFactory;
    protected $table = 'traitements';
    protected $primaryKey = 'id_traitement';
    public $timestamps = false;

    protected $fillable = ['intitule', 'dent', 'description', 'date_debut',
        'date_fin', 'statut', 'montant_total', 'id_consultation'];

    public function consultation()
    {
        return $this->belongsTo(Consultation::class, 'id_consultation', 'id_consultation');
    }
}