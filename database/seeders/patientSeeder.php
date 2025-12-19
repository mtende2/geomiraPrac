<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\HS\Patient; 

class PatientSeeder extends Seeder
{
    public function run(): void
    {
        $patients = [
            [
                'patient_name' => 'peter Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-001',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary Atieno',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-002',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'simon Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-003',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary juma',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-004',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'mike Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-005',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary Akinyi',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-006',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'maxwel Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-007',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary ouma',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-008',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'okumu Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-009',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'anjela Atieno',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-0010',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'rose Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-0011',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary wangila',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-0012',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'John Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-0013',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'rael Atieno',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-0014',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'John njeri',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-0015',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary nasimiyu',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-0016',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
            [
                'patient_name' => 'adan Kamau',
                'patient_bloodgroup' => 'A+',
                'patient_id' => 'PAT-0017',
                'patient_contact' => 711223344,
                'DOB' => '1995-03-12'
            ],
            [
                'patient_name' => 'Mary senje',
                'patient_bloodgroup' => 'O-',
                'patient_id' => 'PAT-0018',
                'patient_contact' => 722334455,
                'DOB' => '1988-07-25'
            ],
        ];

        foreach ($patients as $patient) {
            Patient::create($patient);
        }
    }
}