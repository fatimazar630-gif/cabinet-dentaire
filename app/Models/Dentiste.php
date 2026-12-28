<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Dentiste extends Authenticatable
{
    use HasFactory;

    protected $table = 'dentistes';
    protected $primaryKey = 'id_dentiste';
    public $timestamps = false;
    protected $authPasswordName = 'mot_de_passe';

    protected $fillable = ['nom', 'prenom', 'login', 'mot_de_passe', 'role'];
    protected $hidden = ['mot_de_passe'];
    protected $casts = ['mot_de_passe' => 'hashed'];

    public function rendezVous()
    {
        return $this->hasMany(RendezVous::class, 'id_dentiste', 'id_dentiste');
    }

    public function urgences()
    {
        return $this->hasMany(Urgence::class, 'id_dentiste', 'id_dentiste');
    }
}