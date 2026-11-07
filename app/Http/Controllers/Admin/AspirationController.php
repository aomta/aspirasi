<?php

namespace App\Http\Controllers\Admin;

use App\AspirationStatus;
use App\AspirationType;
use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateAspirationRequest;
use App\Models\Aspiration;
use App\Models\SawCriterion;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AspirationController extends Controller
{
    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:100'],
            'status' => ['nullable', Rule::enum(AspirationStatus::class)],
            'type' => ['nullable', Rule::enum(AspirationType::class)],
            'category' => ['nullable', 'string', 'max:255'],
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        return Inertia::render('Admin/KelolaLaporan', [
            'filters' => $filters,
            'aspirations' => Aspiration::query()
                ->filter($filters)
                ->with('student:id,name,email,student_number,employee_number,program')
                ->latest('created_at')
                ->paginate(20)
                ->withQueryString(),
        ]);
    }

    public function show(Aspiration $aspiration): Response
    {
        $aspiration->load([
            'student:id,name,email,student_number,employee_number,program',
            'followUps' => fn ($query) => $query->latest()->with('staff:id,name'),
            'sawEvaluations.criterion',
        ]);

        return Inertia::render('Admin/DetailLaporan', [
            'aspiration' => $aspiration,
            'sawCriteria' => SawCriterion::query()->orderBy('code')->get(),
        ]);
    }

    public function destroy(Aspiration $aspiration): RedirectResponse
    {
        $aspiration->delete();

        return back()->with('success', 'Laporan berhasil dihapus dari daftar aktif.');
    }

    public function update(UpdateAspirationRequest $request, Aspiration $aspiration): RedirectResponse
    {
        $validated = $request->validated();

        if (array_key_exists('status', $validated)) {
            $status = $validated['status'] instanceof AspirationStatus
                ? $validated['status']
                : AspirationStatus::from($validated['status']);

            if (in_array($status, [AspirationStatus::Selesai, AspirationStatus::Ditolak], true)) {
                $validated['resolved_at'] = $aspiration->resolved_at ?? now();
            } else {
                $validated['resolved_at'] = null;
            }
        }

        $aspiration->update($validated);

        return back()->with('success', 'Data laporan berhasil diperbarui.');
    }
}
