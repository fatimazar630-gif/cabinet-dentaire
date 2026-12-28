<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Consultation extends Model
{
    use HasFactory;

    protected $table = 'consultations';
    protected $primaryKey = 'id_consultation';

    protected $fillable = ['date_consultation', 'heure', 'motif', 'diagnostic',
        'observation', 'compte_rendu', 'id_rendez_vous', 'id_paiement'];

    public function rendezVous()
    {
        return $this->belongsTo(RendezVous::class, 'id_rendez_vous', 'id_rendez_vous');
    }

    public function traitements()
    {
        return $this->hasMany(Traitement::class, 'id_consultation', 'id_consultation');
    }

    public function paiement()
    {
        return $this->belongsTo(Paiement::class, 'id_paiement', 'id_paiement');
    }
}