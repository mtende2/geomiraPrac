<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class settingController extends Controller
{
    public function index(){
return Inertia::render('setting/index');

    }
    //
}
