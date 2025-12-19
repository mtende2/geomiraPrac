import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, router,Link } from '@inertiajs/react';
import { FolderUp, Users } from "lucide-react";
import { route } from 'ziggy-js';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'File Management',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="bg-white p-3 rounded-xl shadow mb-10">
                <h3 className="text-xl font-semibold mb-4">File Management</h3>

                <ul className="mt-4 flex justify-end gap-4">
                    {/* Upload */}
                    <li>
                        <label className="flex items-center gap-2 cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                            <FolderUp size={18} />
                            Upload File
                            <input type="file" className="hidden" onChange={(e) => console.log(e.target.files![0])} />
                        </label>
                    </li>

                    {/* Add User Button */}
                    <li>     
                        <button
                            onClick={() => router.visit(route('addusers.index'))} // ✅ Fixed
                            className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 cursor-pointer"
                        >
                            <Users size={18} />
                            Add user
                        </button>
                    </li>
                </ul>
            </div>

            {/* ----------- KPI CARDS ----------- */}
            <div className="grid grid-cols-3 gap-6 mb-10">
                <div className="bg-white shadow p-6 rounded-xl">
                    <h3 className="text-gray-500">Total Users</h3>
                    <p className="text-3xl font-bold mt-2">520</p>
                </div>
                <div className="bg-white shadow p-6 rounded-xl">
                    <h3 className="text-gray-500">Pending Requests</h3>
                    <p className="text-3xl font-bold mt-2">34</p>
                </div>
                <div className="bg-white shadow p-6 rounded-xl">
                    <h3 className="text-gray-500">Resolved Issues</h3>
                    <p className="text-3xl font-bold mt-2">198</p>
                </div>
            </div>

            {/* ----------- SYSTEM ACTIVITY SECTION ----------- */}
            <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-xl font-semibold mb-4">Recent System Activity</h3>
                <ul className="space-y-3">
                    <li className="border-b pb-2 text-gray-700">✔ New user registered</li>
                    <li className="border-b pb-2 text-gray-700">✔ System request approved</li>
                    <li className="border-b pb-2 text-gray-700">✔ Network diagnostics completed</li>
                    <li className="text-gray-700">✔ Customer ticket resolved</li>
                </ul>
            </div>
        </AppLayout>
    );
}
