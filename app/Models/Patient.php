
<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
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
        'date_creation',
    ];
}
