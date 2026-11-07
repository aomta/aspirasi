<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class SawCriterion extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'name',
        'type',
        'weight',
        'description',
        'scale_min',
        'scale_max',
    ];

    protected function casts(): array
    {
        return [
            'weight' => 'float',
            'scale_min' => 'integer',
            'scale_max' => 'integer',
        ];
    }

    public function evaluations(): HasMany
    {
        return $this->hasMany(SawEvaluation::class, 'criterion_id');
    }

    public function isBenefit(): bool
    {
        return strtolower($this->type) === 'benefit';
    }

    public function isCost(): bool
    {
        return strtolower($this->type) === 'cost';
    }
}
