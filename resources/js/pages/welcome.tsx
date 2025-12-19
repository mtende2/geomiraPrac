import React from "react";
import geomiraImage from '@/Images/image.png';
import { dashboard, login, register } from "@/routes";
import { type SharedData } from "@/types";
import { Head, Link, usePage } from "@inertiajs/react";


export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Head title="Welcome" />

            {/* ----------------------------- NAVBAR ----------------------------- */}
            <nav className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold text-blue-700">Geomira</h1>

                <div className="space-x-6 text-lg ">
                    <a href="#features" className="hover:text-blue-600">Features</a>
                    <a href="#about" className="hover:text-blue-600">About</a>

                    {/* If user is logged in → Show Dashboard */}
                    {auth?.user ? (
                        <Link
                            href={dashboard()}
                            className="text-blue-600 font-semibold hover:text-blue-800"
                        >
                           Dashboard
                        </Link>
                    ) : (
                       
                        <>
                            <Link
                                href={login()}
                                className="inline-block rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035]"
                            >
                                Log in
                            </Link>

                            {canRegister && (
                                <Link
                                    href={register()}
                                    className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a]"
                                >
                                    Register
                                </Link>
                            )}
                        </>
                    )}

                   
                </div>
            </nav>

            {/* ----------------------------- HERO ----------------------------- */}
            <header className="flex flex-col md:flex-row items-center justify-between px-10 py-24">
                <div className="max-w-xl">
                    <h2 className="text-5xl font-bold text-gray-800 leading-tight">
                        Smart. Fast. Reliable.
                        <span className="text-blue-600"> Geomira</span>
                    </h2>

                    <p className="mt-6 text-gray-600 text-lg">
                        Geomira is a modern digital system designed to simplify work,
                        improve efficiency, and deliver real-time smart automation.
                    </p>

                    <div className="mt-8 space-x-6">
                        <Link
                            href={auth?.user ? dashboard() : login()}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg shadow hover:bg-blue-700"
                        >
                            Get Started
                        </Link>

                        <a
                            href="#features"
                            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg text-lg hover:bg-blue-50"
                        >
                            Learn More
                        </a>
                    </div>
                </div>

                <img
                src={geomiraImage}
                className="w-full max-w-md mt-12 md:mt-0"
                alt="Geomira Illustration"
            />
            </header>

            {/* --------------------------- FEATURES ---------------------------- */}
            <section id="features" className="bg-white py-20 px-10">
                <h3 className="text-4xl font-bold text-center text-gray-800">
                    System Features
                </h3>

                <p className="text-center text-gray-600 mt-3 mb-12 text-lg">
                    Everything you need in one modern platform.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
                    <div className="bg-gray-100 p-8 rounded-lg shadow">
                        <h4 className="text-2xl font-semibold text-blue-600">User Login</h4>
                        <p className="text-gray-600 mt-3">
                            Secure authentication using username and password.
                        </p>
                    </div>

                    <div className="bg-gray-100 p-8 rounded-lg shadow">
                        <h4 className="text-2xl font-semibold text-blue-600">Dashboard</h4>
                        <p className="text-gray-600 mt-3">
                            Real-time insights, analytics, and powerful user tools.
                        </p>
                    </div>

                    <div className="bg-gray-100 p-8 rounded-lg shadow">
                        <h4 className="text-2xl font-semibold text-blue-600">Modern UI</h4>
                        <p className="text-gray-600 mt-3">
                            Clean, responsive interface designed for productivity.
                        </p>
                    </div>
                </div>
            </section>

            {/* ---------------------------- ABOUT ----------------------------- */}
            <section id="about" className="py-20 px-10 bg-gray-100">
                <h3 className="text-4xl font-bold text-center text-gray-800 mb-4">
                    About Geomira
                </h3>

                <p className="max-w-5xl mx-auto text-center text-lg text-gray-600 leading-relaxed">
                    Geomira is a modern workflow system designed to support users 
                    with real-time tools, automation features, and fast interface navigation. 
                    It provides reliability, efficiency, and an excellent digital experience.
                </p>
            </section>

            {/* ---------------------------- FOOTER ----------------------------- */}
            <footer className="bg-blue-700 text-white text-center py-6">
                <p className="text-lg">
                    © {new Date().getFullYear()} Geomira System. All Rights Reserved.
                </p>
            </footer>
        </div>
    );
}
