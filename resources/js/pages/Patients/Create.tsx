import React from 'react';
import HospitalLayout from '@/layouts/HospitalLayout';
import { Head, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';


export default function Create() {
    // 1. Initialize the Inertia Form Hook
    const { data, setData, post, processing, errors } = useForm({
        patient_name: '',
        patient_bloodgroup: '',
        patient_id: '',
        patient_contact: '',
        DOB: '',
    });

    // 2. Handle Form Submission
    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('patients.store')); // This sends the data to your PatientController@store
    };

    return (
        <HospitalLayout user={null}>
            <Head title="Register Patient" />

            <div className="max-w-4xl mx-auto">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">New Patient Registration</h1>
                    <p className="text-gray-600">Enter details to add a new patient to the system.</p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8 border-t-4 border-blue-600">
                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Patient Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    type="text"
                                    value={data.patient_name}
                                    onChange={e => setData('patient_name', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.patient_name && <div className="text-red-500 text-xs mt-1">{errors.patient_name}</div>}
                            </div>

                            {/* Hospital ID */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Hospital ID (e.g. PAT-101)</label>
                                <input
                                    type="text"
                                    value={data.patient_id}
                                    onChange={e => setData('patient_id', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.patient_id && <div className="text-red-500 text-xs mt-1">{errors.patient_id}</div>}
                            </div>

                            {/* Blood Group */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Blood Group</label>
                                <select
                                    value={data.patient_bloodgroup}
                                    onChange={e => setData('patient_bloodgroup', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                >
                                    <option value="">Select...</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                </select>
                                {errors.patient_bloodgroup && <div className="text-red-500 text-xs mt-1">{errors.patient_bloodgroup}</div>}
                            </div>

                            {/* Contact Number */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input
                                    type="number"
                                    value={data.patient_contact}
                                    onChange={e => setData('patient_contact', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.patient_contact && <div className="text-red-500 text-xs mt-1">{errors.patient_contact}</div>}
                            </div>

                            {/* Date of Birth */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                <input
                                    type="date"
                                    value={data.DOB}
                                    onChange={e => setData('DOB', e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors.DOB && <div className="text-red-500 text-xs mt-1">{errors.DOB}</div>}
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-4 pt-4 border-t">
                            <button
                                type="button"
                                onClick={() => window.history.back()}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50"
                            >
                                {processing ? 'Registering...' : 'Register Patient'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </HospitalLayout>
    );
}