<?php

namespace App\Models\HS;

use Illuminate\Database\Eloquent\Model;

class Staff extends Model
{


    protected $fillable=[
        'staff_name',
        'staff_role',
        'staff_shift',
        'phone',
        'staff_id',
    ];
    public function appointments(){
        return $this->hasMany(Appointment::class);
    }

    public function records(){
        return $this->hasMany(Record::class);
    }

    //
}
