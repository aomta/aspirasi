<?php

namespace App\Http\Requests;

use App\AspirationType;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreAspirationRequest extends FormRequest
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
            'type' => ['required', Rule::enum(AspirationType::class)],
            'title' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', Rule::in([
                'Akademik', 'Fasilitas', 'Keuangan', 'Kemahasiswaan',
                'Organisasi/Kegiatan', 'Pelayanan', 'Teknologi/Sistem Informasi', 'Lainnya',
            ])],
            'subcategory' => ['nullable', 'string', 'max:255'],
            'body' => ['required', 'string', 'max:10000'],
            'is_anonymous' => ['required', 'boolean'],
            'attachment' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:5120'],
        ];
    }
}
