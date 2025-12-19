<?php

namespace App\Http\Controllers\HS;

use App\Http\Controllers\Controller;
use App\Models\HS\Staff;
use App\Models\HS\Appointment;
use App\Models\HS\Record;
use Inertia\Inertia;
use Illuminate\Http\Request;

class StaffController extends Controller
{
    // Dashboard for a specific nurse (shows their appointments)
    public function dashboard($staff_id)
    {
        $nurse = Staff::with(['appointments.patient', 'records.patient'])->findOrFail($staff_id);
        
        return Inertia::render('Staff/Dashboard', [
            'nurse' => $nurse
        ]);
    }

    // Process: Nurse creates a medical record for a patient
    public function addMedicalNote(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'staff_id' => 'required|exists:staff,staff_id',
            'diagnosis' => 'required|string',
            'treatment' => 'required|string',
            'notes' => 'nullable'
        ]);

        Record::create($validated);
        return back()->with('message', 'Record saved successfully');
    }
}