<?php

use App\Http\Controllers\HS\hospital;
use App\Http\Controllers\HS\HospitalController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
// use App\Http\Controllers\AddUserController;
use App\Http\Controllers\settingController;
use App\Http\Controllers\StaffsController;
// use App\Http\Controllers\UM\AdminController;
use App\Http\Controllers\HS\PatientController;
use App\Http\Controllers\HS\StaffController;


Route::get('/', function () {   
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');



// HS

// Patient Routes
Route::resource('patients', PatientController::class);

// Staff/Nurse Routes
Route::get('/staff/dashboard/{id}', [StaffController::class, 'dashboard'])->name('staff.dashboard');
Route::post('/staff/add-record', [StaffController::class, 'addMedicalNote'])->name('staff.addRecord');

// adduser
// Route::get('add/user', [AddUserController::class, 'index'])->name('addusers.index');
Route::get('/staffs',[staffsController:: class,'index'])->name('staffs.index');
// Route::get('/HospitalLayout',[hospitalLayoutController:: class,'index'])->name('hospitalLayout.index');
// Route::get('/Admin',[AdminController:: class,'index'])->name('Admin.index');

Route::get('/setting',[settingController::class,'index'])->name('setting.index');
Route::get('/hospital',[HospitalController::class,'index'])->name('hospital.index');




Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
