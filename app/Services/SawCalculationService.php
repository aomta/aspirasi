<?php

namespace App\Services;

use App\Models\Aspiration;
use App\Models\SawCriterion;
use App\Models\SawEvaluation;
use Illuminate\Database\Eloquent\Collection;

class SawCalculationService
{
    /**
     * Calculate SAW ranking and return decision matrices and rankings.
     *
     * @param  array<string, mixed>  $filters
     * @return array<string, mixed>
     */
    public function calculate(array $filters = []): array
    {
        $criteria = SawCriterion::query()->orderBy('code')->get();
        $totalWeight = (float) $criteria->sum('weight');

        // Fetch aspirations matching filters
        $aspirationsQuery = Aspiration::query()
            ->filter($filters)
            ->with(['student:id,name,student_number,program', 'sawEvaluations.criterion']);

        $aspirations = $aspirationsQuery->latest('created_at')->get();

        if ($criteria->isEmpty() || $aspirations->isEmpty()) {
            return [
                'criteria' => $criteria,
                'total_weight' => round($totalWeight, 4),
                'is_valid_weights' => abs($totalWeight - 1.0) <= 0.001,
                'matrix_raw' => [],
                'matrix_normalized' => [],
                'rankings' => [],
                'unevaluated_count' => $aspirations->count(),
            ];
        }

        // Build decision matrix X
        // Alternative i, Criterion j
        $matrixX = [];

        $evaluatedAspirations = [];
        $unevaluatedAspirations = [];

        foreach ($aspirations as $aspiration) {
            /** @var Collection<SawEvaluation> $evaluations */
            $evaluations = $aspiration->sawEvaluations->keyBy('criterion_id');
            $row = [];
            $hasAnyScore = false;

            foreach ($criteria as $criterion) {
                $eval = $evaluations->get($criterion->id);
                $score = $eval ? (float) $eval->score : 0.0;
                $row[$criterion->id] = $score;

                if ($eval) {
                    $hasAnyScore = true;
                }
            }

            if ($hasAnyScore) {
                $matrixX[$aspiration->id] = [
                    'aspiration' => $aspiration,
                    'scores' => $row,
                    'evaluated_count' => $evaluations->count(),
                    'is_complete' => $evaluations->count() === $criteria->count(),
                ];
                $evaluatedAspirations[] = $aspiration;
            } else {
                $unevaluatedAspirations[] = $aspiration;
            }
        }

        // Find extremes per criterion from the evaluated matrix X
        // For benefit: max(x_j)
        // For cost: min(x_j) where x_j > 0
        $extremes = [];
        foreach ($criteria as $criterion) {
            $scores = [];
            foreach ($matrixX as $row) {
                $score = (float) ($row['scores'][$criterion->id] ?? 0);
                if ($score > 0) {
                    $scores[] = $score;
                }
            }

            $hasData = ! empty($scores);
            $val = 0.0;
            if ($criterion->isBenefit()) {
                $val = $hasData ? max($scores) : (float) ($criterion->scale_max ?: 5.0);
            } else {
                $val = $hasData ? min($scores) : (float) ($criterion->scale_min ?: 1.0);
            }

            $extremes[$criterion->id] = [
                'type' => $criterion->type,
                'value' => (float) $val,
                'has_data' => $hasData,
            ];
        }

        // Normalize matrix R & Calculate preference V
        $matrixR = [];
        $rankings = [];

        foreach ($matrixX as $aspirationId => $item) {
            /** @var Aspiration $aspiration */
            $aspiration = $item['aspiration'];
            $normalizedRow = [];
            $preferenceV = 0.0;

            foreach ($criteria as $criterion) {
                $x_ij = (float) $item['scores'][$criterion->id];
                $extreme = $extremes[$criterion->id];
                $r_ij = 0.0;

                if ($criterion->isBenefit()) {
                    $maxVal = $extreme['value'];
                    $r_ij = $maxVal > 0 ? ($x_ij / $maxVal) : 0.0;
                } else {
                    $minVal = $extreme['value'];
                    $r_ij = ($x_ij > 0 && $minVal < PHP_FLOAT_MAX) ? ($minVal / $x_ij) : 0.0;
                }

                $normalizedRow[$criterion->id] = round($r_ij, 4);
                $preferenceV += ($criterion->weight * $r_ij);
            }

            $matrixR[$aspirationId] = $normalizedRow;

            $rankings[] = [
                'aspiration_id' => $aspiration->id,
                'tracking_number' => $aspiration->tracking_number,
                'title' => $aspiration->title,
                'type' => $aspiration->type->value,
                'category' => $aspiration->category,
                'status' => $aspiration->status->value,
                'is_anonymous' => $aspiration->is_anonymous,
                'reporter_name' => $aspiration->is_anonymous ? null : $aspiration->student?->name,
                'created_at' => $aspiration->created_at?->toIso8601String(),
                'raw_scores' => $item['scores'],
                'normalized_scores' => $normalizedRow,
                'preference_score' => round($preferenceV, 4),
                'evaluated_criteria_count' => $item['evaluated_count'],
                'total_criteria_count' => $criteria->count(),
                'is_fully_evaluated' => $item['is_complete'],
            ];
        }

        // Sort descending by preference score
        usort($rankings, function ($a, $b) {
            if ($b['preference_score'] === $a['preference_score']) {
                return strcmp($b['created_at'], $a['created_at']);
            }

            return $b['preference_score'] <=> $a['preference_score'];
        });

        // Assign rank numbers and priority labels
        foreach ($rankings as $idx => &$ranked) {
            $ranked['rank'] = $idx + 1;
            $score = $ranked['preference_score'];

            if ($score >= 0.80) {
                $ranked['priority_level'] = 'Sangat Tinggi (P1)';
                $ranked['priority_badge'] = 'danger';
            } elseif ($score >= 0.65) {
                $ranked['priority_level'] = 'Tinggi (P2)';
                $ranked['priority_badge'] = 'warning';
            } elseif ($score >= 0.45) {
                $ranked['priority_level'] = 'Menengah (P3)';
                $ranked['priority_badge'] = 'info';
            } else {
                $ranked['priority_level'] = 'Rendah (P4)';
                $ranked['priority_badge'] = 'secondary';
            }
        }
        unset($ranked);

        return [
            'criteria' => $criteria,
            'total_weight' => round($totalWeight, 4),
            'is_valid_weights' => abs($totalWeight - 1.0) <= 0.001,
            'extremes' => $extremes,
            'rankings' => $rankings,
            'total_aspirations' => $aspirations->count(),
            'evaluated_count' => count($matrixX),
            'unevaluated_count' => count($unevaluatedAspirations),
        ];
    }
}
