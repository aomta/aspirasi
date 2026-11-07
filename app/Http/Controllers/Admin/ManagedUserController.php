<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreManagedUserRequest;
use App\Http\Requests\UpdateManagedUserRequest;
use App\Models\User;
use App\Role;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ManagedUserController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'role' => ['nullable', 'string', 'in:mahasiswa,kemahasiswaan,admin'],
            'is_active' => ['nullable', 'boolean'],
        ]);

        return Inertia::render('Admin/ManajemenUser', [
            'filters' => $filters,
            'users' => User::query()
                ->when($filters['search'] ?? null, fn ($query, string $search) => $query->where(function ($query) use ($search): void {
                    $query->where('name', 'like', '%'.$search.'%')->orWhere('email', 'like', '%'.$search.'%')
                        ->orWhere('student_number', 'like', '%'.$search.'%')->orWhere('employee_number', 'like', '%'.$search.'%');
                }))
                ->when($filters['role'] ?? null, fn ($query, string $role) => $query->where('role', $role))
                ->when(array_key_exists('is_active', $filters), fn ($query) => $query->where('is_active', $filters['is_active']))
                ->select(['id', 'name', 'email', 'role', 'is_active', 'student_number', 'employee_number', 'program', 'phone'])
                ->orderBy('name')
                ->paginate(20)
                ->withQueryString(),
        ]);
    }

    public function store(StoreManagedUserRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $role = Role::from($validated['role']);
        $isActive = (bool) ($validated['is_active'] ?? true);
        unset($validated['role'], $validated['password_confirmation'], $validated['is_active']);

        $user = User::create([
            ...$validated,
            'password' => Hash::make($validated['password']),
        ]);
        $user->forceFill(['role' => $role, 'is_active' => $isActive]);
        $user->save();

        return back()->with('success', 'Akun berhasil dibuat.');
    }

    public function update(UpdateManagedUserRequest $request, User $user): RedirectResponse
    {
        $validated = $request->validated();
        $currentUser = $request->user();
        $isActive = array_key_exists('is_active', $validated)
            ? filter_var($validated['is_active'], FILTER_VALIDATE_BOOLEAN)
            : null;

        if ($user->is($currentUser) && (
            $isActive === false
            || (isset($validated['role']) && $validated['role'] !== Role::Admin->value)
        )) {
            throw ValidationException::withMessages([
                'user' => ['Admin tidak dapat menonaktifkan atau menurunkan role akunnya sendiri.'],
            ]);
        }

        if (isset($validated['role'])) {
            $user->role = Role::from($validated['role']);
            unset($validated['role']);
        }

        if ($isActive !== null) {
            $user->is_active = $isActive;
            unset($validated['is_active']);
        }

        $user->fill($validated)->save();

        return back()->with('success', 'Data akun berhasil diperbarui.');
    }

    public function resetPassword(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'password' => ['required', 'confirmed', Password::defaults()],
        ]);

        $user->forceFill(['password' => Hash::make($validated['password'])])->save();

        return back()->with('success', 'Password akun berhasil direset.');
    }
}
