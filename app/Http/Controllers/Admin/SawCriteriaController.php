<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SawCriterion;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SawCriteriaController extends Controller
{
    public function index(): Response
    {
        $criteria = SawCriterion::query()->orderBy('code')->get();
        $totalWeight = (float) $criteria->sum('weight');

        return Inertia::render('Admin/KriteriaSaw', [
            'criteria' => $criteria,
            'totalWeight' => round($totalWeight, 4),
            'isValidTotal' => abs($totalWeight - 1.0) <= 0.001,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:20', 'unique:saw_criteria,code'],
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', Rule::in(['benefit', 'cost'])],
            'weight' => ['required', 'numeric', 'min:0.0001', 'max:1'],
            'description' => ['nullable', 'string', 'max:1000'],
            'scale_min' => ['nullable', 'integer', 'min:1', 'max:10'],
            'scale_max' => ['nullable', 'integer', 'min:2', 'max:100'],
        ]);

        SawCriterion::create([
            'code' => strtoupper($validated['code']),
            'name' => $validated['name'],
            'type' => strtolower($validated['type']),
            'weight' => $validated['weight'],
            'description' => $validated['description'] ?? null,
            'scale_min' => $validated['scale_min'] ?? 1,
            'scale_max' => $validated['scale_max'] ?? 5,
        ]);

        return back()->with('success', 'Kriteria SAW berhasil ditambahkan.');
    }

    public function update(Request $request, SawCriterion $criterion): RedirectResponse
    {
        $validated = $request->validate([
            'code' => ['required', 'string', 'max:20', Rule::unique('saw_criteria', 'code')->ignore($criterion->id)],
            'name' => ['required', 'string', 'max:255'],
            'type' => ['required', Rule::in(['benefit', 'cost'])],
            'weight' => ['required', 'numeric', 'min:0.0001', 'max:1'],
            'description' => ['nullable', 'string', 'max:1000'],
            'scale_min' => ['nullable', 'integer', 'min:1', 'max:10'],
            'scale_max' => ['nullable', 'integer', 'min:2', 'max:100'],
        ]);

        $criterion->update([
            'code' => strtoupper($validated['code']),
            'name' => $validated['name'],
            'type' => strtolower($validated['type']),
            'weight' => $validated['weight'],
            'description' => $validated['description'] ?? null,
            'scale_min' => $validated['scale_min'] ?? 1,
            'scale_max' => $validated['scale_max'] ?? 5,
        ]);

        return back()->with('success', 'Kriteria SAW berhasil diperbarui.');
    }

    public function destroy(SawCriterion $criterion): RedirectResponse
    {
        $criterion->delete();

        return back()->with('success', 'Kriteria SAW berhasil dihapus.');
    }
}
