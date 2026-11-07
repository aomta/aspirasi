<?php

namespace App\Http\Requests;

use App\AspirationStatus;
use App\AspirationType;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAspirationRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'type' => ['sometimes', 'required', Rule::enum(AspirationType::class)],
            'category' => ['sometimes', 'required', 'string', Rule::in([
                'Akademik', 'Fasilitas', 'Keuangan', 'Kemahasiswaan',
                'Organisasi/Kegiatan', 'Pelayanan', 'Teknologi/Sistem Informasi', 'Lainnya',
            ])],
            'subcategory' => ['sometimes', 'nullable', 'string', 'max:255'],
            'body' => ['sometimes', 'required', 'string', 'max:10000'],
            'priority' => ['sometimes', 'nullable', 'integer', 'between:1,5'],
            'status' => ['sometimes', 'required', Rule::enum(AspirationStatus::class)],
            'resolution_note' => ['sometimes', 'nullable', 'string', 'max:2000'],
            'rejection_reason' => ['sometimes', 'nullable', 'string', 'max:2000'],
        ];
    }
}
