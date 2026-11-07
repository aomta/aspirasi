<?php

namespace App\Http\Requests;

use App\AspirationStatus;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreFollowUpRequest extends FormRequest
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
            'status' => ['required', Rule::enum(AspirationStatus::class)],
            'response' => ['required', 'string', 'max:10000'],
            'action' => ['nullable', 'string', 'max:10000'],
            'rejection_reason' => ['required_if:status,ditolak', 'nullable', 'string', 'max:5000'],
            'resolution_note' => ['required_if:status,selesai', 'nullable', 'string', 'max:5000'],
            'evidence' => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,webp', 'max:5120'],
        ];
    }
}
