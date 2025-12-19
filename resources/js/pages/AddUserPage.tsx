import React from "react";
import { Head, useForm, router } from "@inertiajs/react";
import { route } from "ziggy-js";

interface AddUser {
    id: number;
    name: string;
    email: string;
    phone?: string;
    role?: string;
}

interface PageProps {
    addUsers: AddUser[];
    errors?: Record<string, string>;
    flash?: { success?: string };
}

export default function AddUserPage({ addUsers, errors, flash }: PageProps) {
    const { data, setData, post, processing, reset } = useForm({
        name: "",
        email: "",
        phone: "",
        role: "",
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // post(route("add-users.store"), { onSuccess: () => reset() });
    };

    // const csrf = document.querySelector('meta[name="csrf-token"]')!.getAttribute("content") as string;

    const deleteUser = (id: number) => {
        if (!confirm("Delete this user?")) return;
        // router.delete(route("add-users.destroy", id));
    };

    return (
        <div className="p-6">
            <Head title="Add User" />

            {/* Add User Form */}
            <div className="bg-white p-6 rounded shadow mb-6">
                <h2 className="font-bold text-xl mb-4">Add User</h2>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label>Name</label>
                        <input
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            className="border p-2 w-full"
                        />
                        {errors?.name && <p className="text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                        <label>Email</label>
                        <input
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            className="border p-2 w-full"
                        />
                        {errors?.email && <p className="text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                        <label>Phone</label>
                        <input
                            value={data.phone}
                            onChange={(e) => setData("phone", e.target.value)}
                            className="border p-2 w-full"
                        />
                    </div>

                    <div>
                        <label>Role</label>
                        <input
                            value={data.role}
                            onChange={(e) => setData("role", e.target.value)}
                            className="border p-2 w-full"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        {processing ? "Saving..." : "Add User"}
                    </button>
                </form>
            </div>

            {/* Users Table */}
            <div className="bg-white p-6 rounded shadow">
                <h2 className="font-bold text-xl mb-4">Users List</h2>

                {flash?.success && <p className="text-green-600 mb-3">{flash.success}</p>}

                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Name</th>
                            <th className="p-2">Email</th>
                            <th className="p-2">Phone</th>
                            <th className="p-2">Role</th>
                            <th className="p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {addUsers.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center p-4">
                                    No users found.
                                </td>
                            </tr>
                        )}

                        {addUsers.map((u: AddUser) => (
                            <tr key={u.id} className="border-b">
                                <td className="p-2">{u.name}</td>
                                <td className="p-2">{u.email}</td>
                                <td className="p-2">{u.phone}</td>
                                <td className="p-2">{u.role}</td>

                                <td className="p-2">
                                    <a
                                        // href={route("add-users.edit", u.id)}
                                        className="text-blue-600 mr-2"
                                    >
                                        Edit
                                    </a>
                                    <button
                                        className="text-red-600"
                                        onClick={() => deleteUser(u.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
