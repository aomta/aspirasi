<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateProfileRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        /** @var User $user */
        $user = $request->user();
        $page = match ($user->role->value) {
            'mahasiswa' => 'Mahasiswa/Profile',
            'kemahasiswaan' => 'Kemahasiswaan/Profile',
            default => 'Admin/Profile',
        };

        return Inertia::render($page, [
            'user' => $user->only([
                'id', 'name', 'email', 'role', 'student_number', 'employee_number',
                'program', 'phone', 'profile_photo',
            ]),
            'status' => session('status'),
        ]);
    }

    /**
     * Update the user's profile information.
     */
    public function update(UpdateProfileRequest $request): RedirectResponse
    {
        /** @var User $user */
        $user = $request->user();
        $validated = $request->validated();
        $profilePhoto = $request->file('profile_photo')?->store('profile-photos', 'public');
        unset($validated['profile_photo']);

        if ($profilePhoto !== null) {
            $validated['profile_photo'] = $profilePhoto;
        }

        $user->fill($validated);

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();

        return Redirect::route($user->role->profileRoute());
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }
}
