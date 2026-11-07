<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use App\Models\SawEvaluation;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SawEvaluationController extends Controller
{
    public function update(Request $request, Aspiration $aspiration): RedirectResponse
    {
        $validated = $request->validate([
            'scores' => ['required', 'array'],
            'scores.*' => ['required', 'numeric', 'min:1', 'max:100'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $evaluatorId = $request->user()?->id;

        DB::transaction(function () use ($aspiration, $validated, $evaluatorId): void {
            foreach ($validated['scores'] as $criterionId => $score) {
                SawEvaluation::updateOrCreate(
                    [
                        'aspiration_id' => $aspiration->id,
                        'criterion_id' => (int) $criterionId,
                    ],
                    [
                        'score' => (float) $score,
                        'evaluator_id' => $evaluatorId,
                        'notes' => $validated['notes'] ?? null,
                    ]
                );
            }
        });

        return back()->with('success', 'Penilaian kriteria SAW berhasil disimpan.');
    }
}
