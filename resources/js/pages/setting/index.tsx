import React, { useState } from 'react';
import { Link } from '@inertiajs/react';
import { route } from 'ziggy-js';


export default function HospitalLayout({ children, user }: { children: React.ReactNode, user: any }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <nav className={`bg-blue-900 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform ${isSidebarOpen ? 'relative translate-x-0' : '-translate-x-full'} transition duration-200 ease-in-out shadow-lg`}>
                <div className="flex items-center space-x-2 px-4 mb-10">
                    <span className="text-2xl font-extrabold tracking-tight">HOSPITAL<span className="text-blue-400">OS</span></span>
                </div>

                <div className="space-y-3">
                    <Link href={route('patients.index')} className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-800 hover:text-white">
                        🏥 Patient Directory
                    </Link>
                    <Link href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-800 hover:text-white">
                        📅 Appointments
                    </Link>
                    <Link href="#" className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-800 hover:text-white">
                        📋 Medical Records
                    </Link>
                    <div className="pt-10 px-4">
                        <p className="text-xs uppercase text-blue-400 font-bold">Staff Portal</p>
                    </div>
                    <Link href={route('staff.dashboard', { id: 100 })} className="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-800 hover:text-white">
                        👩‍⚕️ Nurse Dashboard
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="flex justify-between items-center py-4 px-6 bg-white border-b-4 border-blue-600">
                    <div className="flex items-center">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-500 focus:outline-none lg:hidden">
                            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4 6H20M4 12H20M4 18H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    </div>

                    <div className="flex items-center space-x-4">
                        <span className="text-gray-700 font-medium">Logged in as: <span className="text-blue-600 font-bold">Nurse Alice Mukami</span></span>
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                            AM
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}