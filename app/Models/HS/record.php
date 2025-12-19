<?php

namespace App\Models\HS;

use Illuminate\Database\Eloquent\Model;

class record extends Model
{

    public function patient(){
        return $this->belongsTo(Patient::class);
    }

    // i use Staff::class but call the method 'nurse'
    public function nurse(){
        return $this->belongsTo(Staff::class,'staff_id');
    }
    //
}
