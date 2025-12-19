<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\HS\Staff;

class StaffSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        
        $nurses = [
            ['staff_name'=>'alice mukami', 'staff_role'=>'nurse', 'staff_shift'=>'night','phone'=>'0712576643','staff_id'=>100],
            ['staff_name'=>'joyce wageturo', 'staff_role'=>'doctor', 'staff_shift'=>'night','phone'=>'0723576643','staff_id'=>200],
            ['staff_name'=>'simon sifuna', 'staff_role'=>'senior_nurse', 'staff_shift'=>'night','phone'=>'999','staff_id'=>300],
            ['staff_name'=>'wanjala ayub', 'staff_role'=>'nurse', 'staff_shift'=>'night','phone'=>'0744576643','staff_id'=>400],
            ['staff_name'=>'ibrahim nekesa', 'staff_role'=>'nurse', 'staff_shift'=>'night','phone'=>'0777576643','staff_id'=>500],
            ['staff_name'=>'joseph kinya', 'staff_role'=>'nurse', 'staff_shift'=>'night','phone'=>'0700576643','staff_id'=>600],
            ['staff_name'=>'stell rothich', 'staff_role'=>'nurse', 'staff_shift'=>'day','phone'=>'0711576643','staff_id'=>700],
            ['staff_name'=>'mutinda kelly', 'staff_role'=>'nurse', 'staff_shift'=>'day','phone'=>'0712276643','staff_id'=>800],
            ['staff_name'=>'rael nasimiyu', 'staff_role'=>'nurse', 'staff_shift'=>'day','phone'=>'0712576643','staff_id'=>900],
            ['staff_name'=>'brender john', 'staff_role'=>'nurse', 'staff_shift'=>'night','phone'=>'0712576643','staff_id'=>1000],
        ];

        // 3. Loop through the array and create records
        foreach($nurses as $data){
            Staff::create($data);
        }
    }
}