<?php

namespace App\Http\Controllers\HS;

use App\Http\Controllers\Controller;
use App\Models\HS\Patient;
use Inertia\Inertia;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    // List all patients
    public function index()
    {
        return Inertia::render('Patients/Index', [
            'patients' => Patient::all()
        ]);
    }

    // Show specific patient with their appointments and records
    public function show($id)
    {
        return Inertia::render('Patients/Show', [
            'patient' => Patient::with(['appointments', 'records'])->findOrFail($id)
        ]);
    }

    // Store a new patient
    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_name' => 'required',
            'patient_bloodgroup' => 'required',
            'patient_id' => 'required|unique:patients',
            'patient_contact' => 'required',
            'DOB' => 'required|date',
        ]);

        Patient::create($validated);
        return redirect()->route('patients.index');
    }
}