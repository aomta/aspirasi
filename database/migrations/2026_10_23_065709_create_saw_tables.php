<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('saw_criteria', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 20)->unique();
            $table->string('name');
            $table->string('type', 20); // 'benefit' or 'cost'
            $table->decimal('weight', 6, 4);
            $table->text('description')->nullable();
            $table->unsignedSmallInteger('scale_min')->default(1);
            $table->unsignedSmallInteger('scale_max')->default(5);
            $table->timestamps();
        });

        Schema::create('saw_evaluations', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('aspiration_id')->constrained()->cascadeOnDelete();
            $table->foreignId('criterion_id')->constrained('saw_criteria')->cascadeOnDelete();
            $table->decimal('score', 6, 2);
            $table->foreignId('evaluator_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();

            $table->unique(['aspiration_id', 'criterion_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('saw_evaluations');
        Schema::dropIfExists('saw_criteria');
    }
};
