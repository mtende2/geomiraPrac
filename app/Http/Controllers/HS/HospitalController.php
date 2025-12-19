<?php

namespace App\Http\Controllers\HS;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HospitalController extends Controller
{
public function index(){
    return Inertia::render('/Layout/hospital');
}
}
