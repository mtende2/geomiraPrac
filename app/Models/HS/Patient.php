<?php

namespace App\Models\HS;

use Illuminate\Database\Eloquent\Model;

class patient extends Model
{

    protected $fillable=[
        'patient_name',
        'patient_bloodgroup',
        'patient_id',
        'patient_contact',
        'DOB'
    ];
   public function appointments(){
    return $this->hasMany(Appointment::class);
   }


   public function records(){
    return $this->hasMany(Record::class);
   }
   
    //
}
