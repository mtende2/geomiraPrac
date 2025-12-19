import React from 'react';
import HospitalLayout from '@/layouts/HospitalLayout';
import { Head, useForm } from '@inertiajs/react';

interface Nurse {
    staff_id: string;
    staff_name: string;
    staff_role: string;
    appointments: any[];
}

export default function Dashboard({ nurse }: { nurse: Nurse }) {
    return (
        <HospitalLayout user={null}>
            <Head title="Staff Dashboard" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left Column: Profile Card */}
                <div className="md:col-span-1">
                    <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-600">
                        <div className="flex flex-col items-center">
                            <div className="h-24 w-24 bg-blue-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700 mb-4">
                                {nurse.staff_name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <h2 className="text-xl font-bold text-gray-800">{nurse.staff_name}</h2>
                            <p className="text-gray-500 uppercase text-sm tracking-widest">{nurse.staff_role}</p>
                            <div className="mt-4 w-full border-t pt-4">
                                <div className="flex justify-between text-sm py-1">
                                    <span className="text-gray-500">Employee ID:</span>
                                    <span className="font-mono font-bold text-gray-800">{nurse.staff_id}</span>
                                </div>
                                <div className="flex justify-between text-sm py-1">
                                    <span className="text-gray-500">Shift Status:</span>
                                    <span className="text-green-600 font-bold">Active Now</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Appointment Schedule */}
                <div className="md:col-span-2">
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="px-6 py-4 bg-gray-50 border-b flex justify-between items-center">
                            <h3 className="font-bold text-gray-800">Assigned Patients (Today)</h3>
                            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                                {nurse.appointments?.length || 0} Scheduled
                            </span>
                        </div>
                        
                        <div className="p-0">
                            {nurse.appointments?.length > 0 ? (
                                <table className="w-full text-left border-collapse">
                                    <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                                        <tr>
                                            <th className="p-4 border-b">Time</th>
                                            <th className="p-4 border-b">Patient</th>
                                            <th className="p-4 border-b">Reason</th>
                                            <th className="p-4 border-b">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {nurse.appointments.map((appt: any) => (
                                            <tr key={appt.id} className="hover:bg-blue-50">
                                                <td className="p-4 border-b font-medium">{appt.appointment_time}</td>
                                                <td className="p-4 border-b">{appt.patient.patient_name}</td>
                                                <td className="p-4 border-b text-gray-600">{appt.reason}</td>
                                                <td className="p-4 border-b">
                                                    <button className="text-blue-600 hover:underline font-semibold">Start Vitals</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="p-10 text-center text-gray-400">
                                    <p>No appointments scheduled for this shift.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </HospitalLayout>
    );
}