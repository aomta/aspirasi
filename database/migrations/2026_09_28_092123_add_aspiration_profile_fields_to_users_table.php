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
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('mahasiswa')->index();
            $table->boolean('is_active')->default(true)->index();
            $table->string('student_number')->nullable()->unique();
            $table->string('employee_number')->nullable()->unique();
            $table->string('program')->nullable();
            $table->string('faculty')->nullable();
            $table->string('unit')->nullable();
            $table->string('phone')->nullable();
            $table->string('profile_photo')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['student_number']);
            $table->dropUnique(['employee_number']);
            $table->dropIndex(['role']);
            $table->dropIndex(['is_active']);
            $table->dropColumn([
                'role', 'is_active', 'student_number', 'employee_number',
                'program', 'faculty', 'unit', 'phone', 'profile_photo',
            ]);
        });
    }
};
