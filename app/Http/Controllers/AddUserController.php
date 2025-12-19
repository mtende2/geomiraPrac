<?php

namespace App\Http\Controllers;

use App\Models\AddUser;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AddUserController extends Controller
{
    public function index()
    {
        // Use paginate() if dataset grows
        $addUsers = AddUser::orderBy('created_at', 'desc')->get();

        return Inertia::render('AddUserPage', [
            'addUsers' => $addUsers,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:add_users,email',
            'phone' => 'nullable|string|max:50',
            'role'  => 'nullable|string|max:100',
        ]);

        AddUser::create($data);

        return redirect()->back()->with('success', 'User added successfully.');
    }

    public function edit(AddUser $addUser)
    {
        return Inertia::render('EditAddUser', [
            'user' => $addUser
        ]);
    }

    public function update(Request $request, AddUser $addUser)
    {
        $data = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:add_users,email,' . $addUser->id,
            'phone' => 'nullable|string|max:50',
            'role'  => 'nullable|string|max:100',
        ]);

        $addUser->update($data);

        return redirect()->route('add-users.index')->with('success', 'User updated.');
    }

    public function destroy(AddUser $addUser)
    {
        $addUser->delete();
        return redirect()->route('add-users.index')->with('success', 'User deleted.');
    }
}
