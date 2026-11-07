<?php

namespace App\Http\Controllers\Kemahasiswaan;

use App\AspirationStatus;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreFollowUpRequest;
use App\Models\Aspiration;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class FollowUpController extends Controller
{
    public function store(StoreFollowUpRequest $request, Aspiration $aspiration): RedirectResponse
    {
        /** @var User $staff */
        $staff = $request->user();
        $validated = $request->validated();
        $nextStatus = AspirationStatus::from($validated['status']);

        DB::transaction(function () use ($request, $staff, $aspiration, $validated, $nextStatus): void {
            $lockedAspiration = Aspiration::query()->whereKey($aspiration->id)->lockForUpdate()->firstOrFail();

            if (! $lockedAspiration->status->canTransitionTo($nextStatus)) {
                throw ValidationException::withMessages([
                    'status' => ['Perubahan status tersebut tidak diizinkan dari status saat ini.'],
                ]);
            }

            $evidencePath = $request->file('evidence')?->store('follow-ups', 'local');

            $lockedAspiration->followUps()->create([
                'user_id' => $staff->id,
                'status' => $nextStatus,
                'response' => $validated['response'],
                'action' => $validated['action'] ?? null,
                'rejection_reason' => $validated['rejection_reason'] ?? null,
                'evidence_path' => $evidencePath,
            ]);

            $lockedAspiration->forceFill([
                'status' => $nextStatus,
                'rejection_reason' => $validated['rejection_reason'] ?? null,
                'resolution_note' => $validated['resolution_note'] ?? null,
                'resolved_at' => in_array($nextStatus, [AspirationStatus::Selesai, AspirationStatus::Ditolak], true)
                    ? now()
                    : null,
            ])->save();
        });

        return back()->with('success', 'Tindak lanjut berhasil disimpan.');
    }
}
