import React from 'react';
import HospitalLayout from '@/layouts/HospitalLayout';
import { Head, Link } from '@inertiajs/react';
import { route } from 'ziggy-js';

interface Patient {
    id: number;
    patient_name: string;
    patient_bloodgroup: string;
    patient_id: string;
    patient_contact: string;
}

export default function Index({ patients }: { patients: Patient[] }) {
    return (
        <HospitalLayout user={null}>
            <Head title="Patients" />
            
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Patient Directory</h1>
                <Link href={route('patients.create')} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700">
                    + Register New Patient
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Patient ID</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Blood Group</th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Contact</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patients.map((p) => (
                            <tr key={p.id}>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm font-bold text-blue-600">{p.patient_id}</td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{p.patient_name}</td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full font-bold">{p.patient_bloodgroup}</span>
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">{p.patient_contact}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </HospitalLayout>
    );
}