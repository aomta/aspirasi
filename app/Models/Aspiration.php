<?php

namespace App\Models;

use App\AspirationStatus;
use App\AspirationType;
use Database\Factories\AspirationFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Aspiration extends Model
{
    /** @use HasFactory<AspirationFactory> */
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'tracking_number', 'user_id', 'type', 'title', 'category', 'subcategory',
        'body', 'is_anonymous', 'attachment_path', 'status', 'priority',
        'rejection_reason', 'resolution_note', 'resolved_at',
    ];

    protected function casts(): array
    {
        return [
            'type' => AspirationType::class,
            'status' => AspirationStatus::class,
            'is_anonymous' => 'boolean',
            'resolved_at' => 'datetime',
        ];
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function followUps(): HasMany
    {
        return $this->hasMany(FollowUp::class);
    }

    public function sawEvaluations(): HasMany
    {
        return $this->hasMany(SawEvaluation::class);
    }

    /**
     * @param  array<string, mixed>  $filters
     */
    public function scopeFilter(Builder $query, array $filters): Builder
    {
        return $query
            ->when($filters['search'] ?? null, function (Builder $query, string $search): void {
                $query->where(function (Builder $query) use ($search): void {
                    $query->where('tracking_number', 'like', '%'.$search.'%')
                        ->orWhere('title', 'like', '%'.$search.'%')
                        ->orWhere('body', 'like', '%'.$search.'%');
                });
            })
            ->when($filters['status'] ?? null, fn (Builder $query, $status): Builder => $query->where('status', $status instanceof \BackedEnum ? $status->value : $status))
            ->when($filters['type'] ?? null, fn (Builder $query, $type): Builder => $query->where('type', $type instanceof \BackedEnum ? $type->value : $type))
            ->when($filters['category'] ?? null, fn (Builder $query, string $category): Builder => $query->where('category', $category))
            ->when($filters['from'] ?? null, fn (Builder $query, string $date): Builder => $query->whereDate('created_at', '>=', $date))
            ->when($filters['to'] ?? null, fn (Builder $query, string $date): Builder => $query->whereDate('created_at', '<=', $date))
            ->when($filters['program'] ?? null, fn (Builder $query, string $program): Builder => $query->whereHas('student', fn (Builder $query): Builder => $query->where('program', $program)));
    }
}
