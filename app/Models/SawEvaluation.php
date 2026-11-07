<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SawEvaluation extends Model
{
    use HasFactory;

    protected $fillable = [
        'aspiration_id',
        'criterion_id',
        'score',
        'evaluator_id',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'score' => 'float',
        ];
    }

    public function aspiration(): BelongsTo
    {
        return $this->belongsTo(Aspiration::class);
    }

    public function criterion(): BelongsTo
    {
        return $this->belongsTo(SawCriterion::class, 'criterion_id');
    }

    public function evaluator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'evaluator_id');
    }
}
