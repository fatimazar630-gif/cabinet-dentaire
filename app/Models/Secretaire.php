<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Secretaire extends Authenticatable
{
    use HasFactory;

    protected $table = 'secretaires';
    protected $primaryKey = 'id_secretaire';
    public $timestamps = false;
    protected $authPasswordName = 'mot_de_passe';

    protected $fillable = ['nom', 'prenom', 'date_naissance', 'telephone',
        'adresse', 'email', 'login', 'mot_de_passe'];
    protected $hidden = ['mot_de_passe'];
    protected $casts = ['mot_de_passe' => 'hashed'];

    public function rendezVous()
    {
        return $this->hasMany(RendezVous::class, 'id_secretaire', 'id_secretaire');
    }
}